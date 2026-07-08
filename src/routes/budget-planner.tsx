import { createFileRoute } from "@tanstack/react-router";
import { CalcPage, calcSchemas, ogImageMeta, SITE } from "@/components/CalcPage";

const PATH = "/budget-planner";
const NAME = "Budget Planner — Vybe Money";
const DESC =
  "Simple budget planner for India using the 50/30/20 rule. Map income, needs, wants and savings, and see your savings rate — the number that decides when you retire.";

export const Route = createFileRoute("/budget-planner")({
  head: () => ({
    meta: [
      { title: "Budget Planner India — 50/30/20 Rule, Salary & Savings Rate" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Budget Planner India — 50/30/20 | Vybe Money" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}${PATH}` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Budget Planner India | Vybe Money" },
      { name: "twitter:description", content: DESC },
      ...ogImageMeta(),
    ],
    links: [{ rel: "canonical", href: `${SITE}${PATH}` }],
    scripts: calcSchemas({
      path: PATH,
      name: NAME,
      description: DESC,
      breadcrumbLabel: "Budget Planner",
    }),
  }),
  component: BudgetCalc,
});

function BudgetCalc() {
  return (
    <CalcPage
      eyebrow="Budget Planner · India"
      title="Every rupee has a job. Give it one."
      intro="Vybe Money's budget planner applies the 50/30/20 framework — 50% needs, 30% wants, 20% savings — to your Indian salary. Adjust the split, track your actual savings rate, and see how it maps directly to your retirement date."
      plannerTab="plan"
      cta="Open the budget planner"
      related={[
        { to: "/net-worth-calculator", label: "Net Worth Tracker" },
        { to: "/sip-calculator", label: "SIP Calculator" },
        { to: "/fire-calculator", label: "FIRE Calculator" },
        { to: "/tax-planner", label: "Tax Planner" },
      ]}
    >
      <h2 className="font-display text-2xl">The 50/30/20 rule, adapted for India</h2>
      <p className="text-ink-soft">
        Fifty percent of take-home pay covers <strong>needs</strong> — rent, groceries, utilities, EMIs, insurance, transport. Thirty percent goes to <strong>wants</strong> — eating out, subscriptions, travel, gadgets. Twenty percent goes to <strong>savings and investing</strong> — SIPs, PPF top-ups, emergency fund, additional EPF/NPS. In high-cost cities like Mumbai and Bangalore, "needs" often creeps above 50%; the honest fix is either a bigger income or a lower rent, not a fudged category.
      </p>

      <h2 className="font-display text-2xl mt-8">Savings rate is destiny</h2>
      <p className="text-ink-soft">
        The single most predictive number for when you achieve financial independence is your <strong>savings rate</strong> — the percentage of take-home pay you actually save. A 10% saver reaches FI in ~50 years. A 25% saver, ~32 years. A 50% saver, ~17 years. Doubling your savings rate roughly halves your time to freedom, regardless of income. Vybe Money's home dashboard shows this number front and centre.
      </p>

      <h2 className="font-display text-2xl mt-8">Automate first, budget second</h2>
      <p className="text-ink-soft">
        The most effective budgeting move is a boring one: set up an auto-debit SIP for your target savings amount on the 2nd of the month, right after salary credit. What's left is your real spending budget. This inverts the "spend, then save what's left" trap and is the single change that turns a good salary into visible wealth.
      </p>

      <h2 className="font-display text-2xl mt-8">Connected to tax and retirement</h2>
      <p className="text-ink-soft">
        Your take-home pay depends on your <a href="/tax-planner" className="text-sage underline">tax regime and deductions</a>. Your savings rate feeds your <a href="/sip-calculator" className="text-sage underline">SIP</a> and, through that, your <a href="/retirement-calculator" className="text-sage underline">retirement date</a>. Vybe Money keeps these connected so the budget you set actually reflects on your freedom date.
      </p>
    </CalcPage>
  );
}
