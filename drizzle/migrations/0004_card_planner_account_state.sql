create table if not exists public.card_planner_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null,
  schema_version integer not null default 8,
  updated_at timestamptz not null default now(),
  constraint card_planner_state_size check (octet_length(data::text) < 500000)
);
grant select, insert, update, delete on public.card_planner_state to authenticated;
grant all on public.card_planner_state to service_role;
alter table public.card_planner_state enable row level security;
create policy "card planner: read own" on public.card_planner_state for select to authenticated using (auth.uid() = user_id);
create policy "card planner: insert own" on public.card_planner_state for insert to authenticated with check (auth.uid() = user_id);
create policy "card planner: update own" on public.card_planner_state for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "card planner: delete own" on public.card_planner_state for delete to authenticated using (auth.uid() = user_id);
revoke all on public.card_planner_state from anon;
create trigger card_planner_state_updated_at before update on public.card_planner_state for each row execute function public.update_updated_at_column();