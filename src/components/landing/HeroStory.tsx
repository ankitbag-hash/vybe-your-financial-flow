import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Lock } from "lucide-react";
import { usePlanner, netWorth } from "@/planner/store";
import { computeVybeScore } from "@/planner/insights";
import { PressableLink } from "@/components/motion/PressableButton";
import { track } from "@/lib/analytics";

function fmtINR(n: number): string {
  const abs = Math.abs(Math.round(n));
  if (abs >= 1_00_00_000) return `₹${(n / 1_00_00_000).toFixed(2)} Cr`;
  if (abs >= 1_00_000) return `₹${(n / 1_00_000).toFixed(2)} L`;
  return `₹${abs.toLocaleString("en-IN")}`;
}

function fmtCompactInput(n: number) {
  return n > 0 ? n.toLocaleString("en-IN") : "";
}

function parseIndianNumber(s: string): number {
  const cleaned = s.replace(/[^\d]/g, "");
  return cleaned ? Number(cleaned) : 0;
}

// Quick heuristic score for the hero — savings rate + a small emergency boost.
// Kept close to how the returning-user score looks so the delta feels honest.
function quickScore(income: number, expensePct: number): number {
  if (income <= 0) return 24;
  const rate = Math.max(0, 1 - expensePct);
  const s = 20 + rate * 145;
  return Math.max(15, Math.min(98, Math.round(s)));
}

type WhatIf = "none" | "rent" | "sip" | "expenses";

const CHIPS: { id: WhatIf; label: string; hint: string }[] = [
  { id: "rent", label: "Rent −₹10k", hint: "Move to a smaller flat." },
  { id: "sip", label: "SIP +₹25k", hint: "Automate a bigger SIP." },
  { id: "expenses", label: "Expenses +10%", hint: "A tougher month." },
];

function applyWhatIf(income: number, expense: number, w: WhatIf) {
  let inc = income;
  let exp = expense;
  if (w === "rent") exp = Math.max(0, exp - 10000);
  if (w === "sip") exp = exp + 25000; // SIP counts as reducing free cash
  if (w === "expenses") exp = exp * 1.1;
  return { inc, exp };
}

function Gauge({ score }: { score: number }) {
  const reduce = useReducedMotion();
  const mv = useMotionValue(score);
  const spring = useSpring(mv, { stiffness: 140, damping: 20, mass: 0.7 });
  useEffect(() => {
    mv.set(score);
  }, [score, mv]);

  // 0 -> -110deg, 100 -> +110deg
  const rotate = useTransform(spring, (v) => -110 + (v / 100) * 220);
  const displayed = useTransform(spring, (v) => Math.round(v).toString());
  const arcLen = useTransform(spring, (v) => (v / 100) * 251.2); // circumference of r=40 half

  const tone =
    score >= 75 ? "text-sage" : score >= 55 ? "text-butter" : score >= 35 ? "text-terracotta" : "text-terracotta";

  return (
    <div className="relative w-[220px] h-[140px] mx-auto">
      <svg viewBox="0 0 200 120" className="w-full h-full">
        {/* Background arc */}
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke="var(--line)"
          strokeWidth="10"
          strokeLinecap="round"
        />
        {/* Value arc */}
        <motion.path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke="var(--sage)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray="251.2"
          style={{ strokeDashoffset: useTransform(spring, (v) => 251.2 - (v / 100) * 251.2) }}
        />
        {/* Needle */}
        <motion.g
          style={{ rotate, transformOrigin: "100px 100px" }}
          initial={false}
        >
          <line x1="100" y1="100" x2="100" y2="34" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="100" cy="100" r="5" fill="var(--ink)" />
        </motion.g>
      </svg>
      <div className="absolute inset-x-0 bottom-1 text-center">
        <div className="font-display text-5xl tabular-nums leading-none">
          <motion.span className={tone}>{displayed}</motion.span>
        </div>
        <div className="mt-1 text-[10px] font-mono uppercase tracking-widest text-ink-soft">Vybe Score</div>
      </div>
    </div>
  );
}

