import { useCallback, useEffect, useState } from "react";

import { listPlannerCards, type ListPlannerCardsOutput } from "@/lib/api.gen";

export type PlannerCard = ListPlannerCardsOutput["cards"][number];
type State = { status: "loading" | "ready" | "failed"; cards: readonly PlannerCard[] };

let memo: readonly PlannerCard[] | null = null;

/** The planner's card list, read once and kept while the app is open. */
export function useCatalogue(): State & { retry: () => void } {
  const [state, setState] = useState<State>(memo ? { status: "ready", cards: memo } : { status: "loading", cards: [] });
  const load = useCallback(() => {
    setState({ status: "loading", cards: [] });
    listPlannerCards()
      .then((out) => {
        memo = out.cards;
        setState({ status: "ready", cards: out.cards });
      })
      .catch(() => setState({ status: "failed", cards: [] }));
  }, []);
  useEffect(() => {
    if (!memo) load();
  }, [load]);
  return { ...state, retry: load };
}

const rupees = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
export function formatRupees(n: number): string {
  return "₹" + rupees.format(n);
}
export function feeLine(card: PlannerCard): string {
  return card.yearlyFeeRupees > 0 ? `${formatRupees(card.yearlyFeeRupees)} a year + GST` : "No yearly fee";
}
