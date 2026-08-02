import { useCallback, useEffect, useState } from "react";

/**
 * "Doors" — who is using this. Sets labels, sensible defaults and tone so the
 * whole site stops sounding like it only speaks to salaried tech workers.
 * Persisted locally and read by the planner.
 */

export type DoorId = "starting" | "household" | "together";

export interface DoorPreset {
  id: DoorId;
  title: string;
  sub: string;
  /** Plain-language label for the pay input. */
  incomeLabel: string;
  savingsLabel: string;
  emiLabel: string;
  defaults: { takeHome: number; savings: number; emi: number };
  tone: string;
}

export const DOORS: Record<DoorId, DoorPreset> = {
  starting: {
    id: "starting",
    title: "I'm just starting out",
    sub: "First job, small amounts, no jargon.",
    incomeLabel: "What lands in your account each month",
    savingsLabel: "What you manage to set aside",
    emiLabel: "Loan repayments (education loan, phone EMI…)",
    defaults: { takeHome: 35000, savings: 4000, emi: 0 },
    tone: "Small amounts count. Starting at all is most of the work.",
  },
  household: {
    id: "household",
    title: "I run the household",
    sub: "One earner, a real household budget, no salary-slip assumptions.",
    incomeLabel: "Money coming into the household each month",
    savingsLabel: "What's put away each month",
    emiLabel: "Loan repayments (home, gold, vehicle…)",
    defaults: { takeHome: 60000, savings: 8000, emi: 12000 },
    tone: "Running a household is money management. This just puts a number on it.",
  },
  together: {
    id: "together",
    title: "We're planning together",
    sub: "Two incomes, shared goals, one number.",
    incomeLabel: "Both take-home pays, added together",
    savingsLabel: "What the two of you save each month",
    emiLabel: "All loan repayments between you",
    defaults: { takeHome: 180000, savings: 45000, emi: 35000 },
    tone: "One score for the two of you. Invite your partner so you're reading the same page.",
  },
};

const KEY = "vybe.door.v1";

export function useDoor() {
  const [door, setDoorState] = useState<DoorId | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const v = localStorage.getItem(KEY) as DoorId | null;
      if (v && v in DOORS) setDoorState(v);
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  const setDoor = useCallback((id: DoorId | null) => {
    setDoorState(id);
    try {
      if (id) localStorage.setItem(KEY, id);
      else localStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("vybe:door", { detail: id }));
    }
  }, []);

  return { door, preset: door ? DOORS[door] : null, hydrated, setDoor };
}
