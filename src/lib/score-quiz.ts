/**
 * The 60-second Vybe Score.
 *
 * Four inputs only: age, monthly take-home, monthly savings, monthly EMI.
 * This is a deliberately separate, self-contained model from the full planner
 * score in src/planner/insights.ts — it exists so a stranger can get a number
 * without entering assets, goals or anything identifying.
 *
 * Education only. Not investment advice.
 */

export interface QuizInput {
  age: number;
  takeHome: number; // ₹ per month, in hand
  savings: number; // ₹ per month actually set aside
  emi: number; // ₹ per month across all loans
}

export type BandId = "fragile" | "building" | "ontrack" | "secure";

export interface Band {
  id: BandId;
  label: string;
  /** CSS custom property name for the band colour. */
  cssVar: string;
  tailwind: string;
  blurb: string;
}

export const BANDS: Record<BandId, Band> = {
  fragile: {
    id: "fragile",
    label: "Finding your feet",
    cssVar: "--clay",
    tailwind: "text-clay",
    blurb: "One bad month would hurt right now. That's fixable, and it's the fastest win you have.",
  },
  building: {
    id: "building",
    label: "Building",
    cssVar: "--amber",
    tailwind: "text-amber",
    blurb: "The habit is forming. Small, boring consistency is what moves this next.",
  },
  ontrack: {
    id: "ontrack",
    label: "On track",
    cssVar: "--jade",
    tailwind: "text-jade",
    blurb: "You're doing the hard part already. Now it's about direction, not effort.",
  },
  secure: {
    id: "secure",
    label: "Comfortable",
    cssVar: "--jade",
    tailwind: "text-jade",
    blurb: "Money is no longer the thing keeping you up at night. Protect that.",
  },
};


export function bandFor(score: number): Band {
  if (score >= 80) return BANDS.secure;
  if (score >= 60) return BANDS.ontrack;
  if (score >= 40) return BANDS.building;
  return BANDS.fragile;
}

export interface Pillar {
  id: string;
  label: string;
  /** 0-100 */
  value: number;
  /** One concrete thing to do, phrased in plain language. */
  step: string;
  good: string;
}

export interface QuizResult {
  score: number;
  band: Band;
  pillars: Pillar[];
  strongest: Pillar;
  weakest: Pillar;
  savingsRate: number;
  emiRate: number;
  leftOver: number;
}

const clamp = (n: number, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, n));

/** Age-appropriate savings-rate target. Gentle at 22, firmer at 45. */
export function paceTarget(age: number): number {
  if (age < 25) return 0.1;
  if (age < 30) return 0.15;
  if (age < 35) return 0.2;
  if (age < 40) return 0.25;
  if (age < 50) return 0.3;
  return 0.35;
}

export function computeQuizScore(input: QuizInput): QuizResult {
  const age = clamp(input.age || 30, 16, 80);
  const income = Math.max(0, input.takeHome);
  const savings = Math.max(0, Math.min(input.savings, income));
  const emi = Math.max(0, Math.min(input.emi, income));

  const savingsRate = income > 0 ? savings / income : 0;
  const emiRate = income > 0 ? emi / income : 0;
  const leftOver = Math.max(0, income - savings - emi);

  // Pillar 1 — how much of your pay you keep. 30%+ is full marks.
  const pSaving = clamp((savingsRate / 0.3) * 100);
  // Pillar 2 — how much is already spoken for by loans. 0% best, 40%+ heavy.
  const pDebt = clamp(100 - (emiRate / 0.4) * 100);
  // Pillar 3 — breathing room after savings and EMI.
  const pRoom = clamp(income > 0 ? (leftOver / income / 0.35) * 100 : 0);
  // Pillar 4 — are you saving at a rate that suits your age.
  const pPace = clamp((savingsRate / paceTarget(age)) * 100);

  const pillars: Pillar[] = [
    {
      id: "saving",
      label: "How much you keep",
      value: Math.round(pSaving),
      step: `Move ₹${Math.max(1000, Math.round((income * 0.05) / 500) * 500).toLocaleString("en-IN")} more out of your account on payday, before you can spend it.`,
      good: "You keep a healthy slice of every rupee you earn.",
    },
    {
      id: "debt",
      label: "How much you owe",
      value: Math.round(pDebt),
      step: "Pick your highest-interest loan and pay one extra instalment this year. Nothing else.",
      good: "Your loans take a small, manageable bite each month.",
    },
    {
      id: "room",
      label: "Money left over",
      value: Math.round(pRoom),
      step: "Give the leftover a name — an emergency buffer — instead of letting it drift.",
      good: "You have real breathing room in a normal month.",
    },
    {
      id: "pace",
      label: "Pace for your age",
      value: Math.round(pPace),
      step: `At ${age}, saving about ${Math.round(paceTarget(age) * 100)}% of your take-home keeps you comfortably on pace.`,
      good: "You're saving at a pace that suits where you are in life.",
    },
  ];

  const score = Math.round(pSaving * 0.35 + pDebt * 0.25 + pRoom * 0.15 + pPace * 0.25);

  const sorted = [...pillars].sort((a, b) => b.value - a.value);

  return {
    score: income > 0 ? clamp(score) : 0,
    band: bandFor(score),
    pillars,
    strongest: sorted[0]!,
    weakest: sorted[sorted.length - 1]!,
    savingsRate,
    emiRate,
    leftOver,
  };
}

