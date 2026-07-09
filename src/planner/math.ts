/**
 * Vybe planner — calculation engine.
 * Ported from public/app.html (the original tested engine).
 * Same formulas, same numbers — verified against the original.
 */

export const num = (v: unknown): number => {
  const n = Number(v);
  return isFinite(n) ? n : 0;
};

/* -------- SIP / lump / withdrawals -------- */

export function sipFV(pmt: number, annualR: number, years: number, stepup = 0): number {
  pmt = num(pmt);
  annualR = num(annualR);
  years = Math.max(0, num(years));
  stepup = num(stepup);
  if (pmt <= 0 || years <= 0) return 0;
  const g = 1 + annualR / 100;
  const rm = Math.pow(g, 1 / 12) - 1;
  const fv12 = rm === 0 ? 12 : (Math.pow(1 + rm, 12) - 1) / rm;
  const whole = Math.floor(years);
  const frac = years - whole;
  let total = 0;
  for (let y = 1; y <= whole; y++) {
    const m = pmt * Math.pow(1 + stepup / 100, y - 1);
    total += m * fv12 * Math.pow(g, years - y);
  }
  if (frac > 0) {
    const months = Math.round(frac * 12);
    if (months > 0) {
      const m = pmt * Math.pow(1 + stepup / 100, whole);
      const fvP = rm === 0 ? months : (Math.pow(1 + rm, months) - 1) / rm;
      total += m * fvP;
    }
  }
  return total;
}

export function requiredSip(target: number, annualR: number, years: number, stepup = 0): number {
  if (target <= 0 || years <= 0) return 0;
  const u = sipFV(1, annualR, years, stepup);
  return u > 0 ? target / u : 0;
}

export function lumpFV(P: number, annualR: number, years: number): number {
  return num(P) * Math.pow(1 + num(annualR) / 100, Math.max(0, num(years)));
}

/* -------- Retirement corpus & drawdown -------- */

export function corpusNeeded(
  monthlyExpenseToday: number,
  curAge: number,
  retireAge: number,
  lifeExp: number,
  inflation: number,
  postRetReturn: number,
): number {
  monthlyExpenseToday = num(monthlyExpenseToday);
  const yearsToRet = Math.max(0, num(retireAge) - num(curAge));
  const retYears = Math.max(0, num(lifeExp) - num(retireAge));
  if (monthlyExpenseToday <= 0 || retYears <= 0) return 0;
  const inf = num(inflation) / 100;
  const r = num(postRetReturn) / 100;
  const annualAtRet = monthlyExpenseToday * 12 * Math.pow(1 + inf, yearsToRet);
  const g = (1 + r) / (1 + inf) - 1;
  let corpus: number;
  if (Math.abs(g) < 1e-9) corpus = annualAtRet * retYears;
  else corpus = (annualAtRet * (1 - Math.pow(1 / (1 + g), retYears))) / g;
  return corpus * (1 + g);
}

export function corpusAtAge(
  curCorpus: number,
  monthlySip: number,
  sipStepup: number,
  annualReturn: number,
  years: number,
): number {
  curCorpus = num(curCorpus);
  years = Math.max(0, num(years));
  const r = num(annualReturn) / 100;
  let fv = curCorpus * Math.pow(1 + r, years);
  const g = 1 + r;
  const rm = Math.pow(g, 1 / 12) - 1;
  const fv12 = rm === 0 ? 12 : (Math.pow(1 + rm, 12) - 1) / rm;
  const whole = Math.floor(years);
  for (let y = 1; y <= whole; y++) {
    const m = num(monthlySip) * Math.pow(1 + num(sipStepup) / 100, y - 1);
    fv += m * fv12 * Math.pow(g, years - y);
  }
  return fv;
}

export function achievableAge(
  target: number,
  curAge: number,
  curCorpus: number,
  monthlySip: number,
  sipStepup: number,
  annualReturn: number,
  maxAge = 100,
): number | null {
  target = num(target);
  if (target <= 0) return num(curAge);
  for (let age = num(curAge); age <= maxAge; age++) {
    if (corpusAtAge(curCorpus, monthlySip, sipStepup, annualReturn, age - num(curAge)) >= target)
      return age;
  }
  return null;
}

