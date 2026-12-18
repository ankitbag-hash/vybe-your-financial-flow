import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSyncExternalStore } from "react";

// The cards this person holds, as planner card ids: the same list the website keeps as `held` in a saved plan.
const KEY = "vybemoney.cards.held.v1";

let held: readonly string[] = [];
const listeners = new Set<() => void>();

export function setHeld(next: readonly string[]) {
  held = next;
  listeners.forEach((l) => l());
  AsyncStorage.setItem(KEY, JSON.stringify(next)).catch(() => {});
}

export const getHeld = () => held;

export function onHeldChange(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Settles once the list kept on this phone has been read. */
export const heldLoaded: Promise<void> = AsyncStorage.getItem(KEY)
  .then((raw) => {
    if (!raw) return;
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      held = parsed.filter((x): x is string => typeof x === "string");
      listeners.forEach((l) => l());
    }
  })
  .catch(() => {});

export function addCard(id: string) {
  if (!held.includes(id)) setHeld([...held, id]);
}

export function removeCard(id: string) {
  if (held.includes(id)) setHeld(held.filter((x) => x !== id));
}

/** Puts a removed card back where it was. */
export function restoreCard(id: string, index: number) {
  if (held.includes(id)) return;
  const next = [...held];
  next.splice(Math.min(index, next.length), 0, id);
  setHeld(next);
}

export function useHeldCards(): readonly string[] {
  return useSyncExternalStore(onHeldChange, getHeld, getHeld);
}
