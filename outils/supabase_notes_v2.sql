-- Alloexpo : nouveaux emojis de notation (❤️ 🤩 🙂 🤔 💩). À exécuter en 3 morceaux, dans l'ordre, un par un.

-- Morceau 1 : accepter l'ancien ET le nouveau jeu pendant la transition
alter table public.notes drop constraint if exists notes_emoji_check;
alter table public.notes add constraint notes_emoji_check check (emoji in ('❤️','🤩','🙂','🤔','💩','🙂🙂','😐','😵‍💫'));

-- Morceau 2 : convertir les anciens votes
update public.notes set emoji = case emoji when '🙂🙂' then '🤩' when '😐' then '🤔' when '😵‍💫' then '🤔' end
where emoji in ('🙂🙂','😐','😵‍💫');

-- Morceau 3 : ne garder que le nouveau jeu
alter table public.notes drop constraint if exists notes_emoji_check;
alter table public.notes add constraint notes_emoji_check check (emoji in ('❤️','🤩','🙂','🤔','💩'));
