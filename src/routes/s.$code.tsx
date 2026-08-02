import { createFileRoute } from "@tanstack/react-router";
import { HeroStory } from "@/components/landing/HeroStory";
import { decodeScoreCode } from "@/lib/score-code";

const SITE = "https://vybemoney.co.in";

/**
 * The growth loop. Someone forwards a score; this page shows their number and
 * drops straight into the four questions. The OG card is rendered server-side
 * so it appears in WhatsApp, where nothing runs JavaScript.
 */
export const Route = createFileRoute("/s/$code")({
  head: ({ params }) => {
    const decoded = decodeScoreCode(params.code);
    const label = decoded ? `Someone scored ${decoded.score} — ${decoded.band.label}.` : "Someone shared their money score.";
    const image = `${SITE}/api/public/og/${encodeURIComponent(params.code)}`;
    return {
      meta: [
        { title: `${label} What's yours? — Vybe Money` },
        {
          name: "description",
          content: "Four questions, sixty seconds, one honest number. No sign-up, no phone number, no bank login.",
        },
        { property: "og:title", content: `${label} What's yours?` },
        {
          property: "og:description",
          content: "Check your money health in 60 seconds. Free, private, no sign-up.",
        },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `${SITE}/s/${params.code}` },
        { property: "og:image", content: image },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: "A Vybe Score card" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: `${SITE}/vybe-score` }],
    };
  },
  component: SharedScore,
});

function SharedScore() {
  const { code } = Route.useParams();
  const decoded = decodeScoreCode(code);

  return (
    <div className="min-h-screen bg-cream text-ink">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6">
        <a href="/" className="font-display text-2xl text-sage leading-none">
          vybe<span className="text-terracotta">.</span>
        </a>
      </div>
      <HeroStory initialScore={decoded?.score} />
      <p className="pb-12 text-center text-[10px] font-mono uppercase tracking-widest text-ink-soft">
        Education only · not financial advice
      </p>
    </div>
  );
}
