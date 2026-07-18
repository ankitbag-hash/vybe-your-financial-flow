import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BADGES, useBadges, type BadgeId } from "@/hooks/use-badges";

/** Small horizontal rail showing badge progress. Grows quietly. */
export function BadgesRail({ className = "" }: { className?: string }) {
  const { state, hydrated } = useBadges();
  if (!hydrated) return null;
  const earnedCount = state.earned.length;
  const total = BADGES.length;

  return (
    <div className={`rounded-2xl border border-line bg-cream-2 p-4 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">
          Your quiet progress
        </div>
        <div className="text-[10px] font-mono tabular-nums text-ink-soft">
          {earnedCount}/{total}
        </div>
      </div>
      <div className="mt-3 h-[3px] rounded-full bg-line overflow-hidden">
        <motion.div
          className="h-full bg-sage"
          initial={{ width: 0 }}
          animate={{ width: `${(earnedCount / total) * 100}%` }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
      <ul className="mt-4 grid grid-cols-3 sm:grid-cols-6 gap-2">
        {BADGES.map((b) => {
          const earned = state.earned.includes(b.id);
          return (
            <li key={b.id}
              title={`${b.label} — ${b.hint}`}
              className={`aspect-square rounded-xl border flex flex-col items-center justify-center text-center transition-all ${
                earned
                  ? "border-sage/40 bg-sage/10 text-ink"
                  : "border-line bg-cream text-ink-soft/50"
              }`}
            >
              <span className={`text-lg ${earned ? "" : "grayscale opacity-50"}`}>{b.emoji}</span>
              <span className="mt-1 text-[9px] font-mono uppercase tracking-widest leading-tight px-1">
                {b.label}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Global toast that appears when a badge is awarded anywhere in the app. */
export function BadgeToaster() {
  const reduce = useReducedMotion();
  const [current, setCurrent] = useState<BadgeId | null>(null);

  useEffect(() => {
    function onBadge(e: Event) {
      const id = (e as CustomEvent<{ id: BadgeId }>).detail?.id;
      if (!id) return;
      setCurrent(id);
      window.setTimeout(() => setCurrent((c) => (c === id ? null : c)), 3600);
    }
    // Award badges automatically from tracked events.
    function onEvent(e: Event) {
      const detail = (e as CustomEvent<{ event?: string }>).detail;
      const ev = detail?.event;
      if (!ev) return;
      import("@/hooks/use-badges").then(({ awardBadge }) => {
        if (ev === "score_updated") awardBadge("first-score");
        else if (ev === "plan_started") awardBadge("planner-opened");
        else if (ev === "plan_builder_completed") awardBadge("plan-built");
        else if (ev === "money_date_checkin") awardBadge("money-date");
      });
    }
    window.addEventListener("vybe:badge", onBadge as EventListener);
    window.addEventListener("vybe:event", onEvent as EventListener);
    return () => {
      window.removeEventListener("vybe:badge", onBadge as EventListener);
      window.removeEventListener("vybe:event", onEvent as EventListener);
    };
  }, []);

  const meta = current ? BADGES.find((b) => b.id === current) : null;

  return (
    <div className="pointer-events-none fixed z-[80] left-1/2 -translate-x-1/2 top-4 sm:top-6">
      <AnimatePresence>
        {meta && (
          <motion.div
            key={meta.id}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.96 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto rounded-full bg-ink text-cream shadow-xl border border-ink/20 px-4 py-2 flex items-center gap-2"
          >
            <span className="text-butter text-lg leading-none">{meta.emoji}</span>
            <div className="text-left">
              <div className="text-[10px] font-mono uppercase tracking-widest text-cream/60">
                Badge unlocked
              </div>
              <div className="text-sm font-semibold leading-tight">{meta.label}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
