import { z } from "zod/v4";

// Shapes the phone app receives about a saved credit card plan. No server imports here.
export const PlannerCardId = z.string().regex(/^[a-z0-9]{1,39}$/);

export const PlannerPlan = z.object({
  hasPlan: z.boolean(),
  heldCardIds: z.array(PlannerCardId),
  hasSpends: z.boolean(),
  savedAt: z.iso.datetime({ offset: true }).nullable(),
});

export const CardLineup = z.object({
  cardIds: z.array(PlannerCardId),
  yearlyValueRupees: z.number(),
});

export const BestCards = z.object({
  hasSpends: z.boolean(),
  keepingYours: CardLineup.nullable(),
  startingFresh: CardLineup.nullable(),
});
