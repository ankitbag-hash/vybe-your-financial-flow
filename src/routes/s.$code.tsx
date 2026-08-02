import { createFileRoute } from "@tanstack/react-router";
import { HeroStory } from "@/components/landing/HeroStory";

const SITE = "https://vybemoney.co.in";

/**
 * The growth loop. Someone forwards a score; this page shows their number and
 * drops straight into the four questions. Nothing else lives here.
 */
export const Route = createFileRoute("/s/$code")({
  head: ({ params }) => {
    const score = parseInt(params.code, 10);
    const label = Number.isFinite(score) ? `Someone scored ${score}.` : "Someone shared their money score.";
    return {
      meta: [
        { title: `${label} What's yours? — Vybe Money` },
        {
          name: "description",
          content: "Four questions, sixty seconds, one honest number. No sign-up, no bank login.",
        },
        { property: "og:title", content: `${label} What's yours?` },
        {
          property: "og:description",
          content: "Check your money health in 60 seconds. Free, private, no sign-up.",
        },
        { property: "og:type", content: "website" },
        { property: "og:image", content: `${SITE}/og.jpg` },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: `${SITE}/og.jpg` },
      ],
      links: [{ rel: "canonical", href: `${SITE}/vybe-score` }],
    };
  },
  component: SharedScore,
});

function SharedScore() {
  const { code } = Route.useParams();
  const parsed = parseInt(code, 10);
  const score = Number.isFinite(parsed) && parsed >= 0 && parsed <= 100 ? parsed : undefined;

  return (
    <div className="min-h-screen bg-cream text-ink">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6">
        <a href="/" className="font-display text-2xl text-sage leading-none">
          vybe<span className="text-terracotta">.</span>
        </a>
      </div>
      <HeroStory initialScore={score} />
      <p className="pb-12 text-center text-[10px] font-mono uppercase tracking-widest text-ink-soft">
        Education only · not financial advice
      </p>
    </div>
  );
}
