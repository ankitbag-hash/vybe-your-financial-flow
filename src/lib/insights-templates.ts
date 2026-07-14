// Deterministic, rule-based insight generator.
// Templates describe the user's own numbers and general arithmetic only.
// NEVER name a fund, stock, or scheme; NEVER say "you should buy/sell".

export type Insight = { id: string; headline: string; body: string };

function fmtINR(n: number): string {
  const abs = Math.abs(Math.round(n));
  if (abs >= 1_00_00_000) return `₹${(n / 1_00_00_000).toFixed(2)} Cr`;
  if (abs >= 1_00_000) return `₹${(n / 1_00_000).toFixed(2)} L`;
  return `₹${abs.toLocaleString("en-IN")}`;
}

function sipFV(monthly: number, years: number, ratePct: number): number {
  const r = ratePct / 100 / 12;
  const n = years * 12;
  if (r === 0) return monthly * n;
  return monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
}

export function insightSipProjection(monthly: number, years: number, ratePct = 8): Insight | null {
  if (monthly <= 0 || years <= 0) return null;
  const fv = sipFV(monthly, years, ratePct);
  return {
    id: "sip-projection",
    headline: "The compounding math on your SIP",
    body: `At ${fmtINR(monthly)}/month for ${years} years at ${ratePct}%, you're on track for roughly ${fmtINR(fv)}.`,
  };
}

export function insightExpenseRatio(income: number, expense: number): Insight | null {
  if (income <= 0) return null;
  const pct = Math.round((expense / income) * 100);
  const above = pct > 70;
  return {
    id: "expense-ratio",
    headline: "Your expense ratio, versus the calm zone",
    body: `Your expenses are ${pct}% of income. The calm zone is under 70% — you're ${above ? "above" : "below"} it.`,
  };
}

export function insightDailyTrim(dailyRupees: number): Insight | null {
  if (dailyRupees <= 0) return null;
  const yearly = dailyRupees * 365;
  return {
    id: "daily-trim",
    headline: "Small stuff adds up",
    body: `Trimming ₹${dailyRupees.toLocaleString("en-IN")}/day frees ${fmtINR(yearly)}/year for your goal.`,
  };
}

/** Convenience: 1–3 insights for the "Your plan" summary card. */
export function planInsights(input: {
  income: number;
  expense: number;
  monthlyInvestable: number;
  years: number;
}): Insight[] {
  const out: Insight[] = [];
  const a = insightSipProjection(input.monthlyInvestable, input.years);
  if (a) out.push(a);
  const b = insightExpenseRatio(input.income, input.expense);
  if (b) out.push(b);
  // 1% of monthly expense as a daily-trim probe
  const daily = Math.max(50, Math.round((input.expense * 0.01) / 10) * 10);
  const c = insightDailyTrim(daily);
  if (c) out.push(c);
  return out.slice(0, 3);
}
