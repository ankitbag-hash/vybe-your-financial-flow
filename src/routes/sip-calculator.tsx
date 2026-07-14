import { createFileRoute } from "@tanstack/react-router";
import { CalcPage, calcSchemas, ogImageMeta, SITE } from "@/components/CalcPage";
import { SipComparator } from "@/components/SipComparator";


const PATH = "/sip-calculator";
const NAME = "SIP Calculator — Vybe Money";
const DESC =
  "Free SIP calculator for India. Project mutual fund SIP future value with monthly compounding, annual step-up and blended expected returns.";

export const Route = createFileRoute("/sip-calculator")({
  head: () => ({
    meta: [
      { title: "SIP Calculator India — Monthly SIP Future Value with Step-Up" },
      { name: "description", content: DESC },
      { property: "og:title", content: "SIP Calculator India — Future Value with Step-Up | Vybe Money" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}${PATH}` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SIP Calculator India | Vybe Money" },
      { name: "twitter:description", content: DESC },
      ...ogImageMeta(),
    ],
    links: [{ rel: "canonical", href: `${SITE}${PATH}` }],
    scripts: calcSchemas({
      path: PATH,
      name: NAME,
      description: DESC,
      breadcrumbLabel: "SIP Calculator",
      howTo: {
        name: "How to calculate SIP future value",
        steps: [
          { name: "Enter your monthly SIP amount", text: "Type the fixed rupee amount you invest every month into mutual funds via SIP." },
          { name: "Set expected annual return", text: "Use a blended long-term return based on your equity, debt and gold mix — typically 10–14% for diversified equity funds in India." },
          { name: "Set the investment horizon", text: "Choose how many years you'll keep investing. Longer horizons compound dramatically." },
          { name: "Add an annual step-up (optional)", text: "Increase the SIP by a % each year, matching salary hikes — commonly 10%." },
          { name: "Read the future value", text: "The calculator projects monthly-compounded future value, total invested and wealth gained." },
        ],
      },
    }),
  }),

  component: SipCalc,
});

function SipCalc() {
  return (
    <CalcPage
      eyebrow="SIP Calculator · India"
      title="Turn a monthly SIP into a long-term wealth engine."
      intro="Enter your monthly SIP, expected return and horizon. Vybe Money's SIP calculator uses accurate monthly compounding, supports annual step-up and blends returns across your actual mutual fund and ETF mix."
      plannerTab="invest"
      cta="Open the SIP planner"
      interactive={<SipComparator />}

      related={[
        { to: "/fire-calculator", label: "FIRE Calculator" },
        { to: "/retirement-calculator", label: "Retirement Calculator" },
        { to: "/investment-tracker", label: "Portfolio Tracker" },
        { to: "/tax-planner", label: "Tax Planner (FY 2025-26)" },
      ]}
    >
      <h2 className="font-display text-2xl">How the SIP formula works</h2>
      <p className="text-ink-soft">
        A Systematic Investment Plan (SIP) invests a fixed amount every month into mutual funds. The future value uses monthly compounding, not annual. Vybe Money uses the exact formula: <code>FV = P × [((1 + r)^n − 1) / r] × (1 + r)</code>, where <code>r</code> is the monthly return and <code>n</code> is the number of months. When you enable step-up, each year's monthly amount is scaled by (1 + step-up%).
      </p>

      <h2 className="font-display text-2xl mt-8">Why step-up matters more than return chasing</h2>
      <p className="text-ink-soft">
        A ₹15,000 monthly SIP at 12% CAGR for 30 years grows to about ₹5.3 crore. Add an 8% annual step-up — reasonable if your income grows at all — and the same SIP compounds to roughly ₹9.4 crore. That extra ₹4 crore comes from raising the contribution alongside your salary, not from picking a better fund.
      </p>

      <h2 className="font-display text-2xl mt-8">Realistic return assumptions</h2>
      <p className="text-ink-soft">
        Vybe Money defaults to 12% for pure equity, 7% for debt and 8% for gold, and computes a blended return from your actual portfolio weights. These are long-run assumptions, not guarantees. Nifty 50 total returns have averaged roughly 11–13% CAGR over 15-year rolling windows; the last decade has been higher, the previous one lower. Plan with 12%, be delighted by 14%, be prepared for 9%.
      </p>

      <h2 className="font-display text-2xl mt-8">Connected to the rest of your plan</h2>
      <p className="text-ink-soft">
        Unlike a one-off calculator, the SIP planner inside Vybe Money is wired to your income, expenses and retirement goal. It shows the required SIP to reach a target corpus by a given date, and it flags when your SIP capacity (savings rate × monthly income) doesn't cover the required SIP. Fix it once, and everything downstream updates.
      </p>
    </CalcPage>
  );
}
