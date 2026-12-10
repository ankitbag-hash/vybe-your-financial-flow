import { useEffect, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { usePlanner, type PlannerState } from "@/planner/store";
import { toast } from "sonner";

/**
 * Two-way sync between the zustand planner store and Supabase `planner_state`.
 *
 * - On sign-in: pulls the user's cloud row. If the row is empty/missing,
 *   the current local (guest) state is pushed up — that's the guest→account
 *   migration. If the cloud row already has data, cloud wins and hydrates
 *   the local store so all devices agree.
 * - While signed in: any change to the planner store is debounced and
 *   pushed to Supabase (RLS scopes it to the current user).
 * - On sign-out: sync stops; local (guest) store persists via zustand's
 *   own localStorage persistence.
 */

const SERIALIZABLE_KEYS: (keyof PlannerState)[] = [
  "name", "age", "retireAge", "lifeExpectancy", "metro",
  "monthlyIncome", "monthlyExpense", "assets", "savedAt",
  "inflation", "postRetReturn", "sipStepup",
  "taxRegime", "d80c", "d80d", "dccd1b", "dccd2", "otherIncome",
  "liabilities", "goals", "stocks", "banks", "cards",
  "mfHoldings", "xirrFlows", "documents", "lifeEvents",
  "mood", "streak",
];

function serialize(s: PlannerState): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const k of SERIALIZABLE_KEYS) out[k as string] = s[k];
  return out;
}

// Supabase's generated Json type is strict; the planner blob is JSON-safe so cast at the boundary.
type JsonSafe = Parameters<typeof JSON.stringify>[0];

function isMeaningful(data: Record<string, unknown> | null | undefined): boolean {
  if (!data || typeof data !== "object") return false;
  return Object.keys(data).length > 0;
}

export function useCloudSync() {
  const activeUserId = useRef<string | null>(null);
  const suppressPush = useRef(false);
  const pushWarned = useRef(false);
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let mounted = true;

    async function hydrate(userId: string) {
      const { data, error } = await supabase
        .from("planner_state")
        .select("data")
        .eq("user_id", userId)
        .maybeSingle();

      if (!mounted) return;
      if (error) {
        console.error("[cloud-sync] load failed", error);
        return;
      }

      if (data && isMeaningful(data.data as Record<string, unknown>)) {
        // Cloud has data → overwrite local store.
        suppressPush.current = true;
        usePlanner.getState().patch(data.data as Partial<PlannerState>);
        // Release suppression after the resulting subscribe tick.
        setTimeout(() => { suppressPush.current = false; }, 0);
        toast.success("Synced from cloud");
      } else {
        // First time on cloud → push local guest state up.
        const payload = serialize(usePlanner.getState());
        const { error: upErr } = await supabase
          .from("planner_state")
          .upsert({ user_id: userId, data: payload as unknown as JsonSafe as any }, { onConflict: "user_id" });
        if (upErr) console.error("[cloud-sync] initial push failed", upErr);
        else toast.success("Guest data saved to your account");
      }
    }

    function schedulePush(userId: string) {
      if (suppressPush.current) return;
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
      debounceTimer.current = setTimeout(async () => {
        const payload = serialize(usePlanner.getState());
        const { error } = await supabase
          .from("planner_state")
          .upsert({ user_id: userId, data: payload as unknown as JsonSafe as any }, { onConflict: "user_id" });
        if (error) {
          console.error("[cloud-sync] push failed", error);
          // Tell the person once per failure streak; their edit stays on this device and the next change retries.
          if (!pushWarned.current) {
            pushWarned.current = true;
            toast.error("Couldn't back up your latest change to your account. It's kept on this device; we'll try again on your next change.");
          }
        } else if (pushWarned.current) {
          pushWarned.current = false;
          toast.success("Backed up to your account again");
        }
      }, 1200);
    }

    // Subscribe to store changes; only push when signed in.
    const unsubStore = usePlanner.subscribe(() => {
      if (activeUserId.current) schedulePush(activeUserId.current);
    });

    // Auth lifecycle.
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      const uid = session?.user?.id ?? null;

      if (event === "SIGNED_OUT" || !uid) {
        activeUserId.current = null;
        if (debounceTimer.current) clearTimeout(debounceTimer.current);
        return;
      }

      if (event === "SIGNED_IN" || event === "INITIAL_SESSION" || event === "USER_UPDATED") {
        if (activeUserId.current === uid) return;
        activeUserId.current = uid;
        void hydrate(uid);
      }
    });

    return () => {
      mounted = false;
      unsubStore();
      sub.subscription.unsubscribe();
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
    };
  }, []);
}
