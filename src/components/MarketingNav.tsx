import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { AuthMenu } from "@/components/AuthMenu";
import { CALCULATORS } from "@/lib/marketing-content";

/**
 * Sticky top nav for the marketing surfaces (/, /story, /learn, /about,
 * and standalone calculator pages). The app shell (/app) uses its own
 * chrome so this component is deliberately marketing-only.
 */
export function MarketingNav() {
  const [open, setOpen] = useState(false);

  const links: { to: string; label: string }[] = [
    { to: "/app", label: "Open the app" },
    { to: "/vybe-score", label: "Vybe Score" },
    { to: "/learn", label: "Learn" },
    { to: "/story", label: "The story" },
    { to: "/about", label: "About" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur border-b border-line/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
        <Link to="/" className="font-display text-2xl text-sage leading-none shrink-0">
          vybe<span className="text-terracotta">.</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-5 text-sm text-ink-soft">
          <Link to="/app" className="hover:text-ink transition-colors">Open the app</Link>
          <Link to="/vybe-score" className="hover:text-ink transition-colors">Vybe Score</Link>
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
          <Link to="/learn" className="hover:text-ink transition-colors">Learn</Link>
          <Link to="/story" className="hover:text-ink transition-colors">The story</Link>
          <Link to="/about" className="hover:text-ink transition-colors">About</Link>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            to="/consultation"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-terracotta/10 border border-terracotta/30 text-terracotta text-[11px] font-mono uppercase tracking-widest px-3 py-1.5 hover:bg-terracotta/15 transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-terracotta animate-pulse" />
            Book · ₹199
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
        <div className="md:hidden border-t border-line bg-cream">
          <nav className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1 text-sm">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="px-3 py-2 rounded-lg text-ink hover:bg-cream-2 transition-colors"
              >
                {l.label}
              </Link>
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
                  className="block px-3 py-2 rounded-lg text-sm text-ink hover:bg-cream-2 transition-colors"
                >
                  {c.t}
                </Link>
              ))}
            </div>
            <Link
              to="/consultation"
              onClick={() => setOpen(false)}
              className="mt-2 mx-3 mb-1 text-center rounded-full bg-terracotta/10 border border-terracotta/30 text-terracotta text-xs font-semibold px-3 py-2"
            >
              Book · ₹199
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
