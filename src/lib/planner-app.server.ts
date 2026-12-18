// What the phone app reads from a saved credit card plan, and its best-card answers.
// The planner engine and earn rates stay on the server: only card ids and yearly totals leave it.
import { createHash } from "node:crypto";

const ID_RE = /^[a-z0-9]{1,39}$/;

export function heldIds(data: unknown): string[] {
  const held = data && typeof data === "object" ? (data as Record<string, unknown>)["held"] : null;
  if (!Array.isArray(held)) return [];
  return [...new Set(held.filter((x): x is string => typeof x === "string" && ID_RE.test(x)))].slice(0, 40);
}

export function hasSpends(data: unknown): boolean {
  const spend = data && typeof data === "object" ? (data as Record<string, unknown>)["spend"] : null;
  if (!spend || typeof spend !== "object" || Array.isArray(spend)) return false;
  return Object.values(spend as Record<string, unknown>).some((v) => typeof v === "number" && v > 0);
}

/** The saved list with the phone's cards in it. Entries the phone cannot know (not planner card ids) are kept. */
export function withHeld(data: unknown, next: string[]): string[] {
  const held = data && typeof data === "object" ? (data as Record<string, unknown>)["held"] : null;
  const unknown = Array.isArray(held) ? held.filter((x) => !(typeof x === "string" && ID_RE.test(x))) : [];
  return [...unknown, ...new Set(next)] as string[];
}

/** True when every id is a card in the planner's current card list. */
export async function allPlannerCards(ids: string[]): Promise<boolean> {
  const seed = await import("@/server/card-planner/dataset-seed.server");
  const cards = (JSON.parse(seed.DATASET_SEED) as { data: { CARDS?: { id?: unknown }[] } }).data.CARDS ?? [];
  const known = new Set(cards.map((c) => c.id));
  return ids.every((id) => known.has(id));
}

type Lineup = { cardIds: string[]; yearlyValueRupees: number };
export type BestCardsAnswer = { hasSpends: boolean; keepingYours: Lineup | null; startingFresh: Lineup | null };

export class PlannerBusy extends Error {}

/** The best line-ups for a saved plan's spends and settings, with the cards the phone says are held. */
export async function bestCardsFor(userId: string, data: unknown, held: string[]): Promise<BestCardsAnswer> {
  if (!hasSpends(data)) return { hasSpends: false, keepingYours: null, startingFresh: null };
  const P = await import("@/server/card-planner/planner.server");
  const cfg = P.cleanCfg({ ...(data as Record<string, unknown>), held, mode: "around" });
  if (!cfg) return { hasSpends: false, keepingYours: null, startingFresh: null };
  const db = await P.serverDb();
  const who = createHash("sha256").update("app|" + userId).digest("hex").slice(0, 16);
  if (!(await P.rateOk(db, "cp:app:" + who, 3600, 120))) throw new PlannerBusy();
  const found = (await P.search(db, cfg)) as { sList?: unknown; aList?: unknown };

  const seed = await import("@/server/card-planner/dataset-seed.server");
  const cards = (JSON.parse(seed.DATASET_SEED) as { data: { CARDS?: { id?: unknown }[] } }).data.CARDS ?? [];
  const top = (list: unknown): Lineup | null => {
    const first = Array.isArray(list) ? (list[0] as { ids?: unknown; net?: unknown } | undefined) : undefined;
    if (!first || !Array.isArray(first.ids) || typeof first.net !== "number" || !Number.isFinite(first.net)) return null;
    const cardIds: string[] = [];
    for (const i of first.ids) {
      const id = typeof i === "number" ? cards[i]?.id : undefined;
      if (typeof id !== "string" || !ID_RE.test(id)) return null;
      cardIds.push(id);
    }
    return cardIds.length ? { cardIds, yearlyValueRupees: Math.round(first.net) } : null;
  };
  return { hasSpends: true, keepingYours: held.length ? top(found.aList) : null, startingFresh: top(found.sList) };
}

// ---------- Home and Pay ----------
type Line = { t?: { via?: unknown } };
type CatAnswer = { card?: unknown; amt?: unknown; val?: unknown; lines?: Line[] };
type Engine = {
  catValue(state: unknown, category: string, cardId: string): CatAnswer;
  bestSel(state: unknown, cardIds: string[]): Record<string, string>;
  spendPlan(state: unknown, sel: Record<string, string>): { by: Record<string, CatAnswer> };
  scoreCards(state: unknown, cardIds: string[]): unknown;
};
type SeedData = {
  CARDS?: { id?: unknown }[];
  CATS?: { id?: unknown; name?: unknown; g?: unknown }[];
  MERCHANTS?: unknown[];
  MER_POPULAR?: { all?: unknown };
};

