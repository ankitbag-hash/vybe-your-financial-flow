import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSyncExternalStore } from "react";

// The cards this person holds, as planner card ids: the same list the website keeps as `held` in a saved plan.
// `removed` remembers cards taken off on this phone, so a saved plan read later does not bring them back.
const KEY = "vybemoney.cards.held.v1";
const REMOVED_KEY = "vybemoney.cards.removed.v1";

let held: readonly string[] = [];
let removed: readonly string[] = [];
const listeners = new Set<() => void>();

function set(next: readonly string[], nextRemoved: readonly string[] = removed) {
  held = next;
  listeners.forEach((l) => l());
  AsyncStorage.setItem(KEY, JSON.stringify(next)).catch(() => {});
  if (nextRemoved !== removed) {
    removed = nextRemoved;
    AsyncStorage.setItem(REMOVED_KEY, JSON.stringify(nextRemoved)).catch(() => {});
  }
}

function strings(raw: string | null): string[] {
  if (!raw) return [];
  const parsed: unknown = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
}

const loaded = Promise.all([AsyncStorage.getItem(KEY), AsyncStorage.getItem(REMOVED_KEY)])
  .then(([h, r]) => {
    held = strings(h);
    removed = strings(r);
    listeners.forEach((l) => l());
  })
  .catch(() => {});

const without = (list: readonly string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : list);

export function addCard(id: string) {
  if (!held.includes(id)) set([...held, id], without(removed, id));
}

export function removeCard(id: string) {
  if (held.includes(id)) set(without(held, id), removed.includes(id) ? removed : [...removed, id]);
}

/** Puts a removed card back where it was. */
export function restoreCard(id: string, index: number) {
  if (held.includes(id)) return;
  const next = [...held];
  next.splice(Math.min(index, next.length), 0, id);
  set(next, without(removed, id));
}

/** Brings the cards of a saved plan onto this phone: they lead the list, and cards added here stay. */
export async function mergeSavedCards(saved: readonly string[]) {
  await loaded;
  const kept = saved.filter((id) => !removed.includes(id));
  const next = [...kept, ...held.filter((id) => !kept.includes(id))];
  if (next.length !== held.length || next.some((id, i) => id !== held[i])) set(next);
}

export function useHeldCards(): readonly string[] {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => held,
    () => held,
  );
}
