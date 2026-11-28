import { createFileRoute } from "@tanstack/react-router";

// Sends the planner runtime (card data from Supabase, the browser part of the engine, and the interface) to a
// browser that holds a valid visitor pass. Not cacheable; each copy carries a short reference to trace reuse.
export const Route = createFileRoute("/api/public/card-planner/runtime")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const P = await import("@/server/card-planner/planner.server");
        if (!P.originOk(request)) return P.json({ error: "Not allowed" }, 403);
        const nonce = P.checkPass(request);
        if (!nonce) return P.json({ error: "Pass expired" }, 401);
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        if (!(await P.rateOk(supabaseAdmin as any, "cp:r:" + P.ipKey(request), 3600, 40))) return P.json({ error: "Too many requests. Please try again later." }, 429);
        try {
          const ref = P.refFor(nonce, P.ipKey(request));
          const js = await P.runtimeFor(supabaseAdmin as any, ref);
          console.info("card-planner runtime", ref);
          return new Response(js, {
            headers: {
              "content-type": "text/javascript; charset=utf-8",
              "cache-control": "private, no-store",
              "x-content-type-options": "nosniff",
              "x-robots-tag": "noindex",
            },
          });
        } catch (e) {
          console.error("card-planner runtime", e);
          return P.json({ error: "Unavailable" }, 503);
        }
      },
    },
  },
});
