import type { SubScore, VybeScore } from "@/planner/insights";

export type NextMove = {
  key: string;
  label: string;
  to: string;
  hash?: string;
};

const NEXT_MOVES: Record<string, Omit<NextMove, "key">> = {
  savings: { label: "Trim one fixed expense to lift your savings rate", to: "/plan", hash: "chapter-3" },
  emergency: { label: "Build more runway", to: "/budget-planner" },
  equity: { label: "Review your investment mix", to: "/plan", hash: "chapter-4" },
  retirement: { label: "Check your path to financial freedom", to: "/fire-calculator" },
  insurance: { label: "Review your life-cover gap", to: "/playbooks" },
  sip: { label: "Check whether your SIP fits your savings", to: "/sip-calculator" },
  debt: { label: "Make room by reducing debt", to: "/plan", hash: "chapter-3" },
};

export function nextMoveForSubScore(subScore?: SubScore): NextMove {
  const key = subScore?.key ?? "savings";
  return { key, ...(NEXT_MOVES[key] ?? NEXT_MOVES.savings) };
}

export function nextMoveForKey(key?: string): NextMove {
  const normalized = key === "saving" || key === "pace" ? "savings" : key === "room" ? "emergency" : key;
  const resolved = normalized ?? "savings";
  return { key: resolved, ...(NEXT_MOVES[resolved] ?? NEXT_MOVES.savings) };
}

export function nextMoveForScore(score: VybeScore): NextMove {
  const weakest = [...score.subs].sort((a, b) => a.score - b.score)[0];
  return nextMoveForKey(weakest?.key);
}