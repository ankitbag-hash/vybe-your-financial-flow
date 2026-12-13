import { createFileRoute } from "@tanstack/react-router";

/**
 * Live cash fares for the standalone credit card planner (/creditcardplanner).
 * The Ignav API key lives only in the server environment (IGNAV_API_KEY). The planner page posts
 * { action: "airports" | "search" | "links", ... } here; this route validates input, calls Ignav,
 * caches identical requests, rate-limits each visitor and caps daily spend.
 * Ignav bills only successful (HTTP 200) calls, including cache hits on their side.
 */
const IGNAV = "https://ignav.com/api";
const ALLOWED_HOSTS = [/(^|\.)vybemoney\.co\.in$/, /^[a-z0-9-]*d37612c4-226d-45e4-913b-12f76c89a83d[a-z0-9_-]*\.(lovable\.app|lovableproject\.com)$/, /^localhost$/, /^127\.0\.0\.1$/];
const SEARCH_TTL_MS = 10 * 60 * 1000; // identical fare searches reuse results for 10 minutes
const AIRPORT_TTL_MS = 24 * 60 * 60 * 1000;
const LINKS_TTL_MS = 10 * 60 * 1000;
const PER_IP_PER_HOUR = 20; // paid calls (search + links) per visitor per hour
const DAILY_CAP = 800; // paid calls per day across all visitors, to protect the bill
// 10 Dec: on Netlify the server has no database keys, so these in-memory limits are the live ones (per server
// instance). 6 paid calls an hour ran out inside one Mumbai search (2 airports × 2 calls + 3 booking links).
const FALLBACK_PER_IP_PER_HOUR = 20;
// 10 Dec (outside report): airport look-ups and the month price strip used to share the paid-search budget, so one
// BOM→DXB search (typeahead + price strip + 2 airports × 2 calls + booking links) could use up the hour and return 429.
// They now have their own, larger allowance; paid calls keep PER_IP_PER_HOUR and DAILY_CAP.
const FREE_PER_IP_PER_HOUR = 150;
const FREE_FALLBACK_PER_IP_PER_HOUR = 60;
const FALLBACK_DAILY_CAP = 60;
const CABINS = new Set(["economy", "premium_economy", "business", "first"]);

const cache = new Map<string, { at: number; ttl: number; body: unknown }>();
const hits = new Map<string, number[]>();
const freeHits = new Map<string, number[]>();
let day = "";
let dayCount = 0;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

