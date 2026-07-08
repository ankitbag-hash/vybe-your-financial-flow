import { createFileRoute } from "@tanstack/react-router";
import { CalcPage, calcSchemas, ogImageMeta, SITE } from "@/components/CalcPage";

const PATH = "/net-worth-calculator";
const NAME = "Net Worth Calculator — Vybe Money";
const DESC =
  "Net worth calculator and tracker for India. Add assets and liabilities across equity, debt, gold, real estate and cash to see one honest net worth number.";

export const Route = createFileRoute("/net-worth-calculator")({
  head: () => ({
    meta: [
      { title: "Net Worth Calculator India — Track Assets & Liabilities Free" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Net Worth Calculator India | Vybe Money" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}${PATH}` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Net Worth Calculator India | Vybe Money" },
      { name: "twitter:description", content: DESC },
      ...ogImageMeta(),
    ],
    links: [{ rel: "canonical", href: `${SITE}${PATH}` }],
    scripts: calcSchemas({
      path: PATH,
      name: NAME,
      description: DESC,
      breadcrumbLabel: "Net Worth Calculator",
    }),
  }),
  component: NetWorthCalc,
});

function NetWorthCalc() {
  return (
    <CalcPage
      eyebrow="Net Worth Tracker · India"
      title="Know exactly where you stand — today."
      intro="Net worth = what you own minus what you owe. Vybe Money's net worth tracker groups your equity, debt, gold, real estate and cash on one side, your home loan, personal loan and credit card debt on the other, and gives you one honest number."
      plannerTab="home"
      cta="Open the net worth dashboard"
      related={[
        { to: "/budget-planner", label: "Budget Planner" },
        { to: "/investment-tracker", label: "Portfolio Tracker" },
        { to: "/fire-calculator", label: "FIRE Calculator" },
        { to: "/retirement-calculator", label: "Retirement Calculator" },
      ]}
    >
      <h2 className="font-display text-2xl">Why net worth is the most honest number</h2>
      <p className="text-ink-soft">
        Salary tells you how much money enters your life. Net worth tells you how much stays. Two people earning ₹20L a year can have wildly different net worths depending on their savings rate, their debt and their asset allocation. Tracking net worth even quarterly turns money from something abstract into something visibly building.
      </p>

      <h2 className="font-display text-2xl mt-8">What counts as an asset</h2>
      <p className="text-ink-soft">
        Vybe Money splits assets into five buckets: <strong>Equity</strong> (mutual funds, stocks, ULIPs), <strong>Debt</strong> (EPF, PPF, FD, debt funds, bonds, NPS Tier-I), <strong>Gold</strong> (physical, SGB, gold ETFs), <strong>Real Estate</strong> (self-occupied, rentals, plots), and <strong>Cash</strong> (savings, liquid funds, emergency fund). Each bucket has its own expected return and its own role in the plan.
      </p>

      <h2 className="font-display text-2xl mt-8">Liabilities that quietly compound against you</h2>
      <p className="text-ink-soft">
        The other side of the balance sheet is easy to forget. Home loans, education loans, car EMIs, personal loans and any revolving credit card balance all reduce net worth. Vybe Money's tracker also flags high-cost debt (like the 36% APR on rolled-over credit card balances) so you can prioritise paying them down before adding new investments.
      </p>

      <h2 className="font-display text-2xl mt-8">One number, feeding every other plan</h2>
      <p className="text-ink-soft">
        Your current net worth is the starting point for every other calculation in Vybe Money — FIRE, retirement, tax on capital gains, insurance cover. Get it right once and every downstream projection sharpens.
      </p>
    </CalcPage>
  );
}
