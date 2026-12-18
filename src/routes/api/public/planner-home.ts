import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod/v4";

import { apiError, apiHandlers, apiPost } from "@/lib/api-route";
import { PlannerCardId, PlannerHome } from "@/lib/api-schemas/planner-plan";

// The phone app's Home, for signed-in people only: what the cards on the phone are worth in a year on the spends in
// the person's own saved plan, and which of those cards to use for each kind of spend. Worked out by the planner
// engine on the server; no earn-rate tables are sent.
export const Route = createFileRoute("/api/public/planner-home")({
  server: {
    handlers: apiHandlers(
      apiPost({
        name: "getPlannerHome",
        input: z.object({ heldCardIds: z.array(PlannerCardId).max(40) }),
        output: PlannerHome,
        handler: async ({ input, supabase, userId, request }) => {
          const F = await import("@/lib/planner-forward.server");
          const live = await F.askLivePlanner(request, "/api/public/planner-home", input);
          if (live !== undefined) return PlannerHome.parse(live);
          const { data, error } = await supabase.from("card_planner_state").select("data").maybeSingle();
          if (error) throw error;
          const A = await import("@/lib/planner-app.server");
          try {
            return await A.homeFor(userId, data?.data ?? null, input.heldCardIds);
          } catch (e) {
            if (e instanceof A.PlannerBusy) throw apiError(429, "Too many requests. Please try again later.");
            throw e;
          }
        },
      }),
    ),
  },
});