export function HeroStory() {
  const planner = usePlanner();
  const [income, setIncome] = useState<number>(planner.monthlyIncome > 0 ? planner.monthlyIncome : 0);
  const [expensePct, setExpensePct] = useState<number>(0.6);
  const [whatIf, setWhatIf] = useState<WhatIf>("none");

  // Returning user detection: a saved plan means income OR any asset present.
  const hasSavedPlan =
    planner.monthlyIncome > 0 || planner.assets.some((a) => a.value > 0);

  // Compute the live score, applying the active what-if.
  const { score, savings } = useMemo(() => {
    const inc = income || 60000;
    const exp = inc * expensePct;
    const w = applyWhatIf(inc, exp, whatIf);
    const pct = w.inc > 0 ? Math.min(1, Math.max(0, w.exp / w.inc)) : 1;
    return { score: quickScore(w.inc, pct), savings: Math.max(0, w.inc - w.exp) };
  }, [income, expensePct, whatIf]);

  const returningScore = useMemo(() => {
    if (!hasSavedPlan) return null;
    return computeVybeScore(planner);
  }, [hasSavedPlan, planner]);

  // ---------- RETURNING STATE ----------
  if (hasSavedPlan && returningScore) {
    return (
      <section className="relative overflow-hidden">
        <ParallaxBg />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-14 pb-16 grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
              Welcome back
            </div>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl leading-[1.05] text-balance">
              Your story, <span className="italic text-sage">picked up</span> where you left it.
            </h1>
            <p className="mt-4 text-ink-soft leading-relaxed">
              Net worth {fmtINR(netWorth(planner))} · saved · encrypted on this device.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <PressableLink
                to="/plan"
                hash="chapter-1"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sage text-cream font-semibold text-sm hover:bg-sage/90 transition-colors"
              >
                Continue Chapter 1 →
              </PressableLink>
              <PressableLink
                to="/plan"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-line bg-cream text-ink font-medium text-sm hover:border-sage/40 transition-colors"
              >
                Open my planner
              </PressableLink>
            </div>
            <p className="mt-6 text-[11px] font-mono uppercase tracking-widest text-ink-soft flex items-center gap-2">
              <Lock className="h-3 w-3" /> Encrypted on your device — we see your email, never your numbers.
            </p>
          </div>
          <div className="rounded-3xl border border-line bg-cream-2/60 p-6">
            <Gauge score={returningScore.overall} />
            <div className="mt-4 text-center text-sm text-ink-soft">
              Your Vybe Score today.
            </div>
          </div>
        </div>
      </section>
    );
  }

  // ---------- FIRST-TIME STATE ----------
  return (
    <section className="relative overflow-hidden">
      <ParallaxBg />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-14 pb-16 grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
            Vybe Money · Personal finance for India
          </div>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl leading-[1.03] text-balance">
            Your money isn't a spreadsheet.
            <br />
            <span className="italic text-sage">It's a story.</span>
          </h1>
          <p className="mt-5 text-lg text-ink-soft leading-relaxed max-w-md">
            Type one number. Watch your Vybe Score come to life. No sign-up. No bank login. Ever.
          </p>

          {/* Income input */}
          <div className="mt-7">
            <label className="block text-[11px] font-mono uppercase tracking-widest text-ink-soft mb-2">
              Your monthly income
            </label>
            <div className="flex items-center gap-2 rounded-2xl border border-line bg-cream focus-within:border-sage/60 focus-within:ring-2 focus-within:ring-sage/15 px-4 py-3 transition-all">
              <span className="font-display text-2xl text-sage">₹</span>
              <input
                inputMode="numeric"
                value={fmtCompactInput(income)}
                onChange={(e) => {
                  const n = parseIndianNumber(e.target.value);
                  setIncome(n);
                  if (n > 0) track("hero_income_entered", { bucket: n < 50000 ? "u50k" : n < 150000 ? "50-150k" : "150k+" });
                }}
                placeholder="60,000"
                className="flex-1 bg-transparent outline-none font-display text-2xl tabular-nums placeholder:text-ink-soft/40"
                aria-label="Monthly income in rupees"
              />
              <span className="text-[10px] font-mono uppercase text-ink-soft">/mo</span>
            </div>
            <div className="mt-3">
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(expensePct * 100)}
                onChange={(e) => setExpensePct(Number(e.target.value) / 100)}
                className="vybe w-full"
                aria-label="Expense percentage"
              />
              <div className="mt-1 flex justify-between text-[10px] font-mono uppercase text-ink-soft">
                <span>Spend {(expensePct * 100).toFixed(0)}%</span>
                <span>Save {fmtINR(savings)}/mo</span>
              </div>
            </div>
          </div>

          {/* What-if chips */}
          <div className="mt-5 flex flex-wrap gap-2">
            {CHIPS.map((c) => {
              const active = whatIf === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => {
                    setWhatIf(active ? "none" : c.id);
                    track("hero_whatif", { chip: c.id });
                  }}
                  className={`text-xs font-medium rounded-full px-3 py-1.5 border transition-colors ${
                    active
                      ? "bg-sage text-cream border-sage"
                      : "bg-cream text-ink border-line hover:border-sage/40"
                  }`}
                  aria-pressed={active}
                >
                  {c.label}
                </button>
              );
            })}
          </div>

          <p className="mt-6 text-[11px] font-mono uppercase tracking-widest text-ink-soft flex items-center gap-2">
            <Lock className="h-3 w-3" /> Encrypted on your device — we see your email, never your numbers.
          </p>
        </div>

        {/* Live gauge */}
        <div className="rounded-3xl border border-line bg-cream-2/60 p-6 md:p-8">
          <Gauge score={score} />
          <div className="mt-4 text-center">
            <div className="font-display italic text-ink-soft">
              {income > 0
                ? whatIf === "none"
                  ? "Your score, right now."
                  : `What if — ${CHIPS.find((c) => c.id === whatIf)?.hint}`
                : "Type an income to see your score come alive."}
            </div>
          </div>
          <div className="mt-6 flex justify-center">
            <PressableLink
              to="/plan"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sage text-cream font-semibold text-sm hover:bg-sage/90 transition-colors"
            >
              Build my full plan →
            </PressableLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Soft parallax dot texture on the hero background. Opacity-safe. */
function ParallaxBg() {
  const reduce = useReducedMotion();
  const mv = useMotionValue(0);
  useEffect(() => {
    if (reduce) return;
    const onScroll = () => mv.set(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reduce, mv]);
  const y = useTransform(mv, (v) => v * 0.15);

  return (
    <motion.div
      aria-hidden
      style={{ y }}
      className="absolute inset-0 -z-10 opacity-40 pointer-events-none"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(600px 300px at 20% 10%, color-mix(in oklch, var(--sage) 12%, transparent), transparent 60%), radial-gradient(500px 260px at 90% 30%, color-mix(in oklch, var(--butter) 30%, transparent), transparent 60%)",
        }}
      />
    </motion.div>
  );
}
