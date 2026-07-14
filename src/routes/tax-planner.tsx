import { createFileRoute } from "@tanstack/react-router";
import { CalcPage, calcSchemas, ogImageMeta, SITE } from "@/components/CalcPage";
import { TaxComparator } from "@/components/TaxComparator";


const PATH = "/tax-planner";
const NAME = "Income Tax Planner (FY 2025-26) — Vybe Money";
const DESC =
  "Free income tax calculator for India, FY 2025-26. Compare new vs old regime with 80C, 80D, HRA, NPS (80CCD-1B and 80CCD-2), surcharge with marginal relief, and cess.";

export const Route = createFileRoute("/tax-planner")({
  head: () => ({
    meta: [
      { title: "Income Tax Calculator India FY 2025-26 — New vs Old Regime" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Income Tax Calculator FY 2025-26 | Vybe Money" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}${PATH}` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Income Tax Calculator FY 2025-26 India | Vybe Money" },
      { name: "twitter:description", content: DESC },
      ...ogImageMeta(),
    ],
    links: [{ rel: "canonical", href: `${SITE}${PATH}` }],
    scripts: calcSchemas({
      path: PATH,
      name: NAME,
      description: DESC,
      breadcrumbLabel: "Tax Planner",
      howTo: {
        name: "How to compare new vs old tax regime (FY 2025-26)",
        steps: [
          { name: "Enter gross annual income", text: "Include salary, other income and HRA components separately for the old regime." },
          { name: "Add old-regime deductions", text: "80C (up to ₹1.5L), 80D health premium, HRA exemption, NPS 80CCD(1B) up to ₹50k and 80CCD(2) employer NPS." },
          { name: "Apply standard deduction", text: "₹75,000 under new regime, ₹50,000 under old regime for salaried taxpayers." },
          { name: "Compute slab tax", text: "The planner applies FY 2025-26 slabs, 87A rebate, surcharge with marginal relief and 4% cess for both regimes." },
          { name: "Pick the winner", text: "Compare total tax outgo side-by-side and choose the regime that leaves more take-home." },
        ],
      },
    }),
  }),

  component: TaxCalc,
});

function TaxCalc() {
  return (
    <CalcPage
      eyebrow="Income Tax Planner · FY 2025-26"
      title="New vs old regime, side by side — in seconds."
      intro="Enter your gross salary, other income, 80C, 80D, HRA and NPS. Vybe Money computes your tax under both the new and old regimes for FY 2025-26, including 87A rebate, surcharge with marginal relief and 4% cess."
      plannerTab="plan"
      cta="Open the tax planner"
      interactive={<TaxComparator />}

      related={[
        { to: "/sip-calculator", label: "SIP Calculator" },
        { to: "/budget-planner", label: "Budget Planner" },
        { to: "/retirement-calculator", label: "Retirement Calculator" },
        { to: "/investment-tracker", label: "Portfolio Tracker" },
      ]}
    >
      <h2 className="font-display text-2xl">FY 2025-26 new regime, at a glance</h2>
      <p className="text-ink-soft">
        Slabs (new regime): 0% up to ₹4L, 5% ₹4–8L, 10% ₹8–12L, 15% ₹12–16L, 20% ₹16–20L, 25% ₹20–24L, 30% above ₹24L. Standard deduction of ₹75,000 for salaried. The 87A rebate makes tax effectively zero up to ₹12L taxable income (₹12.75L gross for salaried). NPS employer contribution under 80CCD-2 remains deductible.
      </p>

      <h2 className="font-display text-2xl mt-8">Old regime still wins for many</h2>
      <p className="text-ink-soft">
        If you claim 80C (₹1.5L), 80D (up to ₹75K), 80CCD-1B (₹50K NPS), HRA exemption and home loan interest, the old regime often produces lower tax at ₹15–25L salary. Vybe Money's calculator runs both regimes in parallel and highlights the one that saves you more — no manual switching required.
      </p>

      <h2 className="font-display text-2xl mt-8">Surcharge and marginal relief</h2>
      <p className="text-ink-soft">
        Surcharge kicks in at ₹50L taxable income (10%), ₹1Cr (15%), ₹2Cr (25%) and, under the old regime only, ₹5Cr (37%). Marginal relief ensures your total tax cannot exceed the income above the threshold. Vybe Money applies this correctly so you don't over-plan for a "jump" that isn't actually there.
      </p>

      <h2 className="font-display text-2xl mt-8">Capital gains (post-July 2024)</h2>
      <p className="text-ink-soft">
        Equity LTCG is 12.5% above a ₹1.25L exemption; equity STCG is 20%. Other assets (debt funds bought after April 2023, gold, real estate) are taxed as LTCG at 12.5% without indexation, or at your slab rate as STCG depending on holding period. The tax planner includes a separate capital gains block.
      </p>

      <h2 className="font-display text-2xl mt-8">FY 2026-27 — supported, with a toggle</h2>
      <p className="text-ink-soft">
        The planner now includes a live <strong>FY 2025-26 / FY 2026-27</strong> toggle. Union Budget 2025 kept the FY 2026-27 (AY 2027-28) new regime aligned with FY 2025-26 — same slabs (0/5/10/15/20/25/30% up to ₹24L), same ₹75,000 standard deduction, 87A rebate keeping tax nil up to ₹12L taxable, and 80CCD(2) intact. Old-regime HRA is calculated separately: 50% of basic in metros (Mumbai, Delhi, Kolkata, Chennai), 40% elsewhere, minus 10% of basic against rent paid. Flip the toggle in the tax module to compare either year's outgo.
      </p>


      <h2 className="font-display text-2xl mt-8">Not a substitute for a CA</h2>
      <p className="text-ink-soft">
        These calculations are for planning. For your actual filing, especially with foreign income, ESOPs, partnership income or NRI status, please consult a chartered accountant.
      </p>
    </CalcPage>
  );
}
