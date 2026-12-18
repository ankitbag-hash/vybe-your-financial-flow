// Local stand-in for the Lovable server routes, using the same planner.server.ts. node --experimental-strip-types devsrv/dev.mjs PORT [mockdb]
import http from "node:http"; import fs from "node:fs"; import path from "node:path";
process.env.SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "local-test-service-role-key";
const P = await import("./tmp/planner.server.ts");
const PORT = +process.argv[2] || 8790;
// tiny mock of the Supabase calls the module makes
let mock = null;
if (process.argv[3] === "mockdb") {
  const rows = []; const rate = new Map(); const calls = [];
  mock = { calls, rows,
    from(t) { return {
      select() { return { eq(c, v) { return { async maybeSingle() { calls.push("select"); const r = rows.find((r) => r.active === v); return { data: r ? { version: r.version, dataset: JSON.parse(JSON.stringify(r.dataset)) } : null, error: null }; } }; } }; },
      async upsert(r) { calls.push("upsert " + r.version); const i = rows.findIndex((x) => x.version === r.version); i >= 0 ? rows[i] = { ...rows[i], ...r } : rows.push(JSON.parse(JSON.stringify(r))); return { error: null }; },
    }; },
    async rpc(f, a) { calls.push(f); if (f === "card_planner_data_activate") { rows.forEach((r) => r.active = r.version === a.p_version); return { error: null }; }
      if (f === "api_rate_hit") { const k = a.p_key + Math.floor(Date.now() / 1000 / a.p_window_s); const n = (rate.get(k) || 0) + 1; rate.set(k, n); return { data: n <= a.p_max, error: null }; } return { error: { message: "no fn" } }; },
  };
}
const toReq = (req, body) => new Request("http://localhost:" + PORT + req.url, { method: req.method, headers: req.headers, body: ["GET", "HEAD"].includes(req.method) ? undefined : body });
async function handle(req, body) {
  const u = new URL(req.url, "http://x");
  const R = toReq(req, body);
  if (u.pathname === "/api/public/card-planner/session" && req.method === "POST") {
    if (!P.originOk(R)) return P.json({ error: "Not allowed" }, 403);
    if (!(await P.rateOk(mock, "cp:s:" + P.ipKey(R), 3600, 250))) return P.json({ error: "Too many requests" }, 429);
    return P.json({ ...P.issuePass(R), sb: P.sbPublic() });
  }
  if (u.pathname === "/api/public/card-planner/runtime" && req.method === "GET") {
    if (!P.originOk(R)) return P.json({ error: "Not allowed" }, 403);
    const nonce = P.checkPass(R); if (!nonce) return P.json({ error: "Pass expired" }, 401);
    if (!(await P.rateOk(mock, "cp:r:" + P.ipKey(R), 3600, 150))) return P.json({ error: "Too many requests" }, 429);
    const js = await P.runtimeFor(mock, P.refFor(nonce, P.ipKey(R)));
    return new Response(js, { headers: { "content-type": "text/javascript; charset=utf-8", "cache-control": "private, no-store", "x-content-type-options": "nosniff", "x-robots-tag": "noindex" } });
  }
  if (u.pathname === "/api/public/card-planner/runtime" && req.method === "POST") {
    if (!P.originOk(R)) return P.json({ error: "Not allowed" }, 403);
    if (!(await P.rateOk(mock, "cp:s:" + P.ipKey(R), 3600, 250))) return P.json({ error: "Too many requests" }, 429);
    if (!(await P.rateOk(mock, "cp:r:" + P.ipKey(R), 3600, 150))) return P.json({ error: "Too many requests" }, 429);
    const { pass, exp } = P.issuePass(R), sb = P.sbPublic();
    const js = await P.runtimeFor(mock, P.refFor(pass.split(".")[2], P.ipKey(R)));
    return new Response(js, { headers: { "content-type": "text/javascript; charset=utf-8", "cache-control": "private, no-store", "x-vm-pass": pass, "x-vm-pass-exp": String(exp), ...(sb ? { "x-vm-sb": encodeURIComponent(JSON.stringify(sb)) } : {}) } });
  }
  if (u.pathname === "/api/public/card-planner/travel" && req.method === "GET") {
    if (!P.originOk(R)) return P.json({ error: "Not allowed" }, 403);
    if (!P.checkPass(R)) return P.json({ error: "Pass expired" }, 401);
    return new Response(await P.travelFor(mock), { headers: { "content-type": "application/json", "cache-control": "private, max-age=3600" } });
  }
  if (u.pathname === "/api/public/card-planner/search" && req.method === "POST") {
    if (!P.originOk(R)) return P.json({ error: "Not allowed" }, 403);
    if (!P.checkPass(R)) return P.json({ error: "Pass expired" }, 401);
    if (body.length > 100000) return P.json({ error: "Too large" }, 413);
    let b; try { b = JSON.parse(body); } catch { return P.json({ error: "Bad request" }, 400); }
    const cfg = P.cleanCfg(b && b.cfg); if (!cfg) return P.json({ error: "Bad request" }, 400);
    if (!(await P.rateOk(mock, "cp:q:" + P.ipKey(R), 3600, 900))) return P.json({ error: "Too many requests" }, 429);
    const t = Date.now(); const f = await P.search(mock, cfg, !!(b && b.fast));
    return P.json({ f, ms: Date.now() - t });
  }
  if (u.pathname === "/api/public/flight-fares") return new Response(null, { status: 204 });
  if (u.pathname === "/__mock") return P.json(mock ? { calls: mock.calls, rows: mock.rows.map((r) => ({ version: r.version, active: r.active })) } : null);
  let f = u.pathname === "/creditcardplanner/" || u.pathname === "/creditcardplanner" || u.pathname === "/" ? "out/index.html" : null;
  if (u.pathname.startsWith("/creditcardplanner/") && !f) f = path.join("lovable/public", u.pathname);
  if (f && !fs.existsSync(f) && /\/creditcardplanner\/((card|best)\/[a-z0-9-]+|changes)$/.test(u.pathname)) f += ".html"; // like Netlify: /card/<id> serves <id>.html (OQ12)
  if (f && fs.existsSync(f)) return new Response(fs.readFileSync(f), { headers: { ...(f.endsWith(".html") && process.env.CSP ? { "content-security-policy": fs.readFileSync("out/csp.txt", "utf8").trim() } : {}), "content-type": f.endsWith(".html") ? "text/html; charset=utf-8" : f.endsWith(".png") ? "image/png" : /\.m?js$/.test(f) ? "text/javascript; charset=utf-8" : f.endsWith(".json") ? "application/json" : f.endsWith("manifest") ? "application/manifest+json" : "application/octet-stream" } });
  return new Response("not found", { status: 404 });
}
http.createServer((req, res) => { let b = ""; req.on("data", (c) => b += c); req.on("end", async () => {
  try { const r = await handle(req, b); res.writeHead(r.status, Object.fromEntries(r.headers)); res.end(Buffer.from(await r.arrayBuffer())); }
  catch (e) { console.error(e); res.writeHead(500); res.end(String(e)); }
}); }).listen(PORT, () => console.log("dev on", PORT, mock ? "(mock db)" : ""));
