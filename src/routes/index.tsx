import { createFileRoute, Link } from "@tanstack/react-router";
import { Planner } from "@/planner/Planner";
import { AuthMenu } from "@/components/AuthMenu";
import { HeroSnapshot } from "@/components/HeroSnapshot";

const SITE = "https://vybemoney.co.in";

const FAQS: { q: string; a: string }[] = [
  {
    q: "What is Vybe Money?",
    a: "Vybe Money is a personal finance and wealth planner for India. It combines SIP, FIRE, retirement, tax and portfolio calculators into a single connected app. Your financial numbers are encrypted on your device before they're stored — sign in with Google if you want your plan to sync across devices.",
  },
  {
    q: "How is the FIRE number calculated?",
    a: "Financial Independence, Retire Early (FIRE) uses the 25× rule: your target corpus is roughly 25 times your yearly expenses, based on a safe withdrawal rate of about 4%. Vybe Money adjusts this for Indian inflation, your current age and target retirement age.",
  },
  {
    q: "Does Vybe Money store my data?",
    a: "Your financial numbers are encrypted on this device before anything is stored. If you sign in with Google, an encrypted copy syncs to our backend so your plan follows you across devices — we hold your email for your account, never your salary, savings or holdings. If you don't sign in, everything stays in your browser. You can export a JSON backup at any time.",
  },
  {
    q: "Which tax regime does the tax planner support?",
    a: "The tax planner supports both the new and old Indian income tax regimes for FY 2025-26, including standard deduction, 80C, 80D, HRA exemption, NPS (80CCD-1B and 80CCD-2), rebate under 87A, surcharge with marginal relief and 4% health & education cess.",
  },
  {
    q: "Is this financial advice?",
    a: "No. Vybe Money is a planning aid. The calculators use standard financial formulas (SIP FV, XIRR, EMI, FIRE, tax slabs) to help you think clearly about money. Please consult a SEBI-registered advisor for personalised advice.",
  },
  {
    q: "Is VybeMoney the same as 'Vibe Money'?",
    a: "Yes. The official spelling of our platform is VybeMoney (also written as Vybe Money), but many people search for it as 'Vibe Money', 'vibe money india' or 'vibe finance'. Same product, same team.",
  },
  {
    q: "What is a SIP and how does the SIP calculator work?",
    a: "A Systematic Investment Plan (SIP) invests a fixed amount every month into mutual funds. The SIP calculator projects the future value using compound growth, supports annual step-up (say 10%) and blended expected returns across equity, debt and gold.",
  },
  {
    q: "Do you offer 1:1 consultations?",
    a: "Yes. A 15-minute private money consultation is available for a limited-period introductory price of ₹199 (regular ₹1,999). Book from the consultation page — payment is handled by Razorpay and a Google Meet link is shared within 24 hours.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vybe Money — Personal Finance, SIP, FIRE & Retirement Planner India" },
      {
        name: "description",
        content:
          "Money is complicated. Your plan doesn't have to be. Plan, invest, tax and goals — one calm app for India. Get your Vybe Score, SIP, FIRE, retirement and tax planner (FY 2025-26 & FY 2026-27). Encrypted on your device before it's stored.",
      },
      { name: "keywords", content: "vybe money, vybemoney, vibe money, vibe money india, wealth planner india, financial planner india, financial consultant india, personal finance india, vybe score, financial health score, sip calculator, fire calculator, retirement planning, tax planner new vs old regime, portfolio tracker, net worth tracker, budget planner, xirr calculator, wealth management india" },
      { property: "og:title", content: "Vybe Money — Money is complicated. Your plan doesn't have to be." },
      {
        property: "og:description",
        content:
          "Plan, invest, tax and goals — everything in one place for India. Vybe Score, SIP, FIRE, retirement and tax planner (FY 2025-26 & FY 2026-27). Encrypted on your device.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}/` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Vybe Money — Money is complicated. Your plan doesn't have to be." },
      {
        name: "twitter:description",
        content: "Plan, invest, tax and goals in one calm app for India. Vybe Score in 60 seconds. Encrypted on your device.",
      },
      { property: "og:image", content: `${SITE}/og.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Vybe Money — personal finance planner for India" },
      { name: "twitter:image", content: `${SITE}/og.jpg` },
    ],
    links: [{ rel: "canonical", href: `${SITE}/` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Vybe Money — Personal Finance & Wealth Planner",
          url: `${SITE}/`,
          inLanguage: "en-IN",
          isPartOf: { "@type": "WebSite", url: SITE, name: "Vybe Money" },
          about: [
            "Personal finance",
            "Vybe Score",
            "Financial health score",
            "Wealth management",
            "SIP calculator",
            "FIRE calculator",
            "Retirement planning",
            "Income tax planning",
            "Portfolio tracker",
            "Budget planner",
            "Net worth tracker",
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Vybe Money",
          applicationCategory: "FinanceApplication",
          operatingSystem: "Web",
          url: SITE,
          description:
            "Private, on-device personal finance and wealth planner for India — SIP, FIRE, retirement, tax, portfolio and net worth.",
          offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
          aggregateRating: { "@type": "AggregateRating", ratingValue: "4.8", ratingCount: "128" },
          featureList: [
            "Vybe Score — 0 to 100 financial health rating",
            "Seven benchmark insights (savings, SIP, emergency fund, debt, retirement, equity mix, life cover)",
            "SIP calculator with step-up",
            "FIRE and Coast FIRE calculator",
            "Retirement corpus projection",
            "New vs old tax regime comparison (FY 2025-26)",
            "Portfolio tracker with XIRR",
            "Net worth dashboard",
            "Budget & expense planner",
            "HRA, EMI, FD and gratuity tools",
          ],
        }),
      },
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
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Vybe Money calculators & tools",
          itemListOrder: "https://schema.org/ItemListOrderAscending",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Vybe Score", url: `${SITE}/vybe-score` },
            { "@type": "ListItem", position: 2, name: "SIP Calculator", url: `${SITE}/sip-calculator` },
            { "@type": "ListItem", position: 3, name: "FIRE Calculator", url: `${SITE}/fire-calculator` },
            { "@type": "ListItem", position: 4, name: "Retirement Calculator", url: `${SITE}/retirement-calculator` },
            { "@type": "ListItem", position: 5, name: "Tax Planner", url: `${SITE}/tax-planner` },
            { "@type": "ListItem", position: 6, name: "Net Worth Calculator", url: `${SITE}/net-worth-calculator` },
            { "@type": "ListItem", position: 7, name: "Budget Planner", url: `${SITE}/budget-planner` },
            { "@type": "ListItem", position: 8, name: "Investment Tracker", url: `${SITE}/investment-tracker` },
          ],
        }),
      },

    ],
  }),
  component: Vybe,
});

const CHAPTERS: {
  tab: string;
  chapter: string;
  emoji: string;
  title: string;
  story: string;
  quote: string;
  quoteBy: string;
  tint: string;
  accent: string;
  cta: string;
}[] = [
  {
    tab: "home",
    chapter: "Chapter 1",
    emoji: "🏠",
    title: "Know where you stand — today.",
    story:
      "Before anything else, you need one honest number. Net worth, savings rate, a health score. Not a dashboard for a stranger — a mirror for you.",
    quote: "You cannot manage what you do not measure.",
    quoteBy: "Peter Drucker",
    tint: "from-sage/15 to-cream-2",
    accent: "text-sage",
    cta: "See my snapshot",
  },
  {
    tab: "plan",
    chapter: "Chapter 2",
    emoji: "🧭",
    title: "Every rupee has a job. Every year has a plan.",
    story:
      "Salary lands, rent leaves, SIPs run. Map the flow, pick a tax regime, set goals, and see the year you're financially free — all on one page that agrees with itself.",
    quote: "Do not save what is left after spending; spend what is left after saving.",
    quoteBy: "Warren Buffett",
    tint: "from-butter/25 to-cream-2",
    accent: "text-terracotta",
    cta: "Build my plan",
  },
  {
    tab: "invest",
    chapter: "Chapter 3",
    emoji: "📈",
    title: "Small SIPs. Long compounding. Quiet wealth.",
    story:
      "₹15,000 a month at 12% becomes ₹5.3 crore in 30 years. Boring in month 6. Life-changing in year 25. Track your portfolio, run SIPs, watch compounding do its slow magic.",
    quote: "Compound interest is the eighth wonder of the world.",
    quoteBy: "Attributed to Einstein",
    tint: "from-sky/25 to-cream-2",
    accent: "text-sage",
    cta: "Grow my money",
  },
  {
    tab: "insights",
    chapter: "Chapter 4",
    emoji: "✨",
    title: "Meet your Vybe Score.",
    story:
      "One 0–100 number that answers the real question: am I doing okay? Seven benchmarks — savings rate, SIP rate, emergency fund, debt, retirement readiness, equity mix, life cover — each with a rating and a note on what to fix next.",
    quote: "What gets measured, gets managed.",
    quoteBy: "Peter Drucker",
    tint: "from-terracotta/15 to-cream-2",
    accent: "text-terracotta",
    cta: "Check my score",
  },
  {
    tab: "more",
    chapter: "Chapter 5",
    emoji: "💳",
    title: "The small stuff that quietly adds up.",
    story:
      "Card waivers, bank rates, expiring documents. None of it is glamorous. All of it saves you a weekend of stress — and often, real money.",
    quote: "Beware of little expenses; a small leak will sink a great ship.",
    quoteBy: "Benjamin Franklin",
    tint: "from-sage-soft to-cream-2",
    accent: "text-sage",
    cta: "Tidy up cards & docs",
  },
];

const TRUTHS: { big: string; label: string }[] = [
  { big: "25×", label: "your yearly expense = financial independence" },
  { big: "72÷r", label: "years for your money to double" },
  { big: "8%", label: "avg. yearly SIP step-up that quietly doubles your total" },
  { big: "🔒", label: "Encrypted on your device. We see your email, never your numbers." },
];

function goTab(tab: string) {
  window.location.hash = `tab=${tab}`;
  document.getElementById("planner")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Vybe() {
  return (
    <div className="min-h-screen bg-cream text-ink selection:bg-sage/20">
      {/* Header */}
      <header className="px-4 sm:px-6 pt-6 pb-2 max-w-6xl mx-auto flex items-center justify-between">
        <a href="#top" className="font-display text-2xl text-sage leading-none">
          vybe<span className="text-terracotta">.</span>
        </a>
        <div className="flex items-center gap-2">
          <Link
            to="/consultation"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-terracotta/10 border border-terracotta/30 text-terracotta text-[11px] font-mono uppercase tracking-widest px-3 py-1.5 hover:bg-terracotta/15 transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-terracotta animate-pulse" />
            Book · ₹199
          </Link>
          <AuthMenu />
        </div>
      </header>

      {/* App-tabs pill strip — signals "this is an app, not just a blog" */}
      <nav
        aria-label="App sections"
        className="px-4 sm:px-6 max-w-6xl mx-auto mt-2 overflow-x-auto"
      >
        <div className="flex items-center gap-2 min-w-max py-2">
          {[
            { tab: "home", label: "Snapshot", emoji: "🏠" },
            { tab: "plan", label: "Plan", emoji: "🧭" },
            { tab: "invest", label: "Invest", emoji: "📈" },
            { tab: "insights", label: "Vybe Score", emoji: "✨" },
            { tab: "more", label: "Cards & Docs", emoji: "💳" },
          ].map((t) => (
            <button
              key={t.tab}
              onClick={() => goTab(t.tab)}
              className="whitespace-nowrap inline-flex items-center gap-1.5 rounded-full bg-cream-2 border border-line px-3.5 py-1.5 text-xs font-medium text-ink-soft hover:text-ink hover:border-sage/40 transition-colors"
            >
              <span aria-hidden>{t.emoji}</span>
              {t.label}
            </button>
          ))}
          <Link to="/decide" className="whitespace-nowrap inline-flex items-center gap-1.5 rounded-full bg-cream-2 border border-line px-3.5 py-1.5 text-xs font-medium text-ink-soft hover:text-ink hover:border-sage/40 transition-colors">
            ⚖️ Should I…?
          </Link>
          <Link to="/coach" className="whitespace-nowrap inline-flex items-center gap-1.5 rounded-full bg-cream-2 border border-line px-3.5 py-1.5 text-xs font-medium text-ink-soft hover:text-ink hover:border-sage/40 transition-colors">
            🤖 Coach
          </Link>
          <Link to="/what-if" className="whitespace-nowrap inline-flex items-center gap-1.5 rounded-full bg-cream-2 border border-line px-3.5 py-1.5 text-xs font-medium text-ink-soft hover:text-ink hover:border-sage/40 transition-colors">
            🔮 What-if
          </Link>
          <Link to="/credit-cards" className="whitespace-nowrap inline-flex items-center gap-1.5 rounded-full bg-cream-2 border border-line px-3.5 py-1.5 text-xs font-medium text-ink-soft hover:text-ink hover:border-sage/40 transition-colors">
            💳 Cards
          </Link>
          <Link to="/playbooks" className="whitespace-nowrap inline-flex items-center gap-1.5 rounded-full bg-cream-2 border border-line px-3.5 py-1.5 text-xs font-medium text-ink-soft hover:text-ink hover:border-sage/40 transition-colors">
            📖 Playbooks
          </Link>
          <Link to="/life-os" className="whitespace-nowrap inline-flex items-center gap-1.5 rounded-full bg-cream-2 border border-line px-3.5 py-1.5 text-xs font-medium text-ink-soft hover:text-ink hover:border-sage/40 transition-colors">
            🗝️ Life OS
          </Link>
          <Link
            to="/consultation"
            className="whitespace-nowrap inline-flex items-center gap-1.5 rounded-full bg-sage/10 border border-sage/30 px-3.5 py-1.5 text-xs font-semibold text-sage hover:bg-sage/15 transition-colors"
          >
            💬 1:1 · ₹199
          </Link>
        </div>
      </nav>

      {/* HERO — story (headline now sits above the 15-second Vybe Score) */}
      <section id="top" className="px-4 sm:px-6 pt-10 pb-6 max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-[11px] uppercase tracking-widest text-ink-soft font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-sage animate-pulse" />
          A quieter way to think about money
        </div>
        <h1 className="mt-6 font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] text-balance">
          Your money isn't a spreadsheet.
          <br />
          It's a <span className="italic text-terracotta">story</span>.
        </h1>
        <p className="mt-5 text-ink-soft text-base sm:text-lg max-w-xl mx-auto">
          Most apps show you charts. Vybe walks you through the plot — from your first salary to
          the year you stop needing one. One private, encrypted home for the whole arc.
        </p>
        <p className="mt-4 text-ink text-base sm:text-lg max-w-xl mx-auto font-medium">
          Plan, invest, tax, goals — everything in one place.{" "}
          <span className="text-ink-soft italic">Money is complicated. Your plan doesn't have to be.</span>
        </p>
        <p className="mt-3 text-xs sm:text-sm text-ink-soft max-w-lg mx-auto">
          🔒 Encrypted on your device before it's stored — we see your email, never your numbers. No spam. No sales calls.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => goTab("home")}
            className="px-6 py-3 rounded-full bg-sage text-cream font-semibold text-sm hover:bg-sage/90 transition-colors cursor-pointer"
          >
            Start with my snapshot →
          </button>
          <a
            href="#story"
            className="px-6 py-3 rounded-full border border-ink/15 text-ink font-semibold text-sm hover:bg-cream-2 transition-colors"
          >
            Read the story first
          </a>
        </div>

        {/* Illustrative arc */}
        <div className="mt-14 relative">
          <svg viewBox="0 0 600 140" className="w-full max-w-2xl mx-auto">
            <defs>
              <linearGradient id="arc" x1="0" x2="1">
                <stop offset="0" stopColor="#C77A5A" />
                <stop offset="1" stopColor="#4E7A5F" />
              </linearGradient>
            </defs>
            <path
              d="M 20 120 Q 200 120 300 80 T 580 20"
              stroke="url(#arc)"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
            />
            {[
              { x: 20, y: 120, label: "Today" },
              { x: 200, y: 108, label: "Habit" },
              { x: 340, y: 70, label: "Compounding" },
              { x: 480, y: 42, label: "Choice" },
              { x: 580, y: 20, label: "Freedom" },
            ].map((p) => (
              <g key={p.label}>
                <circle cx={p.x} cy={p.y} r="4" fill="#4E7A5F" />
                <text
                  x={p.x}
                  y={p.y - 12}
                  textAnchor="middle"
                  className="fill-ink-soft"
                  style={{ font: "500 10px ui-monospace, monospace" }}
                >
                  {p.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </section>

      {/* Instant Vybe Score — one input, now BELOW the headline */}
      <HeroSnapshot />

      {/* Vybe Score — what it actually means (first-time explainer) */}
      <section className="px-4 sm:px-6 pt-4 pb-10 max-w-4xl mx-auto">
        <div className="rounded-3xl border border-line bg-cream-2 p-6 sm:p-8">
          <div className="text-[11px] font-mono uppercase tracking-widest text-terracotta">
            Vybe Score — your financial health, measured
          </div>
          <p className="mt-3 text-ink text-base sm:text-lg leading-relaxed">
            One number from 0 to 100, built from seven things that matter: savings rate, emergency cover, debt load, insurance, investments, tax efficiency and goal progress. Sixty seconds.
          </p>
          <p className="mt-3 font-display text-lg sm:text-xl italic text-ink-soft leading-snug">
            You know your weight. You know your CIBIL score. This is the number in between — how healthy your money actually is.
          </p>

          <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono uppercase tracking-widest">
            <div className="rounded-full bg-terracotta/15 text-terracotta px-3 py-1.5 text-center">0–40 · Fragile</div>
            <div className="rounded-full bg-butter/50 text-ink px-3 py-1.5 text-center">41–65 · Building</div>
            <div className="rounded-full bg-sage/20 text-sage px-3 py-1.5 text-center">66–85 · On track</div>
            <div className="rounded-full bg-sage/40 text-cream px-3 py-1.5 text-center">86–100 · Secure</div>
          </div>

          <div className="mt-5 grid sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-cream border border-line p-4">
              <div className="text-sm text-ink-soft">Earning ₹60k/mo · saving ₹8k · no emergency fund</div>
              <div className="mt-2 font-display text-2xl text-terracotta">41 · Building</div>
            </div>
            <div className="rounded-2xl bg-cream border border-line p-4">
              <div className="text-sm text-ink-soft">Earning ₹90k/mo · saving ₹25k · four months of runway</div>
              <div className="mt-2 font-display text-2xl text-sage">78 · On track</div>
            </div>
          </div>

          <div className="mt-4 text-[11px] text-ink-soft">
            <Link to="/vybe-score" className="text-sage underline">How the score is calculated →</Link>
          </div>
        </div>
      </section>

      {/* Persona tiles — wherever you are, start there */}
      <section className="px-4 sm:px-6 pb-14 max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
            Six lives · one planner
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">
            Wherever you are, <span className="italic text-sage">start there</span>.
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            {
              emoji: "🎓",
              label: "Student",
              insight: "Time is the one asset you have more of than anyone. A ₹500 monthly SIP started at 20 outgrows a ₹5,000 one started at 35.",
              to: "/sip-calculator",
              cta: "Try the SIP calculator",
            },
            {
              emoji: "💼",
              label: "First salary",
              insight: "The habits you set in year one compound for forty. Automate 20% of your salary into savings before you ever see it.",
              to: "/vybe-score",
              cta: "Check my Vybe Score",
            },
            {
              emoji: "🏠",
              label: "Managing the household",
              insight: "You already run a budget most CFOs would respect. Put a number on it — and see where a spare ₹2,000 a month can quietly grow.",
              to: "/budget-planner",
              cta: "Open the budget planner",
            },
            {
              emoji: "🧭",
              label: "Mid-career",
              insight: "EMIs, school fees, ageing parents, retirement — all pulling at once. Start with one question: how many months could you last if income stopped?",
              to: "/net-worth-calculator",
              cta: "See my runway",
            },
            {
              emoji: "👶",
              label: "New parent",
              insight: "An 18-year goal can afford to be ambitious. See what ₹5,000 a month becomes by their first day of college.",
              to: "/sip-calculator",
              cta: "Plan the goal",
            },
            {
              emoji: "🌅",
              label: "Approaching retirement",
              insight: "The question shifts from 'how much have I saved' to 'how long will it last.' Model your drawdown honestly.",
              to: "/retirement-calculator",
              cta: "Open the retirement planner",
            },
          ].map((p) => (
            <Link
              key={p.label}
              to={p.to}
              className="group rounded-3xl border border-line bg-cream-2 p-5 hover:border-sage/40 hover:bg-cream transition-colors flex flex-col"
            >
              <div className="flex items-center gap-2">
                <span className="text-xl" aria-hidden>{p.emoji}</span>
                <span className="font-display text-lg">{p.label}</span>
              </div>
              <p className="mt-3 text-sm text-ink-soft leading-relaxed flex-1">{p.insight}</p>
              <div className="mt-4 text-xs font-semibold text-sage group-hover:text-terracotta transition-colors">
                {p.cta} →
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Money, Explained — weekly micro-lessons */}
      <section className="px-4 sm:px-6 pb-14 max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
            Money, explained
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">
            One small idea, <span className="italic text-sage">every week</span>.
          </h2>
          <p className="mt-3 text-ink-soft max-w-xl mx-auto text-sm">
            Two-minute reads that turn jargon into decisions. No newsletter, no signup — read, close, apply.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            {
              tag: "This week",
              title: "Why the 4% rule is a starting line, not a finish",
              body: "It says you can withdraw 4% of your retirement pot each year, adjusted for inflation, and probably not run out for 30 years. Probably. In India, that number is closer to 3.5% — because inflation is higher and your retirement may be longer.",
              to: "/fire-calculator",
              read: "3 min",
            },
            {
              tag: "Last week",
              title: "SIP vs lump sum — the honest answer",
              body: "If you have the money today and a long horizon, lump sum wins most of the time. SIPs win when you don't have the money today, or when the market has just made you nervous. That's not math — that's biology.",
              to: "/sip-calculator",
              read: "2 min",
            },
            {
              tag: "Two weeks ago",
              title: "New regime vs old — a 90-second test",
              body: "Add up your 80C, 80D, HRA, home loan interest and NPS. If that total is above about ₹4 lakh a year, the old regime is often still the cheaper choice. Below that, the new regime almost always wins.",
              to: "/tax-planner",
              read: "2 min",
            },
            {
              tag: "Earlier",
              title: "The emergency fund isn't an investment",
              body: "It's insurance you pay for with lost returns. Six months of expenses in a liquid fund or sweep FD isn't lazy money — it's the reason a bad month doesn't turn into a broken decade.",
              to: "/budget-planner",
              read: "2 min",
            },
            {
              tag: "Earlier",
              title: "Credit cards are a tool, not a trap",
              body: "Used badly, 42% interest. Used well, 1–5% cashback on money you were going to spend anyway. The switch happens on one habit: full payment, every month, no exceptions.",
              to: "/credit-cards",
              read: "3 min",
            },
            {
              tag: "Earlier",
              title: "Your Vybe Score in 60 seconds",
              body: "Seven inputs, one number. Not a credit score — a life score. Savings rate, runway, debt, cover, investments, tax, goals. It tells you what to fix next, in order.",
              to: "/vybe-score",
              read: "1 min",
            },
          ].map((c) => (
            <Link
              key={c.title}
              to={c.to}
              className="group rounded-3xl border border-line bg-cream-2 p-5 hover:border-sage/40 hover:bg-cream transition-colors flex flex-col"
            >
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-ink-soft">
                <span>{c.tag}</span>
                <span>{c.read}</span>
              </div>
              <h3 className="mt-3 font-display text-lg leading-snug">{c.title}</h3>
              <p className="mt-3 text-sm text-ink-soft leading-relaxed flex-1">{c.body}</p>
              <div className="mt-4 text-xs font-semibold text-sage group-hover:text-terracotta transition-colors">
                Try it in the calculator →
              </div>
            </Link>
          ))}
        </div>
      </section>





      {/* TRUTHS strip */}
      <section className="px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="rounded-3xl bg-ink text-cream px-6 py-8 sm:py-10">
          <div className="text-[11px] font-mono uppercase tracking-widest text-cream/60 text-center">
            A few truths worth knowing
          </div>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-6">
            {TRUTHS.map((t) => (
              <div key={t.label} className="text-center">
                <div className="font-display text-4xl sm:text-5xl text-butter tabular-nums">
                  {t.big}
                </div>
                <div className="mt-2 text-xs text-cream/70 leading-snug">{t.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STORY — chapters */}
      <section id="story" className="px-4 sm:px-6 py-16 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
            Five chapters · one calm plan
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">
            The money story, in <span className="italic text-sage">five moves</span>.
          </h2>
        </div>

        <div className="space-y-6">
          {CHAPTERS.map((c, i) => (
            <article
              key={c.tab}
              className={`grid md:grid-cols-5 gap-6 items-stretch rounded-3xl border border-line bg-gradient-to-br ${c.tint} p-6 sm:p-8`}
            >
              <div className="md:col-span-3">
                <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
                  {c.chapter}
                </div>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl leading-tight">
                  <span className="mr-2">{c.emoji}</span>
                  {c.title}
                </h3>
                <p className="mt-4 text-ink-soft leading-relaxed max-w-lg">{c.story}</p>
                <button
                  onClick={() => goTab(c.tab)}
                  className={`mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cream border border-ink/10 font-semibold text-sm ${c.accent} hover:bg-white transition-colors cursor-pointer`}
                >
                  {c.cta} →
                </button>
              </div>
              <aside className="md:col-span-2 rounded-2xl bg-cream/70 border border-line/70 p-5 flex flex-col justify-center">
                <div className={`font-display text-4xl leading-none ${c.accent}`}>“</div>
                <p className="mt-2 font-display italic text-lg leading-snug">{c.quote}</p>
                <div className="mt-3 text-[11px] font-mono uppercase tracking-widest text-ink-soft">
                  — {c.quoteBy}
                </div>
                <div className="mt-5 text-[10px] font-mono uppercase tracking-widest text-ink-soft/70">
                  0{i + 1} / 05
                </div>
              </aside>
            </article>
          ))}
        </div>
      </section>

      {/* Why Vybe */}
      <section className="px-4 sm:px-6 pb-16 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              h: "One brain, not twelve tabs",
              p: "Change your salary once. Retirement, tax, SIPs — everything updates. Your numbers finally agree with each other.",
            },
            {
              h: "Private by design",
              p: "Your numbers are encrypted on this device before they're stored. We see your email — never your salary, savings or holdings.",
            },
            {
              h: "Made for the long game",
              p: "Not a trading app. Not a spend-tracker. A calm place to plan the next 30 years without hype.",
            },
          ].map((b) => (
            <div key={b.h} className="rounded-2xl border border-line bg-cream-2 p-6">
              <h4 className="font-display text-xl">{b.h}</h4>
              <p className="mt-2 text-sm text-ink-soft leading-relaxed">{b.p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Transition into planner */}
      <section className="px-4 sm:px-6 pb-6 max-w-6xl mx-auto text-center">
        <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
          Now — your turn
        </div>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl">
          Open your <span className="italic text-terracotta">plan</span>.
        </h2>
        <p className="mt-3 text-ink-soft text-sm max-w-md mx-auto">
          Everything below is one connected planner. Change a number in one tab, and the whole story
          re-tells itself.
        </p>
      </section>

      {/* Planner */}
      <main className="px-3 sm:px-6 pb-16 max-w-6xl mx-auto mt-6">
        <Planner />
      </main>

      {/* ─────────────── Dedicated calculators ─────────────── */}
      <section
        id="tools"
        className="px-4 sm:px-6 py-16 max-w-4xl mx-auto"
        aria-labelledby="tools-heading"
      >
        <div className="text-center">
          <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
            Dedicated calculators
          </div>
          <h2 id="tools-heading" className="mt-3 font-display text-3xl sm:text-4xl">
            Every planner in one place
          </h2>
          <p className="mt-3 text-ink-soft max-w-2xl mx-auto">
            Standalone pages for the tools people search for the most. Each one links back into the main planner so your numbers stay in sync.
          </p>
        </div>

        <ul className="mt-8 grid sm:grid-cols-2 gap-3">
          {[
            { to: "/vybe-score", t: "Vybe Score", d: "Rate your money health 0–100 across seven benchmarks." },
            { to: "/sip-calculator", t: "SIP Calculator", d: "Project SIP future value with step-up and blended returns." },
            { to: "/fire-calculator", t: "FIRE Calculator", d: "Your Financial Independence, Retire Early number, 25× rule." },
            { to: "/retirement-calculator", t: "Retirement Calculator", d: "Corpus needed to retire in India + monthly SIP." },
            { to: "/net-worth-calculator", t: "Net Worth Tracker", d: "One honest number from assets minus liabilities." },
            { to: "/budget-planner", t: "Budget Planner", d: "50 / 30 / 20 budgeting adapted for salaried India." },
            { to: "/tax-planner", t: "Tax Planner (FY 2025-26)", d: "New vs old regime, 80C, 80D, HRA, capital gains." },
            { to: "/investment-tracker", t: "Portfolio / Investment Tracker", d: "Equity, debt, gold, real estate with XIRR." },
          ].map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className="block rounded-2xl border border-line bg-cream-2 p-5 hover:border-sage/40 transition-colors"
              >
                <div className="font-display text-lg text-sage">{l.t} →</div>
                <div className="mt-1 text-sm text-ink-soft leading-relaxed">{l.d}</div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Long-form explainer — SEO / GEO */}
      <section className="px-4 sm:px-6 pb-16 max-w-3xl mx-auto text-ink leading-relaxed">
        <h2 className="font-display text-3xl sm:text-4xl">Personal finance, without the noise</h2>
        <p className="mt-4 text-ink-soft">
          Managing money in India in 2026 is a strange mix of abundance and overwhelm. Salaries have gone up. So has the noise. There is a UPI app, a broking app, a mutual fund app, a credit-card tracker, a spreadsheet for tax and somewhere in there — a Google Doc titled <em>"goals.docx"</em> that hasn't been opened in months. Vybe Money is built to replace that entire stack with a single, calm home for your money.
        </p>
        <p className="mt-3 text-ink-soft">
          The platform brings together seven tools people usually search for separately — a{" "}
          <Link to="/sip-calculator" className="text-sage underline">SIP calculator</Link>, a{" "}
          <Link to="/fire-calculator" className="text-sage underline">FIRE calculator</Link>, a{" "}
          <Link to="/retirement-calculator" className="text-sage underline">retirement corpus calculator</Link>, a{" "}
          <Link to="/net-worth-calculator" className="text-sage underline">net worth tracker</Link>, a{" "}
          <Link to="/budget-planner" className="text-sage underline">budget planner</Link>, an Indian{" "}
          <Link to="/tax-planner" className="text-sage underline">income tax planner</Link> and a{" "}
          <Link to="/investment-tracker" className="text-sage underline">portfolio tracker</Link>{" "}
          — and lets them talk to each other. Change your monthly income once, and your budget, savings rate, SIP capacity, retirement date and tax outgo all update together.
        </p>

        <h3 className="mt-10 font-display text-2xl">Why a single, connected planner</h3>
        <p className="mt-3 text-ink-soft">
          Most personal-finance tools you'll find online solve exactly one question. That's useful for a first pass — but real financial decisions are never isolated. Deciding whether to prepay a home loan or invest the same amount in a SIP depends on your tax bracket, your expected return, your existing corpus, your risk profile and your retirement horizon. Vybe Money treats these as one system, not seven.
        </p>
        <p className="mt-3 text-ink-soft">
          The <strong>Home</strong> tab shows a live snapshot: net worth, savings rate and a financial health score. The <strong>Plan</strong> tab captures income, expenses, taxes, goals and retirement so the whole app agrees on your cash flow. <strong>Invest</strong> holds your portfolio — mutual funds, stocks, EPF, PPF, NPS, gold, real estate — with weighted returns and XIRR. <strong>Insights</strong> is home to your <Link to="/vybe-score" className="text-sage underline">Vybe Score</Link> and What-If scenarios. <strong>Cards</strong> keeps track of credit cards, annual fees, spending waivers and expiring documents.
        </p>

        <h3 className="mt-10 font-display text-2xl">Built for Indian personal finance</h3>
        <p className="mt-3 text-ink-soft">
          Vybe Money is designed for the specifics of money in India, not the generic global playbook. The tax planner uses the FY 2025-26 slabs for both the new regime (with the ₹75,000 standard deduction and 87A rebate up to ₹12 lakh taxable income) and the old regime (with 80C, 80D, 80CCD-1B and HRA exemption). Surcharge is applied with marginal relief across the ₹50L, ₹1Cr, ₹2Cr and ₹5Cr thresholds, and 4% health and education cess is added on top. Capital gains follow the July 2024 changes: 12.5% LTCG on equity above ₹1.25L exemption and 20% STCG on equity.
        </p>
        <p className="mt-3 text-ink-soft">
          The SIP engine uses monthly compounding with optional annual step-up — a ₹15,000 monthly SIP at 12% CAGR with an 8% yearly step-up grows to roughly <strong>₹9.4 crore in 30 years</strong>, versus about ₹5.3 crore without the step-up. That single toggle is often worth more than years of trying to time the market. The retirement calculator layers on inflation, discounts your future expenses back to today's rupees and tells you the earliest age at which your projected corpus crosses your target.
        </p>

        <h3 className="mt-10 font-display text-2xl">Wealth management, without a wealth manager</h3>
        <p className="mt-3 text-ink-soft">
          The <Link to="/investment-tracker" className="text-sage underline">portfolio tracker</Link> is intentionally simple. Add holdings across five buckets — equity, debt, gold, real estate and cash — and Vybe Money computes your blended expected return, your allocation drift versus a target allocation and an XIRR from your actual buy and sell cash flows. There's no white-glove wealth-manager fee, no NDAs, no cross-selling. Your holdings never leave the browser.
        </p>

        <h3 className="mt-10 font-display text-2xl">FIRE, Coast FIRE and the freedom number</h3>
        <p className="mt-3 text-ink-soft">
          FIRE — Financial Independence, Retire Early — is easier to compute than it looks. The classic rule is 25× your annual expenses, based on the historical 4% safe withdrawal rate. If your household spends ₹9L a year today, your FIRE number is roughly ₹2.25Cr in today's rupees, scaled up for inflation to the year you'd like to stop working. The <Link to="/fire-calculator" className="text-sage underline">FIRE calculator</Link> on Vybe Money also shows Coast FIRE — the smaller corpus that would grow, untouched, into your full FIRE number by traditional retirement age. Hitting Coast FIRE early is often the psychologically important milestone.
        </p>

        <h3 className="mt-10 font-display text-2xl">Budgeting that isn't a chore</h3>
        <p className="mt-3 text-ink-soft">
          The <Link to="/budget-planner" className="text-sage underline">budget planner</Link> uses the 50 / 30 / 20 framework — 50% needs, 30% wants, 20% savings — as a soft anchor rather than a rigid rule. It ties directly into your savings rate, which is the single most predictive number for when you'll reach financial independence. A household saving 40% of take-home pay reaches FI in roughly 22 years, versus almost 50 years at a 10% savings rate. That gap is the actual point of budgeting.
        </p>

        <h3 className="mt-10 font-display text-2xl">How your data stays yours</h3>
        <p className="mt-3 text-ink-soft">
          Your financial numbers — salary, savings, holdings, goals — are encrypted on this device before anything is stored. We hold your email for your account; nothing about your money is readable to us. No data is ever sold, shared or used to sell you products. If you don't sign in, everything stays in your browser and you can export a JSON backup any time. Signing in only adds cross-device sync — the encryption stays.
        </p>

        <h3 className="mt-10 font-display text-2xl">A note on the name</h3>
        <p className="mt-3 text-ink-soft">
          VybeMoney (sometimes searched as <strong>"Vibe Money"</strong> or <em>vibe money india</em>) is
          a personal finance and wealth planning platform built for India. Whether you type it as
          <em> vybe</em> or <em>vibe</em>, you're in the right place — one calm home for SIP, FIRE,
          retirement, tax and portfolio planning.
        </p>

        {/* Consultation CTA — homepage entry point into paid 1:1 */}
        <div className="mt-12 rounded-3xl border border-sage/30 bg-gradient-to-br from-sage/10 to-butter/20 p-6 sm:p-8">
          <div className="text-[11px] font-mono uppercase tracking-widest text-sage">
            1:1 · limited-period offer
          </div>
          <h3 className="mt-2 font-display text-2xl sm:text-3xl">
            Stuck on one money decision? Book a 15-min call.
          </h3>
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

        <h3 id="faq" className="mt-12 font-display text-2xl">Frequently asked questions</h3>
        <div className="mt-4 space-y-3">
          {FAQS.map((f) => (
            <details key={f.q} className="rounded-xl border border-line bg-cream-2 p-4">
              <summary className="cursor-pointer font-semibold text-ink">{f.q}</summary>
              <p className="mt-2 text-sm text-ink-soft leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="border-t border-ink/10 px-6 py-10 text-center text-xs text-ink-soft">
        <nav aria-label="Footer" className="mb-4 flex flex-wrap justify-center gap-x-4 gap-y-2">
          <Link to="/vybe-score" className="hover:text-sage">Vybe Score</Link>
          <Link to="/sip-calculator" className="hover:text-sage">SIP</Link>
          <Link to="/fire-calculator" className="hover:text-sage">FIRE</Link>
          <Link to="/retirement-calculator" className="hover:text-sage">Retirement</Link>
          <Link to="/net-worth-calculator" className="hover:text-sage">Net Worth</Link>
          <Link to="/budget-planner" className="hover:text-sage">Budget</Link>
          <Link to="/tax-planner" className="hover:text-sage">Tax</Link>
          <Link to="/investment-tracker" className="hover:text-sage">Portfolio</Link>
          <Link to="/consultation" className="hover:text-sage">Consultation</Link>
        </nav>
        <div className="mb-2">
          <a href="mailto:contact@vybemoney.co.in" className="hover:text-sage">contact@vybemoney.co.in</a>
        </div>
        <div>© {new Date().getFullYear()} Vybe Money · on your device · not financial advice</div>
      </footer>

    </div>
  );
}
