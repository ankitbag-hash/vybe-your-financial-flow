/** Per-calculator guidance shown in the shared calculator layout. Educational copy only. */
export interface CalcGuide {
  takeaway: string;
  drivers: { label: string; effect: string }[];
}

export const CALC_GUIDES: Record<string, CalcGuide> = {
  "/sip-calculator": {
    takeaway: "Time and step-up move the result far more than picking a slightly better fund.",
    drivers: [
      { label: "Years invested", effect: "The biggest lever — the last few years add the most." },
      { label: "Annual step-up", effect: "Raising the SIP with each hike can nearly double the outcome." },
      { label: "Expected return", effect: "Plan with 12% for equity; treat anything higher as a bonus." },
    ],
  },
  "/fire-calculator": {
    takeaway: "Your savings rate decides your freedom date more than your income does.",
    drivers: [
      { label: "Savings rate", effect: "Every 5 points saved can pull your date years closer." },
      { label: "Yearly expenses", effect: "Lower spend shrinks the target corpus (25× expenses)." },
      { label: "Inflation", effect: "Higher inflation pushes the target further away." },
    ],
  },
  "/retirement-calculator": {
    takeaway: "Starting early and raising your SIP with income closes most retirement gaps.",
    drivers: [
      { label: "Retirement age", effect: "Each extra working year adds contributions and removes a withdrawal year." },
      { label: "Monthly expenses", effect: "The lifestyle you want sets the corpus you need." },
      { label: "Inflation vs return", effect: "The gap between them decides how hard your money works." },
    ],
  },
  "/budget-planner": {
    takeaway: "Pay your future self first — whatever is left is what you can safely spend.",
    drivers: [
      { label: "Fixed costs", effect: "Rent and EMIs above ~50% of take-home squeeze everything else." },
      { label: "Savings split", effect: "Automating savings on payday makes the plan stick." },
      { label: "Lifestyle spend", effect: "Small monthly leaks compound into large yearly sums." },
    ],
  },
  "/tax-planner": {
    takeaway: "The new regime suits most salaries now; heavy deductions can still tip it to the old one.",
    drivers: [
      { label: "Deductions claimed", effect: "80C, 80D, HRA and home-loan interest favour the old regime." },
      { label: "Employer NPS (80CCD-2)", effect: "Deductible in both regimes — often overlooked." },
      { label: "Income level", effect: "Tax is nil up to ₹12L taxable under the new regime." },
    ],
  },
  "/net-worth-calculator": {
    takeaway: "Net worth is the one number that shows whether money is staying with you.",
    drivers: [
      { label: "High-cost debt", effect: "Credit-card balances drag it down fastest." },
      { label: "Asset mix", effect: "Equity grows it over time; idle cash quietly shrinks in real terms." },
      { label: "Tracking cadence", effect: "Checking quarterly makes progress visible." },
    ],
  },
  "/investment-tracker": {
    takeaway: "Allocation, not individual picks, explains most of how your portfolio behaves.",
    drivers: [
      { label: "Equity share", effect: "Sets long-run growth and short-term swings." },
      { label: "Fund overlap", effect: "Too many similar funds adds cost, not diversification." },
      { label: "Rebalancing", effect: "Once a year keeps risk where you intended it." },
    ],
  },
};
