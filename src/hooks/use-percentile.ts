import { useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import {
  ageBandFor,
  benchmarkPercentile,
  LIVE_PERCENTILE_MIN_SAMPLE,
  type Percentile,
} from "@/lib/score-quiz";

/** How long the inputs must sit still before a score counts as "settled". */
const SETTLE_MS = 2000;

/**
 * Anonymous percentile. We send only an age band and a 0-100 score — never a
 * rupee figure, never anything that identifies a person.
 *
 * A ping is only contributed once per visit, and only for a score the person
 * actually arrived at: the untouched defaults are never sampled, and neither
 * are the half-typed figures in between. Otherwise the aggregate everybody
 * reads back would be mostly noise. If the sample is too small to be
 * meaningful we fall back to a modelled benchmark and say so.
 */
export function usePercentile(score: number, age: number, ready: boolean): Percentile | null {
  const [live, setLive] = useState<Percentile | null>(null);

  const band = ageBandFor(age);

  const contributed = useRef(false);

  useEffect(() => {
    if (!ready || score <= 0) return;

    const key = `${band}:${score}`;
    if (contributed.current) return;
    try {
      if (sessionStorage.getItem("vybe.scoreSampled.v1")) return;
    } catch {
      /* session storage can be unavailable in private browsing */
    }

    let cancelled = false;

    // Wait for the inputs to stop moving before sampling anything.
    const timer = setTimeout(async () => {
      if (cancelled || contributed.current) return;
      contributed.current = true;
      try {
        const { error } = await supabase.from("score_pings").insert({ age_band: band, score });
        if (error) throw error;
        try {
          sessionStorage.setItem("vybe.scoreSampled.v1", key);
        } catch {
          /* the in-memory guard still caps this visit */
        }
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
    }, SETTLE_MS);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [ready, score, band]);

  if (!ready || score <= 0) return null;
  return live ?? benchmarkPercentile(score, band);
}

