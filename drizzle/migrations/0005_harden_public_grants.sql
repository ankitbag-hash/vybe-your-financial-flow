-- 1. Table-level rights the API never uses
revoke truncate, trigger, references on all tables in schema public from anon, authenticated;

-- 2. Tables where only signed-in users have RLS policies: anon keeps SELECT only (RLS returns no rows, so current behaviour is unchanged) and loses writes
revoke insert, update, delete on public.ask_messages, public.ask_threads, public.digest_optins, public.monthly_financial_snapshots, public.planner_state, public.profiles, public.score_history from anon;

-- 3. assist_usage is only touched by a SECURITY DEFINER function and the server (service_role)
revoke all on public.assist_usage from anon, authenticated;

-- 4. score_pings: the browser only inserts (src/hooks/use-percentile.ts, insert without returning). Keep SELECT and INSERT, remove update and delete
revoke update, delete on public.score_pings from anon, authenticated;

-- 5. Future tables created by postgres no longer get these rights by default
alter default privileges for role postgres in schema public revoke truncate, trigger, references on tables from anon, authenticated;