/* -------- XIRR -------- */

export function xirr(cashflows: { date: string; amount: number }[]): number | null {
  if (!cashflows || cashflows.length < 2) return null;
  const valid = cashflows.filter((c) => c && c.date && isFinite(c.amount));
  if (valid.length < 2) return null;
  if (!valid.some((c) => c.amount > 0) || !valid.some((c) => c.amount < 0)) return null;
  const t0 = new Date(valid[0].date).getTime();
  const yrs = valid.map((c) => (new Date(c.date).getTime() - t0) / (365 * 864e5));
  const npv = (r: number) =>
    valid.reduce((s, c, i) => s + c.amount / Math.pow(1 + r, yrs[i]), 0);
  const dnpv = (r: number) =>
    valid.reduce((s, c, i) => s - (yrs[i] * c.amount) / Math.pow(1 + r, yrs[i] + 1), 0);
  for (const start of [0.1, 0, 0.5, -0.1, 2]) {
    let r = start;
    let ok = true;
    for (let i = 0; i < 200; i++) {
      const f = npv(r);
      const df = dnpv(r);
      if (Math.abs(f) < 1e-7) break;
      if (!df || !isFinite(df)) {
        ok = false;
        break;
      }
      r -= Math.max(-0.5, Math.min(0.5, f / df));
      if (r <= -0.999) r = -0.9;
    }
    if (ok && isFinite(r) && r > -0.999 && Math.abs(npv(r)) < 1e-3) return r * 100;
  }
  let lo = -0.95;
  let hi = 10;
  let flo = npv(lo);
  const fhi = npv(hi);
  if (flo * fhi < 0) {
    for (let i = 0; i < 200; i++) {
      const mid = (lo + hi) / 2;
      const fm = npv(mid);
      if (Math.abs(fm) < 1e-6) return mid * 100;
      if (flo * fm < 0) hi = mid;
      else {
        lo = mid;
        flo = fm;
      }
    }
    return ((lo + hi) / 2) * 100;
  }
  return null;
}

/* -------- Tax (FY 25-26, verified) -------- */

type Slab = [number, number];
export const NEW_SLABS: Slab[] = [
  [4e5, 0],
  [8e5, 0.05],
  [12e5, 0.1],
  [16e5, 0.15],
  [2e6, 0.2],
  [24e5, 0.25],
  [Infinity, 0.3],
];
export const OLD_SLABS: Slab[] = [
  [2.5e5, 0],
  [5e5, 0.05],
  [1e6, 0.2],
  [Infinity, 0.3],
];

function slabTax(taxable: number, slabs: Slab[]): number {
  let t = 0;
  let prev = 0;
  for (const [upto, rate] of slabs) {
    if (taxable > prev) t += (Math.min(taxable, upto) - prev) * rate;
    prev = upto;
    if (taxable <= upto) break;
  }
  return t;
}

function surchargeWithRelief(baseTax: number, taxable: number, regime: "new" | "old"): number {
  const bands: Slab[] =
    regime === "new"
      ? [
          [5e6, 0],
          [1e7, 0.1],
          [2e7, 0.15],
          [Infinity, 0.25],
        ]
      : [
          [5e6, 0],
          [1e7, 0.1],
          [2e7, 0.15],
          [5e7, 0.25],
          [Infinity, 0.37],
        ];
  const rateFor = (ti: number): number => {
    for (const [u, r] of bands) if (ti <= u) return r;
    return bands[bands.length - 1][1];
  };
  let sur = baseTax * rateFor(taxable);
  for (const th of [5e6, 1e7, 2e7, 5e7]) {
    if (taxable > th) {
      const sl = regime === "new" ? NEW_SLABS : OLD_SLABS;
      const taxAtTh = slabTax(th, sl);
      const totalAtTh = taxAtTh + taxAtTh * rateFor(th);
      const excess = taxable - th;
      if (baseTax + sur - totalAtTh > excess) sur = totalAtTh + excess - baseTax;
    }
  }
  return Math.max(0, sur);
}

