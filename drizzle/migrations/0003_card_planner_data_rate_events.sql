create table if not exists public.card_planner_data (version text primary key, dataset jsonb not null, sha256 text not null, active boolean not null default false, note text, created_at timestamptz not null default now());
alter table public.card_planner_data enable row level security;
revoke all on public.card_planner_data from anon, authenticated;
create unique index if not exists card_planner_data_one_active on public.card_planner_data (active) where active;
create or replace function public.card_planner_data_activate(p_version text) returns void language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.card_planner_data where version = p_version) then raise exception 'unknown version %', p_version; end if;
  update public.card_planner_data set active = false where active and version <> p_version;
  update public.card_planner_data set active = true where version = p_version;
end $$;
revoke all on function public.card_planner_data_activate(text) from public, anon, authenticated;
grant execute on function public.card_planner_data_activate(text) to service_role;
create table if not exists public.api_rate (key text not null, bucket timestamptz not null, n integer not null default 0, primary key (key, bucket));
alter table public.api_rate enable row level security;
revoke all on public.api_rate from anon, authenticated;
create or replace function public.api_rate_hit(p_key text, p_window_s integer, p_max integer) returns boolean language plpgsql security definer set search_path = public as $$
declare b timestamptz := to_timestamp(floor(extract(epoch from now()) / p_window_s) * p_window_s); c integer;
begin
  insert into public.api_rate(key, bucket, n) values (p_key, b, 1) on conflict (key, bucket) do update set n = public.api_rate.n + 1 returning n into c;
  if random() < 0.01 then delete from public.api_rate where bucket < now() - interval '2 days'; end if;
  return c <= p_max;
end $$;
revoke all on function public.api_rate_hit(text, integer, integer) from public, anon, authenticated;
grant execute on function public.api_rate_hit(text, integer, integer) to service_role;
create table if not exists public.card_planner_events (day date not null, name text not null, n integer not null default 0, primary key (day, name));
alter table public.card_planner_events enable row level security;
revoke all on public.card_planner_events from anon, authenticated;
create or replace function public.card_planner_event_hit(p_name text) returns void language plpgsql security definer set search_path = public as $$
begin
  if p_name !~ '^[a-z0-9_-]{1,32}$' then return; end if;
  insert into public.card_planner_events(day, name, n) values (current_date, p_name, 1) on conflict (day, name) do update set n = public.card_planner_events.n + 1;
end $$;
revoke all on function public.card_planner_event_hit(text) from public, anon, authenticated;
grant execute on function public.card_planner_event_hit(text) to service_role;