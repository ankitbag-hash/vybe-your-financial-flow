import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useSyncExternalStore } from "react";

import { ApiError, getPlannerPlan, setPlannerHeldCards } from "@/lib/api.gen";
import { mergeHeld, sameCards } from "@/lib/plan-merge";
import { useSession } from "@/lib/supabase-auth";
import { getHeld, heldLoaded, onHeldChange, setHeld } from "@/lib/wallet";

export type SavedPlan = "signed-out" | "loading" | "failed" | "none" | "no-spends" | "ready";
type Store = { userId: string | null; plan: SavedPlan; saveFailed: boolean };

// The list this phone and the account last agreed on, per account, so later changes on either side can be told apart.
const BASE_KEY = "vybemoney.cards.synced.v1";

let store: Store = { userId: null, plan: "signed-out", saveFailed: false };
const listeners = new Set<() => void>();
// Set while a signed-in account has a saved plan: the cards and time of the account's copy as last read or written.
let synced: { userId: string; savedAt: string; base: readonly string[] } | null = null;
let timer: ReturnType<typeof setTimeout> | null = null;
let saving = false;
let run = 0;

function update(next: Partial<Store>) {
  store = { ...store, ...next };
  listeners.forEach((l) => l());
}

function agree(userId: string, savedAt: string, base: readonly string[]) {
  synced = { userId, savedAt, base };
  AsyncStorage.setItem(BASE_KEY, JSON.stringify({ userId, ids: base })).catch(() => {});
}

async function readBase(userId: string): Promise<string[] | null> {
  try {
    const parsed: unknown = JSON.parse((await AsyncStorage.getItem(BASE_KEY)) ?? "null");
    if (!parsed || typeof parsed !== "object") return null;
    const { userId: owner, ids } = parsed as { userId?: unknown; ids?: unknown };
    return owner === userId && Array.isArray(ids) ? ids.filter((x): x is string => typeof x === "string") : null;
  } catch {
    return null;
  }
}

async function load(userId: string) {
  const mine = ++run;
  synced = null;
  update({ userId, plan: "loading" });
  try {
    const out = await getPlannerPlan();
    await heldLoaded;
    if (mine !== run) return;
    if (out.hasPlan && out.savedAt) {
      const merged = mergeHeld(out.heldCardIds, getHeld(), await readBase(userId));
      if (mine !== run) return;
      agree(userId, out.savedAt, out.heldCardIds);
      if (!sameCards(merged, getHeld())) setHeld(merged);
      else schedule();
    }
    update({ plan: !out.hasPlan ? "none" : out.hasSpends ? "ready" : "no-spends" });
  } catch {
    if (mine === run) update({ plan: "failed" });
  }
}

function schedule() {
  if (!synced || sameCards(getHeld(), synced.base)) return;
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => void save(), 700);
}

async function save() {
  timer = null;
  if (!synced || saving) return;
  const at = synced;
  const sent = [...getHeld()];
  if (sameCards(sent, at.base)) return;
  saving = true;
  try {
    const out = await setPlannerHeldCards({ heldCardIds: sent, savedAt: at.savedAt });
    if (synced === at && out.savedAt) {
      agree(at.userId, out.savedAt, sent);
      update({ saveFailed: false });
    }
  } catch (e) {
    // The account's copy changed elsewhere since it was read: read it again and bring the two together.
    if (synced === at && e instanceof ApiError && (e.status === 409 || e.status === 404)) void load(at.userId);
    else if (synced === at) update({ saveFailed: true });
  } finally {
    saving = false;
    schedule();
  }
}

onHeldChange(schedule);

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
const snapshot = () => store;

/** The signed-in person's saved plan. Its cards and this phone's cards are kept in step, both ways. */
export function useSavedPlan(): { plan: SavedPlan; email: string | null; saveFailed: boolean; retry: () => void } {
  const { session, loading } = useSession();
  const userId = session?.user.id ?? null;
  const state = useSyncExternalStore(subscribe, snapshot, snapshot);

  useEffect(() => {
    if (loading || store.userId === userId) return;
    if (userId) void load(userId);
    else {
      run++;
      synced = null;
      update({ userId: null, plan: "signed-out", saveFailed: false });
    }
  }, [userId, loading]);

  const plan: SavedPlan = loading ? "loading" : !userId ? "signed-out" : state.userId === userId ? state.plan : "loading";
  return {
    plan,
    email: session?.user.email ?? null,
    saveFailed: state.saveFailed,
    retry: () => {
      if (!userId) return;
      if (synced) void save();
      else void load(userId);
    },
  };
}
