// Card planner server: serves the card data (from Supabase) and the engine, and runs the optimiser search.
// Nothing here is sent to the browser except through the routes below, which need a short-lived visitor pass.
// Server-only module: import it with `await import()` inside route handlers.
import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { ENGINE_FULL, ENGINE_CLIENT, UI_CLIENT, BUILD_ID } from "./bundle.server";
import { DATASET_SEED, DATASET_VERSION } from "./dataset-seed.server";
import { SEARCH_SEED } from "./search-seed.server";

type Db = { from: (t: string) => any; rpc: (f: string, a: Record<string, unknown>) => any };

// ---------- request checks ----------
const PROJECT = "d37612c4-226d-45e4-913b-12f76c89a83d";
const ORIGIN_RE = new RegExp(
  "^https://((www\\.)?vybemoney\\.co\\.in|[a-z0-9-]*" + PROJECT + "[a-z0-9_-]*\\.(lovable\\.app|lovableproject\\.com))$|^http://(localhost|127\\.0\\.0\\.1)(:\\d+)?$",
);
export function originOk(req: Request): boolean {
  const o = req.headers.get("origin");
  if (o) return ORIGIN_RE.test(o);
  const site = req.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return false;
  const ref = req.headers.get("referer") || "";
  try { return ORIGIN_RE.test(new URL(ref).origin); } catch { return false; }
}
export function clientIp(req: Request): string {
  return (
    req.headers.get("x-nf-client-connection-ip") ||
    req.headers.get("cf-connecting-ip") ||
    // last resort: the entry added by the nearest proxy (the last one); the first entry is whatever the caller sent
    (req.headers.get("x-forwarded-for") || "").split(",").map((x) => x.trim()).filter(Boolean).pop() ||
    "unknown"
  );
}
const h = (s: string, n = 16) => createHash("sha256").update(s).digest("hex").slice(0, n);
// rate-limit and reference keys use a salted hash of the address, never the address itself
export const ipKey = (req: Request) => h(clientIp(req) + "|" + (process.env.ASSIST_SALT || "vybemoney-card-planner"), 16);
export const json = (body: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...extra } });

// 14 Dec: Lovable's own copy of the site (*.lovable.app, *.lovableproject.com) cannot run the planner engine, and its
// page already sends visitors to vybemoney.co.in. Planner calls that reach it get a plain "use the real site" answer
// instead of trying and failing with a 503, which set off Lovable's error monitor. Visitors are not affected.
export const REAL_PLANNER = "https://vybemoney.co.in/creditcardplanner/";
export function elsewhere(req: Request): Response | null {
  let host = "";
  try { host = new URL(req.url).hostname; } catch { return null; }
  if (!/\.(lovable\.app|lovableproject\.com)$/.test(host)) return null;
  return json({ error: "Use vybemoney.co.in", use: REAL_PLANNER }, 421, { "cache-control": "public, max-age=3600" });
}

// ---------- visitor pass (HMAC, 30 minutes, tied to the browser's user agent) ----------
// CARD_PLANNER_PASS_SECRET is set in the host's environment settings (Netlify), never in code.
function passKey(): Buffer {
  const own = process.env.CARD_PLANNER_PASS_SECRET;
  if (own) return Buffer.from(own);
  const base = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!base) throw new Error("card-planner: set CARD_PLANNER_PASS_SECRET");
  return createHmac("sha256", base).update("vybemoney/card-planner/pass/v1").digest();
}
const PASS_TTL = 30 * 60;
export function issuePass(req: Request): { pass: string; exp: number } {
  const exp = Math.floor(Date.now() / 1000) + PASS_TTL;
  const nonce = randomBytes(9).toString("base64url");
  const body = `v1.${exp}.${nonce}`;
  const sig = createHmac("sha256", passKey()).update(body + "." + h(req.headers.get("user-agent") || "")).digest("base64url").slice(0, 32);
  return { pass: `${body}.${sig}`, exp };
}
export function checkPass(req: Request): string | null {
  const p = req.headers.get("x-vm-pass") || "";
  const m = /^v1\.(\d{10})\.([A-Za-z0-9_-]{12})\.([A-Za-z0-9_-]{32})$/.exec(p);
  if (!m) return null;
  if (+m[1] < Date.now() / 1000) return null;
  const want = createHmac("sha256", passKey()).update(`v1.${m[1]}.${m[2]}.` + h(req.headers.get("user-agent") || "")).digest("base64url").slice(0, 32);
  const a = Buffer.from(want), b = Buffer.from(m[3]);
  return a.length === b.length && timingSafeEqual(a, b) ? m[2] : null;
}

