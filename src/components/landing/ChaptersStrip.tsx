import { Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { CHAPTERS } from "@/lib/marketing-content";
import { Surface } from "@/components/Surface";
import {
  usePlanner,
  totalMonthlySip,
  netWorth,
  monthlySavings,
} from "@/planner/store";
import { Sparkles, Home, Compass, LineChart, CreditCard, type LucideIcon } from "lucide-react";

function fmtINR(n: number): string {
  const abs = Math.abs(Math.round(n));
  if (abs >= 1_00_00_000) return `₹${(n / 1_00_00_000).toFixed(2)} Cr`;
  if (abs >= 1_00_000) return `₹${(n / 1_00_000).toFixed(2)} L`;
  return `₹${abs.toLocaleString("en-IN")}`;
}

/** One single-weight line icon per chapter — emoji reads as amateur. */
const ICONS: LucideIcon[] = [Sparkles, Home, Compass, LineChart, CreditCard];

export function ChaptersStrip() {
  const s = usePlanner();
  const stats = useMemo(() => {
    if (!s.userTouched) return ["Start here", "One number", "One SIP", "Your score", "Your cards"];
    return [
      `Net worth ${fmtINR(netWorth(s))}`,
      `${fmtINR(s.monthlyIncome)}/mo · ${s.goals.length} goal${s.goals.length === 1 ? "" : "s"}`,
      `SIPs ${fmtINR(totalMonthlySip(s))}/mo`,
      `Saving ${fmtINR(monthlySavings(s))}/mo`,
      `${s.cards.length} card${s.cards.length === 1 ? "" : "s"} tracked`,
    ];
  }, [s]);

  return (
    <Surface surface="ink" grain innerClassName="max-w-6xl mx-auto">
      <div className="max-w-2xl">
        <p className="type-eyebrow text-on-inkwell-soft">Five chapters · one calm plan</p>
        {/* Numeral-led heading — breaks the italic-phrase pattern. */}
        <h2 className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-surface-cream">
          <span className="figure-xl text-amber">05</span>
          <span className="type-h2">moves, in order.</span>
        </h2>
      </div>

      <ul className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {CHAPTERS.map((c, i) => {
          const Icon = ICONS[i] ?? Sparkles;
          return (
            <li key={c.tab}>
              <Link
                to="/plan"
                hash={`chapter-${i + 1}`}
                className="group block h-full rounded-2xl border border-inkwell-line bg-white/[0.04] p-5 transition-colors hover:border-amber/50"
              >
                <div className="tnum font-mono text-[10px] uppercase tracking-widest text-on-inkwell-soft">
                  0{i + 1} / 05
                </div>
                <Icon className="mt-3 h-6 w-6 text-amber" strokeWidth={1.25} aria-hidden />
                <div className="mt-3 type-h3 text-[19px] leading-snug text-surface-cream">
                  {c.title.split(".")[0]}.
                </div>
                <div className="mt-4 inline-flex max-w-full items-center gap-1.5 rounded-full border border-inkwell-line px-2 py-1 font-mono text-[10px] text-on-inkwell-soft">
                  <span className="h-1 w-1 shrink-0 rounded-full bg-amber" />
                  <span className="truncate">{stats[i]}</span>
                </div>
                <div className="mt-4 text-xs text-on-inkwell-soft transition-colors group-hover:text-amber">
                  Open chapter →
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </Surface>
  );
}
