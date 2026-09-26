import { createFileRoute, Link } from "@tanstack/react-router";
import { MarketingNav } from "@/components/MarketingNav";
import { MarketingFooter } from "@/components/MarketingFooter";
import { Reveal } from "@/components/Reveal";

const SITE = "https://vybemoney.co.in";

const CALCS: {
  to: string;
  title: string;
  promise: string;
  eyebrow: string;
  minutes: string;
  tint: string;
  accent: string;
}[] = [
  { to: "/vybe-score", title: "Vybe Score", promise: "Your money in one honest number.", eyebrow: "Start here", minutes: "1 min", tint: "from-terracotta/10 to-cream-2", accent: "text-terracotta" },
  { to: "/sip-calculator", title: "SIP Calculator", promise: "See what monthly saving becomes.", eyebrow: "Investing", minutes: "2 min", tint: "from-sage/10 to-cream-2", accent: "text-sage" },
  { to: "/fire-calculator", title: "Financial Freedom (FIRE)", promise: "Find the month you're free.", eyebrow: "Freedom", minutes: "2 min", tint: "from-butter/25 to-cream-2", accent: "text-terracotta" },
  { to: "/retirement-calculator", title: "Retirement", promise: "Retire on your terms.", eyebrow: "Long game", minutes: "3 min", tint: "from-sage/10 to-cream-2", accent: "text-sage" },
  { to: "/net-worth-calculator", title: "Net Worth", promise: "Know your number in 15 seconds.", eyebrow: "Snapshot", minutes: "1 min", tint: "from-sage-soft to-cream-2", accent: "text-sage" },
  { to: "/budget-planner", title: "Budget", promise: "Where your money actually goes.", eyebrow: "Flow", minutes: "3 min", tint: "from-butter/25 to-cream-2", accent: "text-terracotta" },
  { to: "/tax-planner", title: "Tax Planner (FY 25-26 & 26-27)", promise: "Old vs New, decided.", eyebrow: "Regime", minutes: "4 min", tint: "from-terracotta/10 to-cream-2", accent: "text-terracotta" },
  { to: "/credit-cards", title: "Credit Cards", promise: "Cards that pay you back.", eyebrow: "Rewards", minutes: "3 min", tint: "from-blush/40 to-cream-2", accent: "text-terracotta" },
];

export const Route = createFileRoute("/calculators")({
  head: () => ({
    meta: [
      { title: "Calculators · Vybe Money — SIP, FIRE, Tax, Retirement" },
      {
        name: "description",
        content:
          "Every Vybe Money calculator in one place — SIP, FIRE, retirement, net worth, budget, tax (FY 25-26 & 26-27), credit cards, and your Vybe Score.",
      },
      { property: "og:title", content: "Calculators · Vybe Money" },
      { property: "og:description", content: "SIP, FIRE, tax, retirement — every calculator in one place." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: `${SITE}/calculators` },
    ],
    links: [{ rel: "canonical", href: `${SITE}/calculators` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Vybe Money Calculators",
          url: `${SITE}/calculators`,
          hasPart: CALCS.map((c) => ({
            "@type": "WebApplication",
            name: c.title,
            url: `${SITE}${c.to}`,
            applicationCategory: "FinanceApplication",
            operatingSystem: "Web",
          })),
        }),
      },
    ],
  }),
  component: CalculatorsDirectory,
});

function CalculatorsDirectory() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <MarketingNav />
      <header className="max-w-4xl mx-auto px-4 sm:px-6 pt-12 pb-6 text-center">
        <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
          Every planner in one place
        </div>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl leading-tight text-balance">
          Eight calculators. <span className="italic text-sage">One quiet plan.</span>
        </h1>
        <p className="mt-4 text-ink-soft leading-relaxed max-w-xl mx-auto">
          Each tool answers one question. All of them share your saved plan — change a number
          in one, and the story updates everywhere.
        </p>
      </header>

      <Reveal as="section" className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CALCS.map((c, i) => (
            <Reveal as="li" key={c.to} delay={i * 0.05}>
              <Link
                to={c.to}
                className={`group block h-full rounded-2xl border border-line bg-gradient-to-br ${c.tint} p-6 hover:border-sage/50 transition-colors`}
              >
                <div className="flex items-center justify-between">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">
                    {c.eyebrow}
                  </div>
                  <div className="text-[10px] font-mono uppercase text-ink-soft">{c.minutes}</div>
                </div>
                <h2 className={`mt-3 font-display text-xl leading-snug ${c.accent}`}>{c.title}</h2>
                <p className="mt-2 font-display italic text-ink-soft leading-snug">{c.promise}</p>
                <div className="mt-5 text-xs text-ink-soft group-hover:text-sage transition-colors">
                  Open →
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Reveal>

      <MarketingFooter />
    </div>
  );
}
