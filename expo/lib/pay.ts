// The Pay screen's own logic: finding a shop or kind of spend by name, and reading a typed rupee amount.

export type PayList = {
  categories: readonly { id: string; name: string; group: string }[];
  merchants: readonly { id: string; name: string; alsoCalled: readonly string[]; categoryId: string }[];
};
export type Place = { id: string; name: string; categoryId: string; categoryName: string; words: string };

const MAX_RUPEES = 5_000_000;

/** A typed amount as whole rupees ("1,50,000" is 150000), or null when it is not an amount the planner takes. */
export function readAmount(text: string): number | null {
  const t = text.replace(/[₹,\s]/g, "");
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  return n >= 1 && n <= MAX_RUPEES ? n : null;
}

/** Shops and kinds of spend whose name, other names or kind contain every typed word, A to Z, shops first by name. */
export function placesMatching(list: PayList, query: string): Place[] {
  const catName = new Map(list.categories.map((c) => [c.id, c.name]));
  const all: Place[] = [
    ...list.merchants.map((m) => {
      const categoryName = catName.get(m.categoryId) ?? "";
      return { id: "m:" + m.id, name: m.name, categoryId: m.categoryId, categoryName, words: [m.name, ...m.alsoCalled, categoryName].join(" ").toLowerCase() };
    }),
    ...list.categories.map((c) => ({ id: "c:" + c.id, name: c.name, categoryId: c.id, categoryName: c.name, words: `${c.name} ${c.group}`.toLowerCase() })),
  ];
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return all.filter((p) => words.every((w) => p.words.includes(w))).sort((a, b) => a.name.localeCompare(b.name));
}