export interface TaxInput {
  gross: number;
  other: number;
  d80c: number;
  d80d: number;
  dccd1b: number;
  dccd2: number;
  hraRent?: number;   // monthly rent
  hraBasic?: number;  // monthly basic
  metro?: boolean;
  fy?: "2025-26" | "2026-27";
}
export interface TaxRegimeResult {
  taxable: number;
  base: number;
  rebate: number;
  sur: number;
  cess: number;
  total: number;
  eff: number;
  hraExempt?: number;
}
export interface TaxOut {
  newR: TaxRegimeResult;
  oldR: TaxRegimeResult;
}

/**
 * HRA exemption (old regime, salaried) — annual.
 * Minimum of: annual HRA received, rent - 10% basic, city% of basic.
 * We approximate HRA received as the same city% of basic (typical CTC structure).
 */
export function hraExemption(rentMonthly: number, basicMonthly: number, metro: boolean): number {
  const rent = num(rentMonthly) * 12;
  const basic = num(basicMonthly) * 12;
  if (rent <= 0 || basic <= 0) return 0;
  const cityPct = metro ? 0.5 : 0.4;
  const cityCap = basic * cityPct;
  const rentMinus10 = Math.max(0, rent - basic * 0.1);
  const hraReceivedApprox = cityCap; // assume CTC structures HRA at the cap
  return Math.max(0, Math.min(hraReceivedApprox, rentMinus10, cityCap));
}

export function computeTax(inp: TaxInput): TaxOut {
  const gross = num(inp.gross);
  const other = num(inp.other);
  const total = gross + other;

  // FY 2025-26 and FY 2026-27 share the same new-regime framework (Budget 2025).
  const nTaxable = Math.max(0, total - (gross > 0 ? 75000 : 0) - num(inp.dccd2));
  const nBase = slabTax(nTaxable, NEW_SLABS);
  let nRebate = 0;
  if (nTaxable <= 12e5) nRebate = Math.min(nBase, 60000);
  else {
    const ex = nTaxable - 12e5;
    if (nBase > ex) nRebate = nBase - ex;
  }
  const nAfter = Math.max(0, nBase - nRebate);
  const nSur = surchargeWithRelief(nAfter, nTaxable, "new");
  const nCess = (nAfter + nSur) * 0.04;

  const hraEx = hraExemption(num(inp.hraRent), num(inp.hraBasic), inp.metro ?? true);
  const oTaxable = Math.max(
    0,
    total -
      (gross > 0 ? 50000 : 0) -
      Math.min(num(inp.d80c), 150000) -
      Math.min(num(inp.d80d), 75000) -
      Math.min(num(inp.dccd1b), 50000) -
      num(inp.dccd2) -
      hraEx,
  );

  const oBase = slabTax(oTaxable, OLD_SLABS);
  const oRebate = oTaxable <= 5e5 ? Math.min(oBase, 12500) : 0;
  const oAfter = Math.max(0, oBase - oRebate);
  const oSur = surchargeWithRelief(oAfter, oTaxable, "old");
  const oCess = (oAfter + oSur) * 0.04;

  return {
    newR: {
      taxable: nTaxable,
      base: nBase,
      rebate: nRebate,
      sur: nSur,
      cess: nCess,
      total: nAfter + nSur + nCess,
      eff: total > 0 ? ((nAfter + nSur + nCess) / total) * 100 : 0,
    },
    oldR: {
      taxable: oTaxable,
      base: oBase,
      rebate: oRebate,
      sur: oSur,
      cess: oCess,
      total: oAfter + oSur + oCess,
      eff: total > 0 ? ((oAfter + oSur + oCess) / total) * 100 : 0,
      hraExempt: hraEx,
    },

  };
}

export function capGains(inp: {
  ltcgEq: number;
  stcgEq: number;
  ltcgOther: number;
}) {
  const lEq = Math.max(0, num(inp.ltcgEq));
  const sEq = Math.max(0, num(inp.stcgEq));
  const lO = Math.max(0, num(inp.ltcgOther));
  const exempt = Math.min(lEq, 125000);
  const lt = Math.max(0, lEq - 125000) * 0.125;
  const st = sEq * 0.2;
  const ot = lO * 0.125;
  return { exempt, ltcgEqTax: lt, stcgEqTax: st, ltcgOtherTax: ot, total: lt + st + ot };
}