// ---------- server database (optional: null when the host has no Supabase variables) ----------
let warned = false;
let shared: Db | null = null;
export async function serverDb(): Promise<Db | null> {
  try {
    // 11 Dec (OQ24): on Netlify, shared server state (rate limits, usage counts, card data) lives in the owner's own
    // Supabase project, under its own key names so sign-in and saved plans stay on the main database.
    const surl = process.env.VM_SHARED_DB_URL, skey = process.env.VM_SHARED_DB_KEY;
    if (surl && skey) {
      if (!shared) {
        const { createClient } = await import("@supabase/supabase-js");
        shared = createClient(surl, skey, {
          auth: { persistSession: false, autoRefreshToken: false },
          global: {
            fetch: (input: any, init?: any) => {
              const h = new Headers(init?.headers);
              h.set("apikey", skey);
              // new-style secret keys are not bearer tokens
              if (skey.startsWith("sb_secret_") && h.get("Authorization") === `Bearer ${skey}`) h.delete("Authorization");
              return fetch(input, { ...init, headers: h });
            },
          },
        }) as unknown as Db;
      }
      return shared;
    }
    if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      return supabaseAdmin as unknown as Db;
    }
  } catch (e) {
    console.error("card-planner serverDb", e instanceof Error ? e.message : e);
    return null;
  }
  if (!warned) { warned = true; console.warn("card-planner: server database not configured; using bundled data and per-instance rate limits"); }
  return null;
}

// ---------- rate limits: shared across server instances through the database, with a local fallback ----------
const local = new Map<string, number[]>();
function localHit(key: string, windowS: number, max: number) {
  const now = Date.now(), list = (local.get(key) || []).filter((t) => now - t < windowS * 1000);
  list.push(now); local.set(key, list);
  if (local.size > 5000) local.clear();
  return list.length <= max;
}
export async function rateOk(db: Db | null, key: string, windowS: number, max: number): Promise<boolean> {
  if (db) {
    try {
      const { data, error } = await db.rpc("api_rate_hit", { p_key: key, p_window_s: windowS, p_max: max });
      if (!error && typeof data === "boolean") return data;
    } catch { /* fall back to this instance's own count */ }
  }
  return localHit(key, windowS, max);
}

