import { createFileRoute } from "@tanstack/react-router";
import { CalcPage, calcSchemas, ogImageMeta, SITE } from "@/components/CalcPage";

const PATH = "/retirement-calculator";
const NAME = "Retirement Calculator — Vybe Money";
const DESC =
  "Retirement calculator for India. Estimate the corpus you need to retire, the SIP required to reach it and the earliest retirement age based on your income, expenses and investments.";

export const Route = createFileRoute("/retirement-calculator")({
  head: () => ({
    meta: [
      { title: "Retirement Calculator India — Corpus, SIP & Age to Retire" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Retirement Calculator India — Corpus & SIP | Vybe Money" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}${PATH}` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Retirement Calculator India | Vybe Money" },
      { name: "twitter:description", content: DESC },
      ...ogImageMeta(),
    ],
    links: [{ rel: "canonical", href: `${SITE}${PATH}` }],
    scripts: calcSchemas({
      path: PATH,
      name: NAME,
      description: DESC,
      breadcrumbLabel: "Retirement Calculator",
      howTo: {
        name: "How to plan retirement corpus in India",
        steps: [
          { name: "Set your ages", text: "Enter current age, target retire age and life expectancy." },
          { name: "Enter monthly expenses", text: "The lifestyle spend you want to sustain in retirement (today's rupees)." },
          { name: "Set inflation and post-retirement return", text: "India defaults: 6% inflation, 8% conservative post-retire return." },
          { name: "Add current corpus and monthly SIP", text: "Existing savings and ongoing investment. Blended returns come from your asset mix." },
          { name: "Read corpus needed vs projected", text: "See the shortfall or surplus and adjust SIP / retire age to close the gap." },
        ],
      },
    }),
  }),

  component: RetireCalc,
});

function RetireCalc() {
  return (
    <CalcPage
      eyebrow="Retirement Calculator · India"
      title="Retire when you want. Not when you're forced."
      intro="Enter your age, current expenses and portfolio. Vybe Money projects the inflation-adjusted corpus you'll need, the monthly SIP required to reach it, and the earliest age at which your projected corpus crosses your target."
      plannerTab="plan"
      cta="Open the retirement planner"
      related={[
        { to: "/fire-calculator", label: "FIRE Calculator" },
        { to: "/sip-calculator", label: "SIP Calculator" },
        { to: "/net-worth-calculator", label: "Net Worth Tracker" },
        { to: "/tax-planner", label: "Tax Planner" },
      ]}
    >
      <h2 className="font-display text-2xl">Corpus = expenses × 25, inflated to your retirement year</h2>
      <p className="text-ink-soft">
        The retirement corpus you actually need in the year you retire is your yearly expense today, grown at your expected inflation rate to that year, then multiplied by 25 (the classic safe-withdrawal multiplier). If you spend ₹1L a month today, plan to retire in 25 years and expect 6% inflation, you'll need about ₹1.3 Cr per year in retirement — implying a corpus of roughly ₹3.2 Cr in today's rupees, or ~₹13.7 Cr in future rupees.
      </p>

      <h2 className="font-display text-2xl mt-8">Required monthly SIP</h2>
      <p className="text-ink-soft">
        Once the target corpus is set, the required monthly SIP is derived from the standard SIP future-value formula solved for the payment. Vybe Money adjusts this for your existing corpus (which keeps compounding on its own) and your expected annual step-up. Most Indian professionals discover they need a lower SIP than they feared — as long as they start early and increase contributions with each raise.
      </p>

      <h2 className="font-display text-2xl mt-8">Inflation is the silent tax</h2>
      <p className="text-ink-soft">
        At 6% inflation, ₹1L today buys what only ₹31,000 will buy in 20 years. This is why every calculation in Vybe Money models inflation explicitly and shows numbers in both today's and future rupees. It's also why "safe" investments like FDs, whose post-tax returns often trail inflation, are dangerous for long horizons.
      </p>

      <h2 className="font-display text-2xl mt-8">One planner, not seven</h2>
      <p className="text-ink-soft">
        Retirement isn't a standalone number — it depends on your tax regime, your EPF/NPS contributions, your health-cover premium, and how much of your income actually reaches your investment account. Vybe Money's retirement planner reads all of these from the connected home dashboard so you plan with real numbers, not clean ones.
      </p>
    </CalcPage>
  );
}
