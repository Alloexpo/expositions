-- Alloexpo : mesure d'audience anonyme (à coller dans Supabase > SQL Editor > Run)
-- Une ligne = un appareil (identifiant aléatoire, sans lien avec une personne) venu un jour donné.
create table if not exists public.visites(
  jour date not null,
  appareil uuid not null,
  primary key (jour, appareil)
);
alter table public.visites enable row level security;
revoke all on public.visites from anon, authenticated;

create or replace function public.visite(p_appareil uuid) returns void
language sql security definer set search_path = public as $$
  insert into public.visites(jour, appareil)
  values ((now() at time zone 'Europe/Paris')::date, p_appareil)
  on conflict do nothing;
$$;

-- Totaux agrégés uniquement (aucune ligne individuelle n'est lisible)
create or replace function public.stats_visites() returns jsonb
language sql security definer set search_path = public as $$
  select jsonb_build_object(
    'mois', coalesce((select jsonb_agg(m order by m.mois) from (
        select to_char(date_trunc('month', jour), 'YYYY-MM') as mois,
               count(distinct appareil) as visiteurs, count(*) as visites
        from public.visites group by 1) m), '[]'::jsonb),
    'jours', coalesce((select jsonb_agg(j order by j.jour) from (
        select jour::text as jour, count(*) as visiteurs
        from public.visites
        where jour >= (now() at time zone 'Europe/Paris')::date - 59
        group by jour) j), '[]'::jsonb),
    'depuis', (select min(jour)::text from public.visites)
  );
$$;

revoke all on function public.visite(uuid), public.stats_visites() from public;
grant execute on function public.visite(uuid), public.stats_visites() to anon;
