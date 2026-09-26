import { useEffect, useState } from "react";
import { createFileRoute, Link, useSearch } from "@tanstack/react-router";
import { PageTransition } from "@/components/motion/PageTransition";
import { MarketingNav } from "@/components/MarketingNav";
import { MarketingFooter } from "@/components/MarketingFooter";
import { canonical } from "@/lib/site";

/**
 * One click, no sign-in. That promise is on every email, so it has to hold
 * even for someone who has never logged in on this device.
 */
export const Route = createFileRoute("/unsubscribe")({
  validateSearch: (s: Record<string, unknown>) => ({ token: String(s['token'] ?? "") }),
  head: () => ({
    meta: [
      { title: "Unsubscribe — Vybe Money" },
      { name: "description", content: "Stop the monthly Vybe Money re-check reminder." },
      { property: "og:title", content: "Unsubscribe — Vybe Money" },
      { property: "og:description", content: "Stop the monthly re-check reminder." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
    links: [{ rel: "canonical", href: canonical("/unsubscribe") }],
  }),
  component: UnsubscribePage,
});

function UnsubscribePage() {
  const { token } = useSearch({ from: "/unsubscribe" });
  const [state, setState] = useState<"idle" | "working" | "done" | "error">("idle");

  useEffect(() => {
    if (!token) return;
    setState("working");
    (async () => {
      try {
        const res = await fetch("/api/public/digest-unsubscribe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        });
        setState(res.ok ? "done" : "error");
      } catch {
        setState("error");
      }
    })();
  }, [token]);

  return (
    <PageTransition>
      <MarketingNav />
      <main className="mx-auto max-w-xl px-5 py-20 text-center">
        <h1 className="font-display text-4xl">
          {state === "done" ? "Done — no more emails." : "Unsubscribing…"}
        </h1>
        <p className="mt-4 text-ink-soft leading-relaxed">
          {state === "done"
            ? "You're off the monthly reminder list. Nothing else changes — your score, your history and your plan are exactly where you left them."
            : state === "error"
              ? "That link didn't work. It may already have been used. You can also switch reminders off from the score page whenever you're signed in."
              : !token
                ? "This page needs the link from your email."
                : "One moment."}
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-full border border-line px-6 py-3 text-sm text-ink"
        >
          Back to Vybe Money
        </Link>
      </main>
      <MarketingFooter />
    </PageTransition>
  );
}
