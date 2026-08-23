import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { MarketingNav } from "@/components/MarketingNav";
import { MarketingFooter } from "@/components/MarketingFooter";
import { HeroStory } from "@/components/landing/HeroStory";
import { DoorsStrip } from "@/components/landing/DoorsStrip";
import { FreedomScrollStory } from "@/components/landing/FreedomScrollStory";
import { MoneyMindset } from "@/components/landing/MoneyMindset";
import { SpendingWell } from "@/components/landing/SpendingWell";
import { StoryStrip } from "@/components/landing/StoryStrip";
import { ChaptersStrip } from "@/components/landing/ChaptersStrip";
import { TrustRow } from "@/components/landing/TrustRow";
import { BenchmarkTicker } from "@/components/landing/BenchmarkTicker";
import { ConsultationSection } from "@/components/landing/ConsultationSection";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { LandingFAQ } from "@/components/landing/LandingFAQ";
import { FAQS } from "@/lib/marketing-content";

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
      {/* 1 · Hero (wash) + 2 · Score reveal (ink) */}
      <HeroStory />
      {/* 3 · Trust strip (cream) */}
      <TrustRow />
      {/* 3b · Three doors (sand) */}
      <DoorsStrip />
      {/* 4 · Compounding chart (green-tint) */}
      <FreedomScrollStory />
      {/* 5 · Behaviour gap (cream) */}
      <MoneyMindset />
      {/* 6 · Spending sliders (sand) */}
      <SpendingWell />
      {/* 7 · Personas (terracotta-tint) */}
      <StoryStrip />
      {/* 8 · Five chapters (ink) */}
      <ChaptersStrip />
      {/* 9 · Benchmark marquee (cream) */}
      <BenchmarkTicker />
      {/* 10 · ₹199 consultation (green-tint) */}
      <ConsultationSection />
      {/* 11 · Final CTA (wash) */}
      <FinalCTA />
      {/* 12 · FAQ (cream) */}
      <LandingFAQ />
      <MarketingFooter />
    </div>
  );
}
