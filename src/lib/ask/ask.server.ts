import { createOpenAI } from "@ai-sdk/openai";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import {
  createLovableAiGatewayRunIdFetch,
  getLovableAiGatewayRunId,
  withLovableAiGatewayRunIdHeader,
} from "./run-id.server";

const MODEL = "openai/gpt-6-astra";
const GATEWAY = "https://ai.gateway.lovable.dev/v1";

const SYSTEM = `You explain a person's own Vybe Money dashboard in plain, warm, everyday English for an Indian reader.
Rules:
- Use only the dashboard figures provided below. Never invent history, benchmarks or numbers. If something isn't in the data, say so.
- Use ₹ with lakh/crore. Short paragraphs or a few bullets. Under 200 words unless asked for more.
- Explain what each chart or projection means, what it assumes (return rates, inflation, retirement age) and why it may differ from reality.
- Projections are modelled, not promised. Say so when discussing them.
- Never name a fund, stock, scheme or issuer. Never tell the user to buy, sell, hold or switch any investment. Explain trade-offs instead, and suggest a SEBI-registered investment adviser for specific picks.
- Avoid jargon; if you must use a term (corpus, allocation, SIP step-up), explain it in the same sentence.`;

function json(status: number, error: string) {
  return new Response(JSON.stringify({ error }), { status, headers: { "Content-Type": "application/json" } });
}

export async function handleAsk(request: Request) {
  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return json(401, "Please sign in to ask about your dashboard.");
  // 11 Dec: the Netlify server has no SUPABASE_URL, so fall back to the public sign-in values built into the site
  // (the same address and publishable key the browser uses; neither is secret).
  const env = ((import.meta as any).env || {}) as Record<string, string | undefined>;
  const url = process.env.SUPABASE_URL || env.VITE_SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY || env.VITE_SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return json(503, "Ask is not available right now.");
  const db = createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        h.set("apikey", key);
        h.set("Authorization", `Bearer ${token}`);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
  const { data: auth } = await db.auth.getUser(token);
  const userId = auth.user?.id;
  if (!userId) return json(401, "Please sign in to ask about your dashboard.");

  // Sign-up is free, so caps per account and per visitor keep one person from spending the AI budget.
  if (Number(request.headers.get("content-length") || 0) > 200_000) return json(413, "Too long.");
  const P = await import("@/server/card-planner/planner.server");
  const rdb = await P.serverDb();
  if (!(await P.rateOk(rdb, "ask:u:" + userId, 86400, 50)) || !(await P.rateOk(rdb, "ask:ip:" + P.ipKey(request), 86400, 150))) {
    return json(429, "You've reached today's limit for questions. Please try again tomorrow.");
  }

  let body: { id?: string; messages?: UIMessage[]; dashboard?: string };
  try {
    body = await request.json();
  } catch {
    return json(400, "Invalid request.");
  }
  const threadId = body.id;
  const messages = Array.isArray(body.messages) ? body.messages.slice(-30) : [];
  if (!threadId || !messages.length) return json(400, "Missing conversation.");
  const dashboard = String(body.dashboard ?? "").slice(0, 6000);

  const { data: thread } = await db.from("ask_threads").select("id, title").eq("id", threadId).maybeSingle();
  if (!thread) return json(404, "Conversation not found.");

  const last = messages[messages.length - 1];
  if (last.role === "user") {
    const { error } = await db
      .from("ask_messages")
      .upsert({ thread_id: threadId, user_id: userId, sdk_id: last.id, role: "user", parts: last.parts as never }, { onConflict: "thread_id,sdk_id" });
    if (error) {
      console.error("ask: save user message failed", error);
      return json(500, "Couldn't save your question. Please try again.");
    }
    if (thread.title === "New question") {
      const text = last.parts.map((p) => (p.type === "text" ? p.text : "")).join(" ").trim();
      await db.from("ask_threads").update({ title: text.slice(0, 80) || "New question", updated_at: new Date().toISOString() }).eq("id", threadId);
    }
  }

  const apiKey = process.env.LOVABLE_API_KEY;
  if (!apiKey) return json(500, "AI is not configured.");
  const runIdFetch = createLovableAiGatewayRunIdFetch(getLovableAiGatewayRunId(request));
  const provider = createOpenAI({
    baseURL: GATEWAY,
    apiKey,
    headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
    fetch: runIdFetch.fetch,
  });

  const result = streamText({
    model: provider.responses(MODEL),
    system: `${SYSTEM}\n\nThe user's current dashboard (computed by the app):\n${dashboard || "No saved plan data was sent."}`,
    messages: await convertToModelMessages(messages),
    abortSignal: AbortSignal.any([request.signal, AbortSignal.timeout(60_000)]),
    providerOptions: {
      openai: {
        forceReasoning: true,
        reasoningEffort: "low",
        reasoningSummary: "auto",
        store: false,
        include: ["reasoning.encrypted_content"],
      },
    },
  });

  const response = result.toUIMessageStreamResponse({
    originalMessages: messages,
    sendReasoning: false,
    onError: (err) => {
      console.error("ask stream error", err);
      const status = (err as { statusCode?: number })?.statusCode;
      if (status === 429) return "The explainer is busy right now — please try again in a moment.";
      if (status === 402) return "AI credits have run out for this workspace. Add credits in Settings → Plans & credits.";
      return "The explainer couldn't answer just now. Please try again.";
    },
    onFinish: async ({ responseMessage }) => {
      if (!responseMessage.parts.length) return;
      const { error } = await db.from("ask_messages").upsert(
        { thread_id: threadId, user_id: userId, sdk_id: responseMessage.id, role: "assistant", parts: responseMessage.parts as never },
        { onConflict: "thread_id,sdk_id" },
      );
      if (error) console.error("ask: save answer failed", error);
      await db.from("ask_threads").update({ updated_at: new Date().toISOString() }).eq("id", threadId);
    },
  });
  return withLovableAiGatewayRunIdHeader(response, runIdFetch);
}
