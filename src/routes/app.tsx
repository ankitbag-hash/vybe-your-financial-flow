import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app")({
  head: () => ({
    meta: [
      { title: "Vybe · Planner — 20 modules, one calm dashboard" },
      {
        name: "description",
        content:
          "The full Vybe planner: Dashboard, Retirement, FIRE, Cashflow, Expenses, Tax, Portfolio, Stocks, MF Insights, XIRR, Banking, Cards, Documents and more. All on-device.",
      },
      { property: "og:title", content: "Vybe · Full Planner" },
      {
        property: "og:description",
        content:
          "20 modules · verified math · no login · nothing leaves your device.",
      },
    ],
  }),
  component: AppPage,
});

function AppPage() {
  return (
    <div className="min-h-screen bg-cream text-ink flex flex-col">
      <div className="flex items-center justify-between px-4 py-2 border-b border-ink/10 bg-cream/90 backdrop-blur">
        <Link to="/" className="font-display text-lg text-sage tracking-tight">
          ← vybe<span className="text-terracotta">.</span>
        </Link>
        <a
          href="/app.html"
          target="_blank"
          rel="noreferrer"
          className="text-xs font-medium text-ink-soft hover:text-sage"
        >
          Open full-screen ↗
        </a>
      </div>
      <iframe
        src="/app.html"
        title="Vybe Planner"
        className="flex-1 w-full border-0"
        style={{ minHeight: "calc(100vh - 41px)" }}
      />
    </div>
  );
}
