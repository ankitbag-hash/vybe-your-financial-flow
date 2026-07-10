import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { HeroSnapshot } from "@/components/HeroSnapshot";
import { MarketingNav } from "@/components/MarketingNav";
import { MarketingFooter } from "@/components/MarketingFooter";
import { Chapters } from "@/components/Chapters";
import { LESSONS, FAQS, CALCULATORS, WHY_CARDS } from "@/lib/marketing-content";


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

      {/* HERO */}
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
        <p className="mt-3 text-xs sm:text-sm text-ink-soft max-w-lg mx-auto">
          🔒 Encrypted on your device before it's stored — we see your email, never your numbers.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            hash="chapter-1"
            className="px-6 py-3 rounded-full bg-sage text-cream font-semibold text-sm hover:bg-sage/90 transition-colors"
          >
            Start with my snapshot →
          </Link>
          <Link
            to="/"
            hash="chapters"
            className="px-6 py-3 rounded-full border border-ink/15 text-ink font-semibold text-sm hover:bg-cream-2 transition-colors"
          >
            Read the story first
          </Link>
        </div>
      </section>


      {/* 15-second Vybe Score */}
      <HeroSnapshot />

      {/* Vybe Score explainer — one line + bands only */}
      <section className="px-4 sm:px-6 pt-2 pb-10 max-w-4xl mx-auto">
        <div className="rounded-3xl border border-line bg-cream-2 p-6 sm:p-8">
          <div className="text-[11px] font-mono uppercase tracking-widest text-terracotta">
            Vybe Score — your financial health, measured
          </div>
          <p className="mt-3 text-ink text-base sm:text-lg leading-relaxed">
            One number from 0 to 100, from seven things that matter: savings rate, emergency cover, debt, insurance, investments, tax and goal progress.
          </p>
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono uppercase tracking-widest">
            <div className="rounded-full bg-terracotta/15 text-terracotta px-3 py-1.5 text-center">0–40 · Fragile</div>
            <div className="rounded-full bg-butter/50 text-ink px-3 py-1.5 text-center">41–65 · Building</div>
            <div className="rounded-full bg-sage/20 text-sage px-3 py-1.5 text-center">66–85 · On track</div>
            <div className="rounded-full bg-sage/40 text-cream px-3 py-1.5 text-center">86–100 · Secure</div>
          </div>
          <div className="mt-4 text-[11px] text-ink-soft">
            <Link to="/vybe-score" className="text-sage underline">How the score is calculated →</Link>
          </div>
        </div>
      </section>

      {/* Persona tiles — compact */}
      <section className="px-4 sm:px-6 pb-14 max-w-6xl mx-auto">
        <div className="text-center mb-6">
          <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
            Six lives · one planner
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">
            Wherever you are, <span className="italic text-sage">start there</span>.
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
          {[
            { emoji: "🎓", label: "Student", to: "/sip-calculator" as const, hash: undefined },
            { emoji: "💼", label: "First salary", to: "/" as const, hash: "chapter-4" },
            { emoji: "🏠", label: "Household", to: "/budget-planner" as const, hash: undefined },
            { emoji: "🧭", label: "Mid-career", to: "/" as const, hash: "chapter-1" },
            { emoji: "👶", label: "New parent", to: "/" as const, hash: "chapter-2" },
            { emoji: "🌅", label: "Retirement", to: "/retirement-calculator" as const, hash: undefined },
          ].map((p) => (
            <Link
              key={p.label}
              to={p.to}
              hash={p.hash}
              className="rounded-2xl border border-line bg-cream-2 px-3 py-3 sm:px-4 sm:py-4 hover:border-sage/40 hover:bg-cream transition-colors flex items-center gap-2"
            >
              <span className="text-lg shrink-0" aria-hidden>{p.emoji}</span>
              <span className="font-medium text-sm text-ink truncate">{p.label}</span>
              <span className="ml-auto text-sage text-xs">→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Vybe — slim strip directly above the chapters */}
      <section className="px-4 sm:px-6 pb-8 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-3">
          {WHY_CARDS.map((b) => (
            <div key={b.h} className="rounded-2xl border border-line bg-cream-2 p-5">
              <h3 className="font-display text-lg">{b.h}</h3>
              <p className="mt-1.5 text-sm text-ink-soft leading-relaxed">{b.p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* THE FIVE CHAPTERS — planner embedded, one accordion per chapter */}
      <Chapters />


      {/* Money, Explained — featured only */}
      <section className="px-4 sm:px-6 pb-14 max-w-4xl mx-auto">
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
      </section>

      {/* Calculators grid — compact */}
      <section className="px-4 sm:px-6 pb-14 max-w-4xl mx-auto">
        <div className="text-center mb-6">
          <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
            Dedicated calculators
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">Every planner in one place</h2>
        </div>
        <ul className="grid sm:grid-cols-2 gap-2">
          {CALCULATORS.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className="flex items-center justify-between rounded-2xl border border-line bg-cream-2 px-4 py-3 hover:border-sage/40 transition-colors"
              >
                <span className="font-medium text-ink text-sm">{l.t}</span>
                <span className="text-sage">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Story teaser — single band */}
      <section className="px-4 sm:px-6 pb-14 max-w-4xl mx-auto">
        <Link
          to="/story"
          className="group block rounded-3xl bg-gradient-to-br from-sage/10 to-butter/25 border border-line px-6 py-8 sm:px-10 sm:py-10 text-center hover:from-sage/15 transition-colors"
        >
          <div className="text-[11px] font-mono uppercase tracking-widest text-sage">
            The money story, in five moves
          </div>
          <p className="mt-3 font-display text-xl sm:text-2xl leading-snug text-ink">
            From your first salary to the year you stop needing one.
          </p>
          <div className="mt-4 text-sm font-semibold text-terracotta group-hover:underline">
            Read the story →
          </div>
        </Link>
      </section>

      {/* Consultation strip — one line */}
      <section className="px-4 sm:px-6 pb-14 max-w-4xl mx-auto text-center">
        <p className="text-sm sm:text-base text-ink-soft">
          Stuck on one money decision? 15-minute call, <strong className="text-ink">₹199</strong> introductory.{" "}
          <Link to="/consultation" className="text-sage underline font-medium">Book →</Link>
        </p>
      </section>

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

      <MarketingFooter />
    </div>
  );
}
