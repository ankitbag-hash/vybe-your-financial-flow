import { createFileRoute } from "@tanstack/react-router";
import { Planner } from "@/planner/Planner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vybe Money — One calm home for your money" },
      {
        name: "description",
        content:
          "A single, private planner for your money. Home, Money, Invest, Plan, Cards — all in one place. No login. Runs on your device.",
      },
      { property: "og:title", content: "Vybe Money — One calm home for your money" },
      {
        property: "og:description",
        content: "One private planner. Home, Money, Invest, Plan, Cards. On your device.",
      },
    ],
  }),
  component: Vybe,
});

function Vybe() {
  return (
    <div className="min-h-screen bg-cream text-ink selection:bg-sage/20">
      {/* Compact header */}
      <header className="px-4 sm:px-6 pt-6 pb-2 max-w-6xl mx-auto flex items-center justify-between">
        <a href="#top" className="font-display text-2xl text-sage leading-none">
          vybe<span className="text-terracotta">.</span>
        </a>
        <span className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">
          on-device · no login
        </span>
      </header>

      {/* Tiny intro — one line only */}
      <section id="top" className="px-4 sm:px-6 pt-4 pb-4 max-w-6xl mx-auto text-center">
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight text-balance">
          Your money, <span className="italic text-terracotta">in one calm place.</span>
        </h1>
        <p className="mt-2 text-ink-soft text-sm max-w-md mx-auto">
          Switch between tabs. Everything talks to each other.
        </p>
      </section>

      {/* The whole app = the Planner tabs */}
      <main className="px-3 sm:px-6 pb-16 max-w-6xl mx-auto">
        <Planner />
      </main>

      <footer className="border-t border-ink/10 px-6 py-6 text-center text-[11px] text-ink-soft">
        © {new Date().getFullYear()} vybe · on your device · not financial advice
      </footer>
    </div>
  );
}
