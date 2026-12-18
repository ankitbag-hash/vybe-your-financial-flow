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