// ---------- the card data set, kept in Supabase (table card_planner_data) ----------
type Dataset = { names: string[]; data: Record<string, unknown> };
let ds: { version: string; set: Dataset; text: string; at: number } | null = null;
const DS_TTL = 10 * 60 * 1000;
const DS_FALLBACK_TTL = 60 * 1000;
let seeding: Promise<void> | null = null;
export // Versions look like 2026-12-04.10: compare each number, so ".10" is newer than ".9".
function newerVersion(a: string, b: string): boolean {
  const pa = String(a).split(/[^0-9]+/).filter(Boolean).map(Number), pb = String(b).split(/[^0-9]+/).filter(Boolean).map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const x = pa[i] ?? -1, y = pb[i] ?? -1;
    if (x !== y) return x > y;
  }
  return false;
}
async function getDataset(db: Db | null): Promise<{ version: string; set: Dataset; text: string }> {
  if (ds && Date.now() - ds.at < DS_TTL) return ds;
  let row: { version: string; dataset: Dataset } | null = null;
  let fallback = false;
  if (db) {
    try {
      // Release G: ask for the active version first (a few bytes). When it is the version bundled in this build, use the
      // bundled copy instead of downloading the whole data set (about 750 KB) on every cold start.
      const { data: v, error: ev } = await db.from("card_planner_data").select("version").eq("active", true).maybeSingle();
      if (ev) throw new Error("card data: " + ev.message);
      if (v && v.version === DATASET_VERSION) row = { version: DATASET_VERSION, dataset: JSON.parse(DATASET_SEED) as Dataset };
      else if (v && !newerVersion(DATASET_VERSION, v.version)) {
        const { data, error } = await db.from("card_planner_data").select("version,dataset").eq("active", true).maybeSingle();
        if (error) throw new Error("card data: " + error.message);
        row = data;
      }
      // First run, or this build carries a newer data set: store it in the database and make it the active version.
      if (!row || newerVersion(DATASET_VERSION, row.version)) {
        // Release S2: the first visitor after a release no longer waits while the data set (about 750 KB) is written
        // to the database. This build's bundled copy answers at once; the write and activation run in the background.
        const seed = JSON.parse(DATASET_SEED) as Dataset;
        row = { version: DATASET_VERSION, dataset: seed };
        // 11 Dec: on Netlify a function stops when its reply is sent, so a background activation can be cut off after the
        // write. If this build's data set is already stored, activating it is one small call: do it now.
        const { data: have } = await db.from("card_planner_data").select("version").eq("version", DATASET_VERSION).maybeSingle();
        if (have) {
          const { error: ea } = await db.rpc("card_planner_data_activate", { p_version: DATASET_VERSION });
          if (ea) console.error("card-planner dataset activate", ea.message);
        } else if (!seeding) {
          const sha = createHash("sha256").update(DATASET_SEED).digest("hex");
          seeding = (async () => {
            const { error: e1 } = await db.from("card_planner_data").upsert({ version: DATASET_VERSION, dataset: seed, sha256: sha, active: false, note: "build " + BUILD_ID }, { onConflict: "version" });
            if (e1) throw new Error("card data seed: " + e1.message);
            const { error: e2 } = await db.rpc("card_planner_data_activate", { p_version: DATASET_VERSION });
            if (e2) throw new Error("card data activate: " + e2.message);
          })().catch((e) => { seeding = null; console.error("card-planner dataset seed", e instanceof Error ? e.message : e); });
        }
      }
    } catch (e) {
      console.error("card-planner dataset", e instanceof Error ? e.message : e);
      row = { version: DATASET_VERSION, dataset: JSON.parse(DATASET_SEED) };
      fallback = true;
    }
  } else {
    row = { version: DATASET_VERSION, dataset: JSON.parse(DATASET_SEED) };
  }
  // a fallback copy is kept for 60 seconds only, so the database is retried soon
  const at = fallback ? Date.now() - DS_TTL + DS_FALLBACK_TTL : Date.now();
  ds = { version: row!.version, set: row!.dataset, text: JSON.stringify(row!.dataset.data), at };
  eng = null; rt = null;
  return ds;
}
function hydrate(v: any): any {
  if (Array.isArray(v)) return v.map((x) => (x && x.$u === 1 && Object.keys(x).length === 1 ? undefined : hydrate(x)));
  if (v && typeof v === "object") {
    if (Array.isArray(v.$re) && Object.keys(v).length === 1) return new RegExp(v.$re[0], v.$re[1]);
    if ((v.$inf === 1 || v.$inf === -1) && Object.keys(v).length === 1) return v.$inf * Infinity;
    const o: Record<string, unknown> = {};
    for (const k of Object.keys(v)) o[k] = hydrate(v[k]);
    return o;
  }
  return v;
}
// The same function as text, sent to the browser (kept literal so bundling cannot change it).
const HYDRATE_SRC = "function(v){if(Array.isArray(v))return v.map(function(x){return x&&x.$u===1&&Object.keys(x).length===1?undefined:__VMH(x)});if(v&&typeof v===\"object\"){if(Array.isArray(v.$re)&&Object.keys(v).length===1)return new RegExp(v.$re[0],v.$re[1]);if((v.$inf===1||v.$inf===-1)&&Object.keys(v).length===1)return v.$inf*Infinity;var o={};for(var k of Object.keys(v))o[k]=__VMH(v[k]);return o}return v}";

