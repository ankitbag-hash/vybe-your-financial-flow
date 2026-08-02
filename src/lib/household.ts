/**
 * Household codes for the joint score.
 *
 * Money decisions in India are household decisions, so one person's number is
 * only ever half the picture. A partner fills in their own three figures on
 * their own device and hands over a short code — the code carries rounded
 * thousands, no name, no account, nothing identifying, and it never touches a
 * server. Whoever holds the code can see the combined household picture; each
 * partner keeps their raw inputs on their own phone if they'd rather.
 *
 * Layout (base36, fixed width): AA TTTT SSSS EEEE
 *   AA    age, 2 digits
 *   TTTT  take-home in thousands, base36
 *   SSSS  savings in thousands, base36
 *   EEEE  EMI in thousands, base36
 */
import type { QuizInput } from "@/lib/score-quiz";

const b36 = (n: number, w: number) =>
  Math.max(0, Math.round(n)).toString(36).padStart(w, "0").slice(-w);

export function encodePartnerCode(i: QuizInput): string {
  return [
    String(Math.max(0, Math.min(99, Math.round(i.age)))).padStart(2, "0"),
    b36(i.takeHome / 1000, 4),
    b36(i.savings / 1000, 4),
    b36(i.emi / 1000, 4),
  ]
    .join("")
    .toUpperCase();
}

export function decodePartnerCode(code: string): QuizInput | null {
  const c = (code || "").replace(/[^0-9a-z]/gi, "").toLowerCase();
  if (c.length < 14) return null;
  const age = parseInt(c.slice(0, 2), 10);
  const takeHome = parseInt(c.slice(2, 6), 36) * 1000;
  const savings = parseInt(c.slice(6, 10), 36) * 1000;
  const emi = parseInt(c.slice(10, 14), 36) * 1000;
  if ([age, takeHome, savings, emi].some((n) => !Number.isFinite(n))) return null;
  return { age, takeHome, savings, emi };
}

/**
 * A household is one economic unit: pool the money, pool the loans. The age we
 * score against is the younger partner's, because the household's runway is
 * bounded by the longer working life ahead of it.
 */
export function combineHousehold(a: QuizInput, b: QuizInput): QuizInput {
  return {
    age: Math.min(a.age || 30, b.age || 30),
    takeHome: (a.takeHome || 0) + (b.takeHome || 0),
    savings: (a.savings || 0) + (b.savings || 0),
    emi: (a.emi || 0) + (b.emi || 0),
  };
}
