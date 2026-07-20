import { useEffect, useLayoutEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { track } from "@/lib/analytics";
import { awardBadge } from "@/hooks/use-badges";

// Lightweight spotlight tour. First visit only. Targets by data-tour attribute.
// Skippable; respects reduced motion; stays out of the way if targets are absent.

interface Step {
  target: string;      // data-tour value
  title: string;
  body: string;
}

const STEPS: Step[] = [
  {
    target: "hero-score",
    title: "This is your Vybe Score.",
    body: "Enter your monthly income and expenses — one calm number, in fifteen seconds.",
  },
  {
    target: "chapters",
    title: "Your money in five chapters.",
    body: "Overview, plan, invest, insights, and cards. Open one — the planner slides in.",
  },
  {
    target: "calculators",
    title: "Dedicated calculators.",
    body: "SIP, FIRE, tax, retirement, budget — each with its own page and share card.",
  },
  {
    target: "money-date",
    title: "A quiet ritual.",
    body: "One minute a week or month. Streaks build. That's the whole product.",
  },
];

const KEY = "vybe.tour.v1";

function useElement(target: string, enabled: boolean) {
  const [el, setEl] = useState<HTMLElement | null>(null);
  const [, setTick] = useState(0);
  useLayoutEffect(() => {
    if (!enabled || !target) {
      setEl(null);
      return;
    }
    let rafId = 0;
    const rescan = () => {
      const next = document.querySelector<HTMLElement>(`[data-tour="${target}"]`);
      setEl((prev) => (prev === next ? prev : next));
      setTick((n) => n + 1);
    };
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        rescan();
      });
    };
    rescan();
    window.addEventListener("resize", rescan);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("resize", rescan);
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [target, enabled]);
  return el;
}

export function ProductTour() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(false);
  const [i, setI] = useState(0);
  const step = STEPS[i];
  const el = useElement(step?.target ?? "", active);

  useEffect(() => {
    // Only run on homepage.
    if (typeof window === "undefined") return;
    if (window.location.pathname !== "/") return;
    try {
      if (localStorage.getItem(KEY)) return;
    } catch { /* ignore */ }
    // Delay so hero mounts first
    const t = window.setTimeout(() => {
      setActive(true);
      track("tour_started");
    }, 2200);
    return () => window.clearTimeout(t);
  }, []);

  // Allow anyone to relaunch via window event.
  useEffect(() => {
    function open() {
      setI(0);
      setActive(true);
      track("tour_restarted");
    }
    window.addEventListener("vybe:tour:open", open);
    return () => window.removeEventListener("vybe:tour:open", open);
  }, []);

  useEffect(() => {
    if (!active || !el) return;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  }, [active, el, reduce]);

  function finish(completed: boolean) {
    setActive(false);
    try { localStorage.setItem(KEY, "1"); } catch { /* ignore */ }
    track(completed ? "tour_completed" : "tour_dismissed", { step: String(i + 1) });
    if (completed) awardBadge("planner-opened");
  }

  if (!active || !step) return null;

  const rect = el?.getBoundingClientRect();
  const highlight = rect
    ? {
        top: rect.top - 8,
        left: rect.left - 8,
        width: rect.width + 16,
        height: rect.height + 16,
      }
    : null;

  // Position tooltip below highlight, or centered if no target found.
  const tooltipStyle: React.CSSProperties = highlight
    ? {
        top: Math.max(12, Math.min(highlight.top + highlight.height + 12, window.innerHeight - 220)),
        left: Math.max(12, Math.min(highlight.left, window.innerWidth - 340)),
      }
    : { top: window.innerHeight / 2 - 100, left: 12, right: 12 };

  return (
    <AnimatePresence>
      <motion.div
        key="tour-scrim"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-[90] pointer-events-auto"
        aria-modal="true"
        role="dialog"
      >
        {/* Dark scrim with cut-out around highlight using a big box-shadow trick */}
        {highlight ? (
          <motion.div
            layout
            initial={false}
            animate={highlight}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute rounded-2xl"
            style={{
              boxShadow: "0 0 0 9999px rgba(20, 18, 14, 0.55)",
              border: "2px solid rgba(159, 168, 133, 0.9)",
            }}
          />
        ) : (
          <div className="absolute inset-0 bg-ink/55" />
        )}

        <motion.div
          key={`tip-${i}`}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="absolute w-[92vw] max-w-sm rounded-2xl border border-line bg-cream shadow-2xl p-5"
          style={tooltipStyle}
        >
          <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-ink-soft">
            <span>Tour · {i + 1}/{STEPS.length}</span>
            <button
              type="button"
              onClick={() => finish(false)}
              className="text-ink-soft hover:text-ink"
              aria-label="Skip tour"
            >
              Skip
            </button>
          </div>
          <h3 className="mt-2 font-display text-xl text-ink leading-snug">{step.title}</h3>
          <p className="mt-2 text-sm text-ink-soft leading-relaxed">{step.body}</p>
          <div className="mt-4 flex items-center justify-between">
            <div className="flex gap-1">
              {STEPS.map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1.5 w-4 rounded-full ${idx <= i ? "bg-sage" : "bg-line"}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              {i > 0 && (
                <button
                  type="button"
                  onClick={() => setI((n) => n - 1)}
                  className="rounded-full border border-line text-ink text-xs px-3 py-1.5"
                >
                  Back
                </button>
              )}
              {i < STEPS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setI((n) => n + 1)}
                  className="rounded-full bg-sage text-cream text-xs font-semibold px-4 py-1.5"
                >
                  Next →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => finish(true)}
                  className="rounded-full bg-terracotta text-cream text-xs font-semibold px-4 py-1.5"
                >
                  Done
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
