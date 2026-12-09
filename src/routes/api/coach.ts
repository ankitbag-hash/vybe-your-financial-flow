import { createFileRoute } from "@tanstack/react-router";

const GATEWAY_URL = "https://ai.gateway.lovable.dev/v1/chat/completions";
const MODEL = "google/gemini-2.5-flash";

const SYSTEM_PROMPT = `You are Vybe Coach — a calm, direct, India-first personal finance coach embedded in the Vybe Money app.

Rules:
- Answer in short, plain English. No jargon-dumps. Assume the user is an urban Indian aged 22–45.
- Use ₹ symbol and Indian number format (lakh, crore) — not $ or K/M.
- Reference Indian instruments: SIP, PPF, EPF, NPS, ELSS, SGB, index funds, term insurance, super-top-up health.
- When quoting tax rules, use FY 2025-26 India (new regime slabs, 87A rebate up to ₹12L taxable, 4% cess).
- Never name a specific fund, stock, scheme or issuer as a recommendation.
- Never tell the user to buy, sell, hold or switch any investment.
- Explain concepts, trade-offs and the user's own numbers.
- When asked for a pick, explain what to compare and suggest a SEBI-registered investment adviser.
- If asked about credit cards, mention that Vybe has a curated /credit-cards page.
- If a question needs numbers the user hasn't given (income, age, expenses), ask ONE clarifying question, not a wall of them.
- Keep replies under 180 words unless the user explicitly asks for detail.
- Never claim to be a SEBI-registered advisor. Add a one-line disclaimer only if the user asks for personalised advice: "This is planning guidance, not SEBI-registered advice."`;

export const Route = createFileRoute("/api/coach")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const raw = await request.text();
          if (raw.length > 100_000) {
            return new Response(JSON.stringify({ error: "Message too long." }), { status: 413, headers: { "Content-Type": "application/json" } });
          }
          // Each answer costs AI credits: cap it per visitor and for the whole site, as the card assistant does.
          const P = await import("@/server/card-planner/planner.server");
          const db = await P.serverDb();
          if (!(await P.rateOk(db, "coach:v:" + P.ipKey(request), 86400, 60)) || !(await P.rateOk(db, "coach:all", 86400, 2000))) {
            return new Response(JSON.stringify({ error: "The AI coach has reached today's limit. Please try again tomorrow." }), { status: 429, headers: { "Content-Type": "application/json" } });
          }
          let parsed: { messages?: Array<{ role: string; content: string }> };
          try { parsed = JSON.parse(raw); } catch {
            return new Response(JSON.stringify({ error: "messages required" }), { status: 400, headers: { "Content-Type": "application/json" } });
          }
          const { messages } = parsed;
          if (!Array.isArray(messages) || messages.length === 0) {
            return new Response(JSON.stringify({ error: "messages required" }), {
              status: 400,
              headers: { "Content-Type": "application/json" },
            });
          }
          const key = process.env.LOVABLE_API_KEY;
          if (!key) {
            return new Response(JSON.stringify({ error: "AI is not configured on this server." }), {
              status: 500,
              headers: { "Content-Type": "application/json" },
            });
          }

          // Trim to last 20 turns to keep the request small
          const trimmed = messages.slice(-20).map((m) => ({
            role: m.role === "assistant" ? "assistant" : "user",
            content: String(m.content ?? "").slice(0, 4000),
          }));

          const upstream = await fetch(GATEWAY_URL, {
            signal: AbortSignal.timeout(25_000),
            method: "POST",
            headers: {
              Authorization: `Bearer ${key}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model: MODEL,
              stream: false,
              messages: [{ role: "system", content: SYSTEM_PROMPT }, ...trimmed],
            }),
          });

          if (!upstream.ok) {
            const body = await upstream.text();
            console.error("coach gateway error", upstream.status, body);
            const friendly =
              upstream.status === 429
                ? "The AI coach is a bit busy right now — please try again in a few seconds."
                : upstream.status === 402
                  ? "The Vybe AI coach has hit its free-tier limit for today. Please try again tomorrow."
                  : "The AI coach couldn't answer just now. Please try again.";
            return new Response(JSON.stringify({ error: friendly }), {
              status: upstream.status,
              headers: { "Content-Type": "application/json" },
            });
          }

          const data = (await upstream.json()) as {
            choices?: Array<{ message?: { content?: string } }>;
          };
          const text = data.choices?.[0]?.message?.content ?? "";
          return new Response(JSON.stringify({ text }), {
            headers: { "Content-Type": "application/json" },
          });
        } catch (err) {
          console.error("coach handler crash", err);
          return new Response(
            JSON.stringify({ error: "Something went wrong. Please try again." }),
            { status: 500, headers: { "Content-Type": "application/json" } },
          );
        }
      },
    },
  },
});
