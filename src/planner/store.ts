import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * The single shared money profile. Every planner module reads from and writes
 * to this store — that's how the calculators "talk to each other".
 */

export type AssetClass = {
  id: string;
  label: string;
  emoji: string;
  color: string; // hex for charts
  value: number; // current corpus in this asset class
  monthlySip: number; // ongoing SIP into this class
  expectedReturn: number; // % p.a.
};

export type Goal = {
  id: string;
  name: string;
  targetToday: number; // ₹ in today's terms
  years: number;
  inflation: number;
  currentSaved: number;
};

export type Stock = { id: string; ticker: string; qty: number; avgCost: number; ltp: number };
export type Bank = { id: string; name: string; type: "Savings" | "FD" | "RD"; balance: number; rate: number };
export type Card = {
  id: string;
  name: string;
  network: string;
  spendYTD: number;
  waiverTarget: number;
  points: number;
  paisePerPoint: number;
  billDay: number;
};
export type Doc = { id: string; name: string; kind: string; expiry: string; notes: string };
export type LifeEvent = { id: string; when: string; label: string; cost: number };
export type MFHolding = {
  id: string;
  name: string;
  category: "Large Cap" | "Mid Cap" | "Small Cap" | "Flexi" | "Debt" | "Hybrid" | "Intl" | "ELSS";
  value: number;
  isDirect: boolean;
  extraER: number; // % extra expense ratio for regular plans
};
export type XirrFlow = { id: string; date: string; amount: number };

export interface PlannerState {
  // Identity
  name: string;
  age: number;
  retireAge: number;
  lifeExpectancy: number;
  metro: boolean;

  // Has the user actually edited anything? False until first real interaction.
  userTouched: boolean;
  savedAt: number | null;


  // Cashflow
  monthlyIncome: number;
  monthlyExpense: number;

  // Portfolio (single source of truth for asset allocation)
  assets: AssetClass[];

  // Assumptions
  inflation: number;
  postRetReturn: number;
  sipStepup: number;

  // Tax
  taxRegime: "new" | "old";
  taxFY: "2025-26" | "2026-27";
  d80c: number;
  d80d: number;
  dccd1b: number;
  dccd2: number;
  otherIncome: number;
  hraRent: number;     // monthly rent paid
  hraBasic: number;    // monthly basic salary


  // Liabilities
  liabilities: number;

  // Goals
  goals: Goal[];

  // Trackers
  stocks: Stock[];
  banks: Bank[];
  cards: Card[];
  mfHoldings: MFHolding[];
  xirrFlows: XirrFlow[];

  // Docs, life
  documents: Doc[];
  lifeEvents: LifeEvent[];

  // Mood / gamification
  mood: "calm" | "stressed" | "hyped";
  streak: number;

  // Actions
  set: <K extends keyof PlannerState>(key: K, value: PlannerState[K]) => void;
  patch: (partial: Partial<PlannerState>) => void;
  updateAsset: (id: string, patch: Partial<AssetClass>) => void;
  addGoal: (g: Goal) => void;
  removeGoal: (id: string) => void;
  addStock: (s: Stock) => void;
  removeStock: (id: string) => void;
  addBank: (b: Bank) => void;
  removeBank: (id: string) => void;
  addCard: (c: Card) => void;
  removeCard: (id: string) => void;
  addMF: (m: MFHolding) => void;
  removeMF: (id: string) => void;
  addXirrFlow: (f: XirrFlow) => void;
  removeXirrFlow: (id: string) => void;
  addDoc: (d: Doc) => void;
  removeDoc: (id: string) => void;
  addLifeEvent: (e: LifeEvent) => void;
  removeLifeEvent: (id: string) => void;
  resetAll: () => void;
  exportJson: () => string;
  importJson: (raw: string) => boolean;
}

const uid = () => Math.random().toString(36).slice(2, 10);

