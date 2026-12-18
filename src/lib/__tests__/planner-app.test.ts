import { describe, expect, it } from "vitest";

import { allPlannerCards, bestCardsFor, hasSpends, heldIds, withHeld } from "@/lib/planner-app.server";

describe("what the phone app reads from a saved card plan", () => {
  it("keeps only planner card ids, once each", () => {
    expect(heldIds({ held: ["regalia", "sbicb", "regalia", "Not An Id", 7, null] })).toEqual(["regalia", "sbicb"]);
    expect(heldIds({ held: "regalia" })).toEqual([]);
    expect(heldIds(null)).toEqual([]);
  });

  it("counts a plan as having spends only when one spend is above zero", () => {
    expect(hasSpends({ spend: { dining: 0, fuel: 0 } })).toBe(false);
    expect(hasSpends({ spend: { dining: 0, fuel: 4000 } })).toBe(true);
    expect(hasSpends({})).toBe(false);
  });

  it("gives no best-card answer for a plan without spends", async () => {
    expect(await bestCardsFor("user", { spend: { dining: 0 } }, ["regalia"])).toEqual({ hasSpends: false, keepingYours: null, startingFresh: null });
  });

  it("changes only the held cards, keeping entries the phone cannot know", () => {
    expect(withHeld({ held: ["regalia", "Old Entry", "sbicb"] }, ["sbicb", "infinia", "sbicb"])).toEqual(["Old Entry", "sbicb", "infinia"]);
    expect(withHeld({}, [])).toEqual([]);
  });

  it("accepts only cards in the planner's card list", async () => {
    expect(await allPlannerCards(["regalia", "infinia"])).toBe(true);
    expect(await allPlannerCards(["regalia", "notacard"])).toBe(false);
  });
});
