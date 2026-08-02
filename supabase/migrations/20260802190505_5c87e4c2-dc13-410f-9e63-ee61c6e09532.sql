CREATE TABLE public.score_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  month text NOT NULL,
  score smallint NOT NULL CHECK (score >= 0 AND score <= 100),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, month)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.score_history TO authenticated;
GRANT ALL ON public.score_history TO service_role;
ALTER TABLE public.score_history ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users view own score history" ON public.score_history FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users insert own score history" ON public.score_history FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own score history" ON public.score_history FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users delete own score history" ON public.score_history FOR DELETE TO authenticated USING (auth.uid() = user_id);
CREATE TRIGGER score_history_updated_at BEFORE UPDATE ON public.score_history FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TABLE public.digest_optins (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  active boolean NOT NULL DEFAULT true,
  unsubscribe_token uuid NOT NULL DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX digest_optins_token_idx ON public.digest_optins (unsubscribe_token);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.digest_optins TO authenticated;
GRANT ALL ON public.digest_optins TO service_role;
ALTER TABLE public.digest_optins ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users view own digest optin" ON public.digest_optins FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users insert own digest optin" ON public.digest_optins FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own digest optin" ON public.digest_optins FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users delete own digest optin" ON public.digest_optins FOR DELETE TO authenticated USING (auth.uid() = user_id);
CREATE TRIGGER digest_optins_updated_at BEFORE UPDATE ON public.digest_optins FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE OR REPLACE FUNCTION public.digest_unsubscribe(_token uuid)
RETURNS boolean
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  hit integer;
BEGIN
  UPDATE public.digest_optins SET active = false, updated_at = now()
  WHERE unsubscribe_token = _token;
  GET DIAGNOSTICS hit = ROW_COUNT;
  RETURN hit > 0;
END;
$$;
GRANT EXECUTE ON FUNCTION public.digest_unsubscribe(uuid) TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.score_checks_this_week()
RETURNS bigint
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT count(*)::bigint FROM public.score_pings WHERE created_at > now() - interval '7 days';
$$;
GRANT EXECUTE ON FUNCTION public.score_checks_this_week() TO anon, authenticated;