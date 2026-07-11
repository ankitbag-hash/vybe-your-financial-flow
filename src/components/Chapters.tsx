import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { TAB_META } from "@/planner/tabs-meta";
import { CHAPTERS, TRUTHS } from "@/lib/marketing-content";
import {
  usePlanner,
  totalAssets,
  totalMonthlySip,
  netWorth,
  monthlySavings,
} from "@/planner/store";

// The full planner is a large module (~2.5k lines). Load it lazily,
// only after a user opens their first chapter. The dynamic import is
// cached by the browser/bundler, so subsequent chapter opens reuse it.
const ChapterPanel = lazy(() =>
  import("@/planner/Planner").then((m) => ({
    default: ({ index }: { index: number }) => {
      const modules = m.TABS[index]?.modules ?? [];
      return (
        <div className="px-1 md:px-2 py-5 space-y-2">
          {modules.map((M, i) => (
            <M key={i} />
          ))}
        </div>
      );
    },
  })),
);

// Map old tab keys → chapter index (1-based).
const TAB_TO_CHAPTER: Record<string, number> = {
  home: 1,
  plan: 2,
  invest: 3,
  insights: 4,
  more: 5,
  cards: 5,
};

function fmtINR(n: number): string {
  const abs = Math.abs(Math.round(n));
  if (abs >= 1_00_00_000) return `₹${(n / 1_00_00_000).toFixed(2)} Cr`;
  if (abs >= 1_00_000) return `₹${(n / 1_00_000).toFixed(2)} L`;
  return `₹${abs.toLocaleString("en-IN")}`;
}

/** Live one-line status per chapter, from the user's saved planner state. */
function useChapterStatus(): string[] {
  const s = usePlanner();
  return useMemo(() => {
    const empty = "Nothing here yet — start with one number.";
    const hasData = s.monthlyIncome > 0 || totalAssets(s) > 0;
    if (!hasData) return [empty, empty, empty, empty, empty];

    const nw = netWorth(s);
    const save = monthlySavings(s);
    const runway = s.monthlyExpense > 0 ? (s.assets.find((a) => a.id === "cash")?.value ?? 0) / s.monthlyExpense : 0;
    const sipTotal = totalMonthlySip(s);
    const sipCount = s.assets.filter((a) => a.monthlySip > 0).length;
    const goalsTotal = s.goals.length;
    const cardsCount = s.cards.length;
    const docsCount = s.documents.length;

    return [
      `Net worth ${fmtINR(nw)} · saving ${fmtINR(save)}/mo · runway ${runway.toFixed(1)} mo`,
      `Income ${fmtINR(s.monthlyIncome)}/mo · ${goalsTotal} goal${goalsTotal === 1 ? "" : "s"} · ${s.taxRegime} regime (FY ${s.taxFY})`,
      `${sipCount} SIP${sipCount === 1 ? "" : "s"} running · ${fmtINR(sipTotal)}/mo · corpus ${fmtINR(totalAssets(s))}`,
      `Age ${s.age} · retire at ${s.retireAge} · inflation ${s.inflation}%`,
      `${cardsCount} card${cardsCount === 1 ? "" : "s"} · ${docsCount} document${docsCount === 1 ? "" : "s"} tracked`,
    ];
  }, [s]);
}

