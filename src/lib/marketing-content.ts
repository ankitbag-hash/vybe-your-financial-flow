// Shared marketing copy used across /, /story, /learn, /about.
//
// Chapter order is deliberate: the Vybe Score comes FIRST. The story sections
// that follow are good, but they have to be earned by giving someone a number
// they care about before asking them to read anything.

export const CHAPTERS: {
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
    tab: "insights",
    chapter: "Chapter 1",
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
    tab: "home",
    chapter: "Chapter 2",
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
    chapter: "Chapter 3",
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
    chapter: "Chapter 4",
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

export const TRUTHS: { big: string; label: string }[] = [
  { big: "25×", label: "your yearly expense = financial independence" },
  { big: "72÷r", label: "years for your money to double" },
  { big: "8%", label: "avg. yearly SIP step-up that quietly doubles your total" },
  { big: "🔒", label: "Saved in your browser. Sign in only to use it on more devices." },
];

export const WHY_CARDS = [
  {
    h: "One brain, not twelve tabs",
    p: "Change your salary once. Retirement, tax, SIPs — everything updates. Your numbers finally agree with each other.",
  },
  {
    h: "Private by design",
    p: "Your numbers are saved in your browser. Sign in and your plan is also saved to your account, kept private to you. We never ask for bank logins, PAN or Aadhaar.",
  },
  {
    h: "Made for the long game",
    p: "Not a trading app. Not a spend-tracker. A calm place to plan the next 30 years without hype.",
  },
];

export const LESSONS: {
  tag: string;
  title: string;
  body: string;
  to: string;
  read: string;
}[] = [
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
    body: "Seven inputs, one number. Not a credit score — a life score. Savings rate, SIP rate, emergency fund, debt load, retirement readiness, equity mix, life cover. It tells you what to fix next, in order.",
    to: "/vybe-score",
    read: "1 min",
  },
];

export const FAQS: { q: string; a: string }[] = [
  {
    q: "What is Vybe Money?",
    a: "Vybe Money is a personal finance and wealth planner for India. It combines SIP, FIRE, retirement, tax and portfolio calculators into a single connected app. Your numbers are saved in your browser; sign in if you want your plan to follow you across devices.",
  },
  {
    q: "How is the FIRE number calculated?",
    a: "Financial Independence, Retire Early (FIRE) uses the 25× rule: your target amount is roughly 25 times your yearly expenses, based on a safe withdrawal rate of about 4%. Vybe Money adjusts this for Indian inflation, your current age and target retirement age.",
  },
  {
    q: "Does Vybe Money store my data?",
    a: "If you don't sign in, your plan is saved in your browser. Some answers need our server: the card planner sends your spends, cards and eligibility answers (work type, income band, city, credit-score band) to work out your best cards, and does not save them. If you sign in, your plan is also saved to your VybeMoney account so it follows you across devices; it is kept private to your account, and we never sell or share it. The privacy policy lists exactly what is saved. You can export a JSON backup at any time.",
  },
  {
    q: "Which tax regime does the tax planner support?",
    a: "The tax planner supports both the new and old Indian income tax regimes for FY 2025-26 & FY 2026-27, including standard deduction, 80C, 80D, HRA exemption, NPS (80CCD-1B and 80CCD-2), rebate under 87A, surcharge with marginal relief and 4% health & education cess.",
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
    a: "Yes. A 15-minute private money consultation is available at an introductory price of ₹199. It covers credit cards, tax regime arithmetic, budgeting and loans; it does not recommend mutual funds, stocks or other investment products. Book from the consultation page — payment is handled by Razorpay and a Google Meet link is shared within 24 hours.",
  },
];

export const CALCULATORS: { to: string; t: string; time: string; benefit: string }[] = [
  { to: "/vybe-score", t: "Vybe Score", time: "~1 MIN", benefit: "YOUR MONEY IN ONE NUMBER" },
  { to: "/sip-calculator", t: "SIP Calculator", time: "~2 MIN", benefit: "SEE COMPOUNDING WORK" },
  { to: "/fire-calculator", t: "Financial Freedom (FIRE)", time: "~2 MIN", benefit: "KNOW YOUR FREEDOM NUMBER" },
  { to: "/retirement-calculator", t: "Retirement Calculator", time: "~3 MIN", benefit: "WILL IT BE ENOUGH" },
  { to: "/net-worth-calculator", t: "Net Worth Tracker", time: "~3 MIN", benefit: "YOUR HONEST STARTING POINT" },
  { to: "/budget-planner", t: "Budget Planner", time: "~3 MIN", benefit: "GIVE EVERY RUPEE A JOB" },
  { to: "/tax-planner", t: "Tax Planner (FY 2025-26 & 2026-27)", time: "~4 MIN", benefit: "PICK THE RIGHT REGIME" },
  { to: "/investment-tracker", t: "Portfolio / Investment Tracker", time: "~3 MIN", benefit: "ALL HOLDINGS, ONE VIEW" },
];
