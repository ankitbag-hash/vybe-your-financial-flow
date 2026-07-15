import { Link } from "@tanstack/react-router";
import { CALCULATORS } from "@/lib/marketing-content";

export function MarketingFooter() {
  return (
    <footer className="border-t border-ink/10 bg-cream-2/60">
      <div className="max-w-6xl mx-auto px-6 py-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 text-sm">
        <div>
          <div className="font-display text-xl text-sage">vybe<span className="text-terracotta">.</span></div>
          <p className="mt-3 text-ink-soft text-xs leading-relaxed max-w-xs">
            A calm, private personal finance planner for India. Encrypted on your device before it's stored.
          </p>
        </div>

        <div>
          <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft mb-3">Calculators</div>
          <ul className="space-y-1.5 text-ink">
            {CALCULATORS.map((c) => (
              <li key={c.to}>
                <Link to={c.to} className="hover:text-sage transition-colors">{c.t}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft mb-3">Learn</div>
          <ul className="space-y-1.5 text-ink">
            <li><Link to="/learn" className="hover:text-sage transition-colors">Money, Explained</Link></li>
            <li><Link to="/" hash="chapters" className="hover:text-sage transition-colors">The story</Link></li>
            <li><Link to="/about" hash="faq" className="hover:text-sage transition-colors">Money words (FAQ)</Link></li>
          </ul>

          <div className="mt-6 text-[10px] font-mono uppercase tracking-widest text-ink-soft mb-3">Product</div>
          <ul className="space-y-1.5 text-ink">
            <li><Link to="/" hash="chapters" className="hover:text-sage transition-colors">The five chapters</Link></li>
            <li><Link to="/vybe-score" className="hover:text-sage transition-colors">Vybe Score</Link></li>
            <li><Link to="/about" hash="privacy" className="hover:text-sage transition-colors">How your data stays yours</Link></li>
          </ul>

        </div>

        <div>
          <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft mb-3">Company</div>
          <ul className="space-y-1.5 text-ink">
            <li><Link to="/about" className="hover:text-sage transition-colors">About</Link></li>
            <li><Link to="/consultation" className="hover:text-sage transition-colors">Talk to the founder</Link></li>
            <li><Link to="/how-your-data-is-stored" className="hover:text-sage transition-colors">How your data is stored</Link></li>
            <li>
              <a href="mailto:contact@vybemoney.co.in" className="hover:text-sage transition-colors">
                contact@vybemoney.co.in
              </a>
            </li>
          </ul>
        </div>

      </div>

      <div className="border-t border-line/60 px-6 py-5 text-center text-[11px] text-ink-soft">
        © {new Date().getFullYear()} Vybe Money · encrypted on your device · not financial advice
      </div>
    </footer>
  );
}
