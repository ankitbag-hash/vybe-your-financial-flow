import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { Lock } from "lucide-react";
import { usePlanner } from "@/planner/store";
import { track, trackOncePerSession, prefersReducedMotion } from "@/lib/analytics";
import { PlanBuilder } from "@/components/PlanBuilder";


// ---------- helpers ----------
function fmtINR(n: number): string {
  const abs = Math.abs(Math.round(n));
  if (abs >= 1_00_00_000) return `₹${(n / 1_00_00_000).toFixed(2)} Cr`;
  if (abs >= 1_00_000) return `₹${(n / 1_00_000).toFixed(2)} L`;
  return `₹${abs.toLocaleString("en-IN")}`;
}
function fmtCompact(n: number): string {
  return n.toLocaleString("en-IN");
}

// Score model — savings rate does the heavy lifting; small boost for a healthy emergency runway (implied from savings pool).
function scoreFrom(income: number, expensePct: number): { score: number; band: string; blurb: string } {
  const rate = Math.max(0, 1 - expensePct); // 0..1
  // 0% -> 20, 50% -> 90+
  let s = Math.round(20 + rate * 145);
  s = Math.max(15, Math.min(98, s));
  const savings = income * rate;
  let band = "Getting started";
  let blurb = `You save about ${fmtINR(savings)}/month. Small steps compound loudly.`;
  if (rate >= 0.4) { band = "Wealth-building"; blurb = `You save ${fmtINR(savings)}/month — a healthy savings rate for your income.`; }
  else if (rate >= 0.3) { band = "Strong"; blurb = `You save ${fmtINR(savings)}/month. Automate one more SIP and you're in wealth-building territory.`; }
  else if (rate >= 0.2) { band = "Healthy"; blurb = `You save ${fmtINR(savings)}/month. Push this to 30% and your FIRE year moves ~5 years closer.`; }
  else if (rate >= 0.1) { band = "Fragile"; blurb = `You save ${fmtINR(savings)}/month. Any shock — job, medical, wedding — could unbalance you.`; }
  else { band = "Exposed"; blurb = `You save ${fmtINR(savings)}/month. First priority: a ₹1L emergency cushion before any investing.`; }
  return { score: s, band, blurb };
}

// Animated number tween (respects prefers-reduced-motion)
function useTween(target: number, ms = 900) {
  const [v, setV] = useState(target);
  useEffect(() => {
    if (prefersReducedMotion()) { setV(target); return; }
    const start = performance.now();
    const from = v;
    const delta = target - from;
    if (delta === 0) return;
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / ms);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(from + delta * eased);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);
  return v;
}

// ---------- outcomes ----------
function yearsToReach(monthly: number, target: number): number {
  if (monthly <= 0 || target <= 0) return 40;
  const r = 0.01;
  for (let y = 1; y <= 40; y++) {
    const n = y * 12;
    const fv = monthly * ((Math.pow(1 + r, n) - 1) / r);
    if (fv >= target) return y;
  }
  return 40;
}
function computeOutcome(income: number, expense: number) {
  const S = Math.max(0, income - expense);
  if (S <= 0 || expense <= 0) {
    return { empty: true as const };
  }
  const C = 300 * expense;
  const rawN = yearsToReach(S, C);
  const N = Math.max(1, Math.min(40, rawN));
  const D = Math.max(2000, Math.round((0.1 * S) / 1000) * 1000);
  const N2 = Math.max(1, Math.min(40, yearsToReach(S + D, C)));
  const Y = Math.max(0, N - N2);
  return { empty: false as const, S, N, D, Y };
}
function analyticsBand(score: number): "FRAGILE" | "BUILDING" | "ON TRACK" | "SECURE" {
  if (score < 40) return "FRAGILE";
  if (score < 60) return "BUILDING";
  if (score < 80) return "ON TRACK";
  return "SECURE";
}