/* ------------------------------------------------------------------ */
/* Age bands + percentile                                              */
/* ------------------------------------------------------------------ */

export const AGE_BANDS = [
  "18-24",
  "25-29",
  "30-34",
  "35-39",
  "40-44",
  "45-49",
  "50-59",
  "60+",
] as const;
export type AgeBand = (typeof AGE_BANDS)[number];

export function ageBandFor(age: number): AgeBand {
  if (age < 25) return "18-24";
  if (age < 30) return "25-29";
  if (age < 35) return "30-34";
  if (age < 40) return "35-39";
  if (age < 45) return "40-44";
  if (age < 50) return "45-49";
  if (age < 60) return "50-59";
  return "60+";
}

/**
 * Fallback distribution, used until enough anonymous scores exist for a live
 * comparison. Derived from published national savings-rate and household-debt
 * ranges, then mapped onto this score model. It is a modelled benchmark, not
 * observed users — the UI must label it as such.
 */
const BENCHMARK_MEAN: Record<AgeBand, number> = {
  "18-24": 38,
  "25-29": 44,
  "30-34": 48,
  "35-39": 51,
  "40-44": 54,
  "45-49": 56,
  "50-59": 58,
  "60+": 55,
};
const BENCHMARK_SD = 18;

/** Normal CDF, good to ~1e-7. */
function phi(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989422804014327 * Math.exp((-z * z) / 2);
  const p =
    d * t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return z > 0 ? 1 - p : p;
}

export interface Percentile {
  betterThan: number; // 0-100
  live: boolean;
  sampleSize: number;
}

export function benchmarkPercentile(score: number, band: AgeBand): Percentile {
  const z = (score - BENCHMARK_MEAN[band]) / BENCHMARK_SD;
  return { betterThan: Math.round(Math.max(1, Math.min(99, phi(z) * 100))), live: false, sampleSize: 0 };
}

/** Live comparisons only kick in once the sample is big enough to mean anything. */
export const LIVE_PERCENTILE_MIN_SAMPLE = 200;

/* ------------------------------------------------------------------ */
/* The debt-first path                                                 */
/* ------------------------------------------------------------------ */

/**
 * The seven benchmarks quietly assume you can save 30% of your pay. Most of the
 * country cannot, because a large slice of it leaves as EMI before anything
 * else does. For those people the savings-rate lecture is noise — the honest
 * first move is the debt, and the win has to be small enough to actually happen.
 *
 * Nobody should ever see a low score with no route out.
 */
export interface DebtFirstPlan {
  headline: string;
  why: string;
  /** The one achievable move, sized to their actual numbers. */
  firstStep: string;
  /** What that move is worth, stated without over-claiming. */
  payoff: string;
  /** The small win to celebrate on the next monthly re-check. */
  nextWin: string;
}

/** True when loans dominate the month and saving is realistically squeezed. */
export function isDebtFirst(r: QuizResult): boolean {
  return r.emiRate >= 0.35 || (r.emiRate >= 0.25 && r.savingsRate < 0.1);
}

export function debtFirstPlan(r: QuizResult, income: number): DebtFirstPlan {
  const emiPct = Math.round(r.emiRate * 100);
  // A round, genuinely payable extra amount — 2% of take-home, floored at ₹500.
  const nudge = Math.max(500, Math.round((income * 0.02) / 500) * 500);

  return {
    headline: "Start with the loans, not the savings",
    why: `About ${emiPct}% of your take-home leaves as loan repayments before you get a say in it. Until that number comes down, a savings target is just something else to feel bad about.`,
    firstStep: `This month, pay ₹${nudge.toLocaleString("en-IN")} extra towards your highest-interest loan. Not every loan. One loan, one extra amount.`,
    payoff:
      "Extra payments land entirely on the principal, so the interest you would have paid on that slice simply never happens. On a high-rate personal or card loan, that is the highest guaranteed return available to you.",
    nextWin:
      "Come back on the 1st and re-check. If the loan shrank at all, the score moves. That movement is the point — not the number itself.",
  };
}
