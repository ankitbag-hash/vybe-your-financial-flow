import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { AuthMenu } from "@/components/AuthMenu";
import { CALCULATORS } from "@/lib/marketing-content";
import { PlainToggle } from "@/components/PlainToggle";

/**
 * Sticky top nav for the marketing surfaces. Tools are grouped by intent
 * (Plan / Decide / Track / Learn) so nothing built stays unreachable.
 */

const TOOL_GROUPS: { group: string; items: { to: string; label: string; sub: string }[] }[] = [
  {
    group: "Plan",
    items: [
      { to: "/plan", label: "Five-chapter planner", sub: "Your whole picture" },
      { to: "/playbooks", label: "Playbooks", sub: "Step-by-step guides" },
    ],
  },
  {
    group: "Decide",
    items: [
      { to: "/decide", label: "Decision engine", sub: "Sell or hold, buy or rent" },
      { to: "/what-if", label: "What-if simulator", sub: "Change one thing, see the rest" },
      { to: "/coach", label: "Money coach", sub: "Ask a plain question" },
    ],
  },
  {
    group: "Track",
    items: [
      { to: "/credit-cards", label: "Card rewards", sub: "What your spends earn" },
      { to: "/life-os", label: "Life OS", sub: "Documents and renewals" },
      { to: "/score-history", label: "Score history", sub: "How yours has moved" },
      { to: "/household", label: "Household score", sub: "Combine two people" },
    ],
  },
  {
    group: "Learn",
    items: [
      { to: "/learn", label: "Money, explained", sub: "Short lessons" },
      { to: "/methodology", label: "How the score works", sub: "Every benchmark, every weight" },
      { to: "/about", label: "About & FAQ", sub: "Who this is for" },
    ],
  },
];

export function MarketingNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur border-b border-line/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
        <Link to="/" className="font-display text-2xl text-sage leading-none shrink-0">
          vybe<span className="text-terracotta">.</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-5 text-sm text-ink-soft">
          <Link to="/vybe-score" className="hover:text-ink transition-colors">Vybe Score</Link>
          <Link to="/plan" className="hover:text-ink transition-colors">Planner</Link>

          <details className="relative group">
            <summary className="list-none cursor-pointer hover:text-ink transition-colors select-none">
              Tools ▾
            </summary>
            <div className="absolute right-0 mt-2 w-[30rem] grid grid-cols-2 gap-1 rounded-2xl border border-line bg-cream shadow-lg p-3 z-50">
              {TOOL_GROUPS.map((g) => (
                <div key={g.group}>
                  <div className="px-3 pt-2 pb-1 text-[10px] font-mono uppercase tracking-widest text-ink-soft">
                    {g.group}
                  </div>
                  {g.items.map((i) => (
                    <Link
                      key={i.to}
                      to={i.to}
                      className="block px-3 py-2 rounded-lg hover:bg-cream-2 transition-colors"
                    >
                      <span className="block text-sm text-ink">{i.label}</span>
                      <span className="block text-[11px] text-ink-soft">{i.sub}</span>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </details>

          <details className="relative group">
            <summary className="list-none cursor-pointer hover:text-ink transition-colors select-none">
              Calculators ▾
            </summary>
            <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-line bg-cream shadow-lg p-2 z-50">
              {CALCULATORS.map((c) => (
                <Link
                  key={c.to}
                  to={c.to}
                  className="block px-3 py-2 rounded-lg text-sm text-ink hover:bg-cream-2 transition-colors"
                >
                  {c.t}
                </Link>
              ))}
            </div>
          </details>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <PlainToggle />
          <Link
            to="/consultation"
            className="hidden sm:inline-flex items-center text-sm text-ink-soft hover:text-ink transition-colors"
          >
            Talk to the founder
          </Link>
          <AuthMenu />

          <button
            type="button"
            aria-label="Toggle navigation"
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-line text-ink"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-line bg-cream max-h-[80vh] overflow-y-auto">
          <nav className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1 text-sm">
            <Link to="/vybe-score" onClick={() => setOpen(false)} className="px-3 py-2.5 rounded-lg text-ink hover:bg-cream-2">
              Vybe Score
            </Link>
            <Link to="/plan" onClick={() => setOpen(false)} className="px-3 py-2.5 rounded-lg text-ink hover:bg-cream-2">
              Planner
            </Link>

            {TOOL_GROUPS.map((g) => (
              <div key={g.group} className="mt-1 border-t border-line/70 pt-2">
                <div className="px-3 pb-1 text-[10px] font-mono uppercase tracking-widest text-ink-soft">
                  {g.group}
                </div>
                {g.items.map((i) => (
                  <Link
                    key={i.to}
                    to={i.to}
                    onClick={() => setOpen(false)}
                    className="block px-3 py-2.5 rounded-lg text-sm text-ink hover:bg-cream-2 transition-colors"
                  >
                    {i.label}
                  </Link>
                ))}
              </div>
            ))}

            <div className="mt-1 border-t border-line/70 pt-2">
              <div className="px-3 pb-1 text-[10px] font-mono uppercase tracking-widest text-ink-soft">
                Calculators
              </div>
              {CALCULATORS.map((c) => (
                <Link
                  key={c.to}
                  to={c.to}
                  onClick={() => setOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-sm text-ink hover:bg-cream-2 transition-colors"
                >
                  {c.t}
                </Link>
              ))}
            </div>

            <Link
              to="/consultation"
              onClick={() => setOpen(false)}
              className="mt-2 px-3 py-2.5 text-sm text-ink-soft hover:text-ink"
            >
              Talk to the founder
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