const DEFAULT_ASSETS: AssetClass[] = [
  { id: "eq-in", label: "Equity — India", emoji: "🇮🇳", color: "#4E7A5F", value: 350000, monthlySip: 15000, expectedReturn: 12 },
  { id: "eq-gl", label: "Equity — Global", emoji: "🌍", color: "#7FB0BE", value: 120000, monthlySip: 5000, expectedReturn: 10 },
  { id: "debt", label: "Debt / Bonds", emoji: "📜", color: "#8FBFA0", value: 200000, monthlySip: 5000, expectedReturn: 7 },
  { id: "gold", label: "Gold", emoji: "🥇", color: "#D89A5C", value: 80000, monthlySip: 2000, expectedReturn: 8 },
  { id: "reit", label: "Real Estate / REITs", emoji: "🏢", color: "#C77A5A", value: 0, monthlySip: 0, expectedReturn: 8 },
  { id: "cash", label: "Cash / FD", emoji: "🏦", color: "#B58BD9", value: 150000, monthlySip: 0, expectedReturn: 6.5 },
  { id: "crypto", label: "Crypto", emoji: "₿", color: "#E0A868", value: 0, monthlySip: 0, expectedReturn: 15 },
];

const DEFAULT_STATE = {
  name: "You",
  age: 28,
  retireAge: 55,
  lifeExpectancy: 85,
  metro: true,
  monthlyIncome: 150000,
  monthlyExpense: 65000,
  assets: DEFAULT_ASSETS,
  inflation: 6,
  postRetReturn: 8,
  sipStepup: 8,
  taxRegime: "new" as const,
  taxFY: "2025-26" as const,
  d80c: 150000,
  d80d: 25000,
  dccd1b: 50000,
  dccd2: 0,
  otherIncome: 0,
  hraRent: 0,
  hraBasic: 0,

  liabilities: 0,
  goals: [
    { id: uid(), name: "Home down payment", targetToday: 2000000, years: 5, inflation: 6, currentSaved: 300000 },
    { id: uid(), name: "Kid's education", targetToday: 3000000, years: 15, inflation: 8, currentSaved: 100000 },
  ] as Goal[],
  stocks: [
    { id: uid(), ticker: "TCS", qty: 20, avgCost: 3200, ltp: 3850 },
    { id: uid(), ticker: "HDFCBANK", qty: 40, avgCost: 1450, ltp: 1720 },
  ] as Stock[],
  banks: [
    { id: uid(), name: "HDFC Savings", type: "Savings" as const, balance: 120000, rate: 3 },
    { id: uid(), name: "ICICI FD", type: "FD" as const, balance: 500000, rate: 7.1 },
  ] as Bank[],
  cards: [
    { id: uid(), name: "HDFC Regalia", network: "Visa", spendYTD: 340000, waiverTarget: 800000, points: 12400, paisePerPoint: 30, billDay: 5 },
  ] as Card[],
  mfHoldings: [
    { id: uid(), name: "Axis Bluechip", category: "Large Cap" as const, value: 180000, isDirect: true, extraER: 0 },
    { id: uid(), name: "Parag Parikh Flexi", category: "Flexi" as const, value: 220000, isDirect: true, extraER: 0 },
    { id: uid(), name: "SBI Small Cap", category: "Small Cap" as const, value: 90000, isDirect: false, extraER: 1.1 },
  ] as MFHolding[],
  xirrFlows: [
    { id: uid(), date: "2022-04-01", amount: -100000 },
    { id: uid(), date: "2023-04-01", amount: -50000 },
    { id: uid(), date: new Date().toISOString().slice(0, 10), amount: 195000 },
  ] as XirrFlow[],
  documents: [
    { id: uid(), name: "Passport", kind: "ID", expiry: "2029-08-14", notes: "" },
    { id: uid(), name: "Term insurance policy", kind: "Insurance", expiry: "2055-01-01", notes: "1 Cr cover" },
  ] as Doc[],
  lifeEvents: [
    { id: uid(), when: "2027-06", label: "Marriage", cost: 1500000 },
  ] as LifeEvent[],
  mood: "calm" as const,
  streak: 0,
  userTouched: false,
  savedAt: null,
};

