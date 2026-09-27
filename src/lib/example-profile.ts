import { computeQuizScore, type QuizInput } from "@/lib/score-quiz";
import { computeVybeScore, fullScoreBand } from "@/planner/insights";
import { corpusAtAge, emi, lumpFV, sipFV } from "@/planner/math";
import type { AssetClass, PlannerState } from "@/planner/store";
import { nextMoveForKey } from "@/lib/next-move";

export const EXAMPLE_PROFILE = {
  age: 30,
  takeHomePay: 150_000,
  monthlyLivingExpenses: 53_000,
  loan: {
    principal: 1_200_000,
    annualRate: 9,
    remainingYears: 3,
  },
  monthlySip: 25_000,
  cashAndFd: 300_000,
  investments: {
    indianEquity: 2_550_000,
    globalEquity: 850_000,
    debtAndBonds: 1_760_000,
    gold: 0,
    realEstateAndReits: 0,
    crypto: 0,
  },
  liabilities: 1_200_000,
  lifeCover: 20_000_000,
  expectedReturn: 12,
  inflation: 6,
  retireAge: 55,
  lifeExpectancy: 85,
  postRetirementReturn: 8,
  sipStepUp: 0,
} as const;

export const EXAMPLE_MONTHLY_EMIS = emi(
  EXAMPLE_PROFILE.loan.principal,
  EXAMPLE_PROFILE.loan.annualRate,
  EXAMPLE_PROFILE.loan.remainingYears,
);

export const EXAMPLE_MONTHLY_EXPENSES =
  EXAMPLE_PROFILE.monthlyLivingExpenses + EXAMPLE_MONTHLY_EMIS;
export const EXAMPLE_MONTHLY_SAVINGS =
  EXAMPLE_PROFILE.takeHomePay - EXAMPLE_MONTHLY_EXPENSES;
export const EXAMPLE_SAVED_NOT_INVESTED =
  EXAMPLE_PROFILE.takeHomePay -
  EXAMPLE_PROFILE.monthlyLivingExpenses -
  EXAMPLE_MONTHLY_EMIS -
  EXAMPLE_PROFILE.monthlySip;

export const EXAMPLE_QUIZ_INPUT: QuizInput = {
  age: EXAMPLE_PROFILE.age,
  takeHome: EXAMPLE_PROFILE.takeHomePay,
  savings: EXAMPLE_MONTHLY_SAVINGS,
  emi: EXAMPLE_MONTHLY_EMIS,
};

export const EXAMPLE_ASSETS: AssetClass[] = [
  { id: "eq-in", label: "Equity — India", emoji: "", color: "", value: EXAMPLE_PROFILE.investments.indianEquity, monthlySip: 18_750, expectedReturn: 12 },
  { id: "eq-gl", label: "Equity — Global", emoji: "", color: "", value: EXAMPLE_PROFILE.investments.globalEquity, monthlySip: 6_250, expectedReturn: 12 },
  { id: "debt", label: "Debt / Bonds", emoji: "", color: "", value: EXAMPLE_PROFILE.investments.debtAndBonds, monthlySip: 0, expectedReturn: 7 },
  { id: "gold", label: "Gold", emoji: "", color: "", value: EXAMPLE_PROFILE.investments.gold, monthlySip: 0, expectedReturn: 8 },
  { id: "reit", label: "Real Estate / REITs", emoji: "", color: "", value: EXAMPLE_PROFILE.investments.realEstateAndReits, monthlySip: 0, expectedReturn: 8 },
  { id: "cash", label: "Cash / FD", emoji: "", color: "", value: EXAMPLE_PROFILE.cashAndFd, monthlySip: 0, expectedReturn: 6.5 },
  { id: "crypto", label: "Crypto", emoji: "", color: "", value: EXAMPLE_PROFILE.investments.crypto, monthlySip: 0, expectedReturn: 15 },
];

