import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { usePlanner } from "@/planner/store";
import { InsightList } from "@/components/InsightCard";
import { planInsights } from "@/lib/insights-templates";
import { ShareResultButton } from "@/components/ShareResultButton";
import { AssetCurve } from "@/components/AssetCurve";
import { track, trackOncePerSession } from "@/lib/analytics";

type Goal = "emergency" | "invest" | "fire" | "debt";

const GOALS: { id: Goal; label: string; blurb: string }[] = [
  { id: "emergency", label: "Build an emergency fund", blurb: "3–6 months of expenses in a liquid pool." },
  { id: "invest", label: "Start investing", blurb: "A regular SIP that quietly compounds." },
  { id: "fire", label: "Reach financial freedom", blurb: "25× your yearly expenses, on your own timeline." },
  { id: "debt", label: "Get out of debt", blurb: "Highest-interest first, one snowball at a time." },
];

function fmtINR(n: number): string {
  const abs = Math.abs(Math.round(n));
  if (abs >= 1_00_00_000) return `₹${(n / 1_00_00_000).toFixed(2)} Cr`;
  if (abs >= 1_00_000) return `₹${(n / 1_00_000).toFixed(2)} L`;
  return `₹${abs.toLocaleString("en-IN")}`;
}

function sipFV(monthly: number, years: number, ratePct = 8): number {
  const r = ratePct / 100 / 12;
  const n = years * 12;
  if (r === 0) return monthly * n;
  return monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
}

function targetFor(goal: Goal, expense: number): number {
  switch (goal) {
    case "emergency": return Math.max(1, expense * 6);
    case "invest":    return Math.max(1, expense * 12);
    case "fire":      return Math.max(1, expense * 12 * 25);
    case "debt":      return Math.max(1, expense * 3);
  }
}

