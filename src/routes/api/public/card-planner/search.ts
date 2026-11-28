import { createFileRoute } from "@tanstack/react-router";

// Runs the planner's optimiser search on the server. The browser sends only the inputs the search needs
// (spends, cards held, plan settings); they are used for this answer and not saved.
export const Route = createFileRoute("/api/public/card-planner/search")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const P = await import("@/server/card-planner/planner.server");
        if (!P.originOk(request)) return P.json({ error: "Not allowed" }, 403);
        if (!P.checkPass(request)) return P.json({ error: "Pass expired" }, 401);
        const raw = await request.text();
        if (raw.length > 100_000) return P.json({ error: "Too large" }, 413);
        let body: any;
        try { body = JSON.parse(raw); } catch { return P.json({ error: "Bad request" }, 400); }
        const cfg = P.cleanCfg(body && body.cfg);
        if (!cfg) return P.json({ error: "Bad request" }, 400);
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        if (!(await P.rateOk(supabaseAdmin as any, "cp:q:" + P.ipKey(request), 3600, 900))) return P.json({ error: "Too many requests. Please try again later." }, 429);
        try {
          const t = Date.now();
          const f = await P.search(supabaseAdmin as any, cfg);
          return P.json({ f, ms: Date.now() - t });
        } catch (e) {
          console.error("card-planner search", e);
          return P.json({ error: "Unavailable" }, 503);
        }
      },
    },
  },
});
