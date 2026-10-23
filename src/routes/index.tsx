import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { MarketingNav } from "@/components/MarketingNav";
import { MarketingFooter } from "@/components/MarketingFooter";
import { HeroStory } from "@/components/landing/HeroStory";
import { CreditCardPlannerHighlight } from "@/components/landing/CreditCardPlannerHighlight";
import { TrustRow } from "@/components/landing/TrustRow";
import { ConsultationSection } from "@/components/landing/ConsultationSection";
import { LandingFAQ } from "@/components/landing/LandingFAQ";
import { FinancialHome, Interlude, LifeStages, MoneyExplained, ScoreMeaning, ShowcaseRows } from "@/components/landing/HomepageSpine";
import { FAQS } from "@/lib/marketing-content";
import { usePlanner } from "@/planner/store";
import { MoneyDashboard } from "@/components/landing/MoneyDashboard";

const SITE = "https://vybemoney.co.in";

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
      { title: "How healthy is your money? — Vybe Money" },
      {
        name: "description",
        content:
          "Four questions, sixty seconds, one honest number. Free money health score for India — no sign-up, no bank login, and nobody will call you.",
      },
      { property: "og:title", content: "How healthy is your money? Find out in 60 seconds." },
      {
        property: "og:description",
        content:
          "A free money health score for India. No sign-up, no bank login, nobody will call you.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}/` },
      { property: "og:image", content: `${SITE}/og.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Vybe Money — personal finance planner for India" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "How healthy is your money? Find out in 60 seconds." },
      { name: "twitter:description", content: "A free money health score for India. No sign-up, no bank login." },
      { name: "twitter:image", content: `${SITE}/og.jpg` },

    ],
    links: [
      { rel: "canonical", href: `${SITE}/` },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Rozha+One&family=Anek+Latin:wght@400;500;600&display=swap" },
    ],
    scripts: [
      // Travelpayouts Drive verification snippet — homepage only, never the planner.
      {
        "data-noptimize": "1",
        "data-cfasync": "false",
        "data-cmp-ab": "2",
        children: `(function () { var script = document.createElement("script"); script.async = 1; script.setAttribute("data-cmp-ab","2"); script.src = 'https://tp-em.com/NTg5Nzk3.js?t=589797'; document.head.appendChild(script); })();`,
      },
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
  const hasSavedPlan = usePlanner((state) => state.userTouched);
  // Legacy hash URLs (#tab=x, #planner, #chapters) — bounce to /plan.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const h = window.location.hash;
    const tabToChapter: Record<string, string> = {
      home: "chapter-1", plan: "chapter-2", invest: "chapter-3",
      insights: "chapter-4", more: "chapter-5", cards: "chapter-5",
    };
    const m = /^#tab=([a-z]+)$/.exec(h);
    if (m && tabToChapter[m[1]]) {
      window.location.replace(`/plan#${tabToChapter[m[1]]}`);
    } else if (h === "#planner" || h === "#chapters") {
      window.location.replace(`/plan#chapter-1`);
    }
  }, []);

  return (
    /* Surface alternation: no two adjacent sections share a surface. */
    <div className="home-editorial min-h-screen surface-cream text-ink-body selection:bg-accent-forest/15">
      <MarketingNav />
      <main id="main">
      {hasSavedPlan ? <MoneyDashboard /> : <>
      {/* 1 · Hero (wash) + 2 · Score reveal (ink) */}
      <HeroStory />
      <CreditCardPlannerHighlight />
      <TrustRow />
      <ScoreMeaning />
      <FinancialHome />
      <ShowcaseRows />
      <Interlude />
      <LifeStages />
      <MoneyExplained />
      <ConsultationSection />
      <LandingFAQ />
      </>}
      </main>
      <MarketingFooter />
    </div>
  );
}
