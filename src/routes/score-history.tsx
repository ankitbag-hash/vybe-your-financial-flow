import { createFileRoute, Link } from "@tanstack/react-router";
import { PageTransition } from "@/components/motion/PageTransition";
import { MarketingNav } from "@/components/MarketingNav";
import { MarketingFooter } from "@/components/MarketingFooter";
import { Sparkline } from "@/components/score/Sparkline";
import { useScoreHistory, monthLabel } from "@/hooks/use-score-history";
import { bandFor } from "@/lib/score-quiz";
import { canonical } from "@/lib/site";

export const Route = createFileRoute("/score-history")({
  head: () => ({
    meta: [
      { title: "Your score history — Vybe Money" },
      {
        name: "description",
        content:
          "Every Vybe Score you have checked, month by month. The movement matters more than the number.",
      },
      { property: "og:title", content: "Your score history — Vybe Money" },
      {
        property: "og:description",
        content: "Every Vybe Score you have checked, month by month.",
      },
      { name: "robots", content: "noindex" },
    ],
    links: [{ rel: "canonical", href: canonical("/score-history") }],
  }),
  component: ScoreHistoryPage,
});

function ScoreHistoryPage() {
  const { history, hydrated, delta } = useScoreHistory();
  const points = [...history.points].reverse();

  return (
    <PageTransition>
      <MarketingNav />
      <main className="mx-auto max-w-2xl px-5 py-14">
        <p className="eyebrow text-sage">Track</p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl">Your score history</h1>
        <p className="mt-3 text-ink-soft leading-relaxed">
          One check per month, kept on this device — and synced to your account if you're signed in.
          The direction of travel is the useful part.
        </p>

        {!hydrated ? null : points.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-line bg-cream-2 p-6">
            <p className="text-ink-soft">
              Nothing here yet. Check your score once and this page starts filling in.
            </p>
            <Link
              to="/vybe-score"
              className="mt-4 inline-flex rounded-full bg-sage px-5 py-3 text-sm font-semibold text-cream"
            >
              Check my Vybe Score
            </Link>
          </div>
        ) : (
          <>
            <div className="mt-8 rounded-2xl border border-line bg-cream-2 p-6">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">
                    Latest
                  </div>
                  <div className="num text-5xl leading-none">{points[0]!.s}</div>
                  {delta !== null && delta !== 0 ? (
                    <div
                      className="mt-1 text-sm font-semibold"
                      style={{ color: `var(${delta > 0 ? "--jade" : "--clay"})` }}
                    >
                      {delta > 0 ? "+" : ""}
                      {delta} since last check
                    </div>
                  ) : null}
                </div>
                <Sparkline points={history.points} width={160} height={48} showDots />
              </div>
              <div className="mt-4 text-sm text-ink-soft">
                {history.streak > 1
                  ? `${history.streak} months in a row. That consistency is doing more than any single number.`
                  : "Come back on the 1st to start a streak."}
              </div>
            </div>

            <ul className="mt-8 divide-y divide-line border-y border-line">
              {points.map((p) => {
                const band = bandFor(p.s);
                return (
                  <li key={p.m ?? p.t} className="flex items-center justify-between gap-4 py-4">
                    <div>
                      <div className="font-medium">{p.m ? monthLabel(p.m) : "—"}</div>
                      <div className="text-sm" style={{ color: `var(${band.cssVar})` }}>
                        {band.label}
                      </div>
                    </div>
                    <div className="num text-2xl">{p.s}</div>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </main>
      <MarketingFooter />
    </PageTransition>
  );
}
