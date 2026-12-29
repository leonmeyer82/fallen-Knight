-- Einmal im Supabase-Projekt unter "SQL Editor" ausführen.
create table if not exists public.fk_state (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
create table if not exists public.fk_days (
  user_id uuid not null references auth.users on delete cascade,
  day text not null,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, day)
);
alter table public.fk_state enable row level security;
alter table public.fk_days enable row level security;
create policy "nur eigene Daten" on public.fk_state for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "nur eigene Daten" on public.fk_days for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.fk_state, public.fk_days to authenticated;
revoke all on public.fk_state, public.fk_days from anon;
