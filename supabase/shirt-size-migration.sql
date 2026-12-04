-- Run once in Supabase SQL Editor to add T-shirt size to existing reservations.
alter table public.reunion_reservations
  add column if not exists shirt_size text;

alter table public.reunion_reservations
  drop constraint if exists reunion_reservations_shirt_size_check;

alter table public.reunion_reservations
  add constraint reunion_reservations_shirt_size_check
  check (shirt_size is null or shirt_size in ('S','M','L','XL','2XL','3XL','4XL'));
