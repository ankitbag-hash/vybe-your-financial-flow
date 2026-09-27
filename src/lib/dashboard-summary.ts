import { totalAssets, totalMonthlySip, type PlannerState } from "@/planner/store";
import { computeVybeScore, equityAllocation, fullScoreBand } from "@/planner/insights";
import { corpusAtAge, corpusNeeded, fmtINR } from "@/planner/math";
import { nextMoveForScore } from "@/lib/next-move";
import type { MonthlySnapshot } from "@/hooks/use-monthly-snapshots";

export type ScorePoint = { t: number; s: number };

/** One computed summary of the returning dashboard — shared by the explainer and the PDF. */
export function buildDashboardSummary(s: PlannerState, history: ScorePoint[], snapshots: MonthlySnapshot[]) {
  const vs = computeVybeScore(s);
  const band = fullScoreBand(vs.overall);
  const move = nextMoveForScore(vs);
  const eq = equityAllocation(s);
  const years = Math.max(0, s.retireAge - s.age);
  const assets = totalAssets(s);
  const sip = totalMonthlySip(s);
  const need = corpusNeeded(s.monthlyExpense, s.age, s.retireAge, s.lifeExpectancy, s.inflation, s.postRetReturn);
  const projection = [8, 10, 12].map((rate) => ({ rate, value: corpusAtAge(assets, sip, s.sipStepup, rate, years) }));
  const months = [...snapshots].sort((a, b) => a.month.localeCompare(b.month)).slice(-12);
  return {
    score: vs.overall,
    band: band.label,
    nextMove: move.label,
    drivers: vs.subs.map((d) => ({ label: d.label, score: d.score, actual: d.actual, target: d.benchmark })),
    age: s.age,
    retireAge: s.retireAge,
    lifeExpectancy: s.lifeExpectancy,
    monthlyIncome: s.monthlyIncome,
    monthlyExpense: s.monthlyExpense,
    monthlySip: sip,
    sipStepup: s.sipStepup,
    totalAssets: assets,
    liabilities: s.liabilities,
    netWorth: assets - s.liabilities,
    allocation: s.assets.map((a) => ({ label: a.label, value: a.value })),
    equityActual: eq.actual,
    equityTarget: eq.benchmark,
    inflation: s.inflation,
    postRetReturn: s.postRetReturn,
    requiredCorpus: need,
    projection,
    scoreHistory: history.slice(-12).map((p) => ({ date: new Date(p.t).toISOString().slice(0, 10), score: p.s })),
    netWorthHistory: months.map((m) => ({ month: m.month, netWorth: m.totalAssets - m.liabilities })),
  };
}

export type DashboardSummary = ReturnType<typeof buildDashboardSummary>;

export function summaryAsText(d: DashboardSummary) {
  const f = fmtINR;
  return [
    `Full Vybe Score: ${d.score} (${d.band}). Next move: ${d.nextMove}.`,
    `Score drivers: ${d.drivers.map((x) => `${x.label} ${x.score}/100 (actual ${x.actual}, target ${x.target})`).join("; ")}.`,
    `Age ${d.age}, planned retirement ${d.retireAge}, plan horizon to age ${d.lifeExpectancy}.`,
    `Monthly take-home ${f(d.monthlyIncome)}, monthly spending ${f(d.monthlyExpense)}, monthly SIPs ${f(d.monthlySip)} (step-up ${d.sipStepup}%/yr).`,
    `Assets ${f(d.totalAssets)}, liabilities ${f(d.liabilities)}, net worth ${f(d.netWorth)}.`,
    `Allocation: ${d.allocation.map((a) => `${a.label} ${f(a.value)}`).join(", ")}. Equity ${d.equityActual} vs modelled target ${d.equityTarget} (rule max(30%, 100 − age)).`,
    `Retirement projection at age ${d.retireAge}: ${d.projection.map((p) => `${p.rate}% → ${f(p.value)}`).join(", ")}. Required corpus ${f(d.requiredCorpus)} assuming ${d.inflation}% inflation and ${d.postRetReturn}% post-retirement return.`,
    d.scoreHistory.length > 1 ? `Score history: ${d.scoreHistory.map((p) => `${p.date} ${p.score}`).join(", ")}.` : "Score history: only one check so far — no trend yet.",
    d.netWorthHistory.length > 1 ? `Saved monthly net worth: ${d.netWorthHistory.map((p) => `${p.month} ${f(p.netWorth)}`).join(", ")}.` : "Net-worth history: fewer than two saved months — no trend yet.",
  ].join("\n");
}