export const EXAMPLE_PLANNER_STATE = {
  name: "Example",
  age: EXAMPLE_PROFILE.age,
  retireAge: EXAMPLE_PROFILE.retireAge,
  lifeExpectancy: EXAMPLE_PROFILE.lifeExpectancy,
  metro: true,
  userTouched: false,
  savedAt: null,
  monthlyIncome: EXAMPLE_PROFILE.takeHomePay,
  monthlyExpense: EXAMPLE_MONTHLY_EXPENSES,
  assets: EXAMPLE_ASSETS,
  inflation: EXAMPLE_PROFILE.inflation,
  postRetReturn: EXAMPLE_PROFILE.postRetirementReturn,
  sipStepup: EXAMPLE_PROFILE.sipStepUp,
  taxRegime: "new",
  taxFY: "2025-26",
  d80c: 0,
  d80d: 0,
  dccd1b: 0,
  dccd2: 0,
  otherIncome: 0,
  hraRent: 0,
  hraBasic: 0,
  liabilities: EXAMPLE_PROFILE.liabilities,
  goals: [],
  stocks: [],
  banks: [],
  cards: [],
  mfHoldings: [],
  xirrFlows: [],
  documents: [{ id: "example-life-cover", name: "Term insurance", kind: "Insurance", expiry: "2055-01-01", notes: "2 Cr cover" }],
  lifeEvents: [],
  mood: "calm",
  streak: 0,
  set: () => undefined,
  patch: () => undefined,
  updateAsset: () => undefined,
  addGoal: () => undefined,
  removeGoal: () => undefined,
  addStock: () => undefined,
  removeStock: () => undefined,
  addBank: () => undefined,
  removeBank: () => undefined,
  addCard: () => undefined,
  removeCard: () => undefined,
  addMF: () => undefined,
  removeMF: () => undefined,
  addXirrFlow: () => undefined,
  removeXirrFlow: () => undefined,
  addDoc: () => undefined,
  removeDoc: () => undefined,
  addLifeEvent: () => undefined,
  removeLifeEvent: () => undefined,
  resetAll: () => undefined,
  exportJson: () => "{}",
  importJson: () => false,
} satisfies PlannerState;

const quick = computeQuizScore(EXAMPLE_QUIZ_INPUT);
const full = computeVybeScore(EXAMPLE_PLANNER_STATE);
const sortedFull = [...full.subs].sort((a, b) => a.score - b.score);
const strongestFull = [...full.subs].sort((a, b) => b.score - a.score)[0];
const exampleLabel = (key?: string) => key === "savings" ? "Savings" : (full.subs.find((sub) => sub.key === key)?.label ?? "Savings");
const investmentAssets = Object.values(EXAMPLE_PROFILE.investments).reduce<number>((sum, value) => sum + value, 0);
const currentAssets = investmentAssets + EXAMPLE_PROFILE.cashAndFd;
const extraSip = 5_000;
const horizonYears = 20;
const fireMultiple = 25;

export function projectExampleAssets(years: number): number {
  return EXAMPLE_ASSETS.reduce(
    (sum, asset) => sum + lumpFV(asset.value, asset.expectedReturn, years) + sipFV(asset.monthlySip, asset.expectedReturn, years),
    0,
  );
}

export const EXAMPLE_RESULTS = {
  quick,
  full,
  band: fullScoreBand(full.overall),
  strength: exampleLabel(strongestFull?.key),
  opportunity: exampleLabel(sortedFull[0]?.key),
  nextMove: nextMoveForKey(sortedFull[0]?.key).label,
  monthlySavings: EXAMPLE_MONTHLY_SAVINGS,
  savedNotInvested: EXAMPLE_SAVED_NOT_INVESTED,
  savingsRate: EXAMPLE_MONTHLY_SAVINGS / EXAMPLE_PROFILE.takeHomePay,
  emiRate: EXAMPLE_MONTHLY_EMIS / EXAMPLE_PROFILE.takeHomePay,
  runwayMonths: EXAMPLE_PROFILE.cashAndFd / EXAMPLE_MONTHLY_EXPENSES,
  totalAssets: currentAssets,
  netWorth: currentAssets - EXAMPLE_PROFILE.liabilities,
  sip: {
    monthly: EXAMPLE_PROFILE.monthlySip,
    years: horizonYears,
    rate: EXAMPLE_PROFILE.expectedReturn,
    corpus: sipFV(EXAMPLE_PROFILE.monthlySip, EXAMPLE_PROFILE.expectedReturn, horizonYears),
    extraMonthly: extraSip,
    extraCorpus: sipFV(extraSip, EXAMPLE_PROFILE.expectedReturn, horizonYears),
  },
  ageSixty: {
    years: 60 - EXAMPLE_PROFILE.age,
    extraMonthly: extraSip,
    extraCorpus: sipFV(extraSip, EXAMPLE_PROFILE.expectedReturn, 60 - EXAMPLE_PROFILE.age),
  },
  fire: {
    multiple: fireMultiple,
    todayRupees: EXAMPLE_PROFILE.monthlyLivingExpenses * 12 * fireMultiple,
    yearsToRetirement: EXAMPLE_PROFILE.retireAge - EXAMPLE_PROFILE.age,
    projectedCorpus: projectExampleAssets(EXAMPLE_PROFILE.retireAge - EXAMPLE_PROFILE.age),
  },
  weakestFullDriver: sortedFull[0],
} as const;

export function formatExampleInr(value: number, decimals = 1): string {
  const abs = Math.abs(value);
  const sign = value < 0 ? "−" : "";
  if (abs >= 10_000_000) return `${sign}₹${(abs / 10_000_000).toFixed(decimals)} Cr`;
  if (abs >= 100_000) return `${sign}₹${(abs / 100_000).toFixed(decimals)} L`;
  return `${sign}₹${Math.round(abs).toLocaleString("en-IN")}`;
}
