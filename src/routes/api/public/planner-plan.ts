import { createFileRoute } from "@tanstack/react-router";

import { apiGet, apiHandlers } from "@/lib/api-route";
import { PlannerPlan } from "@/lib/api-schemas/planner-plan";

// The signed-in person's own saved credit card plan, as the phone app needs it: which cards they hold and whether
// they have entered spends. Read through their own session, so the table's owner-only rules apply. Nothing is written.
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
    ),
  },
});
