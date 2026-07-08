import { createFileRoute } from "@tanstack/react-router";
import { CalcPage, calcSchemas, ogImageMeta, SITE } from "@/components/CalcPage";

const PATH = "/vybe-score";
const NAME = "Vybe Score — Your Financial Health in One Number";
const DESC =
  "The Vybe Score rates your money health from 0 to 100, blending seven benchmarks: savings rate, SIP rate, emergency fund, debt load, retirement readiness, equity mix and life cover. Free, private and on-device.";

export const Route = createFileRoute("/vybe-score")({
  head: () => ({
    meta: [
      { title: "Vybe Score — Free Financial Health Score for India (0–100)" },
      { name: "description", content: DESC },
      { name: "keywords", content: "vybe score, financial health score, money health score india, savings rate benchmark, sip rate benchmark, emergency fund calculator, retirement readiness score" },
      { property: "og:title", content: "Vybe Score — Your Financial Health in One Number | Vybe Money" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}${PATH}` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Vybe Score — Financial Health 0–100 | Vybe Money" },
      { name: "twitter:description", content: DESC },
      ...ogImageMeta(),
    ],
    links: [{ rel: "canonical", href: `${SITE}${PATH}` }],
    scripts: calcSchemas({
      path: PATH,
      name: NAME,
      description: DESC,
      breadcrumbLabel: "Vybe Score",
    }),
  }),
  component: VybeScorePage,
});

const BENCHMARKS: { emoji: string; label: string; target: string; note: string }[] = [
  { emoji: "🐷", label: "Savings rate", target: "≥ 30% of income", note: "How much of every pay-cheque survives the month." },
  { emoji: "📈", label: "SIP rate", target: "≥ 25% of income", note: "Actual monthly SIP as a share of income — investing muscle." },
  { emoji: "🛟", label: "Emergency fund", target: "6 months of expenses", note: "Cash & FD to weather job loss or a medical shock." },
  { emoji: "⛓️", label: "Debt load", target: "< 100% of annual income", note: "Lower is better. Prepay high-interest debt first." },
  { emoji: "🏖️", label: "Retirement readiness", target: "100% of target corpus", note: "Projected corpus vs the corpus you'll actually need." },
  { emoji: "⚖️", label: "Equity mix", target: "≈ (100 − age)% in equity", note: "Age-appropriate allocation between equity, debt and gold." },
  { emoji: "🛡️", label: "Life cover", target: "≥ 10× annual income", note: "Pure term insurance so your family isn't stranded." },
];

function VybeScorePage() {
  return (
    <CalcPage
      eyebrow="Vybe Score · India"
      title="Your money, rated 0 to 100."
      intro="One honest number that answers the real question: am I doing okay with money? The Vybe Score blends seven benchmarks used by Indian personal-finance planners into a single, live score that reacts as you tweak your plan."
      plannerTab="insights"
      cta="Check my Vybe Score"
      related={[
        { to: "/fire-calculator", label: "FIRE Calculator" },
        { to: "/retirement-calculator", label: "Retirement Calculator" },
        { to: "/sip-calculator", label: "SIP Calculator" },
        { to: "/net-worth-calculator", label: "Net Worth Tracker" },
      ]}
    >
      <h2 className="font-display text-2xl">The seven benchmarks</h2>
      <p className="text-ink-soft">
        Each check maps to a widely used Indian personal-finance thumb rule. You get a 0–100 sub-score and a rating (excellent, good, okay, needs work, critical), plus a note on what to fix next.
      </p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {BENCHMARKS.map((b) => (
          <li key={b.label} className="rounded-2xl border border-line bg-cream-2 p-4">
            <div className="flex items-center gap-2">
              <span className="text-lg" aria-hidden>{b.emoji}</span>
              <span className="font-semibold">{b.label}</span>
            </div>
            <div className="mt-1 text-[11px] font-mono uppercase tracking-widest text-sage">
              Target: {b.target}
            </div>
            <p className="mt-2 text-sm text-ink-soft leading-relaxed">{b.note}</p>
          </li>
        ))}
      </ul>

      <h2 className="font-display text-2xl mt-10">How the score is calculated</h2>
      <p className="text-ink-soft">
        Each sub-score is clamped to 0–100 based on its target, then combined with weights: retirement readiness (20%), savings rate (18%), SIP rate & emergency fund (15% each), debt load (12%), equity mix & life cover (10% each). No black box — the formulas are visible in the code and you can read every calculation without signing up.
      </p>

      <h2 className="font-display text-2xl mt-8">What "good" looks like</h2>
      <p className="text-ink-soft">
        A Vybe Score of 85+ means you're saving 30%+ of income, running a healthy SIP, have six months of expenses in cash, low-to-zero debt, an age-appropriate equity mix and adequate term cover. Most people start in the 40–60 band. The point isn't perfection — it's knowing which lever to pull first.
      </p>

      <h2 className="font-display text-2xl mt-8">Live "what-if" scenarios</h2>
      <p className="text-ink-soft">
        Inside the Insights tab, four sliders let you simulate a SIP bump, a delayed retirement, a higher expected return, or a lower spend — and see the projected impact on your Vybe Score, retirement corpus and FIRE age instantly. Your saved plan never changes; it's a sandbox for the "what if I just…" questions everyone asks.
      </p>

      <h2 className="font-display text-2xl mt-8">Private and on-device</h2>
      <p className="text-ink-soft">
        Your inputs stay in your browser. No server-side profile of your finances, no analytics on your numbers, no email required to see your score. Sign in only if you want the plan to follow you across devices — even then, only you can read your data.
      </p>
    </CalcPage>
  );
}
