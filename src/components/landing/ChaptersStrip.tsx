import { Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { CHAPTERS } from "@/lib/marketing-content";
import {
  usePlanner,
  totalAssets,
  totalMonthlySip,
  netWorth,
  monthlySavings,
} from "@/planner/store";
import { Reveal } from "@/components/Reveal";

function fmtINR(n: number): string {
  const abs = Math.abs(Math.round(n));
  if (abs >= 1_00_00_000) return `₹${(n / 1_00_00_000).toFixed(2)} Cr`;
  if (abs >= 1_00_000) return `₹${(n / 1_00_000).toFixed(2)} L`;
  return `₹${abs.toLocaleString("en-IN")}`;
}

/** Five chapter cards, each deep-linking to /plan#chapter-N. */
export function ChaptersStrip() {
  const s = usePlanner();
  const stats = useMemo(() => {
    const hasData = s.monthlyIncome > 0 || totalAssets(s) > 0;
    if (!hasData) return ["Start here", "One number", "One SIP", "Your score", "Your cards"];
    return [
      `Net worth ${fmtINR(netWorth(s))}`,
      `${fmtINR(s.monthlyIncome)}/mo · ${s.goals.length} goal${s.goals.length === 1 ? "" : "s"}`,
      `SIPs ${fmtINR(totalMonthlySip(s))}/mo`,
      `Saving ${fmtINR(monthlySavings(s))}/mo`,
      `${s.cards.length} card${s.cards.length === 1 ? "" : "s"} tracked`,
    ];
  }, [s]);

  return (
    <Reveal as="section" className="px-4 sm:px-6 py-16 max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
          Five chapters · one calm plan
        </div>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl leading-tight text-balance">
          The money story, in <span className="italic text-sage">five moves</span>.
        </h2>
      </div>

      <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {CHAPTERS.map((c, i) => (
          <li key={c.tab}>
            <Link
              to="/plan"
              hash={`chapter-${i + 1}`}
              className={`group block h-full rounded-2xl border border-line bg-gradient-to-br ${c.tint} p-5 hover:border-sage/50 transition-colors`}
            >
              <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">
                0{i + 1} / 05
              </div>
              <div className="mt-2 text-2xl leading-none" aria-hidden>
                {c.emoji}
              </div>
              <div className={`mt-3 font-display text-lg leading-snug ${c.accent}`}>
                {c.title.split(".")[0]}.
              </div>
              <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-cream/80 border border-line/70 px-2 py-1 text-[10px] font-mono text-ink">
                <span className="w-1 h-1 rounded-full bg-sage" />
                <span className="truncate">{stats[i]}</span>
              </div>
              <div className="mt-4 text-xs text-ink-soft group-hover:text-sage transition-colors">
                Open chapter →
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
