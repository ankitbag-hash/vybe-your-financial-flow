import type { ReactNode } from "react";
import { MarketingNav } from "@/components/MarketingNav";
import { MarketingFooter } from "@/components/MarketingFooter";

// Shared layout for the Privacy, Terms and Contact pages (X1, 12 Dec 2026).
export function LegalPage({ kicker, title, updated, intro, children }: { kicker: string; title: string; updated?: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <MarketingNav />
      <article className="px-4 sm:px-6 pt-10 pb-16 max-w-3xl mx-auto">
        <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">{kicker}</div>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl leading-tight text-balance">{title}</h1>
        {updated ? <p className="mt-3 text-sm text-ink-soft">Last updated {updated}</p> : null}
        {intro ? <div className="mt-6 text-lg text-ink-soft leading-relaxed">{intro}</div> : null}
        <div className="legal mt-10 space-y-10 text-ink-soft leading-relaxed">{children}</div>
      </article>
      <MarketingFooter />
    </div>
  );
}

export function LegalSection({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="space-y-3">
      <h2 className="font-display text-2xl sm:text-3xl text-ink">{title}</h2>
      {children}
    </section>
  );
}

export const Ul = ({ children }: { children: ReactNode }) => <ul className="list-disc space-y-2 pl-5">{children}</ul>;
export const Mail = () => <a href="mailto:contact@vybemoney.co.in" className="underline text-sage">contact@vybemoney.co.in</a>;
