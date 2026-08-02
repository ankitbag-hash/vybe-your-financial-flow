import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import {
  ageBandFor,
  benchmarkPercentile,
  LIVE_PERCENTILE_MIN_SAMPLE,
  type Percentile,
} from "@/lib/score-quiz";

/**
 * Anonymous percentile. We send only an age band and a 0-100 score — never a
 * rupee figure, never anything that identifies a person. If the aggregate is
 * too small to be meaningful we fall back to a modelled benchmark and say so.
 */
export function usePercentile(score: number, age: number, ready: boolean): Percentile | null {
  const [live, setLive] = useState<Percentile | null>(null);

  const band = ageBandFor(age);

  useEffect(() => {
    if (!ready || score <= 0) return;
    let cancelled = false;

    (async () => {
      try {
        // Contribute one anonymous ping, then read the aggregate back.
        await supabase.from("score_pings").insert({ age_band: band, score });
        const { data } = await supabase.rpc("score_percentile", {
          _age_band: band,
          _score: score,
        });
        const row = Array.isArray(data) ? data[0] : null;
        if (!cancelled && row && Number(row.sample_size) >= LIVE_PERCENTILE_MIN_SAMPLE) {
          setLive({
            betterThan: Math.round(Number(row.better_than)),
            live: true,
            sampleSize: Number(row.sample_size),
          });
        }
      } catch {
        /* percentile is a nicety — never block the score on it */
      }
    })();

    return () => {
      cancelled = true;
    };
    // Ping once per settled score, not on every keystroke.
  }, [ready, score, band]);

  if (!ready || score <= 0) return null;
  return live ?? benchmarkPercentile(score, band);
}
