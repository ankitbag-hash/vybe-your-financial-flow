import { createFileRoute, Link } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { MarketingNav } from "@/components/MarketingNav";
import { MarketingFooter } from "@/components/MarketingFooter";
import { TAB_META } from "@/planner/tabs-meta";
import { CHAPTERS } from "@/lib/marketing-content";
import { usePlanner, totalAssets } from "@/planner/store";
import { BadgesRail } from "@/components/BadgesRail";
import { MoneyDatePanel } from "@/components/MoneyDate";
import { useBadges } from "@/hooks/use-badges";

import { motion, AnimatePresence } from "framer-motion";

const SITE = "https://vybemoney.co.in";

// Heavy planner module — lazy-loaded and rendered per chapter.
const ChapterModules = lazy(() =>
  import("@/planner/Planner").then((m) => ({
    default: ({ index }: { index: number }) => {
      const modules = m.TABS[index]?.modules ?? [];
      return (
        <div className="space-y-3">
          {modules.map((M, i) => (
            <M key={i} />
          ))}
        </div>
      );
    },
  })),
);

export const Route = createFileRoute("/plan")({
  head: () => ({
    meta: [
      { title: "Your five-chapter plan · Vybe Money" },
      {
        name: "description",
        content:
          "Net worth, money flow, SIPs, Vybe Score, taxes and cards — the full Vybe Money planner across five calm chapters.",
      },
      { property: "og:title", content: "Your five-chapter plan · Vybe Money" },
      {
        property: "og:description",
        content: "One private, encrypted planner across five chapters — net worth, flow, SIPs, score, cards.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}/plan` },
    ],
    links: [{ rel: "canonical", href: `${SITE}/plan` }],
  }),
  component: PlanPage,
});

function PlanPage() {
  const [active, setActive] = useState<number>(1);
  const s = usePlanner();
  const [savedPulse, setSavedPulse] = useState(false);
  const firstRef = useRef(true);
  const badgesApi = useBadges();
  const badgesCount = badgesApi.state.earned.length;

  // Quiet autosave pulse when the store changes.
  useEffect(() => {
    if (firstRef.current) {
      firstRef.current = false;
      return;
    }
    setSavedPulse(true);
    const t = setTimeout(() => setSavedPulse(false), 900);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    s.monthlyIncome,
    s.monthlyExpense,
    s.assets.length,
    s.goals.length,
    s.cards.length,
    s.age,
  ]);

  // Sync active chapter with #chapter-N.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const apply = () => {
      const m = /^#chapter-([1-5])$/.exec(window.location.hash);
      if (m) setActive(Number(m[1]));
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  const goto = (n: number) => {
    setActive(n);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#chapter-${n}`);
    }
  };

  // Chapter completion heuristic — used for a subtle check icon.
  // Only counts once the user has actually edited data (not the seeded demo values).
  const completion = useMemo(() => {
    if (!s.userTouched) return {} as Record<number, boolean>;
    const hasIncome = s.monthlyIncome > 0;
    const hasAssets = totalAssets(s) > 0;
    const hasSip = s.assets.some((a) => a.monthlySip > 0);
    const hasGoal = s.goals.length > 0;
    const hasCards = s.cards.length > 0;
    return {
      1: hasAssets,
      2: hasIncome && hasGoal,
      3: hasSip,
      4: hasIncome && hasAssets,
      5: hasCards,
    } as Record<number, boolean>;
  }, [s]);


  const chapter = CHAPTERS[active - 1];
  const tabIndex = TAB_META.findIndex((t) => t.key === chapter.tab);

  return (
    <div className="min-h-screen bg-cream text-ink">
      <MarketingNav />

      {/* Sticky chapter rail */}
      <div className="sticky top-[57px] z-30 bg-cream/95 backdrop-blur border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center justify-between mb-2">
            <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
              Your plan · 0{active} / 05
            </div>
            <AnimatePresence>
              {savedPulse && (
                <motion.div
                  key="saved"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center gap-1.5 text-[11px] font-mono text-sage"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-sage animate-pulse" /> saved
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <nav className="flex gap-1 overflow-x-auto scrollbar-none">
            {CHAPTERS.map((c, i) => {
              const n = i + 1;
              const isActive = active === n;
              const done = completion[n];
              return (
                <button
                  key={c.tab}
                  onClick={() => goto(n)}
                  aria-current={isActive ? "page" : undefined}
                  className={`shrink-0 rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-sage text-cream"
                      : "text-ink-soft hover:bg-cream-2"
                  }`}
                >
                  <span className="mr-1.5" aria-hidden>{c.emoji}</span>
                  <span className="font-mono uppercase tracking-wider text-[10px] mr-1">0{n}</span>
                  <span>{c.title.split(".")[0].split(" ").slice(0, 3).join(" ")}</span>
                  {done && (
                    <motion.span
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className={`ml-2 inline-flex items-center justify-center w-4 h-4 rounded-full text-[9px] ${
                        isActive ? "bg-cream/25 text-cream" : "bg-sage/15 text-sage"
                      }`}
                      aria-label="Chapter has data"
                    >
                      ✓
                    </motion.span>
                  )}
                </button>
              );
            })}
          </nav>
          {/* Progress bar */}
          <div className="mt-2 h-0.5 bg-line rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-sage"
              initial={false}
              animate={{ width: `${(active / 5) * 100}%` }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>
      </div>

      {/* Active chapter */}
      <AnimatePresence mode="wait">
        <motion.article
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12"
        >
          <div className="mb-8 max-w-2xl">
            <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
              {chapter.chapter}
            </div>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl leading-tight text-balance">
              <span className="mr-2" aria-hidden>{chapter.emoji}</span>
              {chapter.title}
            </h1>
            <p className="mt-4 text-ink-soft leading-relaxed">{chapter.story}</p>
          </div>

          <div className={`rounded-3xl border border-line bg-gradient-to-br ${chapter.tint} p-3 sm:p-5`}>
            {tabIndex >= 0 && (
              <Suspense
                fallback={
                  <div className="py-16 text-center text-sm text-ink-soft">
                    Loading chapter…
                  </div>
                }
              >
                <ChapterModules index={tabIndex} />
              </Suspense>
            )}
          </div>

          {/* Chapter navigation */}
          <div className="mt-8 flex items-center justify-between">
            <button
              type="button"
              disabled={active === 1}
              onClick={() => goto(Math.max(1, active - 1))}
              className="text-sm text-ink-soft hover:text-sage disabled:opacity-30 transition-colors"
            >
              ← Previous chapter
            </button>
            {active < 5 ? (
              <button
                type="button"
                onClick={() => goto(active + 1)}
                className="inline-flex items-center gap-2 rounded-full bg-sage text-cream text-sm font-semibold px-5 py-2.5 hover:bg-sage/90 transition-colors"
              >
                Next chapter →
              </button>
            ) : (
              <Link
                to="/calculators"
                className="inline-flex items-center gap-2 rounded-full bg-sage text-cream text-sm font-semibold px-5 py-2.5 hover:bg-sage/90 transition-colors"
              >
                Explore calculators →
              </Link>
            )}
          </div>
        </motion.article>
      </AnimatePresence>

      {/* Retention & progress — hidden until earned */}
      {(badgesCount > 0 || active === 4) && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-10 grid gap-6 md:grid-cols-2">
          <MoneyDatePanel />
          {badgesCount > 0 && <BadgesRail />}
        </section>
      )}

      <MarketingFooter />
    </div>
  );
}
