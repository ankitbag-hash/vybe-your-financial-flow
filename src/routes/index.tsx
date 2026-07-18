import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { HeroSnapshot } from "@/components/HeroSnapshot";
import { MarketingNav } from "@/components/MarketingNav";
import { MarketingFooter } from "@/components/MarketingFooter";
import { Chapters } from "@/components/Chapters";
import { LESSONS, FAQS, CALCULATORS, TRUTHS } from "@/lib/marketing-content";
import { track } from "@/lib/analytics";
import { Reveal, CountUp } from "@/components/Reveal";
import { BadgesRail } from "@/components/BadgesRail";
import { Parallax } from "@/components/ScrollProgress";
import { MoneyDatePanel } from "@/components/MoneyDate";

const PRINCIPLES = [
  "Know your number in 15 seconds.",
  "No bank login. Ever.",
  "Your numbers stay on your device.",
];
const PEEKS = [
  { chapter: "01", title: "Chapter 1 · Overview", caption: "Net worth, savings, runway — one glance." },
  { chapter: "03", title: "Chapter 3 · SIPs compound quietly", caption: "₹15k a month becomes ₹5.3 Cr." },
];


const SITE = "https://vybemoney.co.in";

// Homepage-only FAQ subset (full list lives on /about#faq).
const HOME_FAQ_KEYS = new Set([
  "What is Vybe Money?",
  "Does Vybe Money store my data?",
  "Is this financial advice?",
  "Is VybeMoney the same as 'Vibe Money'?",
]);
const HOME_FAQS = FAQS.filter((f) => HOME_FAQ_KEYS.has(f.q));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vybe Money — Personal Finance Planner for India" },
      {
        name: "description",
        content:
          "Money is complicated. Your plan doesn't have to be. Vybe Score, SIP, FIRE, retirement and tax — one calm, encrypted planner for India.",
      },
      { property: "og:title", content: "Vybe Money — Money is complicated. Your plan doesn't have to be." },
      {
        property: "og:description",
        content:
          "Plan, invest, tax and goals — one calm, encrypted planner for India. Vybe Score in 15 seconds.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}/` },
      { property: "og:image", content: `${SITE}/og.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Vybe Money — personal finance planner for India" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Vybe Money — Money is complicated. Your plan doesn't have to be." },
      { name: "twitter:description", content: "Vybe Score, SIP, FIRE, retirement and tax — one calm, encrypted planner for India." },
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
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: Landing,
});

function Landing() {
  // Legacy hash URLs used to switch between the embedded planner tabs.
  // The planner now lives inside the five chapters on this page, so
  // rewrite legacy anchors to the matching #chapter-N.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const h = window.location.hash;
    const tabToChapter: Record<string, string> = {
      home: "chapter-1",
      plan: "chapter-2",
      invest: "chapter-3",
      insights: "chapter-4",
      more: "chapter-5",
      cards: "chapter-5",
    };
    const m = /^#tab=([a-z]+)$/.exec(h);
    if (m && tabToChapter[m[1]]) {
      window.history.replaceState(null, "", `#${tabToChapter[m[1]]}`);
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    } else if (h === "#planner") {
      window.history.replaceState(null, "", "#chapter-1");
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    }
  }, []);

  const featured = LESSONS[0];

  return (
    <div className="min-h-screen bg-cream text-ink selection:bg-sage/20">
      <MarketingNav />

      {/* 1. HERO = THE SCORE WIDGET */}
      <div id="top" />
      <HeroSnapshot />
      <div className="px-4 sm:px-6 -mt-2 pb-8 max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-3">
        <Link to="/" hash="chapters" className="text-xs sm:text-sm text-sage underline">
          Prefer to read the story first? →
        </Link>
        <span className="text-ink-soft/50 hidden sm:inline">·</span>
        <button
          type="button"
          onClick={() => {
            if (typeof window !== "undefined") {
              window.dispatchEvent(new CustomEvent("vybe:tour:open"));
            }
          }}
          className="text-xs sm:text-sm text-terracotta underline"
        >
          Take a 30-second tour ↗
        </button>
      </div>

      {/* 2. PRODUCT PRINCIPLES STRIP */}
      <Reveal as="section" className="px-4 sm:px-6 pb-10 max-w-6xl mx-auto">
        <ul className="grid gap-3 sm:grid-cols-3">
          {PRINCIPLES.map((p, i) => (
            <Reveal as="li" key={p} delay={i * 0.08}
              className="rounded-2xl border border-line bg-cream-2 px-5 py-4 text-center"
            >
              <p className="font-display italic text-lg text-ink leading-snug">{p}</p>
            </Reveal>
          ))}
        </ul>
      </Reveal>

      {/* 2b. QUIET PROGRESS — badges rail */}
      <Reveal as="section" className="px-4 sm:px-6 pb-10 max-w-6xl mx-auto">
        <BadgesRail />
      </Reveal>

      {/* 3. PRODUCT PEEK */}
      <Reveal as="section" className="px-4 sm:px-6 pb-12 max-w-6xl mx-auto">
        <div className="text-center mb-6">
          <h2 className="font-display text-3xl sm:text-4xl">This is what's inside.</h2>
          <p className="mt-2 text-sm sm:text-base text-ink-soft max-w-lg mx-auto">
            Not a dashboard for a stranger. Your actual numbers, on your actual device.
          </p>
        </div>
        <ul className="-mx-4 sm:-mx-6 px-4 sm:px-6 flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-2">
          {PEEKS.map((p) => (
            <li key={p.chapter} className="snap-start shrink-0 w-[240px] sm:w-[280px]">
              <div className="rounded-[2.2rem] bg-ink p-2 shadow-xl">
                <div className="rounded-[1.7rem] bg-cream aspect-[9/16] p-4 flex flex-col">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">
                    {p.chapter}
                  </div>
                  <div className="mt-2 font-display text-base leading-snug text-ink">
                    {p.title}
                  </div>
                  <div className="mt-4 flex-1 rounded-2xl bg-cream-2 border border-line grid place-items-center">
                    <div className="text-center">
                      <div className="font-display text-4xl text-sage tabular-nums">
                        {p.chapter === "01" ? <CountUp to={78} /> : "₹5.3Cr"}
                      </div>
                      <div className="mt-1 text-[10px] font-mono uppercase tracking-widest text-ink-soft">
                        {p.chapter === "01" ? "Vybe Score" : "at age 55"}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-3 text-center text-[10px] font-mono uppercase tracking-widest text-ink-soft">
                {p.caption}
              </div>
            </li>
          ))}
        </ul>
      </Reveal>

      {/* 4. FIVE CHAPTERS (compact strip + active planner panel) */}
      <Chapters />

      {/* 5. DARK STATS BAND */}
      <Reveal as="section" className="px-4 sm:px-6 pb-14 max-w-6xl mx-auto">
        <div className="rounded-3xl bg-ink text-cream px-5 py-8 sm:px-8">
          <div className="text-[11px] font-mono uppercase tracking-widest text-cream/60 text-center">
            A few truths worth knowing
          </div>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-6">
            {TRUTHS.map((t) => {
              const m = /^(\d+)(.*)$/.exec(t.big);
              return (
                <div key={t.label} className="text-center">
                  <div className="font-display text-3xl sm:text-4xl text-butter tabular-nums">
                    {m ? <><CountUp to={Number(m[1])} />{m[2]}</> : t.big}
                  </div>
                  <div className="mt-1.5 text-[11px] text-cream/70 leading-snug">{t.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>


      {/* 6. RELATABLE PROOF LINE */}
      <Reveal as="section" className="px-4 sm:px-6 pb-16 max-w-3xl mx-auto text-center">
        <p className="font-display text-2xl sm:text-4xl leading-snug text-balance">
          ₹15,000 a month at 25 becomes <span className="text-sage">₹5.3 crore</span> by 55.
        </p>
        <p className="mt-3 font-display italic text-ink-soft text-base sm:text-lg">
          Boring in month 6. Life-changing in year 25.
        </p>
      </Reveal>

      {/* 7. LIFE STAGES — compact 2-col */}
      <Reveal as="section" className="px-4 sm:px-6 pb-14 max-w-4xl mx-auto">
        <div className="text-center mb-6">
          <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
            Six lives · one planner
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">
            Wherever you are, <span className="italic text-sage">start there</span>.
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
          {[
            { emoji: "🎓", label: "Student", to: "/sip-calculator" as const, hash: undefined },
            { emoji: "💼", label: "First salary", to: "/" as const, hash: "chapter-4" },
            { emoji: "🏠", label: "Household", to: "/budget-planner" as const, hash: undefined },
            { emoji: "🧭", label: "Mid-career", to: "/" as const, hash: "chapter-1" },
            { emoji: "👶", label: "New parent", to: "/" as const, hash: "chapter-2" },
            { emoji: "🌅", label: "Retirement", to: "/retirement-calculator" as const, hash: undefined },
          ].map((p, i) => (
            <Reveal key={p.label} delay={i * 0.05}>
              <Link
                to={p.to}
                hash={p.hash}
                className="rounded-2xl border border-line bg-cream-2 px-3 py-3 hover:border-sage/40 hover:bg-cream transition-colors flex items-center gap-2"
              >
                <span className="text-lg shrink-0" aria-hidden>{p.emoji}</span>
                <span className="font-medium text-sm text-ink truncate">{p.label}</span>
                <span className="ml-auto text-sage text-xs">→</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Reveal>

      {/* 8. CALCULATORS GRID */}
      <div data-tour="calculators">
      <Reveal as="section" className="px-4 sm:px-6 pb-14 max-w-4xl mx-auto">
        <div className="text-center mb-6">
          <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
            Dedicated calculators
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">Every planner in one place</h2>
        </div>
        <ul className="grid grid-cols-2 gap-2">
          {CALCULATORS.map((l, i) => (
            <Reveal as="li" key={l.to} delay={i * 0.05}>
              <Link
                to={l.to}
                className="block rounded-2xl border border-line bg-cream-2 px-4 py-3 hover:border-sage/40 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-ink text-sm truncate">{l.t}</span>
                  <span className="text-sage shrink-0 ml-2">→</span>
                </div>
                <div className="mt-1.5 flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-ink-soft">
                  <span>{l.time}</span>
                  <span aria-hidden>·</span>
                  <span className="truncate">{l.benefit}</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Reveal>
      </div>

      {/* 8b. MONEY DATE — quiet retention ritual */}
      <Reveal as="section" className="px-4 sm:px-6 pb-14 max-w-2xl mx-auto">
        <div data-tour="money-date">
          <MoneyDatePanel />
        </div>
      </Reveal>

      {/* 9. MONEY, EXPLAINED — featured only */}
      <Reveal as="section" className="px-4 sm:px-6 pb-14 max-w-4xl mx-auto">
        <div className="text-center mb-6">
          <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
            Money, explained
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">
            One small idea, <span className="italic text-sage">every week</span>.
          </h2>
        </div>
        <Link
          to={featured.to}
          className="group block rounded-3xl border border-line bg-cream-2 p-6 sm:p-8 hover:border-sage/40 hover:bg-cream transition-colors"
        >
          <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-ink-soft">
            <span className="text-terracotta">{featured.tag}</span>
            <span>{featured.read}</span>
          </div>
          <h3 className="mt-3 font-display text-xl sm:text-2xl leading-snug">{featured.title}</h3>
          <p className="mt-3 text-sm sm:text-base text-ink-soft leading-relaxed">{featured.body}</p>
          <div className="mt-4 text-xs font-semibold text-sage group-hover:text-terracotta transition-colors">
            Try it in the calculator →
          </div>
        </Link>
        <div className="mt-4 text-center">
          <Link to="/learn" className="text-sm text-sage underline">All lessons →</Link>
        </div>
      </Reveal>

      {/* 10. CLOSING CTA */}
      <Reveal as="section" className="px-4 sm:px-6 pb-14 max-w-3xl mx-auto text-center">
        <h2 className="font-display text-3xl sm:text-4xl leading-tight">
          Your money story <span className="italic text-terracotta">starts tonight</span>.
        </h2>
        <div className="mt-6">
          <Link
            to="/"
            hash="chapter-2"
            onClick={() => track("plan_started")}
            className="inline-flex items-center gap-1 px-6 py-3 rounded-full bg-sage text-cream font-semibold text-sm hover:bg-sage/90 transition-colors"
          >
            Build my full plan →
          </Link>
        </div>
        <p className="mt-4 text-[11px] text-ink-soft">
          🔒 Encrypted on your device — we see your email, never your numbers.
        </p>
      </Reveal>


      {/* FAQ — homepage subset */}
      <section className="px-4 sm:px-6 pb-16 max-w-3xl mx-auto">
        <h2 className="font-display text-2xl sm:text-3xl text-center">Common questions</h2>
        <div className="mt-6 space-y-3">
          {HOME_FAQS.map((f) => (
            <details key={f.q} className="rounded-xl border border-line bg-cream-2 p-4">
              <summary className="cursor-pointer font-semibold text-ink">{f.q}</summary>
              <p className="mt-2 text-sm text-ink-soft leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-4 text-center">
          <Link to="/about" hash="faq" className="text-sm text-sage underline">All questions →</Link>
        </div>
      </section>

      {/* Spacer so the fixed mobile chapter-jumper never covers the footer. */}
      <div className="md:hidden h-16" aria-hidden />
      <MarketingFooter />

    </div>
  );
}
