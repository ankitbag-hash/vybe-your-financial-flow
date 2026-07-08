import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

const SITE = "https://vybemoney.co.in";
const PATH = "/coach";
const DESC =
  "Vybe Coach — a private AI money coach for India. Ask about SIP allocation, new vs old tax regime, FIRE, insurance, EPF vs NPS, or credit cards. Calm, direct, India-first.";

export const Route = createFileRoute("/coach")({
  head: () => ({
    meta: [
      { title: "Vybe Coach — AI Personal Finance Coach for India · Vybe Money" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Vybe Coach · India-first AI money coach" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}${PATH}` },
    ],
    links: [{ rel: "canonical", href: `${SITE}${PATH}` }],
  }),
  component: CoachPage,
});

type Msg = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "Should I pick the new or old tax regime at ₹18L salary?",
  "How much term insurance do I need if I earn ₹25L and have one kid?",
  "Where should my ₹20,000 monthly SIP go?",
  "How close am I to FIRE if I have ₹80L and spend ₹60K/month?",
  "EPF vs NPS — which one first?",
];

function CoachPage() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    boxRef.current?.scrollTo({ top: boxRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const q = new URLSearchParams(window.location.search).get("q");
    if (q && messages.length === 0) setInput(q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function send(text: string) {
    const clean = text.trim();
    if (!clean || busy) return;
    setError(null);
    const next: Msg[] = [...messages, { role: "user", content: clean }];
    setMessages(next);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = (await res.json()) as { text?: string; error?: string };
      if (!res.ok || data.error) {
        setError(data.error ?? "Something went wrong.");
      } else {
        setMessages([...next, { role: "assistant", content: data.text ?? "" }]);
      }
    } catch {
      setError("Network hiccup. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-cream text-ink flex flex-col">
      <header className="px-4 sm:px-6 pt-6 pb-2 max-w-4xl mx-auto w-full flex items-center justify-between">
        <Link to="/" className="font-display text-2xl text-sage leading-none">
          vybe<span className="text-terracotta">.</span>
        </Link>
        <Link to="/" className="text-[11px] font-mono uppercase tracking-widest text-ink-soft hover:text-sage">
          ← Home
        </Link>
      </header>

      <section className="px-4 sm:px-6 pt-6 pb-4 max-w-3xl mx-auto w-full">
        <div className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-[11px] uppercase tracking-widest text-ink-soft font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-sage animate-pulse" />
          Vybe Coach · AI · India-first
        </div>
        <h1 className="mt-4 font-display text-3xl sm:text-4xl leading-tight">
          Ask a money question. Get an <span className="italic text-terracotta">honest</span> answer.
        </h1>
        <p className="mt-3 text-sm text-ink-soft max-w-xl">
          Calm, direct, no jargon. Trained to answer with ₹, Indian tax rules and Indian instruments.
          Nothing here is SEBI-registered advice.
        </p>
      </section>

      <section className="flex-1 px-4 sm:px-6 pb-4 max-w-3xl mx-auto w-full flex flex-col">
        <div
          ref={boxRef}
          className="flex-1 rounded-3xl bg-cream-2 border border-line p-4 sm:p-6 overflow-y-auto min-h-[320px] max-h-[52vh] space-y-4"
        >
          {messages.length === 0 && (
            <div className="text-sm text-ink-soft">
              <p className="mb-3">Try one of these:</p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="text-left rounded-2xl border border-line bg-cream px-3 py-2 text-xs text-ink hover:border-sage/40 transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                  m.role === "user"
                    ? "bg-sage text-cream"
                    : "bg-cream border border-line text-ink"
                }`}
              >
                {m.content}
              </div>
            </div>
          ))}

          {busy && (
            <div className="flex justify-start">
              <div className="rounded-2xl px-4 py-2.5 bg-cream border border-line text-sm text-ink-soft">
                <span className="inline-flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-sage animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-sage animate-bounce" style={{ animationDelay: "120ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-sage animate-bounce" style={{ animationDelay: "240ms" }} />
                </span>
              </div>
            </div>
          )}

          {error && (
            <div className="text-xs text-terracotta bg-terracotta/5 border border-terracotta/20 rounded-xl px-3 py-2">
              {error}
            </div>
          )}
        </div>

        <form
          className="mt-3 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Vybe Coach…"
            className="flex-1 rounded-2xl border border-line bg-cream-2 px-4 py-3 text-sm focus:outline-none focus:border-sage/40"
            disabled={busy}
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            className="rounded-2xl bg-sage text-cream font-semibold text-sm px-5 py-3 disabled:opacity-40 hover:bg-sage/90 transition-colors"
          >
            Send
          </button>
        </form>
        <p className="mt-2 text-[11px] text-ink-soft text-center">
          Conversations are not stored. Not SEBI-registered advice.
        </p>
      </section>
    </div>
  );
}
