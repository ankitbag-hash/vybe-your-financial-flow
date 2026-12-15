import { createFileRoute } from "@tanstack/react-router";

// Issues a short-lived visitor pass for the credit card planner. The pass unlocks the planner runtime and the
// optimiser search for 30 minutes in this browser. No sign-in; nothing about the visitor is stored.
export const Route = createFileRoute("/api/public/card-planner/session")({
  server: {
    handlers: {
      // 15 Dec audit (L3): a plain visit gets a clear 405, not the site's HTML page
      GET: async () => new Response(JSON.stringify({ error: "Use POST" }), { status: 405, headers: { Allow: "POST", "Content-Type": "application/json", "Cache-Control": "no-store" } }),
      POST: async ({ request }) => {
        const P = await import("@/server/card-planner/planner.server");
        const away = P.elsewhere(request); if (away) return away;
        if (!P.originOk(request)) return P.json({ error: "Not allowed" }, 403);
        try {
          const db = await P.serverDb();
          if (!(await P.rateOk(db, "cp:s:" + P.ipKey(request), 3600, 250))) return P.json({ error: "Too many requests. Please try again later." }, 429);
          return P.json({ ...P.issuePass(request), sb: P.sbPublic() });
        } catch (e) {
          console.error("card-planner session", e);
          return P.json({ error: "Unavailable" }, 503);
        }
      },
    },
  },
});
