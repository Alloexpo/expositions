-- Alloexpo — notes partagées (à coller une seule fois dans Supabase → SQL Editor → Run)
-- Un vote par appareil et par exposition ; aucune donnée personnelle (identifiant d'appareil tiré au hasard).
-- Les visiteurs ne lisent jamais la table : seulement les totaux par emoji, via la fonction notes_totaux().

create table if not exists public.notes (
  item    text        not null check (char_length(item) between 3 and 300),
  appareil uuid       not null,
  emoji   text        not null check (emoji in ('❤️','🙂🙂','🙂','😐','😵‍💫')),
  maj     timestamptz not null default now(),
  primary key (item, appareil)
);
alter table public.notes enable row level security;          -- aucune règle = aucun accès direct à la table
revoke all on public.notes from anon, authenticated;

-- Voter, changer d'avis (le vote se déplace) ou retirer son vote (emoji vide)
create or replace function public.noter(p_item text, p_appareil uuid, p_emoji text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if p_item is null or char_length(p_item) not between 3 and 300 or p_appareil is null then
    raise exception 'paramètres invalides';
  end if;
  if coalesce(p_emoji, '') = '' then
    delete from notes where item = p_item and appareil = p_appareil;
  else
    insert into notes(item, appareil, emoji) values (p_item, p_appareil, p_emoji)
    on conflict (item, appareil) do update set emoji = excluded.emoji, maj = now();
  end if;
end $$;

-- Totaux par exposition et par emoji (seule lecture possible pour les visiteurs)
create or replace function public.notes_totaux()
returns table(item text, emoji text, n bigint) language sql stable security definer set search_path = public as $$
  select item, emoji, count(*) from notes group by item, emoji;
$$;

revoke all on function public.noter(text, uuid, text) from public;
revoke all on function public.notes_totaux() from public;
grant execute on function public.noter(text, uuid, text) to anon;
grant execute on function public.notes_totaux() to anon;
