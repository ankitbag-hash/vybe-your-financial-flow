import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app")({
  head: () => ({
    meta: [
      { title: "Vybe Money — Wealth Planner (Full App)" },
      {
        name: "description",
        content:
          "The full Vybe Money planning system — 18 modules, verified math, runs entirely in your browser. No account, no upload.",
      },
      { property: "og:title", content: "Vybe Money — Wealth Planner" },
      {
        property: "og:description",
        content: "18 modules. Verified math. Runs on your device.",
      },
    ],
  }),
  component: AppEmbed,
});

function AppEmbed() {
  return (
    <div className="flex h-screen w-screen flex-col bg-[#14161A]">
      <div className="flex items-center justify-between border-b border-white/10 bg-[#0E1512] px-4 py-2 text-xs text-white/70">
        <Link to="/" className="hover:text-white">
          ← Back to Vybe
        </Link>
        <span className="font-mono tracking-wide">VYBE · WEALTH PLANNER</span>
        <a
          href="/app.html"
          target="_blank"
          rel="noreferrer"
          className="hover:text-white"
        >
          Open full-screen ↗
        </a>
      </div>
      <iframe
        src="/app.html"
        title="Vybe Money Wealth Planner"
        className="h-full w-full flex-1 border-0"
      />
    </div>
  );
}
