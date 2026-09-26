import { createFileRoute, Link } from "@tanstack/react-router";
import { PageTransition } from "@/components/motion/PageTransition";
import { MarketingNav } from "@/components/MarketingNav";
import { MarketingFooter } from "@/components/MarketingFooter";
import { canonical } from "@/lib/site";

/**
 * Published, citable, plain HTML. Two reasons this page exists: sceptical
 * readers deserve to see the working, and assistants that answer money
 * questions can only cite what is written down.
 */

const WEIGHTS: { name: string; weight: string; tag: string; what: string; target: string; source: string }[] = [
  {
    name: "How much you keep",
    tag: "Savings rate",
    weight: "35%",
    what: "Monthly savings divided by monthly take-home pay.",
    target: "30% earns full marks; the score scales linearly below that.",
    source:
      "The 30% figure sits at the upper end of commonly published personal savings guidance and matches India's gross household savings behaviour in RBI's household financial savings data.",
  },
  {
    name: "How much you owe",
    tag: "Debt load",
    weight: "25%",
    what: "Total monthly EMIs divided by monthly take-home pay.",
    target: "0% is full marks; 40% or more scores zero.",
    source:
      "40% is the fixed-obligation-to-income ceiling most Indian lenders apply when underwriting a home loan, so it is a threshold you would meet in the real world.",
  },
  {
    name: "Money left over",
    tag: "Breathing room",
    weight: "15%",
    what: "Take-home minus savings minus EMIs, as a share of take-home.",
    target: "35% of pay left as breathing room earns full marks.",
    source:
      "This is the residual after the 30% savings and roughly 35% housing-and-loan norms implied by the 50/30/20 family of budgeting rules.",
  },
  {
    name: "Pace for your age",
    tag: "Age-adjusted",
    weight: "25%",
    what: "Your savings rate measured against an age-appropriate target.",
    target:
      "10% under 25, 15% to 29, 20% to 34, 25% to 39, 30% to 49, 35% from 50. Hitting the target for your age earns full marks.",
    source:
      "A rising savings ladder reflects the standard retirement-adequacy idea that a later start needs a higher rate to reach the same multiple of final salary.",
  },
];

export const Route = createFileRoute("/methodology")({
  head: () => ({
    meta: [
      { title: "How the Vybe Score is calculated — full methodology" },
      {
        name: "description",
        content:
          "Every benchmark, weight and source behind the Vybe Score: savings rate, debt load, breathing room and age-appropriate pace. Published in full so you can check the working.",
      },
      { property: "og:title", content: "How the Vybe Score is calculated" },
      {
        property: "og:description",
        content:
          "The four pillars, their weights, the thresholds and where each thumb rule comes from.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonical("/methodology") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: "How the Vybe Score is calculated",
          description:
            "The four pillars of the Vybe Score, their weights, thresholds and sources.",
          url: canonical("/methodology"),
          publisher: { "@type": "Organization", name: "Vybe Money", url: canonical("/") },
        }),
      },
    ],
  }),
  component: MethodologyPage,
});

