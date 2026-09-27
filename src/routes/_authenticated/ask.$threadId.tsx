import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import type { UIMessage } from "ai";
import { supabase } from "@/integrations/supabase/client";
import { AskChat, ThreadList } from "@/components/ask/AskChat";

const TITLE = "Your dashboard question — Vybe Money";
const DESC = "A private conversation explaining your Vybe Money charts and projections.";

export const Route = createFileRoute("/_authenticated/ask/$threadId")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ThreadPage,
});

function ThreadPage() {
  const { threadId } = Route.useParams();
  const [initial, setInitial] = useState<UIMessage[] | null>(null);
  const [missing, setMissing] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let live = true;
    setInitial(null);
    setMissing(false);
    (async () => {
      const { data: t } = await supabase.from("ask_threads").select("id").eq("id", threadId).maybeSingle();
      if (!live) return;
      if (!t) return setMissing(true);
      const { data } = await supabase.from("ask_messages").select("sdk_id, role, parts").eq("thread_id", threadId).order("created_at");
      if (!live) return;
      setInitial((data ?? []).map((r) => ({ id: r.sdk_id, role: r.role as UIMessage["role"], parts: r.parts as UIMessage["parts"] })));
    })();
    return () => {
      live = false;
    };
  }, [threadId]);

  return (
    <main id="main" className="page-wrap py-10">
      <Link to="/" className="text-sm text-ink-soft underline">← Back to your month</Link>
      <h1 className="mt-4 type-h2 text-ink">Ask about your dashboard</h1>
      <div className="mt-6 grid gap-8 lg:grid-cols-[16rem_1fr]">
        <ThreadList activeId={threadId} refreshKey={`${threadId}-${tick}`} />
        {missing ? (
          <p className="type-body text-ink-body">This conversation doesn't exist. Start a new question.</p>
        ) : initial ? (
          <AskChat key={threadId} threadId={threadId} initialMessages={initial} onSaved={() => setTick((n) => n + 1)} />
        ) : (
          <p className="text-sm text-ink-soft">Loading…</p>
        )}
      </div>
    </main>
  );
}
