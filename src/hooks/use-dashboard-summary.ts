import { useMemo } from "react";
import { usePlanner } from "@/planner/store";
import { useScoreHistory } from "@/hooks/use-score-history";
import { useMonthlySnapshots } from "@/hooks/use-monthly-snapshots";
import { buildDashboardSummary } from "@/lib/dashboard-summary";

export function useDashboardSummary() {
  const s = usePlanner();
  const { history } = useScoreHistory();
  const { snapshots } = useMonthlySnapshots();
  return useMemo(() => buildDashboardSummary(s, history.points, snapshots), [s, history.points, snapshots]);
}
