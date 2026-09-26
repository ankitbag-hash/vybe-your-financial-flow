import { createFileRoute } from "@tanstack/react-router";
import { FireTrajectory } from "@/components/FireTrajectory";
import { CalcPage, calcSchemas, ogImageMeta, SITE } from "@/components/CalcPage";

const PATH = "/fire-calculator";
const NAME = "FIRE Calculator — Vybe Money";
const DESC =
  "FIRE calculator for India. Find your Financial Independence, Retire Early number using the 25× rule, plus Coast FIRE and the earliest age you can stop working.";

export const Route = createFileRoute("/fire-calculator")({
  head: () => ({
    meta: [
      { title: "FIRE Calculator India — 25× Rule, Coast FIRE & Freedom Age" },
      { name: "description", content: DESC },
      { property: "og:title", content: "FIRE Calculator India — 25× Rule & Coast FIRE | Vybe Money" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}${PATH}` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "FIRE Calculator India | Vybe Money" },
      { name: "twitter:description", content: DESC },
      ...ogImageMeta(),
    ],
    links: [{ rel: "canonical", href: `${SITE}${PATH}` }],
    scripts: calcSchemas({
      path: PATH,
      name: NAME,
      description: DESC,
      breadcrumbLabel: "FIRE Calculator",
      howTo: {
        name: "How to calculate your FIRE number",
        steps: [
          { name: "Enter your annual expenses", text: "Estimate the yearly spend that sustains your lifestyle in today's rupees." },
          { name: "Apply the 25× rule", text: "Multiply annual expenses by 25 (a 4% safe withdrawal rate) for the base FIRE corpus." },
          { name: "Adjust for inflation", text: "Inflate expenses to your target retirement year — India averages 6% CPI." },
          { name: "Compare current corpus and SIP", text: "The calculator projects your existing corpus and monthly SIP forward to see whether you close the gap." },
          { name: "Iterate", text: "Bump SIP, delay retirement or trim spend to see the FIRE date shift live." },
        ],
      },
    }),
  }),

  component: FireCalc,
});

function FireCalc() {
  return (
    <CalcPage
      eyebrow="FIRE Calculator · India"
      title="Your Financial Independence number, made concrete."
      intro="FIRE = 25 × your yearly expense. Vybe Money adjusts that for Indian inflation, your current corpus and monthly SIP, and shows the earliest age you can retire — plus your Coast FIRE checkpoint."
      plannerTab="plan"
      interactive={<FireTrajectory />}
      cta="Open the FIRE planner"
      related={[
        { to: "/retirement-calculator", label: "Retirement Calculator" },
        { to: "/sip-calculator", label: "SIP Calculator" },
        { to: "/net-worth-calculator", label: "Net Worth Tracker" },
        { to: "/budget-planner", label: "Budget Planner" },
      ]}
    >
      <h2 className="font-display text-2xl">The 25× rule, in plain English</h2>
      <p className="text-ink-soft">
        If your annual expenses are ₹9L, your FIRE number is roughly 25 × ₹9L = ₹2.25 Cr in today's rupees. The 25× multiplier comes from the 4% safe withdrawal rate — the amount you can pull from a diversified portfolio each year with a very high chance of the money outlasting a 30-year retirement. Vybe Money then inflates that number to the year you actually plan to stop working.
      </p>
      <p className="mt-4 text-sm text-ink-soft">25× yearly expenses is the 4% rule of thumb. At 3.5%, closer to Indian conditions, it is about 29×.</p>

      <h2 className="font-display text-2xl mt-8">Coast FIRE — the earlier milestone</h2>
      <p className="text-ink-soft">
        Coast FIRE is the corpus that, if left untouched, will grow into your full FIRE number by traditional retirement age. If your target is ₹5 Cr at age 60 and you expect 10% real returns, ₹80L at age 35 is already Coast FIRE — you can, in theory, stop investing and coast. It is an earlier planning checkpoint before full financial independence.
      </p>

      <h2 className="font-display text-2xl mt-8">Why the savings rate matters more than income</h2>
      <p className="text-ink-soft">
        The single biggest driver of your FIRE date isn't how much you earn — it's what percentage of income you save. A 20% savings rate takes ~37 years. 40% takes ~22 years. 60% takes ~12.5 years. Vybe Money's <a className="text-sage underline" href="/budget-planner">budget planner</a> is where you dial that number.
      </p>

      <h2 className="font-display text-2xl mt-8">Connected to your real portfolio</h2>
      <p className="text-ink-soft">
        The FIRE calculator inside Vybe Money reads your actual portfolio and monthly SIP, uses a blended expected return, and iterates each year until your corpus crosses the inflation-adjusted target. It's not a toy calculator — it's the same math a financial planner would run for you, with fewer opinions and no cross-selling.
      </p>
    </CalcPage>
  );
}
