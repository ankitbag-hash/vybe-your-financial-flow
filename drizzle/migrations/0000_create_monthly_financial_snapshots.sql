CREATE TABLE public.monthly_financial_snapshots (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  month text NOT NULL,
  score smallint NOT NULL CHECK (score >= 0 AND score <= 100),
  total_assets numeric NOT NULL DEFAULT 0,
  liabilities numeric NOT NULL DEFAULT 0,
  monthly_income numeric NOT NULL DEFAULT 0,
  monthly_living_costs numeric NOT NULL DEFAULT 0,
  monthly_emis numeric NOT NULL DEFAULT 0,
  monthly_sips numeric NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, month)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.monthly_financial_snapshots TO authenticated;
GRANT ALL ON public.monthly_financial_snapshots TO service_role;
ALTER TABLE public.monthly_financial_snapshots ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users view own monthly snapshots" ON public.monthly_financial_snapshots FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users insert own monthly snapshots" ON public.monthly_financial_snapshots FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own monthly snapshots" ON public.monthly_financial_snapshots FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users delete own monthly snapshots" ON public.monthly_financial_snapshots FOR DELETE TO authenticated USING (auth.uid() = user_id);
CREATE TRIGGER monthly_financial_snapshots_updated_at BEFORE UPDATE ON public.monthly_financial_snapshots FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();