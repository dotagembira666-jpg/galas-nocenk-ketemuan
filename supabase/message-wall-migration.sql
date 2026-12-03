-- GALAS NOCENG: Alumni Message Wall
-- Run once in Supabase SQL Editor. Existing reservations remain private by default.

alter table public.reunion_reservations
  add column if not exists message_public boolean not null default false;

create or replace view public.reunion_message_wall
with (security_barrier = true)
as
select id, full_name, note as message, created_at
from public.reunion_reservations
where message_public = true
  and note is not null
  and length(trim(note)) > 0;

grant select on public.reunion_message_wall to anon, authenticated;
