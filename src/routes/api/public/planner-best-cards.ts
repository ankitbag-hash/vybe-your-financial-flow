import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod/v4";

import { apiError, apiHandlers, apiPost } from "@/lib/api-route";
import { BestCards, PlannerCardId } from "@/lib/api-schemas/planner-plan";

const FORWARDED = ["Authorization", "API-Version", "App-Version", "App-Platform", "App-Env"];

// Best-card answers for the phone app, for signed-in people only. The answer uses the spends and settings in the
// person's own saved plan with the cards their phone lists, and returns card ids and yearly totals: no earn rates.
// The planner engine runs only on vybemoney.co.in, so the app's own host passes the same signed-in request on to it.
export const Route = createFileRoute("/api/public/planner-best-cards")({
  server: {
    handlers: apiHandlers(
      apiPost({
        name: "findBestCards",
        input: z.object({ heldCardIds: z.array(PlannerCardId).max(40) }),
        output: BestCards,
        handler: async ({ input, supabase, userId, request }) => {
          const P = await import("@/server/card-planner/planner.server");
          if (P.elsewhere(request)) {
            const headers: Record<string, string> = { "Content-Type": "application/json" };
            for (const name of FORWARDED) {
              const value = request.headers.get(name);
              if (value) headers[name] = value;
            }
            let res: Response;
            try {
              res = await fetch(new URL("/api/public/planner-best-cards", P.REAL_PLANNER), {
                method: "POST",
                headers,
                body: JSON.stringify(input),
                signal: AbortSignal.timeout(20_000),
              });
            } catch (e) {
              console.error("planner-best-cards forward", e instanceof Error ? e.message : e);
              throw apiError(503, "Best-card answers are not available right now");
            }
            if (res.status === 429) throw apiError(429, "Too many requests. Please try again later.");
            if (!res.ok) {
              console.error("planner-best-cards forward status", res.status);
              throw apiError(503, "Best-card answers are not available right now");
            }
            return BestCards.parse(await res.json());
          }
          const { data, error } = await supabase.from("card_planner_state").select("data").maybeSingle();
          if (error) throw error;
          const A = await import("@/lib/planner-app.server");
          try {
            return await A.bestCardsFor(userId, data?.data ?? null, [...new Set(input.heldCardIds)]);
          } catch (e) {
            if (e instanceof A.PlannerBusy) throw apiError(429, "Too many requests. Please try again later.");
            throw e;
          }
        },
      }),
    ),
  },
});
