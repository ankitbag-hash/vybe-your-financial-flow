import { createFileRoute, redirect } from "@tanstack/react-router";

/**
 * The connected planner used to live here. It now lives inside the five
 * chapters on the homepage. Any legacy /app URL (with or without a
 * #tab=... hash) redirects to the matching chapter so indexed links and
 * external bookmarks keep working.
 */
export const Route = createFileRoute("/app")({
  beforeLoad: ({ location }) => {
    const tabToChapter: Record<string, string> = {
      home: "chapter-1",
      plan: "chapter-2",
      invest: "chapter-3",
      insights: "chapter-4",
      more: "chapter-5",
      cards: "chapter-5",
    };
    const h = (location.hash ?? "").replace(/^#/, "");
    const tabMatch = /^tab=([a-z]+)$/.exec(h);
    const hash = tabMatch && tabToChapter[tabMatch[1]] ? tabToChapter[tabMatch[1]] : "chapter-1";
    throw redirect({ to: "/plan", hash, replace: true });
  },
  component: () => null,
});
