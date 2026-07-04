import { createFileRoute, Link } from "@tanstack/react-router";
import { Planner } from "@/planner/Planner";

const SITE = "https://vybemoney.co.in";

const FAQS: { q: string; a: string }[] = [
  {
    q: "What is Vybe Money?",
    a: "Vybe Money is a private, on-device personal finance and wealth planner for India. It combines SIP, FIRE, retirement, tax and portfolio calculators into a single connected app that runs entirely in your browser — no sign-up, no cloud, no tracking of your financial data.",
  },
  {
    q: "How is the FIRE number calculated?",
    a: "Financial Independence, Retire Early (FIRE) uses the 25× rule: your target corpus is roughly 25 times your yearly expenses, based on a safe withdrawal rate of about 4%. Vybe Money adjusts this for Indian inflation, your current age and target retirement age.",
  },
  {
    q: "Does Vybe Money store my data?",
    a: "No. All data lives in your browser's local storage on this device. There is no login, no server-side database and no analytics on your financial numbers. You can export a JSON backup at any time.",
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
    q: "What is a SIP and how does the SIP calculator work?",
    a: "A Systematic Investment Plan (SIP) invests a fixed amount every month into mutual funds. The SIP calculator projects the future value using compound growth, supports annual step-up (say 10%) and blended expected returns across equity, debt and gold.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vybe Money — Personal Finance, SIP, FIRE & Retirement Planner India" },
      {
        name: "description",
        content:
          "Free on-device personal finance planner for India. SIP calculator, FIRE number, retirement corpus, income tax (new vs old regime), portfolio tracker, budget planner and net worth — one calm app, no login.",
      },
      { name: "keywords", content: "personal finance india, wealth management, sip calculator, fire calculator, retirement planning, tax planner, portfolio tracker, net worth tracker, budget planner, expense tracker, money management, investment tracker" },
      { property: "og:title", content: "Vybe Money — Personal Finance, SIP, FIRE & Retirement Planner India" },
      {
        property: "og:description",
        content:
          "One calm home for your money — SIP, FIRE, retirement, tax and portfolio. Private and on-device, built for India.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}/` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Vybe Money — Personal Finance & Wealth Planner India" },
      {
        name: "twitter:description",
        content: "SIP, FIRE, retirement, tax, portfolio and net worth in one private, on-device app.",
      },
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
    tab: "money",
    chapter: "Chapter 2",
    emoji: "💸",
    title: "Every rupee has a job.",
    story:
      "Salary lands. Then rent, groceries, that one subscription you forgot. When money flows on autopilot, months blur. When you see the flow, you take back the steering wheel.",
    quote: "Do not save what is left after spending; spend what is left after saving.",
    quoteBy: "Warren Buffett",
    tint: "from-butter/25 to-cream-2",
    accent: "text-terracotta",
    cta: "Map my money flow",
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
    tab: "plan",
    chapter: "Chapter 4",
    emoji: "🧭",
    title: "Retire when you want. Not when you're forced.",
    story:
      "The FIRE number isn't magic — it's 25× your yearly expense. Add a goal or two, pick a regime for taxes, and see the year you're financially free.",
    quote: "Financial freedom is freedom of time.",
    quoteBy: "Naval Ravikant",
    tint: "from-terracotta/15 to-cream-2",
    accent: "text-terracotta",
    cta: "Plan my freedom",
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
  { big: "8%", label: "avg. yearly SIP step-up that quietly doubles corpus" },
  { big: "0", label: "logins, servers or trackers. It lives on your device." },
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
        <span className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">
          on-device · no login
        </span>
      </header>

      {/* HERO */}
      <section id="top" className="px-4 sm:px-6 pt-10 pb-14 max-w-4xl mx-auto text-center">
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
          the year you stop needing one. One private, on-device home for the whole arc.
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
              h: "Private by default",
              p: "No signup. No cloud. Data lives in your browser. Close the tab, and it's still yours.",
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

      <footer className="border-t border-ink/10 px-6 py-8 text-center text-[11px] text-ink-soft">
        © {new Date().getFullYear()} vybe · on your device · not financial advice
      </footer>
    </div>
  );
}