/* -------- Loans, HRA, FD, insurance -------- */

export function emi(P: number, annualRate: number, years: number): number {
  P = num(P);
  const r = num(annualRate) / 1200;
  const n = Math.round(num(years) * 12);
  if (P <= 0 || n <= 0) return 0;
  if (r === 0) return P / n;
  const f = Math.pow(1 + r, n);
  return (P * r * f) / (f - 1);
}

export function monthsToClose(P: number, annualRate: number, pay: number): number | null {
  P = num(P);
  const r = num(annualRate) / 1200;
  pay = num(pay);
  if (P <= 0) return 0;
  if (pay <= P * r) return null;
  if (r === 0) return Math.ceil(P / pay);
  return Math.ceil(-Math.log(1 - (P * r) / pay) / Math.log(1 + r));
}

export function totalInterest(P: number, annualRate: number, pay: number): number | null {
  P = num(P);
  const r = num(annualRate) / 1200;
  pay = num(pay);
  if (P <= 0 || pay <= 0) return 0;
  if (pay <= P * r && r > 0) return null;
  let bal = P;
  let paid = 0;
  let g = 0;
  while (bal > 0.005 && g++ < 1e4) {
    bal += bal * r;
    const p = Math.min(pay, bal);
    bal -= p;
    paid += p;
  }
  return paid - P;
}

export function prepayImpact(P: number, annualRate: number, pay: number, L: number) {
  const before = {
    months: monthsToClose(P, annualRate, pay),
    interest: totalInterest(P, annualRate, pay),
  };
  const P2 = Math.max(0, num(P) - num(L));
  const after = {
    months: monthsToClose(P2, annualRate, pay),
    interest: totalInterest(P2, annualRate, pay),
  };
  if (before.months == null || after.months == null || before.interest == null || after.interest == null)
    return null;
  return {
    before,
    after,
    monthsSaved: before.months - after.months,
    interestSaved: before.interest - after.interest,
  };
}

export function hraExempt(basicDA: number, hraReceived: number, rentPaid: number, metro: boolean) {
  const a = num(hraReceived);
  const b = Math.max(0, num(rentPaid) - 0.1 * num(basicDA));
  const c = (metro ? 0.5 : 0.4) * num(basicDA);
  const ex = Math.max(0, Math.min(a, b, c));
  return { exempt: ex, taxable: Math.max(0, a - ex), limits: { received: a, rentMinus10: b, pctBasic: c } };
}

export function fdMaturity(P: number, annualRate: number, years: number, compPerYear = 4) {
  P = num(P);
  const r = num(annualRate) / 100;
  const t = num(years);
  const m = num(compPerYear) || 4;
  if (P <= 0 || t <= 0) return P;
  return P * Math.pow(1 + r / m, m * t);
}

export function gratuity(monthlyBasic: number, years: number) {
  const y = Math.floor(num(years));
  if (y < 5) return 0;
  return (num(monthlyBasic) * 15 * y) / 26;
}

export function insuranceCover(annualIncome: number, liabilities: number, years = 15) {
  return num(annualIncome) * num(years) + num(liabilities);
}

export function swrIncome(corpus: number, swrPct: number) {
  return (num(corpus) * num(swrPct)) / 100 / 12;
}

export function fmtINR(n: number, digits = 0): string {
  if (!isFinite(n)) return "—";
  const abs = Math.abs(n);
  const sign = n < 0 ? "-" : "";
  if (abs >= 1e7) return `${sign}₹${(abs / 1e7).toFixed(digits || 2)} Cr`;
  if (abs >= 1e5) return `${sign}₹${(abs / 1e5).toFixed(digits || 2)} L`;
  if (abs >= 1e3) return `${sign}₹${(abs / 1e3).toFixed(0)}k`;
  return `${sign}₹${Math.round(abs).toLocaleString("en-IN")}`;
}
export const fmtFull = (n: number) =>
  n < 0
    ? `-₹${Math.round(Math.abs(n)).toLocaleString("en-IN")}`
    : `₹${Math.round(n).toLocaleString("en-IN")}`;
