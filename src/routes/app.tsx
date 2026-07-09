import { createFileRoute } from "@tanstack/react-router";
import { Planner } from "@/planner/Planner";
import { MarketingNav } from "@/components/MarketingNav";
import { MarketingFooter } from "@/components/MarketingFooter";

const SITE = "https://vybemoney.co.in";

export const Route = createFileRoute("/app")({
  head: () => ({
    meta: [
      { title: "Open the app — Vybe Money" },
      {
        name: "description",
        content:
          "The connected Vybe Money planner — Home, Plan, Invest, Insights and Cards in one calm, encrypted app for India.",
      },
      { property: "og:title", content: "Open the app — Vybe Money" },
      { property: "og:description", content: "Your full connected planner: Home, Plan, Invest, Insights, Cards." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}/app` },
    ],
    links: [{ rel: "canonical", href: `${SITE}/app` }],
  }),
  component: AppPage,
});

function AppPage() {
  return (
    <div className="min-h-screen bg-cream text-ink selection:bg-sage/20">
      <MarketingNav />
      <main className="px-3 sm:px-6 pt-6 pb-16 max-w-6xl mx-auto">
        <Planner />
      </main>
      <MarketingFooter />
    </div>
  );
}