// ---------- gauge ----------
function Gauge({ score, flourish }: { score: number; flourish: boolean }) {
  const shown = useTween(score);
  const angle = (Math.max(0, Math.min(100, shown)) / 100) * 180 - 90;
  const rad = (angle * Math.PI) / 180;
  const cx = 140, cy = 140, r = 110;
  const nx = cx + r * Math.sin(rad);
  const ny = cy - r * Math.cos(rad);
  const dash = 2 * Math.PI * r * 0.5;
  const filled = (shown / 100) * dash;
  return (
    <div className="relative w-full max-w-[300px] mx-auto">
      <svg viewBox="0 0 280 170" className="w-full h-auto">
        <defs>
          <linearGradient id="scoreGrad" x1="0" x2="1">
            <stop offset="0" stopColor="#C77A5A" />
            <stop offset="0.5" stopColor="#E8B84A" />
            <stop offset="1" stopColor="#4E7A5F" />
          </linearGradient>
        </defs>
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          stroke="rgba(60,50,40,0.08)"
          strokeWidth="14"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          stroke="url(#scoreGrad)"
          strokeWidth="14"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${filled} ${dash}`}
          style={{ transition: "stroke-dasharray 60ms linear" }}
        />
        <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#2B241F" strokeWidth="3" strokeLinecap="round" />
        <circle cx={cx} cy={cy} r="7" fill="#2B241F" />
      </svg>
      <div className="absolute inset-x-0 bottom-4 text-center">
        <div
          className="font-display text-5xl tabular-nums text-ink leading-none inline-block"
          style={flourish ? { animation: "vybe-flourish 300ms ease-out" } : undefined}
        >
          {Math.round(shown)}
        </div>
        <div className="mt-1 text-[10px] font-mono uppercase tracking-widest text-ink-soft">Vybe Score · out of 100</div>
      </div>
      <style>{`@keyframes vybe-flourish { 0%{transform:scale(1)} 50%{transform:scale(1.06)} 100%{transform:scale(1)} } @media (prefers-reduced-motion: reduce){ [style*="vybe-flourish"]{animation:none!important} }`}</style>
    </div>
  );
}

// ---------- returning user detection ----------
function useReturningSnapshot() {
  const [snap, setSnap] = useState<{
    income: number;
    expense: number;
    savings: number;
    streak: number;
    lastCheckin: number | null;
  } | null>(null);
  useEffect(() => {
    try {
      const raw = localStorage.getItem("vybe-planner-v1");
      if (!raw) return;
      const parsed = JSON.parse(raw) as { state?: Record<string, unknown> };
      const st = parsed?.state ?? parsed;
      const income = Number((st as { monthlyIncome?: number }).monthlyIncome ?? 0);
      const expense = Number((st as { monthlyExpense?: number }).monthlyExpense ?? 0);
      const streak = Number((st as { streak?: number }).streak ?? 0);
      if (income > 0 || expense > 0) {
        const lc = localStorage.getItem("vybe-last-checkin");
        setSnap({
          income,
          expense,
          savings: Math.max(0, income - expense),
          streak,
          lastCheckin: lc ? Number(lc) : null,
        });
      }
    } catch {
      /* ignore */
    }
  }, []);
  return snap;
}

// ---------- HERO ----------
export function HeroSnapshot() {
  const returning = useReturningSnapshot();
  // Read/write directly from the planner store so Hero and Chapter 2
  // (Money flow) stay in sync — change income here, it updates the plan,
  // and vice versa.
  const income = usePlanner((s) => s.monthlyIncome);
  const expense = usePlanner((s) => s.monthlyExpense);
  const setKey = usePlanner((s) => s.set);
  const setIncome = (n: number) => setKey("monthlyIncome", n);
  const displayIncome = income || 0;
  const expenseRatio = displayIncome > 0 ? Math.min(0.95, expense / displayIncome) : 0.6;
  const setExpenseRatio = (r: number) => setKey("monthlyExpense", Math.round(displayIncome * r));
  const [touched, setTouched] = useState(false);
  const firstFlourishRef = useRef(false);
  const [flourishKey, setFlourishKey] = useState(0);

  const { score, band, blurb } = useMemo(
    () => scoreFrom(displayIncome, expenseRatio),
    [displayIncome, expenseRatio],
  );
  const savings = Math.round(displayIncome * (1 - expenseRatio));
  const fireCorpus = Math.round(displayIncome * expenseRatio * 12 * 25);
  const outcome = useMemo(
    () => computeOutcome(displayIncome, Math.round(displayIncome * expenseRatio)),
    [displayIncome, expenseRatio],
  );

  // Analytics + first-calc flourish on user-driven change.
  useEffect(() => {
    if (!touched) return;
    trackOncePerSession("vybe-score-completed", "score_completed", { band: analyticsBand(score) });
    // Fire once per session so the badge + ticker light up on genuine engagement.
    trackOncePerSession("vybe-score-updated", "score_updated", { band: analyticsBand(score) });
    if (!firstFlourishRef.current) {
      firstFlourishRef.current = true;
      setFlourishKey((k) => k + 1);
    }
  }, [touched, score]);

  const reduce = typeof window !== "undefined" && prefersReducedMotion();
  const revealStyle = (i: number): React.CSSProperties | undefined =>
    reduce ? undefined : { animation: `vybe-reveal 300ms ease-out both`, animationDelay: `${i * 150}ms` } as CSSProperties;

  const rateLabel = `${Math.round((1 - expenseRatio) * 100)}%`;
  const shareText = `My Vybe Score is ${score}/100 — ${band}. Saving ${rateLabel} of my income (${fmtINR(savings)}/mo). What's yours? Check in 15 seconds → vybemoney.co.in`;

  return (
    <section id="snapshot" data-tour="hero-score" className="px-4 sm:px-6 pt-8 pb-6 max-w-6xl mx-auto">
      {returning && (
        <div className="mb-5 rounded-2xl bg-sage/10 border border-sage/30 px-4 py-3 flex items-center justify-between gap-3">
          <div className="text-sm text-ink">
            👋 <span className="font-medium">Welcome back.</span>{" "}
            <span className="text-ink-soft">
              Your saved plan is ready — ₹{fmtCompact(returning.savings)}/mo savings,
              {returning.streak > 0 ? ` ${returning.streak}-day streak.` : " let's keep it going."}
            </span>
          </div>
          <Link
            to="/"
            hash="chapter-1"
            className="shrink-0 rounded-full bg-sage text-cream text-xs font-semibold px-4 py-2 hover:bg-sage/90 transition-colors"
          >
            Open my plan →
          </Link>

        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 items-center rounded-3xl bg-cream-2 border border-line p-6 sm:p-8">
        {/* LEFT: input */}
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-[11px] uppercase tracking-widest text-ink-soft font-mono">
            <span className="text-terracotta">★</span>
            15-second Vybe Score
            <Link
              to="/how-your-data-is-stored"
              aria-label="How your data is stored"
              className="ml-1 inline-flex items-center text-ink-soft hover:text-sage"
            >
              <Lock className="w-3 h-3" />
            </Link>
          </div>
          <h1 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl leading-tight text-balance">
            Your money isn't a spreadsheet. <span className="italic text-terracotta">It's a story.</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-ink-soft max-w-md">
            Type one number. Meet your money.
          </p>


          <label className="block mt-6 text-xs text-ink-soft font-medium">Your monthly in-hand income</label>
          <div className="mt-2 relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft">₹</span>
            <input
              type="text"
              inputMode="numeric"
              value={income ? income.toLocaleString("en-IN") : ""}
              onChange={(e) => {
                setTouched(true);
                const digits = e.target.value.replace(/[^\d]/g, "");
                const n = Math.min(50_000_000, Number(digits) || 0);
                setIncome(n);
              }}
              placeholder="1,00,000"
              className="w-full rounded-2xl border border-line bg-cream pl-9 pr-4 py-3 text-lg font-medium tabular-nums focus:outline-none focus:border-sage/60 focus:ring-2 focus:ring-sage/15"
            />
          </div>
          {income > 0 && (
            <div className="mt-1.5 text-[11px] font-mono text-ink-soft">
              ≈ {income >= 1_00_000 ? `${(income / 1_00_000).toFixed(2)} lakh` : `${income.toLocaleString("en-IN")}`}/month
            </div>
          )}
          <p className="mt-1.5 text-[10px] font-mono uppercase tracking-widest text-ink-soft">
            Stored only on this <Link to="/how-your-data-is-stored" className="underline hover:text-sage">device</Link> · we never see your numbers
          </p>

          <div className="mt-5">
            <div className="flex items-baseline justify-between">
              <label className="text-xs text-ink-soft font-medium">Monthly expenses (rent, EMIs, food…)</label>
              <span className="text-xs font-mono text-ink tabular-nums">
                {Math.round(expenseRatio * 100)}% · ₹{fmtCompact(Math.round(income * expenseRatio))}
              </span>
            </div>
            <input
              type="range"
              min={20}
              max={95}
              value={Math.round(expenseRatio * 100)}
              onChange={(e) => setExpenseRatio(Number(e.target.value) / 100)}
              className="w-full accent-terracotta mt-1"
            />
            <div className="flex justify-between text-[10px] text-ink-soft font-mono mt-0.5">
              <span>lean</span>
              <span>typical India metro</span>
              <span>stretched</span>
            </div>
            <p className="mt-1.5 text-[10px] font-mono uppercase tracking-widest text-ink-soft">
              Stored only on this <Link to="/how-your-data-is-stored" className="underline hover:text-sage">device</Link> · we never see your numbers
            </p>
          </div>


          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              to="/"
              hash="chapter-2"
              onClick={() => track("plan_started")}
              className="inline-flex items-center gap-1 rounded-full bg-sage text-cream text-sm font-semibold px-5 py-2.5 hover:bg-sage/90 transition-colors"
            >
              Build my full plan →
            </Link>

            <a
              href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("score_shared")}
              className="inline-flex items-center gap-1 rounded-full border border-sage/40 bg-cream text-sage text-sm font-medium px-4 py-2.5 hover:bg-sage/10 transition-colors"
            >
              ⤴ Share my score
            </a>
          </div>
          <p className="mt-4 text-[11px] text-ink-soft">
            🔒 Saved in your browser. Sign in only if you want it on your other devices.
          </p>
        </div>

        {/* RIGHT: result */}
        <div className="rounded-2xl bg-cream p-5 border border-line">
          <Gauge score={score} flourish={flourishKey > 0} key={`g-${flourishKey}`} />
          <div className="mt-2 text-center" key={`b-${score}-${band}`}>
            <div
              style={revealStyle(0)}
              className={`inline-block text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full ${
                score >= 75 ? "bg-sage/15 text-sage" : score >= 55 ? "bg-butter/40 text-ink" : "bg-terracotta/15 text-terracotta"
              }`}
            >
              {band}
            </div>
            <p style={revealStyle(1)} className="mt-3 text-sm text-ink leading-relaxed max-w-sm mx-auto">
              {blurb}
            </p>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-cream-2 px-3 py-2.5 text-center">
              <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">Savings/yr</div>
              <div className="mt-0.5 font-display text-lg text-ink tabular-nums">{fmtINR(savings * 12)}</div>
            </div>
            <div className="rounded-xl bg-cream-2 px-3 py-2.5 text-center">
              <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">FIRE target</div>
              <div className="mt-0.5 font-display text-lg text-ink tabular-nums">{fmtINR(fireCorpus)}</div>
            </div>
          </div>

          {/* Outcome lines */}
          <div className="mt-4 text-center max-w-sm mx-auto" key={`o-${outcome.empty ? "e" : `${outcome.N}-${outcome.Y}`}`}>
            {outcome.empty ? (
              <p style={revealStyle(2)} className="font-display italic text-base text-ink-soft leading-snug">
                Right now every rupee is spoken for — <Link to="/" hash="chapter-2" className="text-sage underline">Chapter 2</Link> is where that changes.
              </p>
            ) : outcome.N <= 5 ? (
              <p style={revealStyle(2)} className="font-display italic text-base sm:text-lg text-ink leading-snug">
                At this pace, you're financially free in under 5 years.
              </p>
            ) : (
              <>
                <p style={revealStyle(2)} className="font-display italic text-base sm:text-lg text-ink leading-snug">
                  At this pace, you're on track for financial freedom in ~{outcome.N} years.
                </p>
                {outcome.Y >= 1 && (
                  <p style={revealStyle(3)} className="mt-1.5 font-display italic text-sm sm:text-base text-terracotta leading-snug">
                    {fmtINR(outcome.D)} more a month gets you there ~{outcome.Y} year{outcome.Y === 1 ? "" : "s"} sooner.
                  </p>
                )}
              </>
            )}
          </div>

          <style>{`@keyframes vybe-reveal { from{opacity:0;transform:translateY(4px)} to{opacity:1;transform:none} } @media (prefers-reduced-motion: reduce){ [style*="vybe-reveal"]{animation:none!important;opacity:1!important;transform:none!important} }`}</style>

          {touched && (
            <>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-sage/15 border border-sage/30 text-sage text-xs font-semibold px-3 py-1.5 hover:bg-sage/25 transition-colors"
                >
                  💬 Share on WhatsApp
                </a>
                <Link
                  to="/auth"
                  className="inline-flex items-center gap-1.5 rounded-full bg-cream-2 border border-line text-ink text-xs font-medium px-3 py-1.5 hover:border-sage/40 transition-colors"
                >
                  🔒 Sign in to track this score over time
                </Link>
              </div>
              <p className="mt-3 text-[11px] text-center text-ink-soft">
                This is a snapshot. <Link to="/coach" className="underline text-sage">Ask the coach</Link> or{" "}
                <Link to="/" hash="chapter-2" className="underline text-sage">build the full plan</Link> for goals, tax, retirement.
              </p>

            </>
          )}
        </div>
      </div>

      {/* Progressive plan-builder — appears after the score reveal */}
      {touched && <PlanBuilder />}

      {/* Weekly check-in — retention hook */}
      {returning && <WeeklyCheckin returning={returning} />}

    </section>
  );
}

// ---------- Weekly Check-in ----------
function WeeklyCheckin({ returning }: { returning: { lastCheckin: number | null; streak: number } }) {
  const now = Date.now();
  const daysSince = returning.lastCheckin ? Math.floor((now - returning.lastCheckin) / 86_400_000) : 999;
  const [done, setDone] = useState(false);
  const [mood, setMood] = useState<string | null>(null);

  if (daysSince < 7 && !done) return null;
  if (done && !mood) return null;

  const moods = [
    { m: "calm", label: "Calm", emoji: "😌", note: "Nothing broken. Boring is the goal." },
    { m: "curious", label: "Curious", emoji: "🤔", note: "Try the What-if simulator or ask the coach." },
    { m: "anxious", label: "Anxious", emoji: "😬", note: "Check your emergency fund and insurance first." },
    { m: "excited", label: "Excited", emoji: "🚀", note: "Great — but automate it before the feeling fades." },
    { m: "stuck", label: "Stuck", emoji: "🌀", note: "Book a 15-min 1:1 — sometimes one call unblocks a year." },
  ];

  return (
    <div className="mt-5 rounded-2xl bg-butter/25 border border-butter/50 px-5 py-4">
      {!mood ? (
        <>
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">Weekly check-in</div>
              <div className="mt-1 text-sm text-ink">
                It's been <span className="font-semibold">{Math.min(daysSince, 99)} days</span>.
                60-second mood check to keep your {returning.streak > 0 ? `${returning.streak}-day streak alive.` : "money in view."}
              </div>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {moods.map((x) => (
              <button
                key={x.m}
                onClick={() => {
                  setMood(x.m);
                  setDone(true);
                  try { localStorage.setItem("vybe-last-checkin", String(Date.now())); } catch { /* ignore */ }
                }}
                className="rounded-full bg-cream border border-line px-3 py-1.5 text-xs font-medium hover:border-sage/40 transition-colors"
              >
                <span className="mr-1.5">{x.emoji}</span>
                {x.label}
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="text-sm text-ink">
          <span className="font-medium">{moods.find((x) => x.m === mood)?.emoji} Noted.</span>{" "}
          <span className="text-ink-soft">{moods.find((x) => x.m === mood)?.note}</span>
        </div>
      )}
    </div>
  );
}
