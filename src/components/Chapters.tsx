import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { TAB_META } from "@/planner/tabs-meta";
import { CHAPTERS } from "@/lib/marketing-content";
import {
  usePlanner,
  totalAssets,
  totalMonthlySip,
  netWorth,
  monthlySavings,
} from "@/planner/store";

// The full planner is a large module (~2.5k lines). Load it lazily,
// only after a user opens their first chapter.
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

/** Live one-line stat pill per chapter, from the user's saved planner state. */
function useChapterStats(): string[] {
  const s = usePlanner();
  return useMemo(() => {
    const empty = "Start with one number";
    const hasData = s.monthlyIncome > 0 || totalAssets(s) > 0;
    if (!hasData) return [empty, empty, empty, empty, empty];

    const nw = netWorth(s);
    const save = monthlySavings(s);
    const sipTotal = totalMonthlySip(s);
    const goalsTotal = s.goals.length;
    const cardsCount = s.cards.length;

    return [
      `Net worth ${fmtINR(nw)}`,
      `${fmtINR(s.monthlyIncome)}/mo · ${goalsTotal} goal${goalsTotal === 1 ? "" : "s"}`,
      `SIPs ${fmtINR(sipTotal)}/mo`,
      `Saving ${fmtINR(save)}/mo · age ${s.age}`,
      `${cardsCount} card${cardsCount === 1 ? "" : "s"} tracked`,
    ];
  }, [s]);
}

export function Chapters() {
  const [open, setOpen] = useState<number | null>(null);
  const [mounted, setMounted] = useState<Set<number>>(new Set());
  const stats = useChapterStats();
  const sectionRef = useRef<HTMLElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const [showJumper, setShowJumper] = useState(false);

  const openChapter = (n: number) => {
    setOpen(n);
    setMounted((m) => (m.has(n) ? m : new Set(m).add(n)));
    requestAnimationFrame(() => {
      panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    const apply = () => {
      const h = window.location.hash;
      if (!h) return;
      const chMatch = /^#chapter-([1-5])$/.exec(h);
      if (chMatch) return openChapter(Number(chMatch[1]));
      const tabMatch = /^#tab=([a-z]+)$/.exec(h);
      if (tabMatch) {
        const n = TAB_TO_CHAPTER[tabMatch[1]];
        if (n) openChapter(n);
        return;
      }
      if (h === "#planner") return openChapter(1);
      if (h === "#chapters") sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !sectionRef.current) return;
    const el = sectionRef.current;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      setShowJumper(rect.top < window.innerHeight * 0.8 && rect.bottom > 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section ref={sectionRef} id="chapters" data-tour="chapters" className="px-4 sm:px-6 pb-12 max-w-6xl mx-auto scroll-mt-20">
      <div className="text-center mb-6">
        <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
          Five chapters · one calm plan
        </div>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl leading-tight">
          The money story, in <span className="italic text-sage">five moves</span>.
        </h2>
      </div>

      {/* Horizontal scroll-snap strip of 5 compact cards */}
      <div className="-mx-4 sm:-mx-6 px-4 sm:px-6 overflow-x-auto snap-x snap-mandatory scrollbar-none">
        <ul className="flex gap-3 pb-2">
          {CHAPTERS.map((c, idx) => {
            const n = idx + 1;
            const isOpen = open === n;
            return (
              <li key={c.tab} className="snap-start shrink-0" style={{ width: 170 }}>
                <button
                  type="button"
                  onClick={() => openChapter(n)}
                  aria-expanded={isOpen}
                  aria-controls="chapters-panel"
                  className={`w-full h-full text-left rounded-2xl border p-4 bg-gradient-to-br ${c.tint} transition-all ${
                    isOpen ? "border-sage/60 ring-2 ring-sage/20" : "border-line hover:border-sage/40"
                  }`}
                >
                  <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">
                    0{n} / 05
                  </div>
                  <div className="mt-2 text-2xl leading-none" aria-hidden>{c.emoji}</div>
                  <div className={`mt-2 font-display text-base leading-snug ${c.accent}`}>
                    {c.title}
                  </div>
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-cream/80 border border-line/70 px-2 py-1 text-[10px] font-mono text-ink">
                    <span className="w-1 h-1 rounded-full bg-sage" />
                    <span className="truncate">{stats[idx]}</span>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <p className="mt-5 text-center font-display italic text-ink-soft text-sm sm:text-base">
        Change a number in one chapter, and the whole story re-tells itself.
      </p>

      {/* Single active planner panel below the strip */}
      <div ref={panelRef} id="chapters-panel" className="mt-6 scroll-mt-20">
        {open !== null && (() => {
          const c = CHAPTERS[open - 1];
          const tabIndex = TAB_META.findIndex((t) => t.key === c.tab);
          return (
            <article
              id={`chapter-${open}`}
              className={`rounded-3xl border border-line bg-gradient-to-br ${c.tint} overflow-hidden`}
            >
              <div className="flex items-center justify-between gap-3 px-5 sm:px-7 pt-5">
                <div>
                  <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-widest text-ink-soft">
                    <span>{c.chapter}</span>
                    <span aria-hidden>·</span>
                    <span>{open} / 5</span>
                  </div>
                  <div className="mt-2 h-0.5 w-32 bg-line rounded-full overflow-hidden" aria-hidden>
                    <div className="h-full bg-sage transition-all duration-500" style={{ width: `${(open / 5) * 100}%` }} />
                  </div>
                  <h3 className="mt-2 font-display text-xl sm:text-2xl leading-tight">
                    <span className="mr-2" aria-hidden>{c.emoji}</span>
                    {c.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(null)}
                  className="shrink-0 rounded-full border border-ink/10 bg-cream px-3 py-1.5 text-xs font-medium text-ink-soft hover:bg-white transition-colors"
                >
                  Close ▲
                </button>
              </div>


              {mounted.has(open) && tabIndex >= 0 && (
                <div className="mt-4 border-t border-line/60 bg-cream/80 backdrop-blur-sm px-3 sm:px-5">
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
        })()}
      </div>

      {/* Mobile chapter-jumper */}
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
