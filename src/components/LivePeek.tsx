import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { EXAMPLE_RESULTS } from "@/lib/example-profile";

/**
 * Live phone-like frames showing three animated micro-visuals of what's
 * inside the planner. Meant to replace flat "peek" cards with something
 * that actually feels alive on the page.
 */
type Frame = "score" | "sip" | "cards";

const FRAMES: {
  key: Frame;
  eyebrow: string;
  title: string;
  caption: string;
  accent: "sage" | "terracotta" | "butter";
}[] = [
  {
    key: "score",
    eyebrow: "01 · Overview",
    title: "Your Vybe Score",
    caption: "Where you stand — updated as you type.",
    accent: "sage",
  },
  {
    key: "sip",
    eyebrow: "03 · Invest",
    title: "SIPs compound quietly",
    caption: "₹15k a month → ₹5.3 Cr by 55.",
    accent: "terracotta",
  },
  {
    key: "cards",
    eyebrow: "05 · Cards",
    title: "Rewards, not regret",
    caption: "Every swipe scored against your goals.",
    accent: "butter",
  },
];

function ScoreFrame() {
  const reduce = useReducedMotion();
  const target = EXAMPLE_RESULTS.full.overall;
  const radius = 62;
  const circ = 2 * Math.PI * radius;
  return (
    <div className="flex-1 grid place-items-center relative">
      <svg viewBox="0 0 160 160" className="w-40 h-40">
        <circle cx="80" cy="80" r={radius} fill="none" stroke="oklch(0.94 0.03 155)" strokeWidth="10" />
        <motion.circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke="oklch(0.52 0.08 155)"
          strokeWidth="10"
          strokeLinecap="round"
          transform="rotate(-90 80 80)"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: circ * (1 - target / 100) }}
          transition={reduce ? { duration: 0 } : { duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        />
        <text x="80" y="86" textAnchor="middle" fontSize="34" fontFamily="Instrument Serif, serif" fill="oklch(0.19 0.02 155)">
          {target}
        </text>
        <text x="80" y="106" textAnchor="middle" fontSize="9" fontFamily="ui-monospace" fill="oklch(0.4 0.015 155)" letterSpacing="1.5">
          VYBE SCORE
        </text>
      </svg>
    </div>
  );
}

function SipFrame() {
  const reduce = useReducedMotion();
  // Bars representing years — height grows compounding-shaped
  const bars = Array.from({ length: 10 }, (_, i) => {
    const t = (i + 1) / 10;
    return Math.round(20 + Math.pow(t, 1.9) * 100);
  });
  return (
    <div className="flex-1 flex items-end justify-between gap-1 px-2 pb-1">
      {bars.map((h, i) => (
        <motion.div
          key={i}
          className="w-full rounded-t-sm"
          style={{
            background:
              i === bars.length - 1
                ? "oklch(0.66 0.14 40)"
                : "linear-gradient(180deg, oklch(0.75 0.13 152) 0%, oklch(0.52 0.08 155) 100%)",
          }}
          initial={{ height: 0 }}
          animate={{ height: h }}
          transition={
            reduce
              ? { duration: 0 }
              : { duration: 0.9, delay: 0.05 * i, ease: [0.16, 1, 0.3, 1] }
          }
        />
      ))}
    </div>
  );
}

function CardsFrame() {
  const reduce = useReducedMotion();
  const rows = [
    { label: "Zomato", pct: 92, tint: "oklch(0.66 0.14 40)" },
    { label: "Amazon", pct: 74, tint: "oklch(0.52 0.08 155)" },
    { label: "Fuel", pct: 58, tint: "oklch(0.75 0.13 152)" },
    { label: "Flights", pct: 41, tint: "oklch(0.93 0.09 92)" },
  ];
  return (
    <div className="flex-1 flex flex-col justify-center gap-2 px-3">
      {rows.map((r, i) => (
        <div key={r.label} className="space-y-1">
          <div className="flex justify-between text-[10px] font-mono uppercase tracking-widest text-ink-soft">
            <span>{r.label}</span>
            <span className="tabular-nums">{r.pct}%</span>
          </div>
          <div className="h-1.5 bg-cream-2 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: r.tint }}
              initial={{ width: 0 }}
              animate={{ width: `${r.pct}%` }}
              transition={
                reduce
                  ? { duration: 0 }
                  : { duration: 1, delay: 0.1 * i, ease: [0.16, 1, 0.3, 1] }
              }
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function Phone({ frame }: { frame: (typeof FRAMES)[number] }) {
  return (
    <div className="shrink-0 w-[240px] sm:w-[260px] snap-start">
      <div className="rounded-[2.2rem] bg-ink p-2 shadow-[0_20px_50px_-20px_rgba(20,32,26,0.35)]">
        <div className="rounded-[1.7rem] bg-cream aspect-[9/16] p-4 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">
              {frame.eyebrow}
            </div>
            <div className="flex gap-1" aria-hidden>
              <span className="w-1 h-1 rounded-full bg-line" />
              <span className="w-1 h-1 rounded-full bg-line" />
              <span className="w-1 h-1 rounded-full bg-line" />
            </div>
          </div>
          <div className="mt-2 font-display text-lg leading-snug">{frame.title}</div>
          <div className="mt-3 flex-1 rounded-2xl bg-cream-2 border border-line flex items-stretch">
            {frame.key === "score" && <ScoreFrame />}
            {frame.key === "sip" && <SipFrame />}
            {frame.key === "cards" && <CardsFrame />}
          </div>
          <div className="mt-3 text-[10px] font-mono uppercase tracking-widest text-ink-soft leading-snug">
            {frame.caption}
          </div>
        </div>
      </div>
    </div>
  );
}

export function LivePeek() {
  // Auto-scroll hint on mobile after mount — nudge once so users know it's scrollable.
  const [nudged, setNudged] = useState(false);
  useEffect(() => {
    if (nudged) return;
    const t = setTimeout(() => setNudged(true), 800);
    return () => clearTimeout(t);
  }, [nudged]);

  return (
    <section className="px-4 sm:px-6 pb-14 max-w-6xl mx-auto">
      <div className="text-center mb-6">
        <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
          A live peek
        </div>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl leading-tight">
          This is what's <span className="italic text-sage">inside</span>.
        </h2>
        <p className="mt-2 text-sm sm:text-base text-ink-soft max-w-md mx-auto">
          Not a dashboard for a stranger — your actual numbers, animated as you type.
        </p>
      </div>

      <div className="-mx-4 sm:-mx-6 px-4 sm:px-6">
        <ul className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-3 sm:justify-center">
          {FRAMES.map((f) => (
            <li key={f.key}>
              <Phone frame={f} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
