/**
 * Vybe Score + benchmark helpers.
 * Reads from the shared planner store and produces 0–100 sub-scores
 * and human-readable ratings that every module can render.
 */
import type { PlannerState } from "./store";
import { totalAssets, totalMonthlySip, monthlySavings, netWorth } from "./store";
import { corpusAtAge, corpusNeeded } from "./math";

export type Rating = "excellent" | "good" | "okay" | "weak" | "critical";

export const FULL_SCORE_WEIGHTS = {
  savings: 0.18,
  sip: 0.15,
  emergency: 0.15,
  debt: 0.12,
  retirement: 0.2,
  equity: 0.1,
  insurance: 0.1,
} as const;

export const FULL_SCORE_TARGETS = {
  savings: "≥ 30%",
  sip: "≥ 25%",
  emergency: "6 months",
  debt: "< 100% of annual income",
  retirement: "100% covered",
  equity: "max(30%, 100 − age)",
  insurance: "10× annual income",
} as const;

export const FULL_SCORE_BANDS = [
  { min: 0, max: 40, id: "fragile", label: "Fragile", line: "Your first priority is more breathing room." },
  { min: 41, max: 65, id: "building", label: "Building", line: "Your foundations are forming; one clear next move matters most." },
  { min: 66, max: 85, id: "ontrack", label: "On track", line: "The foundations are working; now strengthen the weakest gap." },
  { min: 86, max: 100, id: "secure", label: "Secure", line: "Your plan is broadly resilient; keep checking the assumptions." },
] as const;

export function fullScoreBand(score: number) {
  return FULL_SCORE_BANDS.find((band) => score >= band.min && score <= band.max) ?? FULL_SCORE_BANDS[0];
}

const RATING_TONE: Record<Rating, string> = {
  excellent: "text-sage",
  good: "text-sage",
  okay: "text-[#7d5410]", // MS10: butter is a fill colour; as text on white it was 1.26:1
  weak: "text-terracotta",
  critical: "text-terracotta",
};
const RATING_BG: Record<Rating, string> = {
  excellent: "bg-sage/15 text-sage ring-sage/30",
  good: "bg-sage/10 text-sage ring-sage/20",
  okay: "bg-butter/25 text-ink ring-butter/40",
  weak: "bg-terracotta/15 text-terracotta ring-terracotta/25",
  critical: "bg-terracotta/25 text-terracotta ring-terracotta/40",
};
const RATING_LABEL: Record<Rating, string> = {
  excellent: "Excellent",
  good: "Good",
  okay: "Okay",
  weak: "Needs work",
  critical: "Critical",
};

export function ratingTone(r: Rating) {
  return RATING_TONE[r];
}
export function ratingBg(r: Rating) {
  return RATING_BG[r];
}
export function ratingLabel(r: Rating) {
  return RATING_LABEL[r];
}

/** Map a 0–100 score to a rating band. */
export function scoreToRating(score: number): Rating {
  if (score >= 85) return "excellent";
  if (score >= 70) return "good";
  if (score >= 50) return "okay";
  if (score >= 30) return "weak";
  return "critical";
}

/** Clamp helper. */
const clamp = (n: number, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, n));

/* ─────────────────────── Sub-metrics ─────────────────────── */

export type SubScore = {
  key: string;
  label: string;
  emoji: string;
  score: number; // 0–100
  actual: string; // e.g. "23%"
  benchmark: string; // e.g. "≥ 20%"
  rating: Rating;
  note: string;
};

/** Savings rate — % of income saved each month. Benchmark: 20% good, 30% great. */
export function savingsRate(s: PlannerState): SubScore {
  const pct = s.monthlyIncome > 0 ? (monthlySavings(s) / s.monthlyIncome) * 100 : 0;
  const score = clamp((pct / 30) * 100);
  const rating = scoreToRating(score);
  return {
    key: "savings",
    label: "Savings rate",
    emoji: "🐷",
    score,
    actual: `${pct.toFixed(0)}%`,
    benchmark: "≥ 30%",
    rating,
    note:
      pct >= 30
        ? "You have reached the modelled savings target. Keep it steady."
        : pct >= 20
          ? "Solid. Push toward 30% to compound faster."
          : "Trim one fixed expense this month to lift this.",
  };
}

/** SIP-to-income — how much of income is being invested monthly. Benchmark: 25%. */
export function sipRate(s: PlannerState): SubScore {
  const pct = s.monthlyIncome > 0 ? (totalMonthlySip(s) / s.monthlyIncome) * 100 : 0;
  const score = clamp((pct / 25) * 100);
  return {
    key: "sip",
    label: "SIP rate",
    emoji: "📈",
    score,
    actual: `${pct.toFixed(0)}%`,
    benchmark: "≥ 25%",
    rating: scoreToRating(score),
    note:
      pct >= 25
        ? "Investing muscle is strong."
        : "Route more of your savings into SIPs.",
  };
}

/** Emergency fund — months of expense covered by cash/FD. Benchmark: 6 months. */
export function emergencyFund(s: PlannerState): SubScore {
  const cash = s.assets.find((a) => a.id === "cash")?.value ?? 0;
  const months = s.monthlyExpense > 0 ? cash / s.monthlyExpense : 0;
  const score = clamp((months / 6) * 100);
  return {
    key: "emergency",
    label: "Emergency fund",
    emoji: "🛟",
    score,
    actual: `${months.toFixed(1)} mo`,
    benchmark: "6 months",
    rating: scoreToRating(score),
    note:
      months >= 6
        ? "You can weather a job loss."
        : months >= 3
          ? "Halfway there — target 6 months."
          : "Prioritise this before any new SIP.",
  };
}