function hostAllowed(request: Request) {
  const src = request.headers.get("origin") || request.headers.get("referer") || "";
  try {
    const h = new URL(src).hostname;
    return ALLOWED_HOSTS.some((re) => re.test(h));
  } catch {
    return false;
  }
}
function clientIp(request: Request) {
  return (
    request.headers.get("x-nf-client-connection-ip") ||
    request.headers.get("cf-connecting-ip") ||
    (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() ||
    "unknown"
  );
}
function allowPaid(ip: string) {
  const d = new Date().toISOString().slice(0, 10);
  if (d !== day) { day = d; dayCount = 0; }
  if (dayCount >= FALLBACK_DAILY_CAP) return "Live fares have reached today's limit. Please try again tomorrow.";
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 3600_000);
  if (list.length >= FALLBACK_PER_IP_PER_HOUR) return "Too many searches in the last hour. Please wait a little and try again.";
  list.push(now); hits.set(ip, list); dayCount++;
  return "";
}
function allowVisitor(ip: string) {
  const now = Date.now();
  const list = (freeHits.get(ip) || []).filter((t) => now - t < 3600_000);
  if (list.length >= FREE_FALLBACK_PER_IP_PER_HOUR) return "Too many searches in the last hour. Please wait a little and try again.";
  list.push(now); freeHits.set(ip, list);
  return "";
}
async function visitorKey(ip: string) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip + (process.env.ASSIST_SALT || "")));
  return Array.from(new Uint8Array(d)).map((x) => x.toString(16).padStart(2, "0")).join("");
}
// Shared limit across server instances; returns null when the database is unreachable.
async function rateHit(p_key: string, p_window_s: number, p_max: number): Promise<boolean | null> {
  try {
    const P = await import("@/server/card-planner/planner.server");
    const db = await P.serverDb();
    if (!db) return null;
    const { data, error } = await db.rpc("api_rate_hit", { p_key, p_window_s, p_max });
    if (error || typeof data !== "boolean") return null;
    return data;
  } catch {
    return null;
  }
}
const TOO_MANY = "Too many searches in the last hour. Please wait a little and try again.";
async function sharedPaid(ip: string, calls: number) {
  const v = "ff:v:" + (await visitorKey(ip));
  for (let i = 0; i < calls; i++) {
    const day = await rateHit("ff:day", 86400, DAILY_CAP);
    if (day === null) return allowPaid(ip) || (i + 1 < calls ? allowPaid(ip) : "");
    if (!day) return "Live fares have reached today's limit. Please try again tomorrow.";
    const per = await rateHit(v, 3600, PER_IP_PER_HOUR);
    if (per === null) return allowPaid(ip) || (i + 1 < calls ? allowPaid(ip) : "");
    if (!per) return TOO_MANY;
  }
  return "";
}
async function sharedVisitor(ip: string) {
  const per = await rateHit("ff:f:" + (await visitorKey(ip)), 3600, FREE_PER_IP_PER_HOUR);
  if (per === null) return allowVisitor(ip);
  return per ? "" : TOO_MANY;
}
const TP_TTL_MS = 60 * 60 * 1000;
const isIata = (v: unknown) => typeof v === "string" && /^[A-Z]{3}$/.test(v);
function isDate(v: unknown) {
  if (typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const t = Date.parse(v + "T00:00:00Z");
  if (Number.isNaN(t)) return false;
  const today = Date.parse(new Date().toISOString().slice(0, 10) + "T00:00:00Z");
  return t >= today - 86400_000 && t <= today + 360 * 86400_000;
}

async function ignav(path: string, init: RequestInit, key: string) {
  const r = await fetch(IGNAV + path, {
    signal: AbortSignal.timeout(15_000),
    ...init,
    headers: { "X-Api-Key": key, "Content-Type": "application/json", ...(init.headers || {}) },
  });
  let body: any = null;
  try { body = await r.json(); } catch { body = null; }
  return { status: r.status, body };
}
function friendly(status: number) {
  if (status === 402) return "Live fares are paused (the fare service needs topping up).";
  if (status === 429) return "The fare service is busy. Please try again in a minute.";
  if (status === 424) return "The fare service could not complete this search. Please try again, or try other dates.";
  if (status === 400) return "That search was not accepted. Check the airport codes and dates.";
  return "Live fares are unavailable right now. Please try again.";
}

export const Route = createFileRoute("/api/public/flight-fares")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!hostAllowed(request)) return json({ error: "Not allowed" }, 403);

        let b: any;
        try {
          const raw = await request.text();
          if (raw.length > 10_000) return json({ error: "Too large" }, 413);
          b = JSON.parse(raw);
        } catch { return json({ error: "Bad request" }, 400); }
        const action = b && b.action;
        // X10 (13 Dec): VM_OFF=fares in the host's environment pauses every fare lookup (events still count)
        if (action !== "event" && String(process.env.VM_OFF || "").split(",").map((x) => x.trim()).includes("fares")) {
          return json({ error: "Live fares are paused for a short while." }, 503);
        }

        if (action === "event") {
          const name = String(b.name || "").slice(0, 32);
          if (!/^[a-z0-9_-]{1,32}$/.test(name)) return json({ error: "Bad request" }, 400);
          try {
            const ok = await rateHit("ev:" + (await visitorKey(clientIp(request))), 86400, 200);
            if (ok) {
              const P = await import("@/server/card-planner/planner.server");
              const db = await P.serverDb();
              if (db) await db.rpc("card_planner_event_hit", { p_name: name });
            }
          } catch { /* never break the page */ }
          return new Response(null, { status: 204 });
        }

        if (action === "tpprices") {
          const { origin, destination, month } = b;
          if (!isIata(origin) || !isIata(destination) || typeof month !== "string" || !/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) return json({ error: "Bad request" }, 400);
          const ck = `tp:${origin}:${destination}:${month}`;
          const c = cache.get(ck);
          if (c && Date.now() - c.at < c.ttl) return json(c.body);
          const block = await sharedVisitor(clientIp(request));
          if (block) return json({ error: block }, 429);
          const token = process.env.TRAVELPAYOUTS_TOKEN;
          if (!token) return json({ prices: [] });
          try {
            const qs = new URLSearchParams({ origin, destination, departure_at: month, one_way: "true", direct: "false", currency: "inr", market: "in", sorting: "price", limit: "100" });
            const r = await fetch(`https://api.travelpayouts.com/aviasales/v3/prices_for_dates?${qs}`, { headers: { "X-Access-Token": token }, signal: AbortSignal.timeout(10_000) });
            if (!r.ok) return json({ prices: [] });
            const d: any = await r.json();
            const body = { prices: (Array.isArray(d && d.data) ? d.data : []).map((x: any) => ({ departure_at: x.departure_at, price: x.price, airline: x.airline, transfers: x.transfers, flight_number: x.flight_number })) };
            cache.set(ck, { at: Date.now(), ttl: TP_TTL_MS, body });
            return json(body);
          } catch {
            return json({ prices: [] });
          }
        }

        const key = process.env.IGNAV_API_KEY;
        if (!key) return json({ error: "Live fares are not configured yet." }, 503);

        try {
          if (action === "airports") {
            const q = typeof b.q === "string" ? b.q.trim().slice(0, 40) : "";
            if (q.length < 2) return json({ airports: [] });
            const ck = "a:" + q.toLowerCase();
            const c = cache.get(ck);
            if (c && Date.now() - c.at < c.ttl) return json(c.body);
            const blockA = await sharedVisitor(clientIp(request));
            if (blockA) return json({ error: blockA }, 429);
            const r = await ignav(`/airports?q=${encodeURIComponent(q)}&limit=8`, { method: "GET" }, key);
            if (r.status !== 200) return json({ error: friendly(r.status) }, 502);
            const body = { airports: (Array.isArray(r.body) ? r.body : []).map((a: any) => ({ code: a.code, name: a.name, city: a.city, country: a.country })) };
            cache.set(ck, { at: Date.now(), ttl: AIRPORT_TTL_MS, body });
            return json(body);
          }

          if (action === "search") {
            const { origin, destination, departure_date, return_date, cabin_class } = b;
            const adults = Math.min(6, Math.max(1, Math.round(Number(b.adults) || 1)));
            if (!isIata(origin) || !isIata(destination) || origin === destination) return json({ error: "Enter two different 3-letter airport codes." }, 400);
            if (!isDate(departure_date)) return json({ error: "Choose a departure date within the next year." }, 400);
            if (return_date !== undefined && (!isDate(return_date) || return_date < departure_date)) return json({ error: "Check the return date." }, 400);
            if (!CABINS.has(cabin_class)) return json({ error: "Choose a cabin." }, 400);
            const payload: Record<string, unknown> = { origin, destination, departure_date, cabin_class, adults, market: "IN" };
            if (return_date) payload.return_date = return_date;
            const ck = "s:" + JSON.stringify(payload);
            const c = cache.get(ck);
            if (c && Date.now() - c.at < c.ttl) return json(c.body);
            const ip = clientIp(request);
            const block = await sharedPaid(ip, 2); // two paid calls per search
            if (block) return json({ error: block }, 429);
            const path = return_date ? "/fares/round-trip" : "/fares/one-way";
            const run = async (p: Record<string, unknown>) => {
              let res = await ignav(path, { method: "POST", body: JSON.stringify(p) }, key);
              if (res.status === 424) { // Ignav suggests one retry for unable_to_complete_request
                await new Promise((ok) => setTimeout(ok, 1200));
                res = await ignav(path, { method: "POST", body: JSON.stringify(p) }, key);
              }
              return res;
            };
            const [r, r2] = await Promise.all([
              run(payload),
              run({ ...payload, airlines_include: ["SG", "QP", "IX", "I5"] }).catch(() => ({ status: 0, body: null as any })),
            ]);
            if (r.status !== 200 && r2.status !== 200) {
              console.error("ignav search", r.status, r.body && r.body.code);
              return json({ error: friendly(r.status) }, r.status === 429 ? 429 : 502);
            }
            const list = (res: { status: number; body: any }) => (res.status === 200 && res.body && Array.isArray(res.body.itineraries) ? res.body.itineraries : []);
            const seen = new Set<string>();
            const its = [...list(r), ...list(r2)]
              .filter((x: any) => x && x.price && typeof x.price.amount === "number")
              .filter((x: any) => { if (!x.ignav_id) return true; if (seen.has(x.ignav_id)) return false; seen.add(x.ignav_id); return true; })
              .sort((x: any, y: any) => x.price.amount - y.price.amount)
              .slice(0, 25);
            const ok = r.status === 200 ? r : r2;
            const body = { observed_at: ok.body.observed_at ?? null, itineraries: its };
            cache.set(ck, { at: Date.now(), ttl: SEARCH_TTL_MS, body });
            return json(body);
          }

          if (action === "links") {
            const id = typeof b.ignav_id === "string" ? b.ignav_id.slice(0, 200) : "";
            if (!id) return json({ error: "Missing fare" }, 400);
            const ck = "l:" + id;
            const c = cache.get(ck);
            if (c && Date.now() - c.at < c.ttl) return json(c.body);
            const block = await sharedPaid(clientIp(request), 1);
            if (block) return json({ error: block }, 429);
            const r = await ignav("/fares/booking-links", { method: "POST", body: JSON.stringify({ ignav_id: id }) }, key);
            if (r.status !== 200) return json({ error: friendly(r.status) }, 502);
            const body = { booking_options: (r.body && r.body.booking_options) || [] };
            cache.set(ck, { at: Date.now(), ttl: LINKS_TTL_MS, body });
            return json(body);
          }

          return json({ error: "Unknown action" }, 400);
        } catch (err) {
          console.error("flight-fares crash", err);
          return json({ error: "Live fares are unavailable right now. Please try again." }, 500);
        }
      },
    },
  },
});