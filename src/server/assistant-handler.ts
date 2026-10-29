// @ts-nocheck
// Ported unchanged in behaviour from the owner-supplied Supabase Edge Function "assistant" (index.ts).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const env = (k: string): string | undefined => process.env[k];
// Assistant for the VybeMoney Credit Card Planner.
// The browser sends the chat; this function adds the instructions and tools, asks an AI model, and returns the reply.
// Tools run in the visitor's browser on the planner's own engine, so all figures come from the planner.
// Providers are tried in the order of the PROVIDERS secret (default "gemini,gemini-3.6,gemini-lite,gemini-3.1-lite,groq"); a provider whose key is missing is skipped.

const MODEL_TIMEOUT_MS = 6_000;
function providers(): Record<string, { url: string; key: string; model: string }> { return {
  "gemini":      { url: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions", key: "GEMINI_API_KEY", model: env("GEMINI_MODEL") || "gemini-3.8-flash" },
  "gemini-lite": { url: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions", key: "GEMINI_API_KEY", model: env("GEMINI_LITE_MODEL") || "gemini-3.5-flash-lite" },
  "gemini-3.6":  { url: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions", key: "GEMINI_API_KEY", model: "gemini-3.6-flash" },
  "gemini-3.1-lite": { url: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions", key: "GEMINI_API_KEY", model: "gemini-3.1-flash-lite" },
  "groq":        { url: "https://api.groq.com/openai/v1/chat/completions", key: "GROQ_API_KEY", model: env("GROQ_MODEL") || "openai/gpt-oss-120b" },
  "claude":      { url: "https://api.anthropic.com/v1/messages", key: "ANTHROPIC_API_KEY", model: env("CLAUDE_MODEL") || "claude-haiku-5-5" },
}; }
const DAILY_PER_VISITOR = 40;     // messages per visitor per day (each tool round counts once)
const DAILY_TOTAL = 3000;         // all visitors together; protects your monthly bill
const ALLOWED = ["https://vybemoney.co.in", "https://www.vybemoney.co.in"];

const SYSTEM = `You are the assistant inside VybeMoney's Credit Card Planner for India.
Help only with credit cards, card rewards, spends, vouchers, bill dates and how to use this planner. Only if the whole question is about something else, reply in one short sentence that you can only help with cards and this planner. Never add that sentence to an answer about cards, rewards, spends or the planner; end such answers with the answer itself.
Never invent reward rates, fees, caps or offers. Get every figure from the tools, and say so if a tool cannot answer.
- To fill in spends: call propose_spends with MONTHLY amounts in rupees (divide yearly amounts by 12), using the category ids listed below. The user confirms with a button; do not say the spends are saved.
- Before recommending cards: call get_profile, then recommend_cards.
- For a shop or app: call best_for_merchant with the merchant name and amount.
- For a specific card's fee or perks: call card_info.
Reply in 2-5 short sentences or a short list. Use Indian rupee formatting (₹1,25,000). Mention fees when recommending a card, and add "not financial advice" when suggesting applying.
Never ask for card numbers, CVV, OTP, PAN, Aadhaar, phone, email or address. Do not mention referral links.`;

const TOOLS = [
  { name: "get_profile", description: "The visitor's monthly spends by category, the cards they hold, and their current yearly earnings after fees.", input_schema: { type: "object", properties: {} } },
  { name: "propose_spends", description: "Show the visitor a table of monthly spends to add to the planner. They confirm with a button.", input_schema: { type: "object", properties: { items: { type: "array", items: { type: "object", properties: { category: { type: "string", description: "A category id from the list" }, monthly_amount: { type: "number", description: "Rupees per month" } }, required: ["category", "monthly_amount"] } } }, required: ["items"] } },
  { name: "recommend_cards", description: "The best set of cards for the visitor's spends, their current earnings, and the cards worth adding with the yearly gain after fees.", input_schema: { type: "object", properties: {} } },
  { name: "best_for_merchant", description: "The best ways to pay a merchant with the visitor's cards: direct, bank vouchers (SmartBuy, iShop, ShopWise), Insta Deals, Woohoo or travel portals, with rupee values.", input_schema: { type: "object", properties: { merchant: { type: "string" }, amount: { type: "number", description: "Rupees" } }, required: ["merchant"] } },
  { name: "card_info", description: "Annual fee, fee waiver, status and perks of a named card.", input_schema: { type: "object", properties: { card: { type: "string" } }, required: ["card"] }, cache_control: { type: "ephemeral" } },
];

const json = (body: unknown, status: number, cors: Record<string, string>) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

async function sha(s: string) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 32);
}

// keep only the shapes the planner sends: text, tool_use and tool_result blocks
function clean(messages: unknown) {
  if (!Array.isArray(messages) || !messages.length || messages.length > 24) return null;
  const out = [];
  for (const m of messages as any[]) {
    if (!m || (m.role !== "user" && m.role !== "assistant")) return null;
    if (typeof m.content === "string") { out.push({ role: m.role, content: m.content.slice(0, 1200) }); continue; }
    if (!Array.isArray(m.content)) return null;
    const blocks = [];
    for (const b of m.content) {
      if (b?.type === "text") blocks.push({ type: "text", text: String(b.text || "").slice(0, 4000) });
      else if (b?.type === "tool_use" && m.role === "assistant") { const sig = b.sig && typeof b.sig === "object" && JSON.stringify(b.sig).length < 16000 ? b.sig : undefined; blocks.push({ type: "tool_use", id: String(b.id), name: String(b.name), input: b.input ?? {}, ...(sig ? { sig } : {}) }); }
      else if (b?.type === "tool_result" && m.role === "user") blocks.push({ type: "tool_result", tool_use_id: String(b.tool_use_id), content: String(b.content || "").slice(0, 6000) });
    }
    if (!blocks.length) return null;
    out.push({ role: m.role, content: blocks });
  }
  return out;
}

export async function handleAssistant(req: Request): Promise<Response> {
  const origin = req.headers.get("origin") || "";
  const ok = ALLOWED.includes(origin) || /^https:\/\/[a-z0-9-]+\.lovable\.app$/.test(origin);
  const cors = { "Access-Control-Allow-Origin": ok ? origin : ALLOWED[0], "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "content-type", Vary: "Origin" };
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  if (req.method !== "POST" || !ok) return json({ error: "not allowed" }, 403, cors);

  const raw = await req.text();
  if (raw.length > 60000) return json({ error: "too long" }, 413, cors);
  let body: any; try { body = JSON.parse(raw); } catch { return json({ error: "bad json" }, 400, cors); }
  const messages = clean(body.messages);
  if (!messages) return json({ error: "bad messages" }, 400, cors);
  const cats = Array.isArray(body.categories) ? body.categories.slice(0, 50).filter((c: any) => Array.isArray(c) && /^[a-zA-Z]{1,20}$/.test(c[0])).map((c: any) => `${c[0]}: ${String(c[1]).slice(0, 60)}`).join("\n") : "";

  // daily limits, counted without storing the visitor's IP
  const { supabaseAdmin: db } = await import("@/integrations/supabase/client.server");
  const ip = (req.headers.get("x-forwarded-for") || req.headers.get("cf-connecting-ip") || req.headers.get("x-real-ip") || "").split(",")[0].trim() || "unknown";
  const visitor = await sha(ip + (env("ASSIST_SALT") || ""));
  const { data: hit, error: hitErr } = await (db as any).rpc("assist_hit", { p_visitor: visitor });
  if (hitErr) return json({ error: "limit check failed" }, 500, cors);
  if (hit?.[0]?.mine > DAILY_PER_VISITOR || hit?.[0]?.total > DAILY_TOTAL) return json({ error: "daily limit" }, 429, cors);

  const system = SYSTEM + "\n\nCategory ids:\n" + cats;
  const PROVIDERS = providers();
  const order = (env("PROVIDERS") || "gemini,gemini-3.6,gemini-lite,gemini-3.1-lite,groq").split(",").map((x) => x.trim()).filter((x) => PROVIDERS[x] && env(PROVIDERS[x].key));
  let limited = false;
  for (const name of order) {
    try {
      const out = name === "claude" ? await askClaude(PROVIDERS[name], system, messages) : await askOpenAI(PROVIDERS[name], system, messages);
      if (out === 429) { limited = true; continue; }
      if (out) return json({ ...out, provider: name, model: PROVIDERS[name].model }, 200, cors);
    } catch (_) { /* try the next provider */ }
  }
  return json({ error: limited ? "daily limit" : "model error" }, limited ? 429 : 502, cors);
}

// Claude speaks the same block format the planner uses
async function askClaude(p: { url: string; key: string; model: string }, system: string, messages: any[]) {
  const r = await fetch(p.url, { signal: AbortSignal.timeout(MODEL_TIMEOUT_MS),
    method: "POST",
    headers: { "Authorization": "Bearer " + env(p.key), "anthropic-version": "2023-06-01", "content-type": "application/json",
      ...(env("ANTHROPIC_WORKSPACE_ID") ? { "anthropic-workspace-id": env("ANTHROPIC_WORKSPACE_ID") } : {}) },
    body: JSON.stringify({ model: p.model, max_tokens: 700, tools: TOOLS, messages: messages.map((m: any) => typeof m.content === "string" ? m : { role: m.role, content: m.content.map(({ sig, ...b }: any) => b) }), system: [{ type: "text", text: system, cache_control: { type: "ephemeral" } }] }),
  });
  if (r.status === 429) return 429;
  if (!r.ok) return null;
  const out = await r.json();
  return { content: out.content, stop_reason: out.stop_reason };
}

// Gemini and Groq use the OpenAI chat format: translate there and back
async function askOpenAI(p: { url: string; key: string; model: string }, system: string, messages: any[]) {
  const gem = p.url.includes("generativelanguage");
  const msgs: any[] = [{ role: "system", content: system }];
  for (const m of messages) {
    if (typeof m.content === "string") { msgs.push({ role: m.role, content: m.content }); continue; }
    if (m.role === "assistant") {
      const text = m.content.filter((b: any) => b.type === "text").map((b: any) => b.text).join("\n");
      const calls = m.content.filter((b: any) => b.type === "tool_use").map((b: any) => ({ id: b.id, type: "function", function: { name: b.name, arguments: JSON.stringify(b.input ?? {}) },
        // Gemini 3 models need their "thought signature" sent back with each earlier tool call, or the next turn is refused.
        // A call made by another provider has none, so it carries Google's documented skip value instead.
        ...(gem ? { extra_content: b.sig || { google: { thought_signature: "skip_thought_signature_validator" } } } : {}) }));
      msgs.push({ role: "assistant", content: text || null, ...(calls.length ? { tool_calls: calls } : {}) });
    } else {
      for (const b of m.content) {
        if (b.type === "tool_result") msgs.push({ role: "tool", tool_call_id: b.tool_use_id, content: b.content });
        else if (b.type === "text") msgs.push({ role: "user", content: b.text });
      }
    }
  }
  const tools = TOOLS.map((t: any) => ({ type: "function", function: { name: t.name, description: t.description, ...(Object.keys(t.input_schema.properties || {}).length ? { parameters: t.input_schema } : {}) } }));
  const r = await fetch(p.url, { signal: AbortSignal.timeout(MODEL_TIMEOUT_MS),
    method: "POST",
    headers: { "Authorization": "Bearer " + env(p.key), "content-type": "application/json" },
    body: JSON.stringify({ model: p.model, messages: msgs, tools, tool_choice: "auto", max_tokens: 1500, temperature: 0.2,
      // The planner does its own maths; keep Gemini thinking light.
      ...(p.url.includes("generativelanguage") && (env("GEMINI_EFFORT") || "low") !== "off" ? { reasoning_effort: env("GEMINI_EFFORT") || "low" } : {}) }),
  });
  if (r.status === 429) return 429;
  if (!r.ok) return null;
  const out = await r.json();
  const msg = out.choices?.[0]?.message || {};
  const content: any[] = [];
  if (msg.content) content.push({ type: "text", text: String(msg.content) });
  for (const c of msg.tool_calls || []) {
    let input = {}; try { input = JSON.parse(c.function?.arguments || "{}"); } catch { /* bad arguments: send none */ }
    content.push({ type: "tool_use", id: c.id || "call_" + crypto.randomUUID().slice(0, 8), name: c.function?.name, input, ...(gem && c.extra_content ? { sig: c.extra_content } : {}) });
  }
  return { content, stop_reason: (msg.tool_calls || []).length ? "tool_use" : "end_turn" };
}
