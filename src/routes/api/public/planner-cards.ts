import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod/v4";

import { apiGet, apiHandlers } from "@/lib/api-route";

// The card names, banks and yearly fees the phone app lists. These are the same public facts shown on the card
// pages; earn rates, caps and the engine stay on the server and are not sent.
const PlannerCard = z.object({
  id: z.string(),
  name: z.string(),
  shortName: z.string(),
  bank: z.string(),
  yearlyFeeRupees: z.number(),
  imageUrl: z.url(),
});

type Row = { id: string; name: string; shortName: string; bank: string; yearlyFeeRupees: number };
let cached: { version: string; rows: Row[] } | null = null;

export const Route = createFileRoute("/api/public/planner-cards")({
  server: {
    handlers: apiHandlers(
      apiGet({
        name: "listPlannerCards",
        public: true,
        output: z.object({ dataVersion: z.string(), cards: z.array(PlannerCard) }),
        handler: async () => {
          const seed = await import("@/server/card-planner/dataset-seed.server");
          if (!cached || cached.version !== seed.DATASET_VERSION) {
            const parsed = JSON.parse(seed.DATASET_SEED) as { data: { CARDS?: Record<string, unknown>[] } };
            const rows: Row[] = [];
            for (const c of parsed.data.CARDS ?? []) {
              const id = c["id"], name = c["name"];
              if (typeof id !== "string" || typeof name !== "string" || !/^[a-z0-9]+$/.test(id)) continue;
              rows.push({
                id,
                name,
                shortName: typeof c["short"] === "string" ? c["short"] : name,
                bank: typeof c["bank"] === "string" ? c["bank"] : "",
                yearlyFeeRupees: typeof c["fee"] === "number" ? c["fee"] : 0,
              });
            }
            cached = { version: seed.DATASET_VERSION, rows };
          }
          // Card pictures come from the live site, which anyone can open: a preview address asks for a login a phone does not have.
          const base = "https://vybemoney.co.in";
          return {
            dataVersion: cached.version,
            cards: cached.rows.map((r) => ({ ...r, imageUrl: `${base}/creditcardplanner/cards/${r.id}.webp?v=2` })),
          };
        },
      }),
    ),
  },
});