/** Debt load — liabilities as % of net worth or annual income. Lower is better. */
export function debtLoad(s: PlannerState): SubScore {
  const annual = s.monthlyIncome * 12;
  const ratio = annual > 0 ? (s.liabilities / annual) * 100 : s.liabilities > 0 ? 200 : 0;
  // 0% debt → 100 score; ≥ 200% of annual income → 0
  const score = clamp(100 - ratio / 2);
  return {
    key: "debt",
    label: "Debt load",
    emoji: "⛓️",
    score,
    actual: `${ratio.toFixed(0)}% of income`,
    benchmark: "< 100%",
    rating: scoreToRating(score),
    note:
      ratio === 0
        ? "Debt-free. Beautiful."
        : ratio < 100
          ? "Manageable. Keep prepaying."
          : "High leverage — prioritise pay-down.",
  };
}

/** Retirement readiness — projected corpus vs required. Benchmark: 100% covered. */
export function retirementReadiness(s: PlannerState): SubScore {
  const need = corpusNeeded(
    s.monthlyExpense,
    s.age,
    s.retireAge,
    s.lifeExpectancy,
    s.inflation,
    s.postRetReturn,
  );
  const blended =
    (s.assets.reduce((a, x) => a + x.value * x.expectedReturn, 0) /
      Math.max(1, totalAssets(s))) || 12;
  const proj = corpusAtAge(
    totalAssets(s),
    totalMonthlySip(s),
    s.sipStepup,
    blended,
    Math.max(0, s.retireAge - s.age),
  );
  const cov = need > 0 ? (proj / need) * 100 : 0;
  const score = clamp(cov);
  return {
    key: "retirement",
    label: "Retirement readiness",
    emoji: "🏖️",
    score,
    actual: `${cov.toFixed(0)}% covered`,
    benchmark: "100%",
    rating: scoreToRating(score),
    note:
      cov >= 100
        ? "On track to retire on your terms."
        : cov >= 60
          ? "Close — step up SIPs by 10%."
          : "Big gap. Increase SIP or delay retire age.",
  };
}

/** Equity allocation — vs a simple age-based rule (100 − age)% in equity. */
export function equityAllocation(s: PlannerState): SubScore {
  const total = totalAssets(s);
  const eq = s.assets
    .filter((a) => a.id === "eq-in" || a.id === "eq-gl")
    .reduce((a, x) => a + x.value, 0);
  const actual = total > 0 ? (eq / total) * 100 : 0;
  const target = Math.max(30, 100 - s.age);
  const delta = Math.abs(actual - target);
  const score = clamp(100 - delta * 2);
  return {
    key: "equity",
    label: "Equity mix",
    emoji: "⚖️",
    score,
    actual: `${actual.toFixed(0)}%`,
    benchmark: `${target}%`,
    rating: scoreToRating(score),
    note:
      delta <= 10
        ? "Allocation matches your age profile."
        : actual < target
          ? "Under-invested in equity for your age."
          : "Consider trimming equity risk.",
  };
}

/** Insurance cover — term cover as multiple of annual income. Benchmark: 10x. */
export function insuranceCoverage(s: PlannerState): SubScore {
  const term = s.documents
    .filter((d) => d.kind.toLowerCase().includes("insurance"))
    .reduce((a, d) => {
      const m = /(\d+)\s*cr/i.exec(d.notes);
      return a + (m ? Number(m[1]) * 10000000 : 0);
    }, 0);
  const annual = s.monthlyIncome * 12;
  const mult = annual > 0 ? term / annual : 0;
  const score = clamp((mult / 10) * 100);
  return {
    key: "insurance",
    label: "Life cover",
    emoji: "🛡️",
    score,
    actual: `${mult.toFixed(1)}× income`,
    benchmark: "10×",
    rating: scoreToRating(score),
    note:
      mult >= 10
        ? "Family well protected."
        : mult >= 5
          ? "Cover is there, but bump to 10× income."
          : "Add a pure term plan asap.",
  };
}

/* ─────────────────────── Aggregate score ─────────────────────── */

export type VybeScore = {
  overall: number; // 0–100
  rating: Rating;
  subs: SubScore[];
  netWorth: number;
};

export function computeVybeScore(s: PlannerState): VybeScore {
  const subs: SubScore[] = [
    savingsRate(s),
    sipRate(s),
    emergencyFund(s),
    debtLoad(s),
    retirementReadiness(s),
    equityAllocation(s),
    insuranceCoverage(s),
  ];
  const overall = subs.reduce((a, x) => a + x.score * (FULL_SCORE_WEIGHTS[x.key as keyof typeof FULL_SCORE_WEIGHTS] ?? 0), 0);
  return {
    // Always a whole number — a fractional score is never shown to anyone.
    overall: Math.round(clamp(overall)),
    rating: scoreToRating(overall),
    subs: subs.map((x) => ({ ...x, score: Math.round(clamp(x.score)) })),
    netWorth: netWorth(s),
  };
}
