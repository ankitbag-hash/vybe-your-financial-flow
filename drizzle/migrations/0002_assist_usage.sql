create table if not exists public.assist_usage (
  day date not null default (now() at time zone 'Asia/Kolkata')::date,
  visitor text not null,
  n integer not null default 0,
  primary key (day, visitor)
);
grant all on public.assist_usage to service_role;
alter table public.assist_usage enable row level security;
create or replace function public.assist_hit(p_visitor text)
returns table(mine integer, total integer) language plpgsql security definer set search_path = public as $$
declare d date := (now() at time zone 'Asia/Kolkata')::date;
begin
  insert into assist_usage(day, visitor, n) values (d, p_visitor, 1)
  on conflict (day, visitor) do update set n = assist_usage.n + 1;
  delete from assist_usage where day < d - 7;
  return query select (select n from assist_usage where day = d and visitor = p_visitor), (select coalesce(sum(n),0)::int from assist_usage where day = d);
end $$;
revoke all on function public.assist_hit(text) from public, anon, authenticated;
grant execute on function public.assist_hit(text) to service_role;