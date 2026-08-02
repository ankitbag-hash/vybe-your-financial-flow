import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

/**
 * A real number or no number.
 *
 * This is the genuine count of anonymous score checks in the last seven days,
 * read from the aggregate. If the count is too small to be worth saying, we
 * say nothing at all rather than dressing it up. No invented activity, ever.
 */
const MIN_WORTH_SAYING = 25;

export function RealCheckCount({ className = "" }: { className?: string }) {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await supabase.rpc("score_checks_this_week");
        const n = Number(data);
        if (!cancelled && Number.isFinite(n) && n >= MIN_WORTH_SAYING) setCount(n);
      } catch {
        /* silence beats a made-up number */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (count === null) return null;

  return (
    <p className={`text-[11px] font-mono uppercase tracking-widest text-ink-soft ${className}`}>
      {count.toLocaleString("en-IN")} scores checked in the last 7 days · actual count, nothing rounded up
    </p>
  );
}
