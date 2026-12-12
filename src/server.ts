import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// Routes whose server-rendered HTML is identical for every visitor (no loaders that
// read cookies, sessions or per-user data; sign-in state is applied in the browser).
const EDGE_CACHEABLE_PATHS = new Set([
  "/", "/about", "/methodology", "/vybe-score", "/calculators", "/sip-calculator",
  "/fire-calculator", "/retirement-calculator", "/net-worth-calculator", "/budget-planner",
  "/credit-cards", "/learn", "/playbooks", "/how-your-data-is-stored", "/why-we-wont-call",
  "/consultation", "/tax-planner", "/decide", "/what-if", "/investment-tracker",
]);

function withEdgeCache(request: Request, response: Response): Response {
  if (request.method !== "GET" && request.method !== "HEAD") return response;
  if (response.status !== 200 || response.headers.has("set-cookie")) return response;
  if (request.headers.has("authorization")) return response;
  if (!(response.headers.get("content-type") ?? "").includes("text/html")) return response;
  const url = new URL(request.url);
  const path = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, "") : url.pathname;
  if (!EDGE_CACHEABLE_PATHS.has(path)) return response;
  const headers = new Headers(response.headers);
  headers.set("Cache-Control", "public, max-age=0, must-revalidate");
  headers.set("Netlify-CDN-Cache-Control", "public, durable, s-maxage=600, stale-while-revalidate=604800");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// Baseline headers for pages the server renders on vybemoney.co.in (Netlify's _headers file covers static files only).
// No framing by other sites, no plugins, no <base> hijack. Lovable's preview hosts are left alone so the editor can
// still show the site in its frame. The planner sends its own, stricter policy and is skipped here.
function withSecurityHeaders(request: Request, response: Response): Response {
  if (!(response.headers.get("content-type") ?? "").includes("text/html")) return response;
  if (response.headers.has("content-security-policy")) return response;
  if (!/(^|\.)vybemoney\.co\.in$/.test(new URL(request.url).hostname)) return response;
  const headers = new Headers(response.headers);
  headers.set("Content-Security-Policy", "frame-ancestors 'self'; object-src 'none'; base-uri 'self'");
  headers.set("X-Frame-Options", "SAMEORIGIN");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=(), usb=()");
  headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains"); // OQ13 (12 Dec): same as static files
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return withSecurityHeaders(request, withEdgeCache(request, await normalizeCatastrophicSsrResponse(response)));
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
