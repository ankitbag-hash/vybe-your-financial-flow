// lovable-skill: expo-backend-api@14. Generated from src/routes/api/public/ by `bun run gen:api`; do not edit.
import { api, setTokenProvider } from "./lovable-api";
import { getAccessToken } from "./api-auth";

export { ApiError } from "./lovable-api";

setTokenProvider(getAccessToken);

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
