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

describe("Pay and Home answers for the phone app", () => {
  it("lists shops only under kinds of spend the planner knows", async () => {
    const { payPlaces } = await import("@/lib/planner-app.server");
    const p = await payPlaces();
    const cats = new Set(p.categories.map((c) => c.id));
    expect(p.merchants.length).toBeGreaterThan(100);
    expect(p.merchants.every((m) => cats.has(m.categoryId))).toBe(true);
    expect(p.popularMerchantIds).toContain("swiggy");
  });

  it("ranks the held cards for one purchase, best first, and leaves out cards the planner does not know", async () => {
    const { cardsToPayWith } = await import("@/lib/planner-app.server");
    const out = await cardsToPayWith("user", null, ["sbicb", "infinia", "notacard"], "swiggy", 5000);
    expect(out.cards.map((c) => c.cardId).sort()).toEqual(["infinia", "sbicb"]);
    // SBI Cashback pays 5% online: ₹250 on ₹5,000
    expect(out.cards.find((c) => c.cardId === "sbicb")?.valueRupees).toBe(250);
    expect(out.cards[0]!.valueRupees).toBeGreaterThanOrEqual(out.cards[1]!.valueRupees);
    expect(out.cards[0]!.how.length).toBeGreaterThan(0);
  });

  it("refuses a kind of spend the planner does not have", async () => {
    const { cardsToPayWith, UnknownCategory } = await import("@/lib/planner-app.server");
    await expect(cardsToPayWith("user", null, ["sbicb"], "nosuch", 100)).rejects.toBeInstanceOf(UnknownCategory);
  });

  it("gives Home no figures without spends, and one card per kind of spend with them", async () => {
    const { homeFor } = await import("@/lib/planner-app.server");
    expect(await homeFor("user", { spend: {} }, ["sbicb"])).toEqual({ hasSpends: false, yearlyValueRupees: null, uses: [] });
    const out = await homeFor("user", { spend: { swiggy: 5000, offline: 20000 } }, ["sbicb", "infinia"]);
    expect(out.uses.map((u) => u.categoryId).sort()).toEqual(["offline", "swiggy"]);
    expect(out.uses.every((u) => ["sbicb", "infinia"].includes(u.cardId))).toBe(true);
    expect(typeof out.yearlyValueRupees).toBe("number");
  });
});
