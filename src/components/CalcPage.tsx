import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { ShareResultButton } from "@/components/ShareResultButton";
import type { ShareCardInput } from "@/lib/share-card";
import { track } from "@/lib/analytics";
import { MarketingNav } from "@/components/MarketingNav";
import { MarketingFooter } from "@/components/MarketingFooter";
import { CALC_GUIDES } from "@/lib/calc-guides";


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
    track("calculator_visited", { path });
  }, []);
  const pathname = useRouterState({ select: (st) => st.location.pathname });
  const guide = CALC_GUIDES[pathname];
  return (
    <div className="min-h-screen bg-cream text-ink">
      <MarketingNav />

      <main id="main" className="px-4 sm:px-6 pt-10 pb-16 max-w-3xl mx-auto">
        <nav aria-label="Breadcrumb" className="text-xs text-ink-soft">
          <Link to="/" className="hover:text-sage">Home</Link>
          <span className="mx-1.5">/</span>
          <Link to="/calculators" className="hover:text-sage">Tools</Link>
        </nav>
        <div className="mt-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-sage">
          {eyebrow}
        </div>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl leading-[1.05] text-balance">
          {title}
        </h1>
        <p className="mt-5 text-base sm:text-lg text-ink-soft leading-relaxed max-w-2xl">{intro}</p>

        {interactive && (
          <section aria-label="Calculator" className="calculator-module mt-10 -mx-4 border-y border-line bg-cream-2/70 p-4 sm:mx-0 sm:rounded-[8px] sm:border sm:p-7 shadow-soft">
            <div className="mb-4 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
              <span>Try your numbers</span>
              <span className="text-sage">Updates live</span>
            </div>
            {interactive}
          </section>
        )}

        {interactive && guide ? <p className="mt-5 border-l-2 border-terracotta pl-4 text-sm text-ink-soft"><strong className="text-ink">What this means.</strong> {guide.takeaway}</p> : null}

        <div className="mt-8 flex flex-wrap gap-2">
          <Link
            to="/plan"
            hash={({ home: "chapter-1", plan: "chapter-2", invest: "chapter-3", insights: "chapter-4", more: "chapter-5", cards: "chapter-5" } as Record<string, string>)[plannerTab] ?? "chapter-1"}
            className="btn-primary"
          >
            {cta} →
          </Link>
          {share && <ShareResultButton calc={share.calc} card={share.card} />}
        </div>

        {insights && <div className="mt-8">{insights}</div>}

        {!interactive && guide && (
          <section className="mt-12 border-l-2 border-terracotta pl-5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
              Key takeaway
            </div>
            <p className="mt-2 font-display text-2xl leading-snug text-balance">{guide.takeaway}</p>
          </section>
        )}

        {guide && (
          <section className="mt-12" aria-labelledby="drivers-h">
            <h2 id="drivers-h" className="font-display text-2xl">What changes the result?</h2>
            <dl className="mt-5 divide-y divide-line border-y border-line">
              {guide.drivers.map((d) => (
                <div key={d.label} className="py-4 grid sm:grid-cols-[180px_1fr] gap-1 sm:gap-6">
                  <dt className="text-sm font-semibold">{d.label}</dt>
                  <dd className="text-sm text-ink-soft leading-relaxed">{d.effect}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <div className="mt-12 space-y-4 text-ink leading-relaxed">{children}</div>

        <section className="mt-12 rounded-2xl bg-cream-2 p-5 text-sm text-ink-soft leading-relaxed">
          <strong className="text-ink">Methodology & disclaimer.</strong> Projections use the
          assumptions shown above and standard formulas —{" "}
          <Link to="/methodology" className="underline hover:text-sage">see how we calculate</Link>.
          Returns are not guaranteed. Education only, not financial advice.
        </section>

        {/* Every calculator ends in the same place: the 60-second score. */}
        <aside className="mt-14 rounded-3xl bg-inkwell text-on-inkwell p-6 sm:p-8">
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-on-inkwell-soft">
            One number, before you go
          </div>
          <h2 className="mt-3 font-display text-2xl sm:text-3xl leading-snug">
            This tool answers one question. The Vybe Score answers the bigger one.
          </h2>
          <p className="mt-3 text-sm text-on-inkwell-soft leading-relaxed max-w-xl">
            Four questions, sixty seconds. No sign-up, no phone number.
          </p>
          <Link
            to="/vybe-score"
            onClick={() => track("score_funnel_click", { from: "calculator" })}
             className="mt-5 inline-flex min-h-11 items-center justify-center rounded-[10px] bg-jade text-inkwell font-semibold text-sm px-6 py-3.5"
          >
            Check my score →
          </Link>
        </aside>

        {related && related.length > 0 && (
          <nav className="mt-14" aria-label="Related tools">
            <h2 className="font-display text-2xl">Related tools</h2>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {related.map((r) => (
                <li key={r.to}>
                  <Link
                    to={r.to}
                    className="flex items-center justify-between py-3.5 text-sm font-medium hover:text-sage"
                  >
                    {r.label} <span aria-hidden>→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </main>

      <MarketingFooter />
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
