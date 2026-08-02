CREATE TABLE public.score_pings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  age_band text NOT NULL,
  score smallint NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX score_pings_band_score_idx ON public.score_pings (age_band, score);

GRANT INSERT ON public.score_pings TO anon, authenticated;
GRANT ALL ON public.score_pings TO service_role;

ALTER TABLE public.score_pings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone may contribute an anonymous score ping"
  ON public.score_pings FOR INSERT TO anon, authenticated
  WITH CHECK (
    score >= 0 AND score <= 100
    AND age_band IN ('18-24','25-29','30-34','35-39','40-44','45-49','50-59','60+')
  );

CREATE OR REPLACE FUNCTION public.score_percentile(_age_band text, _score smallint)
RETURNS TABLE (better_than numeric, sample_size bigint)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    COALESCE(round(100.0 * count(*) FILTER (WHERE score < _score) / NULLIF(count(*), 0)), 0)::numeric,
    count(*)::bigint
  FROM public.score_pings
  WHERE age_band = _age_band;
$$;

GRANT EXECUTE ON FUNCTION public.score_percentile(text, smallint) TO anon, authenticated;