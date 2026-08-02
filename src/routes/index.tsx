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
      { title: "Vybe Money — Personal Finance Planner for India" },
      {
        name: "description",
        content:
          "Your money isn't a spreadsheet. It's a story. Vybe Score, SIP, FIRE, retirement and tax — one calm, encrypted planner for India.",
      },
      { property: "og:title", content: "Vybe Money — Your money isn't a spreadsheet. It's a story." },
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
      { name: "twitter:title", content: "Vybe Money — Your money isn't a spreadsheet. It's a story." },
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
    <div className="min-h-screen bg-cream text-ink selection:bg-sage/20">
      <MarketingNav />
      {/* 1 · Hero */}
      <HeroStory />
      {/* 1b · Three doors */}
      <DoorsStrip />
      {/* 2 · Signature scroll story */}
      <FreedomScrollStory />
      {/* 3 · Behaviour beats brilliance */}
      <MoneyMindset />
      {/* 4 · The art of spending */}
      <SpendingWell />
      {/* 5 · Three ordinary evenings */}
      <StoryStrip />
      {/* 6 · Five chapters */}
      <ChaptersStrip />
      {/* 7 · Trust row + India benchmark marquee */}
      <TrustRow />
      {/* 8 · ₹199 founder consultation */}
      <ConsultationSection />
      {/* 6 · Final CTA */}
      <FinalCTA />
      {/* 7 · Compact FAQ */}
      <LandingFAQ />
      <MarketingFooter />
    </div>
  );
}
