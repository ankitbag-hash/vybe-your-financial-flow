import { createFileRoute } from "@tanstack/react-router";
import { CalcPage, calcSchemas, ogImageMeta, SITE } from "@/components/CalcPage";

const PATH = "/investment-tracker";
const NAME = "Investment & Portfolio Tracker — Vybe Money";
const DESC =
  "Free investment tracker for India. Manage equity, debt, gold, real estate and cash across one portfolio, with blended returns and XIRR — all on your device.";

export const Route = createFileRoute("/investment-tracker")({
  head: () => ({
    meta: [
      { title: "Investment & Portfolio Tracker India — XIRR, Allocation, Returns" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Portfolio Tracker India — XIRR & Allocation | Vybe Money" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}${PATH}` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Portfolio Tracker India | Vybe Money" },
      { name: "twitter:description", content: DESC },
      ...ogImageMeta(),
    ],
    links: [{ rel: "canonical", href: `${SITE}${PATH}` }],
    scripts: calcSchemas({
      path: PATH,
      name: NAME,
      description: DESC,
      breadcrumbLabel: "Investment Tracker",
    }),
  }),
  component: TrackerPage,
});

function TrackerPage() {
  return (
    <CalcPage
      eyebrow="Portfolio Tracker · India"
      title="One portfolio view. Every asset class. No login."
      intro="Add your equity, debt, gold, real estate and cash holdings in one place. Vybe Money computes weighted expected returns, tracks allocation drift versus a target, and runs XIRR from your actual buy/sell cash flows."
      plannerTab="invest"
      cta="Open the portfolio tracker"
      related={[
        { to: "/sip-calculator", label: "SIP Calculator" },
        { to: "/net-worth-calculator", label: "Net Worth Tracker" },
        { to: "/fire-calculator", label: "FIRE Calculator" },
        { to: "/tax-planner", label: "Tax Planner" },
      ]}
    >
      <h2 className="font-display text-2xl">Five buckets, one story</h2>
      <p className="text-ink-soft">
        Every rupee you own lives in one of five buckets: <strong>Equity</strong>, <strong>Debt</strong>, <strong>Gold</strong>, <strong>Real Estate</strong> or <strong>Cash</strong>. Wealth management fundamentally is deciding what percentage of your money sits in each — and then quietly rebalancing when the market pushes you away from that target. Vybe Money shows both your actual allocation and your target allocation on one chart.
      </p>

      <h2 className="font-display text-2xl mt-8">XIRR is the honest return</h2>
      <p className="text-ink-soft">
        Simple return (current value ÷ invested amount) is misleading when you've been adding SIPs over years. XIRR — the internal rate of return on your actual, irregular cash flows — is the number you should compare against benchmarks. Vybe Money solves XIRR via Newton–Raphson with a bisection fallback, matching the value Excel and MS Money would give you.
      </p>

      <h2 className="font-display text-2xl mt-8">Rebalancing without the drama</h2>
      <p className="text-ink-soft">
        A tracker that just shows current value isn't very useful. Vybe Money highlights allocation <em>drift</em> — how far each bucket has moved from your target — and suggests where new SIPs should flow to nudge you back, no forced selling required. Rebalancing this way is tax-efficient and behaviourally sustainable.
      </p>

      <h2 className="font-display text-2xl mt-8">Private, on-device wealth management</h2>
      <p className="text-ink-soft">
        Your holdings never leave the browser. There is no cloud database, no login, no scraping of your broker or CAMS accounts. You maintain the portfolio by hand (or by JSON import) — which sounds like more work, but is the only guaranteed way to keep your positions genuinely private.
      </p>
    </CalcPage>
  );
}