export function PlanBuilder() {
  const income = usePlanner((s) => s.monthlyIncome);
  const expense = usePlanner((s) => s.monthlyExpense);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState<Goal>("fire");
  const [years, setYears] = useState(10);
  const [monthly, setMonthly] = useState(() => Math.max(1000, Math.round(Math.max(0, income - expense) * 0.6 / 500) * 500));
  const [done, setDone] = useState(false);

  const target = useMemo(() => targetFor(goal, expense), [goal, expense]);
  const fv = useMemo(() => sipFV(monthly, years), [monthly, years]);
  const progressPct = Math.max(0, Math.min(100, Math.round((fv / target) * 100)));
  const insights = useMemo(
    () => planInsights({ income, expense, monthlyInvestable: monthly, years }),
    [income, expense, monthly, years],
  );

  const milestone =
    progressPct >= 100 ? "You clear the goal on this plan."
    : progressPct >= 75 ? "Three quarters of the way — real momentum."
    : progressPct >= 50 ? "Halfway there. Boring, powerful."
    : progressPct >= 25 ? "Quarter of the way to your goal."
    : "Every SIP starts at zero.";

  if (!open) {
    return (
      <div className="mt-6 text-center">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-full bg-terracotta text-cream text-sm font-semibold px-5 py-2.5 hover:bg-terracotta/90 transition-colors"
        >
          Build your plan →
        </button>
      </div>
    );
  }

  if (done) {
    return <PlanSummary
      goal={goal}
      years={years}
      monthly={monthly}
      target={target}
      fv={fv}
      progressPct={progressPct}
      milestone={milestone}
      insights={insights}
    />;
  }

  return (
    <div className="mt-6 rounded-2xl bg-cream-2 border border-line p-5">
      <div className="flex items-center justify-between">
        <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">Step {step} of 3</div>
        <button type="button" onClick={() => { setOpen(false); setStep(1); }} className="text-xs text-ink-soft hover:text-ink">Close</button>
      </div>
      <div className="mt-2 h-[3px] bg-line rounded-full overflow-hidden">
        <div className="h-full bg-terracotta transition-all" style={{ width: `${(step / 3) * 100}%` }} />
      </div>

      {step === 1 && (
        <div className="mt-5">
          <h3 className="font-display text-2xl">What's your #1 money goal right now?</h3>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {GOALS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setGoal(g.id)}
                className={`text-left rounded-xl border p-3 transition-colors ${
                  goal === g.id ? "border-sage bg-sage/10" : "border-line bg-cream hover:border-sage/40"
                }`}
              >
                <div className="text-sm font-semibold text-ink">{g.label}</div>
                <div className="mt-1 text-xs text-ink-soft">{g.blurb}</div>
              </button>
            ))}
          </div>
          <div className="mt-5 flex justify-end">
            <button type="button" onClick={() => setStep(2)} className="rounded-[10px] bg-sage text-cream text-sm font-semibold px-5 py-2">Next →</button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="mt-5">
          <h3 className="font-display text-2xl">Roughly what timeline?</h3>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-xs text-ink-soft">Years</span>
            <span className="num text-3xl text-ink">{years}</span>
          </div>
          <input type="range" aria-label="Years" min={1} max={30} value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full accent-terracotta mt-1" />
          <div className="flex justify-between text-[10px] font-mono text-ink-soft">
            <span>1 yr</span><span>30 yr</span>
          </div>
          <div className="mt-5 flex justify-between">
            <button type="button" onClick={() => setStep(1)} className="rounded-[10px] border border-line text-ink text-sm px-4 py-2">← Back</button>
            <button type="button" onClick={() => setStep(3)} className="rounded-[10px] bg-sage text-cream text-sm font-semibold px-5 py-2">Next →</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="mt-5">
          <h3 className="font-display text-2xl">How much could you invest each month?</h3>
          <div className="mt-4 relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft">₹</span>
            <input
              type="text"
              inputMode="numeric"
              aria-label="Amount you could invest each month, in rupees"
              value={monthly ? monthly.toLocaleString("en-IN") : ""}
              onChange={(e) => setMonthly(Math.min(10_000_000, Number(e.target.value.replace(/[^\d]/g, "")) || 0))}
              placeholder="10,000"
              className="w-full rounded-2xl border border-line bg-cream pl-9 pr-4 py-3 text-lg font-medium tabular-nums focus:outline-none focus:border-sage/60"
            />
          </div>
          <p className="mt-2 text-[10px] font-mono uppercase tracking-widest text-ink-soft">
            Saved on this device · copied to your account only if you sign in
          </p>
          <div className="mt-5 flex justify-between">
            <button type="button" onClick={() => setStep(2)} className="rounded-[10px] border border-line text-ink text-sm px-4 py-2">← Back</button>
            <button
              type="button"
              onClick={() => {
                setDone(true);
                trackOncePerSession("vybe-planbuilder-done", "plan_builder_completed", { goal });
                track("plan_started", { goal });
              }}
              className="rounded-[10px] bg-terracotta text-cream text-sm font-semibold px-5 py-2"
            >
              See my plan →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function PlanSummary({
  goal, years, monthly, target, fv, progressPct, milestone, insights,
}: {
  goal: Goal; years: number; monthly: number; target: number; fv: number;
  progressPct: number; milestone: string;
  insights: ReturnType<typeof planInsights>;
}) {
  const goalLabel = GOALS.find((g) => g.id === goal)?.label ?? "your goal";
  return (
    <div className="mt-6 rounded-2xl bg-cream-2 border border-line p-6">
      <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">Your plan</div>
      <h3 className="mt-2 font-display text-2xl sm:text-3xl leading-snug">
        {goalLabel} · <span className="italic text-terracotta">{years} years</span>
      </h3>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-cream px-3 py-3 text-center border border-line">
          <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">Monthly</div>
          <div className="mt-1 font-display text-xl tabular-nums">{fmtINR(monthly)}</div>
        </div>
        <div className="rounded-xl bg-cream px-3 py-3 text-center border border-line">
          <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">Projected in {years}y</div>
          <div className="mt-1 font-display text-xl tabular-nums">{fmtINR(fv)}</div>
        </div>
        <div className="rounded-xl bg-cream px-3 py-3 text-center border border-line">
          <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">Target</div>
          <div className="mt-1 font-display text-xl tabular-nums">{fmtINR(target)}</div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-6">
        <div className="flex items-baseline justify-between">
          <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">Progress</div>
          <div className="text-sm font-mono text-ink tabular-nums">{progressPct}%</div>
        </div>
        <div className="mt-2 h-[6px] rounded-full bg-line overflow-hidden">
          <div className="h-full bg-terracotta transition-all duration-700" style={{ width: `${progressPct}%` }} />
        </div>
        <p className="mt-2 font-display italic text-base text-ink-soft">{milestone}</p>
      </div>

      <div className="mt-6">
        <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft mb-2">
          Projected accumulation
        </div>
        <AssetCurve monthly={monthly} years={years} className="w-full h-40" />
      </div>


      {insights.length > 0 && (
        <div className="mt-6">
          <InsightList insights={insights} source="plan-builder" />
        </div>
      )}

      <div className="mt-6 flex flex-wrap gap-2">
        <ShareResultButton
          calc="plan-builder"
          card={{
            eyebrow: "MY VYBE PLAN",
            headline: `${goalLabel} in ${years} years.`,
            keyNumber: fmtINR(fv),
            subline: `Projected from ${fmtINR(monthly)}/month at 8%.`,
            filename: "vybe-plan",
          }}
        />
        <Link to="/auth" className="inline-flex items-center gap-1.5 rounded-full border border-sage/40 bg-cream text-sage text-xs font-medium px-4 py-2 hover:bg-sage/10 transition-colors">
          🔒 Save your plan
        </Link>
      </div>

      <div className="mt-6 rounded-xl bg-cream border border-line p-4 text-sm text-ink-soft leading-relaxed">
        Want 15 minutes on your cards, tax regime or budget with the person who built Vybe?{" "}
        <Link to="/consultation" className="underline text-sage font-medium">Book a call →</Link>
      </div>

      <div className="mt-4 text-[10px] font-mono uppercase tracking-widest text-ink-soft">
        Education only · not investment advice
      </div>
    </div>
  );
}