let seedMemo: { version: string; data: SeedData } | null = null;
async function seedData(): Promise<SeedData> {
  const seed = await import("@/server/card-planner/dataset-seed.server");
  if (!seedMemo || seedMemo.version !== seed.DATASET_VERSION) {
    seedMemo = { version: seed.DATASET_VERSION, data: (JSON.parse(seed.DATASET_SEED) as { data: SeedData }).data };
  }
  return seedMemo.data;
}

const str = (v: unknown) => (typeof v === "string" ? v : "");
const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : 0);
const howOf = (a: CatAnswer) => str(a.lines?.[0]?.t?.via).slice(0, 300);

async function categories() {
  return ((await seedData()).CATS ?? [])
    .map((c) => ({ id: str(c.id), name: str(c.name), group: str(c.g) }))
    .filter((c) => c.id && c.name);
}

/** The kinds of spend and the shops the Pay screen can look up. Names only: no rates. */
export async function payPlaces() {
  const d = await seedData();
  const cats = await categories();
  const known = new Set(cats.map((c) => c.id));
  const merchants = (d.MERCHANTS ?? []).flatMap((m) => {
    if (!Array.isArray(m)) return [];
    const [id, name, also, categoryId] = m as unknown[];
    if (typeof id !== "string" || typeof name !== "string" || typeof categoryId !== "string" || !known.has(categoryId)) return [];
    return [{ id, name, alsoCalled: Array.isArray(also) ? also.filter((x): x is string => typeof x === "string") : [], categoryId }];
  });
  const ids = new Set(merchants.map((m) => m.id));
  const popular = Array.isArray(d.MER_POPULAR?.all) ? d.MER_POPULAR.all.filter((x): x is string => typeof x === "string" && ids.has(x)) : [];
  return { categories: cats, merchants, popularMerchantIds: popular };
}

async function engineFor(userId: string, kind: string, perHour: number): Promise<{ P: typeof import("@/server/card-planner/planner.server"); ENG: Engine }> {
  const P = await import("@/server/card-planner/planner.server");
  const db = await P.serverDb();
  const who = createHash("sha256").update("app|" + userId).digest("hex").slice(0, 16);
  if (!(await P.rateOk(db, `cp:app${kind}:` + who, 3600, perHour))) throw new PlannerBusy();
  return { P, ENG: (await P.getEngineForSeed()) as Engine };
}

async function knownCards(ids: string[]): Promise<string[]> {
  const known = new Set(((await seedData()).CARDS ?? []).map((c) => c.id));
  return [...new Set(ids)].filter((id) => known.has(id));
}

export class UnknownCategory extends Error {}

/**
 * How each held card does on one purchase: the same sum as the website's Pay lookup. The purchase replaces that
 * category's monthly spend in the saved plan (or an empty plan), so shared monthly caps count as they do there.
 */
export async function cardsToPayWith(userId: string, data: unknown, held: string[], categoryId: string, amountRupees: number) {
  if (!(await categories()).some((c) => c.id === categoryId)) throw new UnknownCategory();
  const cards = await knownCards(held);
  if (!cards.length) return { cards: [] };
  const { P, ENG } = await engineFor(userId, "p", 600);
  const base = data && typeof data === "object" && !Array.isArray(data) ? (data as Record<string, unknown>) : {};
  const spend = base["spend"] && typeof base["spend"] === "object" && !Array.isArray(base["spend"]) ? (base["spend"] as Record<string, unknown>) : {};
  const state = P.cleanCfg({ ...base, held: cards, spend: { ...spend, [categoryId]: amountRupees } });
  if (!state) return { cards: [] };
  const out = cards.map((cardId) => {
    const a = ENG.catValue(state, categoryId, cardId);
    return { cardId, valueRupees: Math.round(num(a.val)), how: howOf(a) };
  });
  return { cards: out.sort((a, b) => b.valueRupees - a.valueRupees) };
}

/** Home: the held cards' yearly value on the saved spends, and the card to use for each kind of spend. */
export async function homeFor(userId: string, data: unknown, held: string[]) {
  const none = { hasSpends: hasSpends(data), yearlyValueRupees: null, uses: [] };
  const cards = await knownCards(held);
  if (!none.hasSpends || !cards.length) return none;
  const { P, ENG } = await engineFor(userId, "h", 240);
  const state = P.cleanCfg({ ...(data as Record<string, unknown>), held: cards });
  if (!state) return none;
  const plan = ENG.spendPlan(state, ENG.bestSel(state, cards));
  const uses = (await categories()).flatMap((c) => {
    const a = plan.by[c.id];
    const cardId = a ? str(a.card) : "";
    if (!a || !ID_RE.test(cardId) || num(a.amt) <= 0) return [];
    return [{ categoryId: c.id, categoryName: c.name, cardId, monthlySpendRupees: Math.round(num(a.amt)), yearlyValueRupees: Math.round(num(a.val) * 12), how: howOf(a) }];
  });
  const yearly = ENG.scoreCards(state, cards);
  return { hasSpends: true, yearlyValueRupees: typeof yearly === "number" && Number.isFinite(yearly) ? Math.round(yearly) : null, uses };
}
