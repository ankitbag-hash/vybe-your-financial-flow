/**
 * Share codes for /s/:code.
 *
 * A code encodes ONLY: score, age bracket index, percentile. Never a salary,
 * never a rupee amount, never a name. It is deliberately unreadable-ish but
 * carries no personal information at all.
 *
 * Layout: SSS A PP NNN
 *   SSS - score, 0-100, zero padded to 3
 *   A   - index into AGE_BANDS (0-7)
 *   PP  - percentile 0-99, zero padded to 2
 *   NNN - three random chars so links look unique (ignored on decode)
 */
import { AGE_BANDS, bandFor, type AgeBand, type Band } from "@/lib/score-quiz";

export interface DecodedCode {
  score: number;
  ageBand: AgeBand;
  ageIndex: number;
  percentile: number;
  band: Band;
}

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));

export function encodeScoreCode(opts: {
  score: number;
  ageBand: AgeBand;
  percentile: number;
  noise?: string;
}): string {
  const score = clamp(Math.round(opts.score), 0, 100);
  const ageIndex = Math.max(0, AGE_BANDS.indexOf(opts.ageBand));
  const pct = clamp(Math.round(opts.percentile), 0, 99);
  const noise = (opts.noise ?? Math.random().toString(36).slice(2, 5)).padEnd(3, "x").slice(0, 3);
  return `${String(score).padStart(3, "0")}${ageIndex}${String(pct).padStart(2, "0")}${noise}`;
}

export function decodeScoreCode(code: string): DecodedCode | null {
  if (!code) return null;
  const clean = code.replace(/[^0-9a-z]/gi, "");

  if (/^\d{6}/.test(clean)) {
    const score = clamp(parseInt(clean.slice(0, 3), 10), 0, 100);
    const ageIndex = clamp(parseInt(clean.slice(3, 4), 10), 0, AGE_BANDS.length - 1);
    const percentile = clamp(parseInt(clean.slice(4, 6), 10), 0, 99);
    return { score, ageIndex, ageBand: AGE_BANDS[ageIndex]!, percentile, band: bandFor(score) };
  }

  // Legacy codes: "<score><noise>".
  const legacy = /^(\d{1,3})/.exec(clean);
  if (!legacy) return null;
  const score = clamp(parseInt(legacy[1]!, 10), 0, 100);
  return { score, ageIndex: 2, ageBand: AGE_BANDS[2]!, percentile: 0, band: bandFor(score) };
}
