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

// Home: what the held cards are worth on the saved spends, and which card to use for each kind of spend.
export const CardUse = z.object({
  categoryId: z.string(),
  categoryName: z.string(),
  cardId: PlannerCardId,
  monthlySpendRupees: z.number(),
  yearlyValueRupees: z.number(),
  how: z.string(),
});
export const PlannerHome = z.object({
  hasSpends: z.boolean(),
  yearlyValueRupees: z.number().nullable(),
  uses: z.array(CardUse),
});

// Pay: the places and kinds of spend someone can look up, and how the held cards rank for one purchase.
export const PayPlaces = z.object({
  categories: z.array(z.object({ id: z.string(), name: z.string(), group: z.string() })),
  merchants: z.array(z.object({ id: z.string(), name: z.string(), alsoCalled: z.array(z.string()), categoryId: z.string() })),
  popularMerchantIds: z.array(z.string()),
});
export const PayAnswer = z.object({
  cards: z.array(z.object({ cardId: PlannerCardId, valueRupees: z.number(), how: z.string() })),
});
