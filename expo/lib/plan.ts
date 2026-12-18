import { useEffect, useState } from "react";

import { getPlannerPlan } from "@/lib/api.gen";
import { useSession } from "@/lib/supabase-auth";
import { mergeSavedCards } from "@/lib/wallet";

export type SavedPlan = "signed-out" | "loading" | "failed" | "none" | "no-spends" | "ready";

/** Reads the signed-in person's saved plan and brings its cards onto this phone. */
export function useSavedPlan(): { plan: SavedPlan; email: string | null; retry: () => void } {
  const { session, loading } = useSession();
  const userId = session?.user.id ?? null;
  const [state, setState] = useState<{ userId: string | null; plan: SavedPlan }>({ userId: null, plan: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!userId) return;
    let stale = false;
    setState({ userId, plan: "loading" });
    getPlannerPlan()
      .then(async (out) => {
        if (stale) return;
        if (out.hasPlan) await mergeSavedCards(out.heldCardIds);
        if (!stale) setState({ userId, plan: !out.hasPlan ? "none" : out.hasSpends ? "ready" : "no-spends" });
      })
      .catch(() => {
        if (!stale) setState({ userId, plan: "failed" });
      });
    return () => {
      stale = true;
    };
  }, [userId, attempt]);

  const plan: SavedPlan = loading ? "loading" : !userId ? "signed-out" : state.userId === userId ? state.plan : "loading";
  return { plan, email: session?.user.email ?? null, retry: () => setAttempt((n) => n + 1) };
}
