import { describe, expect, it } from "vitest";
import { computeQuizScore } from "@/lib/score-quiz";
import { computeVybeScore } from "@/planner/insights";
import { sipFV } from "@/planner/math";
import {
  EXAMPLE_PLANNER_STATE,
  EXAMPLE_PROFILE,
  EXAMPLE_QUIZ_INPUT,
  EXAMPLE_RESULTS,
} from "@/lib/example-profile";

describe("public example profile", () => {
  it("keeps both score engines at the published 78", () => {
    expect(computeQuizScore(EXAMPLE_QUIZ_INPUT).score).toBe(78);
    expect(computeVybeScore(EXAMPLE_PLANNER_STATE).overall).toBe(78);
  });

  it("keeps the requested financial relationships", () => {
    expect(EXAMPLE_RESULTS.netWorth).toBe(4_260_000);
    expect(EXAMPLE_PROFILE.monthlySip).toBeLessThanOrEqual(EXAMPLE_RESULTS.monthlySavings);
    expect(EXAMPLE_RESULTS.weakestFullDriver?.key).toBe("emergency");
    expect(EXAMPLE_RESULTS.strength).toBe("Savings");
  });

  it("derives displayed SIP outcomes through the shared calculator", () => {
    expect(EXAMPLE_RESULTS.sip.corpus).toBeCloseTo(sipFV(25_000, 12, 20), 6);
    expect(EXAMPLE_RESULTS.sip.extraCorpus).toBeCloseTo(sipFV(5_000, 12, 20), 6);
    expect(EXAMPLE_RESULTS.ageSixty.extraCorpus).toBeCloseTo(sipFV(5_000, 12, 30), 6);
  });
});
