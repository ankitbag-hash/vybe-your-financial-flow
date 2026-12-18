import { createFileRoute } from "@tanstack/react-router";

import { z } from "zod/v4";

import { apiError, apiGet, apiHandlers, apiPut } from "@/lib/api-route";
import { PlannerCardId, PlannerPlan } from "@/lib/api-schemas/planner-plan";

// The signed-in person's own saved credit card plan, as the phone app needs it: which cards they hold and whether
// they have entered spends. Read and written through their own session, so the table's owner-only rules apply.
// A change from the phone touches only the list of cards held in an existing plan; every other part stays as saved.
export const Route = createFileRoute("/api/public/planner-plan")({
  server: {
    handlers: apiHandlers(
      apiGet({
        name: "getPlannerPlan",
        output: PlannerPlan,
        handler: async ({ supabase }) => {
          const { data, error } = await supabase.from("card_planner_state").select("data, updated_at").maybeSingle();
          if (error) throw error;
          if (!data) return { hasPlan: false, heldCardIds: [], hasSpends: false, savedAt: null };
          const A = await import("@/lib/planner-app.server");
          return {
            hasPlan: true,
            heldCardIds: A.heldIds(data.data),
            hasSpends: A.hasSpends(data.data),
            savedAt: new Date(data.updated_at).toISOString(),
          };
        },
      }),
      apiPut({
        name: "setPlannerHeldCards",
        // savedAt is the time the phone last read: a plan changed since then (on the website, say) is not overwritten
        input: z.object({ heldCardIds: z.array(PlannerCardId).max(40), savedAt: z.iso.datetime({ offset: true }) }),
        output: PlannerPlan,
        handler: async ({ input, supabase, userId }) => {
          const { data: row, error } = await supabase.from("card_planner_state").select("data, updated_at").maybeSingle();
          if (error) throw error;
          if (!row) throw apiError(404, "No saved plan");
          if (new Date(row.updated_at).getTime() !== new Date(input.savedAt).getTime()) throw apiError(409, "The saved plan has changed");
          const A = await import("@/lib/planner-app.server");
          if (!row.data || typeof row.data !== "object" || Array.isArray(row.data)) throw apiError(409, "The saved plan cannot be changed from the app");
          if (!(await A.allPlannerCards(input.heldCardIds))) throw apiError(400, "Unknown card");
          const next = { ...row.data, held: A.withHeld(row.data, input.heldCardIds) };
          const { data: saved, error: e2 } = await supabase
            .from("card_planner_state")
            .update({ data: next })
            .eq("user_id", userId)
            .eq("updated_at", row.updated_at)
            .select("data, updated_at")
            .maybeSingle();
          if (e2) throw e2;
          if (!saved) throw apiError(409, "The saved plan has changed");
          return {
            hasPlan: true,
            heldCardIds: A.heldIds(saved.data),
            hasSpends: A.hasSpends(saved.data),
            savedAt: new Date(saved.updated_at).toISOString(),
          };
        },
      }),
    ),
  },
});
