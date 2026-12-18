import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod/v4";

import { apiError, apiGet, apiHandlers, apiPost } from "@/lib/api-route";
import { PayAnswer, PayPlaces, PlannerCardId } from "@/lib/api-schemas/planner-plan";

// The phone app's Pay, for signed-in people only. GET lists the shops and kinds of spend that can be looked up
// (names only). POST ranks the cards on the phone for one purchase with the planner engine, using the person's own
// saved plan so shared monthly caps count; it returns each card's rupee value and how to pay, not rate tables.
export const Route = createFileRoute("/api/public/planner-pay")({
  server: {
    handlers: apiHandlers(
      apiGet({
        name: "listPayPlaces",
        output: PayPlaces,
        handler: async () => (await import("@/lib/planner-app.server")).payPlaces(),
      }),
      apiPost({
        name: "findCardToPay",
        input: z.object({
          heldCardIds: z.array(PlannerCardId).max(40),
          categoryId: z.string().regex(/^[A-Za-z0-9_]{1,40}$/),
          amountRupees: z.number().int().min(1).max(5_000_000),
        }),
        output: PayAnswer,
        handler: async ({ input, supabase, userId, request }) => {
          const F = await import("@/lib/planner-forward.server");
          const live = await F.askLivePlanner(request, "/api/public/planner-pay", input);
          if (live !== undefined) return PayAnswer.parse(live);
          const { data, error } = await supabase.from("card_planner_state").select("data").maybeSingle();
          if (error) throw error;
          const A = await import("@/lib/planner-app.server");
          try {
            return await A.cardsToPayWith(userId, data?.data ?? null, input.heldCardIds, input.categoryId, input.amountRupees);
          } catch (e) {
            if (e instanceof A.PlannerBusy) throw apiError(429, "Too many requests. Please try again later.");
            if (e instanceof A.UnknownCategory) throw apiError(400, "That request was not understood");
            throw e;
          }
        },
      }),
    ),
  },
});
