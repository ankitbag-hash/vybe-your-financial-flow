import { createFileRoute, Link } from "@tanstack/react-router";
import { ThreadList } from "@/components/ask/AskChat";

const TITLE = "Ask about your dashboard — Vybe Money";
const DESC = "Plain-language explanations of your own Vybe Money charts, score and projections.";

export const Route = createFileRoute("/_authenticated/ask/")({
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
  component: AskIndex,
});

function AskIndex() {
  return (
    <main id="main" className="page-wrap py-10">
      <Link to="/" className="text-sm text-ink-soft underline">← Back to your month</Link>
      <h1 className="mt-4 type-display text-ink">Ask about your dashboard</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[16rem_1fr]">
        <ThreadList refreshKey={0} />
        <p className="type-body text-ink-body">Start a new question, or pick an earlier conversation. Each one is saved privately to your account.</p>
      </div>
    </main>
  );
}