// Mark that the user has interacted with real data. Once true, stays true.
const touch = () => ({ userTouched: true as const, savedAt: Date.now() });

export const usePlanner = create<PlannerState>()(
  persist(
    (set, get) => ({
      ...DEFAULT_STATE,

      set: (key, value) => set({ [key]: value, ...touch() } as Partial<PlannerState>),
      patch: (partial) => set({ ...partial, ...touch() }),
      updateAsset: (id, patch) =>
        set({ assets: get().assets.map((a) => (a.id === id ? { ...a, ...patch } : a)), ...touch() }),

      addGoal: (g) => set({ goals: [...get().goals, g], ...touch() }),
      removeGoal: (id) => set({ goals: get().goals.filter((g) => g.id !== id), ...touch() }),

      addStock: (s) => set({ stocks: [...get().stocks, s], ...touch() }),
      removeStock: (id) => set({ stocks: get().stocks.filter((s) => s.id !== id), ...touch() }),

      addBank: (b) => set({ banks: [...get().banks, b], ...touch() }),
      removeBank: (id) => set({ banks: get().banks.filter((b) => b.id !== id), ...touch() }),

      addCard: (c) => set({ cards: [...get().cards, c], ...touch() }),
      removeCard: (id) => set({ cards: get().cards.filter((c) => c.id !== id), ...touch() }),

      addMF: (m) => set({ mfHoldings: [...get().mfHoldings, m], ...touch() }),
      removeMF: (id) => set({ mfHoldings: get().mfHoldings.filter((m) => m.id !== id), ...touch() }),

      addXirrFlow: (f) => set({ xirrFlows: [...get().xirrFlows, f], ...touch() }),
      removeXirrFlow: (id) => set({ xirrFlows: get().xirrFlows.filter((f) => f.id !== id), ...touch() }),

      addDoc: (d) => set({ documents: [...get().documents, d], ...touch() }),
      removeDoc: (id) => set({ documents: get().documents.filter((d) => d.id !== id), ...touch() }),

      addLifeEvent: (e) => set({ lifeEvents: [...get().lifeEvents, e], ...touch() }),
      removeLifeEvent: (id) => set({ lifeEvents: get().lifeEvents.filter((e) => e.id !== id), ...touch() }),

      resetAll: () => set({ ...DEFAULT_STATE, userTouched: false, savedAt: null }),
      exportJson: () => JSON.stringify(get(), null, 2),
      importJson: (raw) => {
        try {
          const parsed = JSON.parse(raw);
          if (!parsed || typeof parsed !== "object") return false;
           set({ ...parsed, userTouched: true, savedAt: Date.now() });
          return true;
        } catch {
          return false;
        }
      },
    }),
    {
      name: "vybe-planner-v1",
      version: 2,
      migrate: (persistedState) => {
        if (!persistedState || typeof persistedState !== "object") return persistedState;

        const legacyState = persistedState as Partial<PlannerState>;
        return {
          ...legacyState,
          // Plans saved before userTouched existed represent real returning users.
          // Preserve an explicit false for genuinely untouched/reset newer sessions.
          userTouched:
            typeof legacyState.userTouched === "boolean" ? legacyState.userTouched : true,
        };
      },
    },
  ),
);


/* -------- derived helpers (kept out of the store to avoid re-renders) -------- */
export const uidNew = uid;

export function totalAssets(s: PlannerState) {
  return s.assets.reduce((sum, a) => sum + a.value, 0);
}
export function totalMonthlySip(s: PlannerState) {
  return s.assets.reduce((sum, a) => sum + a.monthlySip, 0);
}
export function netWorth(s: PlannerState) {
  return totalAssets(s) - s.liabilities;
}
export function monthlySavings(s: PlannerState) {
  return Math.max(0, s.monthlyIncome - s.monthlyExpense);
}
export function blendedReturn(s: PlannerState) {
  const total = totalAssets(s);
  if (total <= 0) return 12;
  return s.assets.reduce((sum, a) => sum + (a.value * a.expectedReturn) / total, 0);
}
