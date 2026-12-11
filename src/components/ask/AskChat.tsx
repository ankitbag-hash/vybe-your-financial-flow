import { useEffect, useMemo, useRef, useState } from "react";
import { aiUrl } from "@/lib/ai-host";
import { Link, useNavigate } from "@tanstack/react-router";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { ArrowUp, Plus, Square, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useDashboardSummary } from "@/hooks/use-dashboard-summary";
import { summaryAsText } from "@/lib/dashboard-summary";

type Thread = { id: string; title: string; updated_at: string };

const SUGGESTIONS = [
  "What does my score trend chart actually tell me?",
  "Explain my retirement projection and its assumptions.",
  "Why is my weakest score driver the one to fix first?",
  "What does my allocation chart mean in plain words?",
];

export async function createThread() {
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) throw new Error("Not signed in");
  const { data, error } = await supabase.from("ask_threads").insert({ user_id: u.user.id }).select("id").single();
  if (error) throw error;
  return data.id;
}

export function useThreads(refreshKey: unknown) {
  const [threads, setThreads] = useState<Thread[]>([]);
  useEffect(() => {
    let live = true;
    supabase
      .from("ask_threads")
      .select("id, title, updated_at")
      .order("updated_at", { ascending: false })
      .then(({ data, error }) => {
        if (error) toast.error("Couldn't load your conversations.");
        if (live && data) setThreads(data);
      });
    return () => {
      live = false;
    };
  }, [refreshKey]);
  return threads;
}

export function ThreadList({ activeId, refreshKey }: { activeId?: string; refreshKey: unknown }) {
  const navigate = useNavigate();
  const threads = useThreads(refreshKey);
  const [busy, setBusy] = useState(false);
  return (
    <aside className="border-b border-line pb-4 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6">
      <button
        type="button"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          try {
            const id = await createThread();
            navigate({ to: "/ask/$threadId", params: { threadId: id } });
          } catch {
            toast.error("Couldn't start a new conversation.");
          } finally {
            setBusy(false);
          }
        }}
        className="btn-primary w-full justify-center"
      >
        <Plus className="h-4 w-4" /> New question
      </button>
      <ul className="mt-4 max-h-60 space-y-1 overflow-y-auto lg:max-h-[60vh]">
        {threads.map((t) => (
          <li key={t.id} className="flex items-center gap-1">
            <Link
              to="/ask/$threadId"
              params={{ threadId: t.id }}
              className={`min-w-0 flex-1 truncate rounded-[8px] px-3 py-2 text-sm ${t.id === activeId ? "bg-sage-soft text-ink" : "text-ink-soft hover:text-ink"}`}
            >
              {t.title}
            </Link>
            <button
              type="button"
              aria-label={`Delete ${t.title}`}
              onClick={async () => {
                const { error } = await supabase.from("ask_threads").delete().eq("id", t.id);
                if (error) return toast.error("Couldn't delete that conversation.");
                if (t.id === activeId) navigate({ to: "/ask" });
                else navigate({ to: ".", replace: true });
              }}
              className="rounded p-2 text-ink-soft hover:text-ink"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </li>
        ))}
        {!threads.length ? <li className="px-3 py-2 text-sm text-ink-soft">No conversations yet.</li> : null}
      </ul>
    </aside>
  );
}

export function AskChat({ threadId, initialMessages, onSaved }: { threadId: string; initialMessages: UIMessage[]; onSaved: () => void }) {
  const summary = useDashboardSummary();
  const dashboard = useMemo(() => summaryAsText(summary), [summary]);
  const dashRef = useRef(dashboard);
  dashRef.current = dashboard;
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: aiUrl("/api/ask"),
        headers: async (): Promise<Record<string, string>> => {
          const { data } = await supabase.auth.getSession();
          return data.session ? { Authorization: `Bearer ${data.session.access_token}` } : {};
        },
        body: () => ({ dashboard: dashRef.current }),
      }),
    [],
  );

  const { messages, sendMessage, status, stop } = useChat({
    id: threadId,
    messages: initialMessages,
    transport,
    onError: (e) => {
      let msg = e.message;
      try {
        msg = JSON.parse(e.message).error ?? msg;
      } catch {
        /* plain text */
      }
      setError(msg || "Something went wrong. Please try again.");
    },
    onFinish: () => {
      onSaved();
      inputRef.current?.focus();
    },
  });
  const busy = status === "submitted" || status === "streaming";

  useEffect(() => {
    inputRef.current?.focus();
  }, []);
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, status]);

  const send = (text: string) => {
    const t = text.trim();
    if (!t || busy) return;
    setError(null);
    sendMessage({ text: t });
    setInput("");
    onSaved();
    inputRef.current?.focus();
  };

  return (
    <div className="flex min-h-[60vh] flex-col">
      <div className="flex-1 space-y-6" aria-live="polite">
        {!messages.length ? (
          <div>
            <p className="type-body text-ink-body">Ask anything about your charts, score or projections. Answers use only your saved plan.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {SUGGESTIONS.map((q) => (
                <button key={q} type="button" onClick={() => send(q)} className="rounded-full border border-line px-3 py-1.5 text-sm text-ink hover:bg-cream-2">
                  {q}
                </button>
              ))}
            </div>
          </div>
        ) : null}
        {messages.map((m) => (
          <div key={m.id} className={m.role === "user" ? "flex justify-end" : ""}>
            <div className={m.role === "user" ? "max-w-[85%] rounded-[12px] bg-ink px-4 py-2.5 text-sm text-cream" : "type-body whitespace-pre-wrap text-ink-body"}>
              {m.parts.map((p, i) => (p.type === "text" ? <span key={i}>{p.text}</span> : null))}
            </div>
          </div>
        ))}
        {status === "submitted" ? <p className="text-sm text-ink-soft">Reading your dashboard…</p> : null}
        {error ? <p role="alert" className="rounded-[10px] border border-line bg-cream-2 px-4 py-3 text-sm text-ink">{error}</p> : null}
        <div ref={endRef} />
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="sticky bottom-0 mt-6 flex items-end gap-2 border-t border-line bg-cream pt-4"
      >
        <textarea
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send(input);
            }
          }}
          rows={2}
          placeholder="e.g. Why does my projection range so widely?"
          aria-label="Your question"
          className="min-h-12 flex-1 resize-none rounded-[10px] border border-line bg-cream px-3 py-2 text-base text-ink"
        />
        {busy ? (
          <button type="button" onClick={() => stop()} aria-label="Stop" className="inline-flex h-12 w-12 items-center justify-center rounded-[10px] border border-line text-ink">
            <Square className="h-4 w-4" />
          </button>
        ) : (
          <button type="submit" aria-label="Send" disabled={!input.trim()} className="inline-flex h-12 w-12 items-center justify-center rounded-[10px] bg-sage text-cream disabled:opacity-50">
            <ArrowUp className="h-4 w-4" />
          </button>
        )}
      </form>
      <p className="mt-2 text-xs text-ink-soft">
        Answers are generated by Lovable AI from your saved plan figures. Explanations only — not advice to buy, sell or hold any investment.
      </p>
    </div>
  );
}
