import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { computeVybeScore } from "@/planner/insights";
import { monthlySavings, netWorth, totalAssets, totalMonthlySip, type PlannerState } from "@/planner/store";
import { monthKey } from "@/hooks/use-score-history";

export type MonthlySnapshot = {
  month: string;
  createdAt: number;
  score: number;
  totalAssets: number;
  liabilities: number;
  monthlyIncome: number;
  monthlyLivingCosts: number;
  monthlyEmis: number;
  monthlySips: number;
};

const KEY = "vybe.monthlySnapshots.v1";

function readLocal(): MonthlySnapshot[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(KEY) ?? "[]") as MonthlySnapshot[]; } catch { return []; }
}
function writeLocal(rows: MonthlySnapshot[]) {
  try { localStorage.setItem(KEY, JSON.stringify(rows.slice(-36))); } catch { /* local history is best effort */ }
}
function merge(a: MonthlySnapshot[], b: MonthlySnapshot[]) {
  const byMonth = new Map<string, MonthlySnapshot>();
  for (const row of [...a, ...b]) {
    const previous = byMonth.get(row.month);
    if (!previous || row.createdAt >= previous.createdAt) byMonth.set(row.month, row);
  }
  return [...byMonth.values()].sort((x, y) => x.month.localeCompare(y.month)).slice(-36);
}

export function snapshotFromPlanner(s: PlannerState, monthlyEmis = 0): MonthlySnapshot {
  const expense = Math.max(0, s.monthlyExpense);
  const emis = Math.max(0, Math.min(expense, monthlyEmis));
  return {
    month: monthKey(), createdAt: Date.now(), score: computeVybeScore(s).overall,
    totalAssets: totalAssets(s), liabilities: s.liabilities, monthlyIncome: s.monthlyIncome,
    monthlyLivingCosts: Math.max(0, expense - emis), monthlyEmis: emis, monthlySips: totalMonthlySip(s),
  };
}

export function useMonthlySnapshots() {
  const [snapshots, setSnapshots] = useState<MonthlySnapshot[]>([]);
  useEffect(() => {
    let cancelled = false;
    const local = readLocal();
    setSnapshots(local);
    void (async () => {
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user || cancelled) return;
      const { data } = await supabase.from("monthly_financial_snapshots").select("month, score, total_assets, liabilities, monthly_income, monthly_living_costs, monthly_emis, monthly_sips, created_at").order("month", { ascending: true });
      if (!data || cancelled) return;
      const remote = data.map((r) => ({ month: r.month, score: r.score, totalAssets: Number(r.total_assets), liabilities: Number(r.liabilities), monthlyIncome: Number(r.monthly_income), monthlyLivingCosts: Number(r.monthly_living_costs), monthlyEmis: Number(r.monthly_emis), monthlySips: Number(r.monthly_sips), createdAt: new Date(r.created_at).getTime() }));
      const next = merge(local, remote); writeLocal(next); setSnapshots(next);
    })();
    return () => { cancelled = true; };
  }, []);
  const recordSnapshot = useCallback(async (snapshot: MonthlySnapshot) => {
    setSnapshots((rows) => { const next = merge(rows, [snapshot]); writeLocal(next); return next; });
    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) return;
    await supabase.from("monthly_financial_snapshots").upsert({ user_id: auth.user.id, month: snapshot.month, score: snapshot.score, total_assets: snapshot.totalAssets, liabilities: snapshot.liabilities, monthly_income: snapshot.monthlyIncome, monthly_living_costs: snapshot.monthlyLivingCosts, monthly_emis: snapshot.monthlyEmis, monthly_sips: snapshot.monthlySips }, { onConflict: "user_id,month" });
  }, []);
  return { snapshots, recordSnapshot, currentNetWorth: (s: PlannerState) => netWorth(s), currentSavings: (s: PlannerState) => monthlySavings(s) };
}
