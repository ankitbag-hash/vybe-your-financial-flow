import { Link } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { ShareResultButton } from "@/components/ShareResultButton";
import type { ShareCardInput } from "@/lib/share-card";
import { recordCalculatorVisit } from "@/hooks/use-badges";
import { track } from "@/lib/analytics";
import { CalcHeroChart } from "@/components/CalcHeroChart";


export const SITE = "https://vybemoney.co.in";

export interface CalcPageProps {
  eyebrow: string;
  title: string;
  intro: string;
  plannerTab: "home" | "plan" | "invest" | "insights" | "more";
  cta: string;
  children: ReactNode;
  related?: { to: string; label: string }[];
  /** Optional interactive block rendered above the editorial content. */
  interactive?: ReactNode;
  /** Optional deterministic insight cards. */
  insights?: ReactNode;
  /** Enables the "Share result" download button. */
  share?: { calc: string; card: ShareCardInput };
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
  interactive,
  insights,
  share,
}: CalcPageProps) {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const path = window.location.pathname;
    recordCalculatorVisit(path);
    track("calculator_visited", { path });
  }, []);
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

        <div className="mt-8 flex flex-wrap gap-2">
          <Link
            to="/"
            hash={`tab=${plannerTab}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sage text-cream font-semibold text-sm hover:bg-sage/90 transition-colors"
          >
            {cta} →
          </Link>
          {share && <ShareResultButton calc={share.calc} card={share.card} />}
        </div>

        <div className="mt-10">
          <CalcHeroChart accent={plannerTab === "invest" ? "terracotta" : plannerTab === "insights" ? "butter" : "sage"} />
        </div>

        {interactive && <div className="mt-10">{interactive}</div>}

        {insights && <div className="mt-8">{insights}</div>}

        <div className="mt-12 space-y-6 text-ink leading-relaxed">{children}</div>

        {/* Every calculator ends in the same place: the 60-second score. */}
        <aside className="mt-14 rounded-3xl bg-inkwell text-on-inkwell p-6 sm:p-8">
          <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-on-inkwell-soft">
            One number, before you go
          </div>
          <h2 className="mt-3 font-display text-2xl sm:text-3xl leading-snug">
            This tool answers one question. The Vybe Score answers the bigger one.
          </h2>
          <p className="mt-3 text-sm text-on-inkwell-soft leading-relaxed max-w-xl">
            Four questions, sixty seconds, and you'll know how healthy your money actually is —
            and how you compare to people your age. No sign-up, no phone number.
          </p>
          <Link
            to="/vybe-score"
            onClick={() => track("score_funnel_click", { from: "calculator" })}
            className="mt-5 inline-flex items-center justify-center rounded-full bg-jade text-inkwell font-semibold text-sm px-6 py-3.5"
          >
            Check my score →
          </Link>
        </aside>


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
  howTo?: { name: string; steps: { name: string; text: string }[] };
  faqs?: { q: string; a: string }[];
}) {
  const url = `${SITE}${opts.path}`;
  const scripts: Array<Record<string, unknown>> = [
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
  if (opts.howTo) {
    scripts.push({
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: opts.howTo.name,
        step: opts.howTo.steps.map((s, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: s.name,
          text: s.text,
        })),
      }),
    });
  }
  if (opts.faqs?.length) {
    scripts.push({
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: opts.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }),
    });
  }
  return scripts;
}

export const OG_IMAGE = `${SITE}/og.jpg`;

/** Standard og:image + twitter:image meta tags — spread into a route's meta array. */
export function ogImageMeta() {
  return [
    { property: "og:image", content: OG_IMAGE },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: "Vybe Money — personal finance planner for India" },
    { name: "twitter:image", content: OG_IMAGE },
  ];
}
