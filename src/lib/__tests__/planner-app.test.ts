import { describe, expect, it } from "vitest";

import { bestCardsFor, hasSpends, heldIds } from "@/lib/planner-app.server";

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
});
