import { describe, expect, test } from "bun:test";

import { placesMatching, readAmount } from "./pay";

const list = {
  categories: [
    { id: "swiggy", name: "Swiggy", group: "Food" },
    { id: "fuel", name: "Fuel", group: "Everyday" },
  ],
  merchants: [
    { id: "instamart", name: "Swiggy Instamart", alsoCalled: ["insta mart"], categoryId: "swiggy" },
    { id: "iocl", name: "IndianOil", alsoCalled: ["iocl", "indian oil"], categoryId: "fuel" },
  ],
};

describe("amount typed on Pay", () => {
  test("reads Indian-style amounts as whole rupees", () => {
    expect(readAmount("1,50,000")).toBe(150000);
    expect(readAmount("₹ 2500")).toBe(2500);
  });
  test("refuses nothing, zero, decimals, text and amounts above ₹50 lakh", () => {
    for (const t of ["", "0", "12.5", "abc", "5000001"]) expect(readAmount(t)).toBeNull();
    expect(readAmount("5000000")).toBe(5000000);
  });
});

describe("finding where you are paying", () => {
  test("with nothing typed, lists everything A to Z", () => {
    expect(placesMatching(list, "").map((p) => p.name)).toEqual(["Fuel", "IndianOil", "Swiggy", "Swiggy Instamart"]);
  });
  test("finds a shop by another name, and by its kind of spend", () => {
    expect(placesMatching(list, "iocl").map((p) => p.id)).toEqual(["m:iocl"]);
    expect(placesMatching(list, "fuel").map((p) => p.id)).toEqual(["c:fuel", "m:iocl"]);
  });
  test("a shop is looked up under its kind of spend", () => {
    expect(placesMatching(list, "instamart")[0]).toMatchObject({ categoryId: "swiggy", categoryName: "Swiggy" });
  });
});
