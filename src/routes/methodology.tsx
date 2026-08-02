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

const WEIGHTS: { name: string; weight: string; what: string; target: string; source: string }[] = [
  {
    name: "How much you keep",
    weight: "35%",
    what: "Monthly savings divided by monthly take-home pay.",
    target: "30% earns full marks; the score scales linearly below that.",
    source:
      "The 30% figure sits at the upper end of commonly published personal savings guidance and matches India's gross household savings behaviour in RBI's household financial savings data.",
  },
  {
    name: "How much you owe",
    weight: "25%",
    what: "Total monthly EMIs divided by monthly take-home pay.",
    target: "0% is full marks; 40% or more scores zero.",
    source:
      "40% is the fixed-obligation-to-income ceiling most Indian lenders apply when underwriting a home loan, so it is a threshold you would meet in the real world.",
  },
  {
    name: "Money left over",
    weight: "15%",
    what: "Take-home minus savings minus EMIs, as a share of take-home.",
    target: "35% of pay left as breathing room earns full marks.",
    source:
      "This is the residual after the 30% savings and roughly 35% housing-and-loan norms implied by the 50/30/20 family of budgeting rules.",
  },
  {
    name: "Pace for your age",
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
      <main className="mx-auto max-w-2xl px-5 py-14">
        <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-ink-soft">
          Methodology
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl leading-tight">
          How the Vybe Score is calculated
        </h1>
        <p className="mt-4 text-lg text-ink-soft leading-relaxed">
          Nothing here is proprietary and nothing is hidden. The score is four ratios, weighted, and
          rounded to a number out of 100. If you disagree with a threshold, you can see exactly
          which one and by how much it would move you.
        </p>

        <section className="mt-12">
          <h2 className="font-display text-3xl">The four inputs</h2>
          <p className="mt-3 text-ink-soft leading-relaxed">
            Your age, your monthly take-home pay, what you set aside each month, and your total
            monthly loan repayments. That is the entire input. No bank connection, no phone number,
            no holdings, no name.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-3xl">The four pillars and their weights</h2>
          <div className="mt-6 grid gap-4">
            {WEIGHTS.map((w) => (
              <article key={w.name} className="rounded-2xl border border-line bg-cream-2/60 p-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl">{w.name}</h3>
                  <span className="num text-xl text-sage">{w.weight}</span>
                </div>
                <dl className="mt-3 grid gap-2 text-sm">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-widest text-ink-soft">
                      What it measures
                    </dt>
                    <dd className="mt-0.5 leading-relaxed">{w.what}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-widest text-ink-soft">
                      Threshold
                    </dt>
                    <dd className="mt-0.5 leading-relaxed">{w.target}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-widest text-ink-soft">
                      Where the rule comes from
                    </dt>
                    <dd className="mt-0.5 leading-relaxed text-ink-soft">{w.source}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm text-ink-soft leading-relaxed">
            Each pillar is capped between 0 and 100, then combined:{" "}
            <code className="font-mono text-[13px]">
              score = 0.35·keep + 0.25·owe + 0.15·left + 0.25·pace
            </code>
            , rounded to the nearest whole number.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-3xl">The bands</h2>
          <ul className="mt-4 grid gap-2 text-base">
            <li>
              <strong>Finding your feet</strong> — below 40. One bad month would genuinely hurt.
            </li>
            <li>
              <strong>Building</strong> — 40 to 59. The habit is forming.
            </li>
            <li>
              <strong>On track</strong> — 60 to 79. The hard part is already happening.
            </li>
            <li>
              <strong>Comfortable</strong> — 80 and above. Money is not the thing keeping you up.
            </li>
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-3xl">How the comparison works</h2>
          <p className="mt-3 text-ink-soft leading-relaxed">
            When we say "better than X% of people your age", that is drawn from anonymous scores
            submitted by other visitors in the same age band — a score and an age bracket, nothing
            else, with no identifier attached. Until a band has at least 200 submissions, we fall
            back to a modelled benchmark built from published national savings-rate and
            household-debt ranges, and we label it on screen as modelled rather than observed. We
            will not dress up a model as real data.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-3xl">What this is not</h2>
          <p className="mt-3 text-ink-soft leading-relaxed">
            It is not a credit score and no lender sees it. It is not investment advice, and we are
            not a SEBI-registered investment adviser. It is a mirror built from four numbers and a
            handful of well-worn thumb rules — useful for noticing where you stand and what to move
            next, not a substitute for a professional who knows your full situation.
          </p>
        </section>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link
            to="/vybe-score"
            className="rounded-full bg-sage px-6 py-3 text-sm font-semibold text-cream"
          >
            Check your score
          </Link>
          <Link
            to="/how-your-data-is-stored"
            className="rounded-full border border-line px-6 py-3 text-sm text-ink"
          >
            How your data is stored
          </Link>
        </div>
      </main>
      <MarketingFooter />
    </PageTransition>
  );
}
