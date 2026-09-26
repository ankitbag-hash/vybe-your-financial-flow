import { createFileRoute, Link } from "@tanstack/react-router";
import { MarketingNav } from "@/components/MarketingNav";
import { MarketingFooter } from "@/components/MarketingFooter";
import { LESSONS } from "@/lib/marketing-content";

const SITE = "https://vybemoney.co.in";

export const Route = createFileRoute("/learn")({
  head: () => ({
    meta: [
      { title: "Money, Explained — plain-English personal finance | Vybe Money" },
      {
        name: "description",
        content:
          "Two-minute reads that turn Indian personal finance jargon into decisions. SIP vs lump sum, new vs old tax regime, the 4% rule and more.",
      },
      { property: "og:title", content: "Money, Explained — Vybe Money" },
      { property: "og:description", content: "Weekly two-minute reads on Indian personal finance." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: `${SITE}/learn` },
    ],
    links: [{ rel: "canonical", href: `${SITE}/learn` }],
  }),
  component: LearnPage,
});

function LearnPage() {
  return (
    <div className="min-h-screen bg-cream text-ink selection:bg-sage/20">
      <MarketingNav />

      <section className="px-4 sm:px-6 pt-12 pb-6 max-w-4xl mx-auto text-center">
        <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
          Money, explained
        </div>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl leading-tight">
          One small idea, <span className="italic text-sage">every week</span>.
        </h1>
        <p className="mt-4 text-ink-soft max-w-xl mx-auto text-sm">
          Two-minute reads that turn jargon into decisions. No newsletter, no signup — read, close, apply.
        </p>
      </section>

      <section className="px-4 sm:px-6 pb-16 max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {LESSONS.map((c) => (
            <Link
              key={c.title}
              to={c.to}
              className="group rounded-3xl border border-line bg-cream-2 p-5 hover:border-sage/40 hover:bg-cream transition-colors flex flex-col"
            >
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-ink-soft">
                <span>{c.tag}</span>
                <span>{c.read}</span>
              </div>
              <h2 className="mt-3 font-display text-lg leading-snug">{c.title}</h2>
              <p className="mt-3 text-sm text-ink-soft leading-relaxed flex-1">{c.body}</p>
              <div className="mt-4 text-xs font-semibold text-sage group-hover:text-terracotta transition-colors">
                Try it in the calculator →
              </div>
            </Link>
          ))}
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
