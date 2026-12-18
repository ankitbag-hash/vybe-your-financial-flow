// lovable-skill: expo-backend-api@14. Generated from src/routes/api/public/ by `bun run gen:api`; do not edit.
import { api, setTokenProvider } from "./lovable-api";
import { getAccessToken } from "./api-auth";

export { ApiError } from "./lovable-api";

setTokenProvider(getAccessToken);

export interface FindBestCardsInput {
  /**
   * @maxItems 40
   */
  heldCardIds: string[];
}
export interface FindBestCardsOutput {
  hasSpends: boolean;
  keepingYours: {
    cardIds: string[];
    yearlyValueRupees: number;
  } | null;
  startingFresh: {
    cardIds: string[];
    yearlyValueRupees: number;
  } | null;
}
export function findBestCards(input: FindBestCardsInput): Promise<FindBestCardsOutput> {
  return api.post<FindBestCardsOutput>(`/api/public/planner-best-cards`, input);
}

export interface FindCardToPayInput {
  /**
   * @maxItems 40
   */
  heldCardIds: string[];
  categoryId: string;
  amountRupees: number;
}
export interface FindCardToPayOutput {
  cards: {
    cardId: string;
    valueRupees: number;
    how: string;
  }[];
}
export function findCardToPay(input: FindCardToPayInput): Promise<FindCardToPayOutput> {
  return api.post<FindCardToPayOutput>(`/api/public/planner-pay`, input);
}

export interface GetPlannerHomeInput {
  /**
   * @maxItems 40
   */
  heldCardIds: string[];
}
export interface GetPlannerHomeOutput {
  hasSpends: boolean;
  yearlyValueRupees: number | null;
  uses: {
    categoryId: string;
    categoryName: string;
    cardId: string;
    monthlySpendRupees: number;
    yearlyValueRupees: number;
    how: string;
  }[];
}
export function getPlannerHome(input: GetPlannerHomeInput): Promise<GetPlannerHomeOutput> {
  return api.post<GetPlannerHomeOutput>(`/api/public/planner-home`, input);
}

export interface GetPlannerPlanOutput {
  hasPlan: boolean;
  heldCardIds: string[];
  hasSpends: boolean;
  savedAt: string | null;
}
export function getPlannerPlan(): Promise<GetPlannerPlanOutput> {
  return api.get<GetPlannerPlanOutput>(`/api/public/planner-plan`);
}

export interface ListPayPlacesOutput {
  categories: {
    id: string;
    name: string;
    group: string;
  }[];
  merchants: {
    id: string;
    name: string;
    alsoCalled: string[];
    categoryId: string;
  }[];
  popularMerchantIds: string[];
}
export function listPayPlaces(): Promise<ListPayPlacesOutput> {
  return api.get<ListPayPlacesOutput>(`/api/public/planner-pay`);
}

export interface ListPlannerCardsOutput {
  dataVersion: string;
  cards: {
    id: string;
    name: string;
    shortName: string;
    bank: string;
    yearlyFeeRupees: number;
    imageUrl: string;
  }[];
}
export function listPlannerCards(): Promise<ListPlannerCardsOutput> {
  return api.get<ListPlannerCardsOutput>(`/api/public/planner-cards`);
}

export interface SetPlannerHeldCardsInput {
  /**
   * @maxItems 40
   */
  heldCardIds: string[];
  savedAt: string;
}
export interface SetPlannerHeldCardsOutput {
  hasPlan: boolean;
  heldCardIds: string[];
  hasSpends: boolean;
  savedAt: string | null;
}
export function setPlannerHeldCards(input: SetPlannerHeldCardsInput): Promise<SetPlannerHeldCardsOutput> {
  return api.put<SetPlannerHeldCardsOutput>(`/api/public/planner-plan`, input);
}
