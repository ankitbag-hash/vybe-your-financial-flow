import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { transpileModule } from "typescript";
import { describe, expect, it } from "vitest";

function fallback() {
  const source = readFileSync("src/routes/api/public/flight-fares.ts", "utf8");
  const constants = source.match(/const (FREE_)?FALLBACK_\w+ = \d+;/g);
  const functions = source.slice(source.indexOf("function allowPaid("), source.indexOf("async function visitorKey("));
  if (!constants || !functions) throw new Error("Fallback definitions missing");
  const code = `${constants.join("\n")}\nconst hits = new Map(); const freeHits = new Map(); let day = ''; let dayCount = 0;\n${functions}\n({ allowPaid, allowVisitor });`;
  return runInNewContext(transpileModule(code, {}).outputText) as {
    allowPaid: (ip: string) => string;
    allowVisitor: (ip: string) => string;
  };
}

describe("flight fare in-memory fallback", () => {
  it("allows twenty paid calls per visitor per hour, then blocks the next", () => {
    const { allowPaid } = fallback();
    for (let i = 0; i < 20; i++) expect(allowPaid("visitor")).toBe("");
    expect(allowPaid("visitor")).toBe("Too many searches in the last hour. Please wait a little and try again.");
  });

  it("allows sixty paid calls per day, then blocks another visitor", () => {
    const { allowPaid } = fallback();
    for (let i = 0; i < 60; i++) expect(allowPaid(`visitor-${i}`)).toBe("");
    expect(allowPaid("next-visitor")).toBe("Live fares have reached today's limit. Please try again tomorrow.");
  });

  // 10 Dec: airport look-ups and the price strip have their own allowance, so a single search no longer uses up the hour
  it("allows sixty look-ups per hour, then blocks the sixty-first", () => {
    const { allowVisitor } = fallback();
    for (let i = 0; i < 60; i++) expect(allowVisitor("visitor")).toBe("");
    expect(allowVisitor("visitor")).toBe("Too many searches in the last hour. Please wait a little and try again.");
  });

  it("look-ups do not use up the paid-search allowance", () => {
    const { allowVisitor, allowPaid } = fallback();
    for (let i = 0; i < 20; i++) allowVisitor("visitor");
    expect(allowPaid("visitor")).toBe("");
  });
});