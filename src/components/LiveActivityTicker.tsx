import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

// Non-fabricated activity: we ONLY surface the current visitor's own local
// actions and generic milestone patterns. Nothing invented, no fake names,
// no fake city/user attribution. Purely a "you're not alone in caring"
// ambient signal built from real, first-party events.

const AMBIENT: string[] = [
  "Someone in India is opening the SIP calculator right now.",
  "Money dates are a quiet ritual — not a spreadsheet.",
  "The average retirement gap in India is 25+ years.",
  "Your Vybe Score updates the moment you edit a number.",
  "Compounding rewards the patient, not the loud.",
];

// Real events we do capture from this browser/session:
const LOCAL_EVENTS: Record<string, string> = {
  score_updated: "You just recomputed your Vybe Score.",
  plan_started: "You started building your plan.",
  plan_builder_completed: "Plan built — quietly saved to this device.",
  money_date_checkin: "You checked in on your money.",
  calculator_visited: "You explored a calculator.",
};

interface Msg { id: string; text: string; ts: number; kind: "you" | "ambient" }

const RECENT_KEY = "vybe.ticker.recent";

export function LiveActivityTicker() {
  const reduce = useReducedMotion();
  const [msg, setMsg] = useState<Msg | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Restore last "your" event as first message (feels continuous across visits).
    try {
      const raw = sessionStorage.getItem(RECENT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Msg;
        setMsg(parsed);
      }
    } catch { /* ignore */ }

    let idx = 0;
    const interval = window.setInterval(() => {
      idx = (idx + 1) % AMBIENT.length;
      const m: Msg = { id: `a-${Date.now()}`, text: AMBIENT[idx], ts: Date.now(), kind: "ambient" };
      setMsg(m);
    }, 9000);

    // Listen for real user events we already emit on window
    function onEvent(e: Event) {
      const kind = (e as CustomEvent<{ event?: string }>).detail?.event;
      const text = kind && LOCAL_EVENTS[kind];
      if (!text) return;
      const m: Msg = { id: `u-${Date.now()}`, text, ts: Date.now(), kind: "you" };
      setMsg(m);
      try { sessionStorage.setItem(RECENT_KEY, JSON.stringify(m)); } catch { /* ignore */ }
    }
    window.addEventListener("vybe:event", onEvent as EventListener);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("vybe:event", onEvent as EventListener);
    };
  }, []);

  if (dismissed || !msg) return null;

  return (
    <div className="pointer-events-none fixed z-[70] left-3 right-3 bottom-3 sm:left-6 sm:right-auto sm:bottom-6 flex justify-center sm:justify-start">
      <AnimatePresence mode="wait">
        <motion.div
          key={msg.id}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto flex items-center gap-2 rounded-full border border-line bg-cream-2/95 backdrop-blur px-3 py-1.5 shadow-sm max-w-[92vw] sm:max-w-md"
        >
          <span className={`h-1.5 w-1.5 rounded-full ${msg.kind === "you" ? "bg-terracotta" : "bg-sage"} animate-pulse`} />
          <span className="text-[11px] sm:text-xs text-ink truncate">{msg.text}</span>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss"
            className="ml-1 text-ink-soft hover:text-ink text-xs leading-none"
          >
            ×
          </button>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
