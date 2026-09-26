import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { usePlanner, netWorth, totalMonthlySip, monthlySavings } from "@/planner/store";
import { computeVybeScore, fullScoreBand } from "@/planner/insights";
import { fmtINR } from "@/planner/math";
import { nextMoveForKey, nextMoveForScore } from "@/lib/next-move";
import { useScoreHistory } from "@/hooks/use-score-history";
import { ScoreRing, LineChart, AllocationDonut, HBar } from "@/components/charts";

/**
 * Signed-in homepage: the user's own saved plan, before any editorial copy.
 * Every value comes from the planner store and computeVybeScore; history is
 * the saved score history only. Amounts carry `.amount` for privacy mode.
 */
export function MoneyDashboard() {
  const s = usePlanner();
  const { history } = useScoreHistory();
  const vs = computeVybeScore(s);
  const band = fullScoreBand(vs.overall);
  const move = nextMoveForScore(vs);
  const pts = history.points;
  const prev = pts.length >= 2 ? pts[pts.length - 2] : null;
  const last = pts.at(-1) ?? null;

  const cash = s.assets.find((a) => a.id === "cash")?.value ?? 0;
  const glance = [
    { k: "Net worth", v: netWorth(s) !== 0 ? fmtINR(netWorth(s)) : null, amount: true, to: "/plan", hash: "chapter-2", hint: "Assets minus loans" },
    { k: "Savings rate", v: s.monthlyIncome > 0 ? `${Math.round((monthlySavings(s) / s.monthlyIncome) * 100)}%` : null, to: "/plan", hash: "chapter-3", hint: "Target 20–30%" },
    { k: "Monthly SIP", v: totalMonthlySip(s) > 0 ? fmtINR(totalMonthlySip(s)) : null, amount: true, to: "/plan", hash: "chapter-4", hint: "Across all asset classes" },
    { k: "Emergency runway", v: s.monthlyExpense > 0 ? `${(cash / s.monthlyExpense).toFixed(1)} mo` : null, to: "/plan", hash: "chapter-2", hint: "Target 6 months" },
  ];

  return (
    <section aria-labelledby="dash-title" className="border-b border-line bg-cream">
      <div className="page-wrap py-6 sm:py-10">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-12">
          {/* Score */}
          <div className="min-w-0">
            <p id="dash-title" className="eyebrow">Your Vybe Score</p>
            <div className="mt-3 flex items-center gap-5">
              <ScoreRing score={vs.overall} size={116} label={`Full Vybe Score ${vs.overall}, ${band.label}`} />
              <div className="min-w-0">
                <p className="font-display text-[1.5rem] leading-tight text-ink">{band.label}</p>
                {last && prev ? (
                  <p className="num mt-1 text-[13px] text-ink-soft">Last check {new Date(last.t).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}: {prev.s} → {vs.overall}</p>
                ) : <p className="mt-1 text-[13px] text-ink-soft">First saved check</p>}
                <Link to={move.to} hash={move.hash} className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-[14px] font-medium text-sage underline underline-offset-4">{move.label} <ArrowRight className="h-3.5 w-3.5" /></Link>
              </div>
            </div>
            {pts.length >= 2 ? <div className="mt-4"><LineChart label="Score history" points={pts.slice(-12).map((p) => ({ x: new Date(p.t).toLocaleDateString("en-IN", { month: "short" }), y: p.s }))} height={80} /></div> : null}
            <div className="mt-5 flex flex-wrap gap-3">
              <Link to="/plan" hash="chapter-4" className="btn-primary">Update this month&apos;s numbers <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>

          {/* At a glance + drivers */}
          <div className="min-w-0">
            <p className="eyebrow">Your money at a glance</p>
            <dl className="mt-3 grid grid-cols-2 border-t border-line sm:grid-cols-4">
              {glance.map((g) => (
                <Link key={g.k} to={g.to} hash={g.hash} className="min-h-11 border-b border-line py-3 pr-3 transition-colors hover:bg-cream-2">
                  <dt className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-soft">{g.k}</dt>
                  <dd className={`num mt-1 text-[1.5rem] leading-none text-ink ${g.amount ? "amount" : ""}`}>{g.v ?? <span className="text-[14px] text-sage underline">Add →</span>}</dd>
                  <dd className="mt-1 text-[11px] text-ink-soft">{g.hint}</dd>
                </Link>
              ))}
            </dl>

            <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,17rem)]">
              <div className="min-w-0">
                <p className="eyebrow">What drives your score</p>
                <ul className="mt-2 divide-y divide-line">
                  {vs.subs.map((sub) => {
                    const dest = nextMoveForKey(sub.key);
                    return (
                      <li key={sub.key}>
                        <Link to={dest.to} hash={dest.hash} className="grid min-h-11 grid-cols-[minmax(0,8.5rem)_minmax(0,1fr)_auto] items-center gap-3 py-2 text-[13px] hover:bg-cream-2">
                          <span className="truncate text-ink">{sub.label}</span>
                          <HBar value={sub.score} tone={sub.score >= 66 ? "forest" : sub.score >= 41 ? "neutral" : "clay"} />
                          <span className="num whitespace-nowrap text-ink-soft">{sub.actual} <span className="text-ink-soft/70">/ {sub.benchmark}</span></span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <div className="min-w-0">
                <p className="eyebrow">What you own</p>
                <div className="mt-3"><AllocationDonut size={96} slices={s.assets.map((a) => ({ label: a.label, value: a.value }))} /></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
