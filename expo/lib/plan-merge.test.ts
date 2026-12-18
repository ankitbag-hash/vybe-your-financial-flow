import { describe, expect, it } from "bun:test";

import { mergeHeld, sameCards } from "./plan-merge";

describe("keeping the app and the saved plan in step", () => {
  it("joins both lists on a first sign-in, saved cards first", () => {
    expect(mergeHeld(["a", "b"], ["c", "a"], null)).toEqual(["a", "b", "c"]);
  });
  it("keeps a card added in the app and one added on the website", () => {
    expect(mergeHeld(["a", "b", "web"], ["a", "b", "app"], ["a", "b"])).toEqual(["a", "b", "web", "app"]);
  });
  it("keeps a card removed in the app removed, and one removed on the website removed", () => {
    expect(mergeHeld(["a", "b", "c"], ["a", "c"], ["a", "b", "c"])).toEqual(["a", "c"]);
    expect(mergeHeld(["a", "c"], ["a", "b", "c"], ["a", "b", "c"])).toEqual(["a", "c"]);
  });
  it("compares lists in order", () => {
    expect(sameCards(["a", "b"], ["a", "b"])).toBe(true);
    expect(sameCards(["a", "b"], ["b", "a"])).toBe(false);
  });
});
