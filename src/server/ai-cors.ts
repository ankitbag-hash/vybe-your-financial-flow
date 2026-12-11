// 11 Dec: the AI routes (Ask, Coach) need the AI gateway key, which only the Lovable host has. The site on
// vybemoney.co.in (Netlify) therefore calls them on the Lovable host; these helpers allow exactly that origin.
const ORIGINS = new Set(["https://vybemoney.co.in", "https://www.vybemoney.co.in"]);

function corsHeaders(request: Request): Record<string, string> {
  const origin = request.headers.get("origin") || "";
  return ORIGINS.has(origin)
    ? { "Access-Control-Allow-Origin": origin, Vary: "Origin", "Access-Control-Expose-Headers": "x-vercel-ai-ui-message-stream" }
    : {};
}

export function preflight(request: Request): Response {
  const h = corsHeaders(request);
  if (!h["Access-Control-Allow-Origin"]) return new Response(null, { status: 204 });
  return new Response(null, {
    status: 204,
    headers: { ...h, "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "content-type, authorization", "Access-Control-Max-Age": "600" },
  });
}

export async function withCors(request: Request, res: Response | Promise<Response>): Promise<Response> {
  const r = await res;
  const h = corsHeaders(request);
  if (!h["Access-Control-Allow-Origin"]) return r;
  const headers = new Headers(r.headers);
  Object.entries(h).forEach(([k, v]) => headers.set(k, v));
  return new Response(r.body, { status: r.status, statusText: r.statusText, headers });
}
