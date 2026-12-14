import { createFileRoute } from "@tanstack/react-router";

// Release G2: the Travel tab's country guides and airport table, held back from the planner runtime so the first
// load is smaller. Needs a valid visitor pass, like the runtime. The browser may keep it for an hour.
export const Route = createFileRoute("/api/public/card-planner/travel")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const P = await import("@/server/card-planner/planner.server");
        const away = P.elsewhere(request); if (away) return away;
        if (!P.originOk(request)) return P.json({ error: "Not allowed" }, 403);
        try {
          if (!P.checkPass(request)) return P.json({ error: "Pass expired" }, 401);
          const db = await P.serverDb();
          if (!(await P.rateOk(db, "cp:t:" + P.ipKey(request), 3600, 150))) return P.json({ error: "Too many requests. Please try again later." }, 429);
          const body = await P.travelFor(db);
          return new Response(body, {
            headers: { "content-type": "application/json", "cache-control": "private, max-age=3600", "x-content-type-options": "nosniff", "x-robots-tag": "noindex" },
          });
        } catch (e) {
          console.error("card-planner travel", e);
          return P.json({ error: "Unavailable" }, 503);
        }
      },
    },
  },
});
