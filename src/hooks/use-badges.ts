import { useCallback, useEffect, useState } from "react";
import { track } from "@/lib/analytics";

export type BadgeId =
  | "first-score"      // hero snapshot filled
  | "planner-opened"   // opened any chapter/planner
  | "plan-built"       // completed 3-step plan builder
  | "calculator-explorer" // used ≥3 calculators
  | "money-date"       // did first check-in
  | "week-streak";     // 2+ check-ins in cadence

export interface BadgeMeta {
  id: BadgeId;
  label: string;
  hint: string;
  emoji: string;
}

export const BADGES: BadgeMeta[] = [
  { id: "first-score",         label: "First Score",         hint: "You saw your Vybe Score.",           emoji: "✦" },
  { id: "planner-opened",      label: "Chapter Reader",      hint: "Opened a chapter.",                  emoji: "❋" },
  { id: "plan-built",          label: "Plan Builder",        hint: "Finished the 3-step plan.",          emoji: "◈" },
  { id: "calculator-explorer", label: "Calculator Explorer", hint: "Tried 3+ calculators.",              emoji: "❖" },
  { id: "money-date",          label: "Money Date",          hint: "First quiet check-in.",              emoji: "☾" },
  { id: "week-streak",         label: "Steady",              hint: "Two check-ins on cadence.",          emoji: "✿" },
];

const KEY = "vybe.badges";
const CALCS_KEY = "vybe.calcVisits";

interface BadgeState {
  earned: BadgeId[];
  lastAwarded: BadgeId | null;
  lastAwardedAt: number | null;
}
const DEFAULT: BadgeState = { earned: [], lastAwarded: null, lastAwardedAt: null };

function read(): BadgeState {
  if (typeof window === "undefined") return DEFAULT;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT;
    return { ...DEFAULT, ...(JSON.parse(raw) as Partial<BadgeState>) };
  } catch { return DEFAULT; }
}
function write(s: BadgeState) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* ignore */ }
}

export function useBadges() {
  const [state, setState] = useState<BadgeState>(DEFAULT);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => { setState(read()); setHydrated(true); }, []);

  const award = useCallback((id: BadgeId) => {
    setState((s) => {
      if (s.earned.includes(id)) return s;
      const next: BadgeState = {
        earned: [...s.earned, id],
        lastAwarded: id,
        lastAwardedAt: Date.now(),
      };
      write(next);
      track("badge_awarded", { id });
      // Broadcast for toast listeners
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("vybe:badge", { detail: { id } }));
      }
      return next;
    });
  }, []);

  return { state, hydrated, award, all: BADGES };
}

/** Record a calculator visit; award explorer badge at threshold. */
export function recordCalculatorVisit(path: string) {
  if (typeof window === "undefined") return;
  try {
    const raw = localStorage.getItem(CALCS_KEY);
    const set = new Set<string>(raw ? (JSON.parse(raw) as string[]) : []);
    if (set.has(path)) return;
    set.add(path);
    localStorage.setItem(CALCS_KEY, JSON.stringify([...set]));
    if (set.size >= 3) {
      const raw2 = localStorage.getItem(KEY);
      const s: BadgeState = raw2 ? { ...DEFAULT, ...(JSON.parse(raw2) as Partial<BadgeState>) } : DEFAULT;
      if (!s.earned.includes("calculator-explorer")) {
        const next: BadgeState = {
          earned: [...s.earned, "calculator-explorer"],
          lastAwarded: "calculator-explorer",
          lastAwardedAt: Date.now(),
        };
        localStorage.setItem(KEY, JSON.stringify(next));
        window.dispatchEvent(new CustomEvent("vybe:badge", { detail: { id: "calculator-explorer" } }));
        track("badge_awarded", { id: "calculator-explorer" });
      }
    }
  } catch { /* ignore */ }
}

/** Fire-and-forget award helper for non-hook contexts. */
export function awardBadge(id: BadgeId) {
  if (typeof window === "undefined") return;
  try {
    const raw = localStorage.getItem(KEY);
    const s: BadgeState = raw ? { ...DEFAULT, ...(JSON.parse(raw) as Partial<BadgeState>) } : DEFAULT;
    if (s.earned.includes(id)) return;
    const next: BadgeState = {
      earned: [...s.earned, id],
      lastAwarded: id,
      lastAwardedAt: Date.now(),
    };
    localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent("vybe:badge", { detail: { id } }));
    track("badge_awarded", { id });
  } catch { /* ignore */ }
}
