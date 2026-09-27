import { describe, expect, it } from "vitest";
import { computeQuizScore } from "@/lib/score-quiz";
import { computeVybeScore } from "@/planner/insights";
import { emi, sipFV } from "@/planner/math";
import {
  EXAMPLE_MONTHLY_EMIS,
  EXAMPLE_MONTHLY_EXPENSES,
  EXAMPLE_SAVED_NOT_INVESTED,
  EXAMPLE_PLANNER_STATE,
  EXAMPLE_PROFILE,
  EXAMPLE_QUIZ_INPUT,
  EXAMPLE_RESULTS,
} from "@/lib/example-profile";

describe("public example profile", () => {
  it("keeps both score engines honestly labelled and On track", () => {
    expect(computeQuizScore(EXAMPLE_QUIZ_INPUT).score).toBe(EXAMPLE_RESULTS.quick.score);
    expect(computeVybeScore(EXAMPLE_PLANNER_STATE).overall).toBe(EXAMPLE_RESULTS.full.overall);
    expect(EXAMPLE_RESULTS.band.label).toBe("On track");
  });

  it("keeps the requested financial relationships", () => {
    expect(EXAMPLE_RESULTS.netWorth).toBe(4_260_000);
    expect(EXAMPLE_PROFILE.monthlySip).toBeLessThanOrEqual(EXAMPLE_RESULTS.monthlySavings);
    expect(EXAMPLE_RESULTS.weakestFullDriver?.key).toBe("emergency");
    expect(EXAMPLE_RESULTS.strength).toBe("Savings");
    expect(EXAMPLE_MONTHLY_EMIS).toBeCloseTo(emi(EXAMPLE_PROFILE.loan.principal, EXAMPLE_PROFILE.loan.annualRate, EXAMPLE_PROFILE.loan.remainingYears), 6);
  });

  it("derives displayed SIP outcomes through the shared calculator", () => {
    expect(EXAMPLE_RESULTS.sip.corpus).toBeCloseTo(sipFV(EXAMPLE_PROFILE.monthlySip, EXAMPLE_PROFILE.expectedReturn, EXAMPLE_RESULTS.sip.years), 6);
    expect(EXAMPLE_RESULTS.sip.extraCorpus).toBeCloseTo(sipFV(EXAMPLE_RESULTS.sip.extraMonthly, EXAMPLE_PROFILE.expectedReturn, EXAMPLE_RESULTS.sip.years), 6);
    expect(EXAMPLE_RESULTS.ageSixty.extraCorpus).toBeCloseTo(sipFV(EXAMPLE_RESULTS.ageSixty.extraMonthly, EXAMPLE_PROFILE.expectedReturn, 60 - EXAMPLE_PROFILE.age), 6);
  });

  it("recomputes every public showcase result from the example profile", () => {
    expect(EXAMPLE_RESULTS.fire.todayRupees).toBe(EXAMPLE_PROFILE.monthlyLivingExpenses * 12 * 25);
    expect(EXAMPLE_RESULTS.savedNotInvested).toBe(EXAMPLE_SAVED_NOT_INVESTED);
    expect(EXAMPLE_RESULTS.netWorth).toBe(EXAMPLE_RESULTS.totalAssets - EXAMPLE_PROFILE.liabilities);
    expect(EXAMPLE_RESULTS.monthlySavings).toBe(EXAMPLE_PROFILE.takeHomePay - EXAMPLE_MONTHLY_EXPENSES);
    expect(EXAMPLE_PROFILE.monthlyLivingExpenses + EXAMPLE_MONTHLY_EMIS + EXAMPLE_PROFILE.monthlySip + EXAMPLE_RESULTS.savedNotInvested).toBeCloseTo(EXAMPLE_PROFILE.takeHomePay, 6);
  });
});
