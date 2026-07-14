import { useCallback, useEffect, useState } from "react";
import { track } from "@/lib/analytics";

export type MoneyDateCadence = "weekly" | "monthly";
export interface MoneyDateState {
  cadence: MoneyDateCadence;
  lastCheckin: number | null;
  streak: number;
}

const KEY = "vybe.moneyDate";
const DEFAULT: MoneyDateState = { cadence: "monthly", lastCheckin: null, streak: 0 };

function read(): MoneyDateState {
  if (typeof window === "undefined") return DEFAULT;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT;
    return { ...DEFAULT, ...(JSON.parse(raw) as Partial<MoneyDateState>) };
  } catch {
    return DEFAULT;
  }
}

function write(s: MoneyDateState) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* ignore */ }
}

export function useMoneyDate() {
  const [state, setState] = useState<MoneyDateState>(DEFAULT);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(read());
    setHydrated(true);
  }, []);

  const setCadence = useCallback((cadence: MoneyDateCadence) => {
    setState((s) => {
      const next = { ...s, cadence };
      write(next);
      return next;
    });
  }, []);

  const checkin = useCallback(() => {
    setState((s) => {
      const now = Date.now();
      const window = s.cadence === "weekly" ? 21 : 60; // days — grace before streak resets
      const gap = s.lastCheckin ? (now - s.lastCheckin) / 86_400_000 : Infinity;
      const streak = gap <= window ? s.streak + 1 : 1;
      const next = { ...s, lastCheckin: now, streak };
      write(next);
      track("money_date_checkin", { cadence: s.cadence });
      return next;
    });
  }, []);

  return { state, hydrated, setCadence, checkin };
}