// ---------- the engine on the server ----------
let eng: { version: string; ENG: any } | null = null;
async function getEngine(db: Db | null) {
  const d = await getDataset(db);
  if (eng && eng.version === d.version) return eng.ENG;
  const data = hydrate(JSON.parse(d.text));
  const names = d.set.names;
  // eslint-disable-next-line @typescript-eslint/no-implied-eval
  const ENG = new Function(...names, ENGINE_FULL + "\nreturn ENG;")(...names.map((n) => data[n]));
  eng = { version: d.version, ENG };
  return ENG;
}
// OQ22 (Ankit, 12 Dec): rule changes for the cards someone holds, for the monthly email. A change in the planner's
// CHANGES list belongs to a held card when it is from the same bank and names the card, or names none of that bank's cards.
export async function cardChangesFor(held: string[], fromISO: string, toISO: string): Promise<{ d: string; t: string }[]> {
  const d = await getDataset(null);
  const data = hydrate(JSON.parse(d.text));
  const cards = (data.CARDS || []).filter((c: any) => held.includes(c.id));
  const out: { d: string; t: string }[] = [];
  for (const ch of data.CHANGES || []) {
    if (!ch || ch.d < fromISO || ch.d > toISO) continue;
    const t = String(ch.t || "");
    const named = (c: any) => [c.short, c.name].filter(Boolean).flatMap((n: string) => [n, n.replace(c.bank, "").trim()]).some((n: string) => n.length > 3 && t.includes(n));
    // a change that names none of the bank's cards is about all of them
    const bankWide = !(data.CARDS || []).some((c: any) => c.bank === ch.bank && named(c));
    const mine = cards.some((c: any) => c.bank === ch.bank && (bankWide || named(c)));
    if (mine && !out.some((o) => o.t === t)) out.push({ d: ch.d, t });
  }
  return out.sort((a, b) => a.d.localeCompare(b.d)).slice(0, 8);
}
// build-time use only (split/gen_seed.mjs): the engine as loaded from the bundled data set
export function getEngineForSeed() { return getEngine(null); }

// ---------- the runtime sent to a browser with a valid pass ----------
let rt: { version: string; head: string; tail: string; travel: string } | null = null;
// Release G2: the country guides (TG) and the airport table (AIRPORTS) are used only on the Travel tab, so the runtime
// starts them empty and the browser fetches them from the travel route when Travel needs them (about 70 KB gzipped
// off the first load). TGX and TGY are already merged into TG when the data is built, so they are not sent at all.
const LAZY = ["TG", "AIRPORTS"], MERGED = ["TGX", "TGY"];
export async function runtimeFor(db: Db | null, ref: string): Promise<string> {
  const d = await getDataset(db);
  if (!rt || rt.version !== d.version) {
    const names = d.set.names;
    const all = JSON.parse(d.text) as Record<string, unknown>, lazy: Record<string, unknown> = {};
    for (const n of LAZY) if (n in all) { lazy[n] = all[n]; delete all[n]; }
    for (const n of MERGED) delete all[n];
    const head = "/*! VybeMoney Credit Card Planner. (c) VybeMoney. Card data and engine licensed for use on vybemoney.co.in only; copying is not permitted. build " + BUILD_ID + " data " + d.version + " ref ";
    const tail =
      " */\nconst __VMH=" + HYDRATE_SRC + ";\n" +
      "const __VMD=__VMH(" + JSON.stringify(all) + ");\n" +
      "const " + names.map((n) => LAZY.includes(n) ? `${n}=${Array.isArray(lazy[n]) ? "[]" : "{}"}` : MERGED.includes(n) ? `${n}={}` : `${n}=__VMD[${JSON.stringify(n)}]`).join(",") + ";\n" +
      "const VM_DATA_V=" + JSON.stringify(d.version) + ";\n" +
      ENGINE_CLIENT + "\n" + UI_CLIENT + "\n";
    rt = { version: d.version, head, tail, travel: JSON.stringify(Object.assign({ v: d.version }, lazy)) };
  }
  return rt.head + ref + rt.tail.replace("const __VMD=", `const __VM_REF=${JSON.stringify(ref)};const __VMD=`);
}
// the Travel data held back from the runtime (see runtimeFor), as JSON
export async function travelFor(db: Db | null): Promise<string> {
  await runtimeFor(db, "-");
  return rt!.travel;
}

