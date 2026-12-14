import { createFileRoute } from "@tanstack/react-router";
// 10 Dec (OQ26, approved): loads per network address raised to 150 an hour (passes 250, travel data 150); mobile networks and offices share one address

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
        const away = P.elsewhere(request); if (away) return away;
        if (!P.originOk(request)) return P.json({ error: "Not allowed" }, 403);
        try {
          const nonce = P.checkPass(request);
          if (!nonce) return P.json({ error: "Pass expired" }, 401);
          const db = await P.serverDb();
          // Release S2: the rate check and the runtime run side by side; the runtime is sent only if the check passes
          const ref = P.refFor(nonce, P.ipKey(request));
          const [ok, js] = await Promise.all([P.rateOk(db, "cp:r:" + P.ipKey(request), 3600, 150), P.runtimeFor(db, ref)]);
          if (!ok) return P.json({ error: "Too many requests. Please try again later." }, 429);
          console.info("card-planner runtime", ref);
          return new Response(js, { headers: JS_HEADERS });
        } catch (e) {
          console.error("card-planner runtime", e);
          return P.json({ error: "Unavailable" }, 503);
        }
      },
      POST: async ({ request }) => {
        const P = await import("@/server/card-planner/planner.server");
        const away = P.elsewhere(request); if (away) return away;
        if (!P.originOk(request)) return P.json({ error: "Not allowed" }, 403);
        try {
          const db = await P.serverDb();
          // the same two limits as the separate session and runtime requests. Release S2: both checks and the runtime
          // run side by side (one database round trip instead of three in a row); nothing is sent unless both pass
          const { pass, exp } = P.issuePass(request);
          const nonce = pass.split(".")[2];
          const ref = P.refFor(nonce, P.ipKey(request));
          const [okS, okR, js] = await Promise.all([
            P.rateOk(db, "cp:s:" + P.ipKey(request), 3600, 250),
            P.rateOk(db, "cp:r:" + P.ipKey(request), 3600, 150),
            P.runtimeFor(db, ref),
          ]);
          if (!okS || !okR) return P.json({ error: "Too many requests. Please try again later." }, 429);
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
