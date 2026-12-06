import { createFileRoute } from "@tanstack/react-router";

// Sends the planner runtime (card data, the browser part of the engine, and the interface) to a
// browser that holds a valid visitor pass. Not cacheable; each copy carries a short reference to trace reuse.
// POST (Release G2): a first visit gets its visitor pass and the runtime in one request instead of two;
// the pass comes back in the x-vm-pass header, the public sign-in settings in x-vm-sb.
const JS_HEADERS = {
  "content-type": "text/javascript; charset=utf-8",
  "cache-control": "private, no-store",
  "x-content-type-options": "nosniff",
  "x-robots-tag": "noindex",
};
export const Route = createFileRoute("/api/public/card-planner/runtime")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const P = await import("@/server/card-planner/planner.server");
        if (!P.originOk(request)) return P.json({ error: "Not allowed" }, 403);
        try {
          const nonce = P.checkPass(request);
          if (!nonce) return P.json({ error: "Pass expired" }, 401);
          const db = await P.serverDb();
          if (!(await P.rateOk(db, "cp:r:" + P.ipKey(request), 3600, 40))) return P.json({ error: "Too many requests. Please try again later." }, 429);
          const ref = P.refFor(nonce, P.ipKey(request));
          const js = await P.runtimeFor(db, ref);
          console.info("card-planner runtime", ref);
          return new Response(js, { headers: JS_HEADERS });
        } catch (e) {
          console.error("card-planner runtime", e);
          return P.json({ error: "Unavailable" }, 503);
        }
      },
      POST: async ({ request }) => {
        const P = await import("@/server/card-planner/planner.server");
        if (!P.originOk(request)) return P.json({ error: "Not allowed" }, 403);
        try {
          const db = await P.serverDb();
          // the same two limits as the separate session and runtime requests
          if (!(await P.rateOk(db, "cp:s:" + P.ipKey(request), 3600, 60))) return P.json({ error: "Too many requests. Please try again later." }, 429);
          if (!(await P.rateOk(db, "cp:r:" + P.ipKey(request), 3600, 40))) return P.json({ error: "Too many requests. Please try again later." }, 429);
          const { pass, exp } = P.issuePass(request);
          const nonce = pass.split(".")[2];
          const ref = P.refFor(nonce, P.ipKey(request));
          const js = await P.runtimeFor(db, ref);
          const sb = P.sbPublic();
          console.info("card-planner runtime", ref);
          return new Response(js, {
            headers: { ...JS_HEADERS, "x-vm-pass": pass, "x-vm-pass-exp": String(exp), ...(sb ? { "x-vm-sb": encodeURIComponent(JSON.stringify(sb)) } : {}) },
          });
        } catch (e) {
          console.error("card-planner runtime", e);
          return P.json({ error: "Unavailable" }, 503);
        }
      },
    },
  },
});