// ---------- optimiser search ----------
const KEYS = ["elig", "feeCap", "gates", "held", "inc", "jewelBrand", "ltf", "max", "merchant", "opts", "prime", "pump", "pv", "spend", "stays", "mode", "val", "hdfcRel"];
// Wider than the browser search: a bigger first pass plus a swap-and-add refinement with the full yearly scorer.
// The refinement is bounded by a count of full yearly scorings (evals), so the same inputs always give the same answer.
// On 60 sampled profiles even 60 scorings matched an unlimited search (the first pass does most of the work), and the
// live server is 3-4x slower than a laptop, so the budget stays small. "hard" is only a safety net and is not cached.
// Release G: beam 120 → 60 is about 15% faster and matched beam 120 on 180 sampled profiles (beam 40 did not).
// ms: search time budget on the server (8 Dec): heavy set-ups (many cards held, up to 8 cards) took over 20 s and timed out in browsers
// AUD1 (12 Dec): refining stops at 3 s (was 6 s). On 21 profiles with the budget scaled to a laptop, the answers were
// identical to the 6 s budget; the first pass does nearly all the work.
const WIDE = { keep: 60, beam: 60, push: 12, refine: 2, iters: 2, evals: 60, hard: 7000, ms: 3000, top: 60 };
const cache = new Map<string, unknown>();
// Every value is rebuilt from known shapes: primitives, or flat maps of primitives with plain keys.
// Unknown keys, prototype keys, long strings and nested objects are dropped.
const KEY_RE = /^[A-Za-z0-9_]{1,40}$/;
function cleanPrim(v: unknown): string | number | boolean | null | undefined {
  if (v === null) return null;
  if (typeof v === "boolean") return v;
  if (typeof v === "number") return Number.isFinite(v) ? Math.max(-1e9, Math.min(1e9, v)) : undefined;
  if (typeof v === "string") return v.length <= 60 ? v : undefined;
  return undefined;
}
function cleanVal(v: unknown): unknown {
  if (Array.isArray(v)) return v.slice(0, 40).map(cleanPrim).filter((x) => x !== undefined);
  if (v && typeof v === "object") {
    const out: Record<string, unknown> = Object.create(null);
    let n = 0;
    for (const k of Object.keys(v)) {
      if (!KEY_RE.test(k) || k === "__proto__" || k === "constructor" || k === "prototype" || ++n > 200) continue;
      const x = cleanPrim((v as Record<string, unknown>)[k]);
      if (x !== undefined) out[k] = x;
    }
    return Object.assign({}, out);
  }
  return cleanPrim(v);
}
export function cleanCfg(raw: any): Record<string, unknown> | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const o: Record<string, any> = {};
  for (const k of KEYS) if (raw[k] !== undefined) { const v = cleanVal(raw[k]); if (v !== undefined) o[k] = v; }
  if (!Array.isArray(o.held) || o.held.length > 40 || !o.held.every((x: unknown) => typeof x === "string" && x.length < 40)) return null;
  if (!o.spend || typeof o.spend !== "object") return null;
  for (const k of Object.keys(o.spend)) { const v = +o.spend[k]; o.spend[k] = isFinite(v) ? Math.max(0, Math.min(5e6, v)) : 0; }
  // up to 10 so someone holding 7–10 cards can keep them all and still see what to add (the open search stays at 6)
  o.max = Math.max(1, Math.min(10, Math.round(+o.max || 5)));
  // objects the engine reads without checking; a request that leaves them out gets the planner's defaults
  for (const k of ["pv", "gates", "ltf", "opts", "stays", "elig"]) if (!o[k] || typeof o[k] !== "object" || Array.isArray(o[k])) o[k] = {};
  for (const k of Object.keys(o.pv)) { const v = +o.pv[k]; if (Number.isFinite(v)) o.pv[k] = Math.max(0, Math.min(20, v)); else delete o.pv[k]; }
  return o;
}
// Seed and cache key: data version, plus any dated card terms in force today (see vmDated in the engine),
// so results worked out before a dated change are not reused after it.
// Same settings in any key order give the same cache and seed key.
function stableJson(v: unknown): string {
  if (Array.isArray(v)) return "[" + v.map(stableJson).join(",") + "]";
  if (v && typeof v === "object") return "{" + Object.keys(v as object).sort().map((k) => JSON.stringify(k) + ":" + stableJson((v as any)[k])).join(",") + "}";
  return JSON.stringify(v === undefined ? null : v);
}
export function seedKey(ENG: any, cfg: Record<string, unknown>): string {
  const dk = ENG && typeof ENG.datedKey === "function" ? ENG.datedKey() : "";
  return ds!.version + (dk ? "#" + dk : "") + "|" + stableJson(cfg);
}
// AUD1 (13 Dec): a quick first pass for a visitor's first plan (about a third of the time; the full search follows)
const FAST = { keep: 15, beam: 15, push: 4, refine: 0, iters: 1, evals: 10, hard: 3000, ms: 1500, top: 15 };
export async function search(db: Db | null, cfg: Record<string, unknown>, fast = false) {
  const ENG = await getEngine(db);
  // results for fixed set-ups every new visitor sends (first load, the example), worked out at build time
  const sk = seedKey(ENG, cfg);
  const seeded = (SEARCH_SEED as Record<string, unknown>)[sk];
  if (seeded) return seeded;
  const key = h(sk, 32);
  if (cache.has(key)) { const v = cache.get(key); cache.delete(key); cache.set(key, v); return v; }
  if (fast) {
    const fk = "f:" + key;
    if (cache.has(fk)) return cache.get(fk);
    const fw = Object.assign({}, FAST);
    const ff = ENG.search(Object.assign(JSON.parse(JSON.stringify(cfg)), { __w: fw }));
    const fo: Record<string, unknown> = { sList: ff.sList, aList: ff.aList, fast: true };
    cache.set(fk, fo);
    return fo;
  }
  const w = Object.assign({}, WIDE);
  const f = ENG.search(Object.assign(JSON.parse(JSON.stringify(cfg)), { __w: w }));
  const out: Record<string, unknown> = { sList: f.sList, aList: f.aList };
  if ((w as any).partial) { out.partial = true; return out; } // a safety-net stop is not cached, so a later request can finish the search
  cache.set(key, out);
  if (cache.size > 400) cache.delete(cache.keys().next().value as string);
  return out;
}
// Public Supabase settings for the optional sign-in (the publishable key is meant for browsers).
export function sbPublic(): { url: string; key: string } | null {
  try {
  // the browser must talk to the same Supabase address as the main site's sign-in, so prefer the browser-facing values
  const env = (import.meta as any).env || {};
  const url = env.VITE_SUPABASE_URL || process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
  const key = env.VITE_SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_PUBLISHABLE_KEY;
  return url && key ? { url, key } : null;
  } catch {
    return null;
  }
}
export const refFor = (nonce: string, ip: string) => h(nonce + "|" + ip, 10);
