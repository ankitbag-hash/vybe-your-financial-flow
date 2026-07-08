import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export const SITE = "https://vybemoney.co.in";

export interface CalcPageProps {
  eyebrow: string;
  title: string;
  intro: string;
  plannerTab: "home" | "plan" | "invest" | "insights" | "more";
  cta: string;
  children: ReactNode;
  related?: { to: string; label: string }[];
}

/**
 * Shared layout for standalone calculator pages.
 * Content-rich, SEO-optimised, with a CTA into the main integrated planner
 * (which lives on the home page as a hash-navigated tab).
 */
export function CalcPage({
  eyebrow,
  title,
  intro,
  plannerTab,
  cta,
  children,
  related,
}: CalcPageProps) {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <header className="px-4 sm:px-6 pt-6 pb-2 max-w-4xl mx-auto flex items-center justify-between">
        <Link to="/" className="font-display text-2xl text-sage leading-none">
          vybe<span className="text-terracotta">.</span>
        </Link>
        <Link
          to="/"
          className="text-[11px] font-mono uppercase tracking-widest text-ink-soft hover:text-sage"
        >
          ← Home
        </Link>
      </header>

      <article className="px-4 sm:px-6 pt-8 pb-12 max-w-3xl mx-auto">
        <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
          {eyebrow}
        </div>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl leading-tight text-balance">
          {title}
        </h1>
        <p className="mt-5 text-lg text-ink-soft leading-relaxed">{intro}</p>

        <div className="mt-8">
          <Link
            to="/"
            hash={`tab=${plannerTab}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sage text-cream font-semibold text-sm hover:bg-sage/90 transition-colors"
          >
            {cta} →
          </Link>
        </div>

        <div className="mt-12 space-y-6 text-ink leading-relaxed">{children}</div>

        {related && related.length > 0 && (
          <nav className="mt-14 pt-8 border-t border-line" aria-label="Related tools">
            <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft mb-3">
              Related calculators
            </div>
            <ul className="grid sm:grid-cols-2 gap-2">
              {related.map((r) => (
                <li key={r.to}>
                  <Link
                    to={r.to}
                    className="block rounded-xl border border-line bg-cream-2 p-3 text-sm hover:border-sage/40"
                  >
                    {r.label} →
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </article>

      <footer className="border-t border-ink/10 px-6 py-8 text-center text-xs text-ink-soft">
        <Link to="/" className="hover:text-sage">← Back to Vybe Money home</Link>
        <div className="mt-2">© {new Date().getFullYear()} Vybe Money · not financial advice</div>
      </footer>
    </div>
  );
}

export function calcSchemas(opts: {
  path: string;
  name: string;
  description: string;
  breadcrumbLabel: string;
}) {
  const url = `${SITE}${opts.path}`;
  return [
    {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: opts.name,
        url,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        description: opts.description,
        offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
        isPartOf: { "@type": "WebSite", url: SITE, name: "Vybe Money" },
      }),
    },
    {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: opts.breadcrumbLabel, item: url },
        ],
      }),
    },
  ];
}
