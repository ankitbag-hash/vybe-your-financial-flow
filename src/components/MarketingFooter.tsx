import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

const COLS = [
  { t: "Plan", l: [["Planner", "/plan"], ["Budget", "/budget-planner"], ["SIP", "/sip-calculator"], ["Retirement", "/retirement-calculator"], ["FIRE", "/fire-calculator"], ["Tax", "/tax-planner"]] },
  { t: "Track & decide", l: [["Net worth", "/net-worth-calculator"], ["Portfolio", "/investment-tracker"], ["What-if", "/what-if"], ["Decide", "/decide"], ["Money coach", "/coach"], ["Cards", "/credit-cards"]] },
  { t: "Learn", l: [["Money, explained", "/learn"], ["Playbooks", "/playbooks"], ["Score history", "/score-history"], ["Methodology", "/methodology"]] },
  { t: "Company", l: [["About", "/about"], ["₹199 consultation", "/consultation"], ["Why we won't call", "/why-we-wont-call"], ["How your data is stored", "/how-your-data-is-stored"], ["Privacy", "/privacy"], ["Terms", "/terms"], ["Contact", "/contact"]] },
] as const;

export function MarketingFooter() {
  return (
    <footer className="bg-surface-ink text-on-inkwell">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="flex flex-col justify-between gap-8 border-b border-inkwell-line pb-12 md:flex-row md:items-end">
          <h2 className="max-w-xl font-display text-4xl leading-tight text-surface-cream sm:text-5xl">Your financial health. <span className="italic text-jade">One number.</span></h2>
          <Link to="/" hash="score" className="inline-flex min-h-11 items-center gap-2 self-start rounded-[10px] bg-surface-cream px-6 py-3 text-sm font-semibold text-ink-body md:self-auto">Check my Vybe Score <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid gap-10 pt-12 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <div className="font-display text-2xl text-surface-cream">vybe<span className="text-amber">.</span></div>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-on-inkwell-soft">A calm, private money health check and planner for India.</p>
            <a href="mailto:contact@vybemoney.co.in" className="mt-4 inline-block text-xs text-on-inkwell-soft underline underline-offset-4 hover:text-surface-cream">contact@vybemoney.co.in</a>
          </div>
          {COLS.map((c) => (
            <div key={c.t}>
              <p className="mb-3 text-xs font-semibold uppercase text-on-inkwell-soft">{c.t}</p>
              <ul className="space-y-2 text-sm">
                {c.l.map(([label, to]) => <li key={to}><Link to={to} className="text-surface-cream/85 hover:text-jade">{label}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-inkwell-line px-6 py-5 text-center text-xs text-on-inkwell-soft">
        <p className="mb-2">VybeMoney is in beta. Features and numbers may change.</p>
        © {new Date().getFullYear()} Vybe Money · Education only · not investment advice
      </div>
    </footer>
  );
}