export function Chapters() {
  // Accordion: only one open at a time. null = all collapsed.
  const [open, setOpen] = useState<number | null>(null);
  // Track which chapters have EVER been opened (for lazy first-mount + keep-alive).
  const [mounted, setMounted] = useState<Set<number>>(new Set());
  const status = useChapterStatus();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [showJumper, setShowJumper] = useState(false);

  const openChapter = (n: number) => {
    setOpen(n);
    setMounted((m) => (m.has(n) ? m : new Set(m).add(n)));
    // Defer scroll so the panel is in the DOM.
    requestAnimationFrame(() => {
      document.getElementById(`chapter-${n}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  // Hash handling — supports:
  //   #chapter-1..5        → open that chapter
  //   #tab=home|plan|...   → map to chapter
  //   #planner             → open chapter 1
  //   #chapters            → scroll to section, all collapsed
  useEffect(() => {
    if (typeof window === "undefined") return;
    const apply = () => {
      const h = window.location.hash;
      if (!h) return;
      const chMatch = /^#chapter-([1-5])$/.exec(h);
      if (chMatch) {
        openChapter(Number(chMatch[1]));
        return;
      }
      const tabMatch = /^#tab=([a-z]+)$/.exec(h);
      if (tabMatch) {
        const n = TAB_TO_CHAPTER[tabMatch[1]];
        if (n) openChapter(n);
        return;
      }
      if (h === "#planner") {
        openChapter(1);
        return;
      }
      if (h === "#chapters") {
        sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Show mobile chapter-jumper only when the chapters section is in/above the viewport bottom.
  useEffect(() => {
    if (typeof window === "undefined" || !sectionRef.current) return;
    const el = sectionRef.current;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          setShowJumper(e.boundingClientRect.top < window.innerHeight);
        }
      },
      { threshold: 0, rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(el);
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      setShowJumper(rect.top < window.innerHeight * 0.8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} id="chapters" className="px-4 sm:px-6 pb-16 max-w-6xl mx-auto scroll-mt-20">
      <div className="text-center mb-8">
        <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
          Five chapters · one calm plan
        </div>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl leading-tight">
          The money story, in <span className="italic text-sage">five moves</span>.
        </h2>
        <p className="mt-3 text-sm text-ink-soft max-w-xl mx-auto">
          Change a number in one chapter, and the whole story re-tells itself.
        </p>
      </div>

      <div className="space-y-4">
        {CHAPTERS.map((c, idx) => {
          const n = idx + 1;
          const isOpen = open === n;
          const tabIndex = TAB_META.findIndex((t) => t.key === c.tab);
          const hasBeenMounted = mounted.has(n);

          return (
            <article
              key={c.tab}
              id={`chapter-${n}`}
              className={`rounded-3xl border border-line bg-gradient-to-br ${c.tint} overflow-hidden scroll-mt-20`}
            >
              {/* Collapsed face */}
              <div className="grid md:grid-cols-5 gap-6 items-stretch p-6 sm:p-8">
                <div className="md:col-span-3">
                  <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
                    {c.chapter}
                  </div>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl leading-tight">
                    <span className="mr-2">{c.emoji}</span>
                    {c.title}
                  </h3>
                  <p className="mt-4 text-ink-soft leading-relaxed max-w-lg">{c.story}</p>

                  <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-cream/70 border border-line/70 px-3 py-1.5 text-[11px] font-mono text-ink">
                    <span className="w-1.5 h-1.5 rounded-full bg-sage" />
                    {status[idx]}
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => (isOpen ? setOpen(null) : openChapter(n))}
                      aria-expanded={isOpen}
                      aria-controls={`chapter-${n}-panel`}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cream border border-ink/10 font-semibold text-sm ${c.accent} hover:bg-white transition-colors cursor-pointer`}
                    >
                      {isOpen ? "Close this chapter ▲" : `Open this chapter →`}
                    </button>
                  </div>
                </div>
                <aside className="md:col-span-2 rounded-2xl bg-cream/70 border border-line/70 p-5 flex flex-col justify-center">
                  <div className={`font-display text-4xl leading-none ${c.accent}`}>“</div>
                  <p className="mt-2 font-display italic text-lg leading-snug">{c.quote}</p>
                  <div className="mt-3 text-[11px] font-mono uppercase tracking-widest text-ink-soft">
                    — {c.quoteBy}
                  </div>
                  <div className="mt-5 text-[10px] font-mono uppercase tracking-widest text-ink-soft/70">
                    0{n} / 05
                  </div>
                </aside>
              </div>

              {/* TRUTHS strip lives inside Chapter 3 */}
              {n === 3 && (
                <div className="px-6 sm:px-8 pb-6">
                  <div className="rounded-2xl bg-ink text-cream px-5 py-6">
                    <div className="text-[11px] font-mono uppercase tracking-widest text-cream/60 text-center">
                      A few truths worth knowing
                    </div>
                    <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-5">
                      {TRUTHS.map((t) => (
                        <div key={t.label} className="text-center">
                          <div className="font-display text-3xl sm:text-4xl text-butter tabular-nums">{t.big}</div>
                          <div className="mt-1.5 text-[11px] text-cream/70 leading-snug">{t.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Expanded module panel — planner code is dynamically imported on first open. */}
              {hasBeenMounted && tabIndex >= 0 && (
                <div
                  id={`chapter-${n}-panel`}
                  role="region"
                  aria-label={`${c.chapter} — ${c.title}`}
                  className={`border-t border-line/60 bg-cream/80 backdrop-blur-sm px-3 sm:px-5 ${isOpen ? "block" : "hidden"}`}
                >
                  <Suspense
                    fallback={
                      <div className="px-1 md:px-2 py-8 text-center text-sm text-ink-soft">
                        Loading chapter…
                      </div>
                    }
                  >
                    <ChapterPanel index={tabIndex} />
                  </Suspense>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Mobile chapter-jumper — appears once the chapters section is reached. */}
      <nav
        aria-label="Chapters"
        className={`md:hidden fixed bottom-0 inset-x-0 z-30 grid grid-cols-5 gap-0.5 px-1.5 py-1.5 bg-cream/95 backdrop-blur border-t border-line shadow-[0_-8px_24px_-12px_rgba(20,32,26,0.25)] transition-transform duration-200 ${
          showJumper ? "translate-y-0" : "translate-y-full"
        }`}
      >
        {TAB_META.map((t, i) => {
          const n = i + 1;
          const isActive = open === n;
          return (
            <button
              key={t.key}
              onClick={() => openChapter(n)}
              aria-current={isActive ? "page" : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl text-[10px] font-semibold transition-colors ${
                isActive ? "bg-sage text-cream" : "text-ink-soft"
              }`}
            >
              <span className="text-base leading-none">{t.emoji}</span>
              <span className="truncate max-w-full px-1">{t.label}</span>
            </button>
          );
        })}
      </nav>
    </section>
  );
}
