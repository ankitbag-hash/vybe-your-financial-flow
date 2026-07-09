import { createFileRoute, Link } from "@tanstack/react-router";
import { MarketingNav } from "@/components/MarketingNav";
import { MarketingFooter } from "@/components/MarketingFooter";
import { CHAPTERS, TRUTHS, WHY_CARDS } from "@/lib/marketing-content";

const SITE = "https://vybemoney.co.in";

export const Route = createFileRoute("/story")({
  head: () => ({
    meta: [
      { title: "The money story, in five moves — Vybe Money" },
      {
        name: "description",
        content:
          "From your first salary to the year you stop needing one. Five chapters that turn personal finance into a story you can actually finish.",
      },
      { property: "og:title", content: "The money story, in five moves" },
      { property: "og:description", content: "Five chapters. One calm plan. From first salary to financial freedom." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: `${SITE}/story` },
    ],
    links: [{ rel: "canonical", href: `${SITE}/story` }],
  }),
  component: StoryPage,
});

function StoryPage() {
  return (
    <div className="min-h-screen bg-cream text-ink selection:bg-sage/20">
      <MarketingNav />

      <section className="px-4 sm:px-6 pt-12 pb-8 max-w-4xl mx-auto text-center">
        <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
          Five chapters · one calm plan
        </div>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl leading-tight">
          The money story, in <span className="italic text-sage">five moves</span>.
        </h1>
        <p className="mt-4 text-ink-soft max-w-xl mx-auto">
          From your first salary to the year you stop needing one. Read all five, then open the app.
        </p>
      </section>

      <section className="px-4 sm:px-6 pb-16 max-w-6xl mx-auto space-y-6">
        {CHAPTERS.map((c, i) => (
          <article
            key={c.tab}
            className={`grid md:grid-cols-5 gap-6 items-stretch rounded-3xl border border-line bg-gradient-to-br ${c.tint} p-6 sm:p-8`}
          >
            <div className="md:col-span-3">
              <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
                {c.chapter}
              </div>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl leading-tight">
                <span className="mr-2">{c.emoji}</span>
                {c.title}
              </h2>
              <p className="mt-4 text-ink-soft leading-relaxed max-w-lg">{c.story}</p>
              <Link
                to="/app"
                hash={`tab=${c.tab}`}
                className={`mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cream border border-ink/10 font-semibold text-sm ${c.accent} hover:bg-white transition-colors`}
              >
                {c.cta} →
              </Link>
            </div>
            <aside className="md:col-span-2 rounded-2xl bg-cream/70 border border-line/70 p-5 flex flex-col justify-center">
              <div className={`font-display text-4xl leading-none ${c.accent}`}>“</div>
              <p className="mt-2 font-display italic text-lg leading-snug">{c.quote}</p>
              <div className="mt-3 text-[11px] font-mono uppercase tracking-widest text-ink-soft">
                — {c.quoteBy}
              </div>
              <div className="mt-5 text-[10px] font-mono uppercase tracking-widest text-ink-soft/70">
                0{i + 1} / 05
              </div>
            </aside>
          </article>
        ))}
      </section>

      {/* TRUTHS strip */}
      <section className="px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="rounded-3xl bg-ink text-cream px-6 py-8 sm:py-10">
          <div className="text-[11px] font-mono uppercase tracking-widest text-cream/60 text-center">
            A few truths worth knowing
          </div>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-6">
            {TRUTHS.map((t) => (
              <div key={t.label} className="text-center">
                <div className="font-display text-4xl sm:text-5xl text-butter tabular-nums">{t.big}</div>
                <div className="mt-2 text-xs text-cream/70 leading-snug">{t.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Vybe */}
      <section className="px-4 sm:px-6 py-16 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-4">
          {WHY_CARDS.map((b) => (
            <div key={b.h} className="rounded-2xl border border-line bg-cream-2 p-6">
              <h3 className="font-display text-xl">{b.h}</h3>
              <p className="mt-2 text-sm text-ink-soft leading-relaxed">{b.p}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/app"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sage text-cream font-semibold text-sm hover:bg-sage/90 transition-colors"
          >
            Open the app →
          </Link>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
