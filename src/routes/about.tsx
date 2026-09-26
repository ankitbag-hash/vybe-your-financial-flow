import { createFileRoute, Link } from "@tanstack/react-router";
import { MarketingNav } from "@/components/MarketingNav";
import { MarketingFooter } from "@/components/MarketingFooter";
import { FAQS } from "@/lib/marketing-content";

const SITE = "https://vybemoney.co.in";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Vybe Money · personal finance planner for India" },
      {
        name: "description",
        content:
          "About Vybe Money — a private, encrypted personal finance and wealth planner for India. SIP, FIRE, retirement, tax, portfolio and 1:1 consultation.",
      },
      { property: "og:title", content: "About — Vybe Money" },
      { property: "og:description", content: "A private, encrypted personal finance planner for India." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: `${SITE}/about` },
    ],
    links: [{ rel: "canonical", href: `${SITE}/about` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="min-h-screen bg-cream text-ink selection:bg-sage/20">
      <MarketingNav />

      <section className="px-4 sm:px-6 py-12 max-w-3xl mx-auto text-ink leading-relaxed">
        <p className="eyebrow text-sage">About Vybe</p>
        <h1 className="mt-3 font-display text-4xl sm:text-6xl leading-[1.05]">Personal finance, without the noise</h1>
        <p className="mt-4 text-ink-soft">
          Managing money in India in 2026 is a strange mix of abundance and overwhelm. Salaries have gone up. So has the noise. There is a UPI app, a broking app, a mutual fund app, a credit-card tracker, a spreadsheet for tax and somewhere in there — a Google Doc titled <em>"goals.docx"</em> that hasn't been opened in months. Vybe Money is built to replace that entire stack with a single, calm home for your money.
        </p>
        <p className="mt-3 text-ink-soft">
          The platform brings together seven tools people usually search for separately — a{" "}
          <Link to="/sip-calculator" className="text-sage underline">SIP calculator</Link>, a{" "}
          <Link to="/fire-calculator" className="text-sage underline">FIRE calculator</Link>, a{" "}
          <Link to="/retirement-calculator" className="text-sage underline">retirement calculator</Link>, a{" "}
          <Link to="/net-worth-calculator" className="text-sage underline">net worth tracker</Link>, a{" "}
          <Link to="/budget-planner" className="text-sage underline">budget planner</Link>, an Indian{" "}
          <Link to="/tax-planner" className="text-sage underline">income tax planner</Link> and a{" "}
          <Link to="/investment-tracker" className="text-sage underline">portfolio tracker</Link>{" "}
          — and lets them talk to each other. Change your monthly income once, and your budget, savings rate, SIP capacity, retirement date and tax outgo all update together.
        </p>

        <h2 className="mt-10 font-display text-2xl">Why a single, connected planner</h2>
        <p className="mt-3 text-ink-soft">
          Most personal-finance tools solve one question. That's useful for a first pass — but real financial decisions are never isolated. Deciding whether to prepay a home loan or invest the same amount in a SIP depends on your tax bracket, your expected return, your existing corpus, your risk profile and your retirement horizon. Vybe Money treats these as one system, not seven.
        </p>
        <p className="mt-3 text-ink-soft">
          The <strong>Home</strong> tab shows a live snapshot: net worth, savings rate and a financial health score. The <strong>Plan</strong> tab captures income, expenses, taxes, goals and retirement so the whole app agrees on your cash flow. <strong>Invest</strong> holds your portfolio — mutual funds, stocks, EPF, PPF, NPS, gold, real estate — with weighted returns and XIRR. <strong>Insights</strong> is home to your <Link to="/vybe-score" className="text-sage underline">Vybe Score</Link> and What-If scenarios. <strong>Cards</strong> keeps track of credit cards, annual fees, spending waivers and expiring documents.
        </p>

        <h2 className="mt-10 font-display text-2xl">Built for Indian personal finance</h2>
        <p className="mt-3 text-ink-soft">
          Vybe Money is designed for the specifics of money in India. The tax planner supports FY 2025-26 & FY 2026-27 across both the new regime (with the ₹75,000 standard deduction and 87A rebate up to ₹12 lakh taxable income) and the old regime (with 80C, 80D, 80CCD-1B and HRA exemption). Surcharge is applied with marginal relief across the ₹50L, ₹1Cr, ₹2Cr and ₹5Cr thresholds, and 4% health and education cess is added on top. Capital gains follow the July 2024 changes: 12.5% LTCG on equity above ₹1.25L exemption and 20% STCG on equity.
        </p>
        <p className="mt-3 text-ink-soft">
          The SIP engine uses monthly compounding with optional annual step-up — a ₹15,000 monthly SIP at 12% CAGR with an 8% yearly step-up grows to roughly <strong>₹9.4 crore in 30 years</strong>, versus about ₹5.3 crore without the step-up. That single toggle is often worth more than years of trying to time the market.
        </p>

        <h2 className="mt-10 font-display text-2xl">FIRE, Coast FIRE and the freedom number</h2>
        <p className="mt-3 text-ink-soft">
          FIRE — Financial Independence, Retire Early — is easier to compute than it looks. The classic rule is 25× your annual expenses, based on the historical 4% safe withdrawal rate. If your household spends ₹9L a year today, your FIRE number is roughly ₹2.25Cr in today's rupees, scaled up for inflation to the year you'd like to stop working. The <Link to="/fire-calculator" className="text-sage underline">FIRE calculator</Link> also shows Coast FIRE — the smaller total that would grow, untouched, into your full FIRE number by traditional retirement age.
        </p>

        <h2 className="mt-10 font-display text-2xl">Budgeting that isn't a chore</h2>
        <p className="mt-3 text-ink-soft">
          The <Link to="/budget-planner" className="text-sage underline">budget planner</Link> uses the 50 / 30 / 20 framework as a soft anchor. It ties directly into your savings rate — the single most predictive number for when you'll reach financial independence. A household saving 40% of take-home pay reaches FI in roughly 22 years, versus almost 50 years at a 10% savings rate.
        </p>

        <h2 id="privacy" className="mt-10 font-display text-2xl">How your data stays yours</h2>
        <p className="mt-3 text-ink-soft">
          Your financial numbers — salary, savings, holdings, goals — are encrypted on this device before anything is stored. We hold your email for your account; nothing about your money is readable to us. No data is ever sold, shared or used to sell you products. If you don't sign in, everything stays in your browser and you can export a JSON backup any time. Signing in only adds cross-device sync — the encryption stays.
        </p>

        <h2 className="mt-10 font-display text-2xl">A note on the name</h2>
        <p className="mt-3 text-ink-soft">
          VybeMoney (sometimes searched as <strong>"Vibe Money"</strong> or <em>vibe money india</em>) is
          a personal finance and wealth planning platform built for India. Whether you type it as
          <em> vybe</em> or <em>vibe</em>, you're in the right place.
        </p>

        {/* Consultation */}
        <div id="consult" className="mt-12 rounded-3xl border border-sage/30 bg-gradient-to-br from-sage/10 to-butter/20 p-6 sm:p-8">
          <div className="text-[11px] font-mono uppercase tracking-widest text-sage">
            1:1 · limited-period offer
          </div>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl">
            Stuck on one money decision? Book a 15-min call.
          </h2>
          <p className="mt-3 text-ink-soft max-w-xl">
            SIP restructure, tax regime, credit card confusion, retirement gap — one clear opinion,
            no product pitch. <strong>₹199</strong> introductory (regular ₹1,999).
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/consultation"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-sage text-cream font-semibold text-sm hover:bg-sage/90 transition-colors"
            >
              Book for ₹199 →
            </Link>
            <a
              href="mailto:contact@vybemoney.co.in"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-ink/15 font-semibold text-sm hover:bg-cream-2 transition-colors"
            >
              contact@vybemoney.co.in
            </a>
          </div>
        </div>

        <h2 id="faq" className="mt-12 font-display text-2xl">Frequently asked questions</h2>
        <div className="mt-4 space-y-3">
          {FAQS.map((f) => (
            <details key={f.q} className="rounded-xl border border-line bg-cream-2 p-4">
              <summary className="cursor-pointer font-semibold text-ink">{f.q}</summary>
              <p className="mt-2 text-sm text-ink-soft leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