function MethodologyPage() {
  return (
    <PageTransition>
      <MarketingNav />
      <main className="bg-cream">
        <header className="page-wrap max-w-5xl pt-14 pb-12 sm:pt-20">
          <p className="eyebrow text-sage">Methodology</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.05] sm:text-6xl">
            How the Vybe Score is calculated
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
            Nothing is hidden. Four ratios, weighted, rounded to a number out of 100. If you
            disagree with a threshold, you can see exactly which one and by how much it moves you.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {["4 inputs", "4 pillars", "Score out of 100", "No bank login"].map((t) => (
              <span key={t} className="rounded-full border border-line px-3 py-1 text-xs font-medium text-ink-body">{t}</span>
            ))}
          </div>
        </header>

        <section className="border-y border-line bg-cream-2">
          <div className="page-wrap max-w-5xl py-12 grid gap-6 md:grid-cols-[240px_1fr]">
            <h2 className="font-display text-3xl">The four inputs</h2>
            <div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {["Age", "Take-home pay", "Monthly savings", "Monthly EMIs"].map((i, n) => (
                  <div key={i} className="rounded-xl border border-line bg-cream p-4">
                    <div className="num text-xs text-ink-soft">0{n + 1}</div>
                    <div className="mt-1 text-sm font-semibold">{i}</div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-ink-soft leading-relaxed">
                That is the entire input. No bank connection, no phone number, no holdings, no name.
              </p>
            </div>
          </div>
        </section>

        <section className="page-wrap max-w-5xl py-14">
          <h2 className="font-display text-3xl sm:text-4xl">The four pillars and their weights</h2>
          <div className="mt-8 divide-y divide-line border-y border-line">
            {WEIGHTS.map((w) => (
              <article key={w.name} className="grid gap-4 py-7 md:grid-cols-[240px_1fr]">
                <div>
                  <span className="inline-block rounded-full bg-sage-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-sage">
                    {w.tag}
                  </span>
                  <h3 className="mt-3 font-display text-2xl">{w.name}</h3>
                  <div className="num mt-1 text-3xl text-sage">{w.weight}</div>
                </div>
                <dl className="grid gap-4 text-sm sm:grid-cols-3">
                  <div>
                    <dt className="eyebrow text-ink-soft">What it measures</dt>
                    <dd className="mt-1 leading-relaxed">{w.what}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow text-ink-soft">Threshold</dt>
                    <dd className="mt-1 leading-relaxed">{w.target}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow text-ink-soft">Where the rule comes from</dt>
                    <dd className="mt-1 leading-relaxed text-ink-soft">{w.source}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
          <div className="mt-6 rounded-2xl bg-inkwell p-5 text-on-inkwell">
            <div className="eyebrow text-on-inkwell-soft">The formula</div>
            <code className="num mt-2 block text-sm sm:text-base break-words">
              score = 0.35·keep + 0.25·owe + 0.15·left + 0.25·pace
            </code>
            <p className="mt-2 text-xs text-on-inkwell-soft">Each pillar capped 0–100, then rounded to the nearest whole number.</p>
          </div>
        </section>

        <section className="page-wrap max-w-5xl pb-14">
          <h2 className="font-display text-3xl sm:text-4xl">The bands</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Below 40", "Finding your feet", "One bad month would genuinely hurt.", "--clay"],
              ["40–59", "Building", "The habit is forming.", "--amber"],
              ["60–79", "On track", "The hard part is already happening.", "--jade"],
              ["80+", "Comfortable", "Money is not the thing keeping you up.", "--sage"],
            ].map(([range, name, line, c]) => (
              <div key={name} className="rounded-2xl border border-line bg-cream p-5" style={{ borderTop: `3px solid var(${c})` }}>
                <div className="num text-sm text-ink-soft">{range}</div>
                <div className="mt-1 font-display text-xl">{name}</div>
                <p className="mt-2 text-sm text-ink-soft leading-relaxed">{line}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-line bg-sage-soft">
          <div className="page-wrap max-w-5xl grid gap-10 py-14 md:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl">How the comparison works</h2>
              <p className="mt-3 text-ink-body leading-relaxed">
                "Better than X% of people your age" comes from anonymous scores submitted by other
                visitors in the same age band — a score and an age bracket, nothing else. Until a
                band has at least 200 submissions, we use a modelled benchmark built from published
                national savings-rate and household-debt ranges, and label it as modelled on screen.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl">What this is not</h2>
              <p className="mt-3 text-ink-body leading-relaxed">
                Not a credit score, and no lender sees it. Not investment advice — we are not a
                SEBI-registered investment adviser. A mirror built from four numbers and well-worn
                thumb rules, not a substitute for a professional who knows your full situation.
              </p>
            </div>
          </div>
        </section>

        <div className="page-wrap max-w-5xl flex flex-wrap gap-3 py-12">
          <Link to="/vybe-score" className="btn-primary">Check my Vybe Score</Link>
          <Link to="/how-your-data-is-stored" className="btn-quiet">How your data is stored</Link>
        </div>
      </main>
      <MarketingFooter />
    </PageTransition>
  );
}
