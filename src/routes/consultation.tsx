import { createFileRoute, Link } from "@tanstack/react-router";

const SITE = "https://vybemoney.co.in";
const RAZORPAY_URL = "https://razorpay.me/@vybemoney";
const CONTACT_EMAIL = "contact@vybemoney.co.in";

export const Route = createFileRoute("/consultation")({
  head: () => ({
    meta: [
      { title: "1:1 Money Consultation — ₹199 (limited offer) · Vybe Money" },
      {
        name: "description",
        content:
          "Book a 15-minute private money consultation with Vybe Money. SIP, tax, retirement, credit cards or portfolio — one focused conversation, ₹199 introductory price (regular ₹1,999).",
      },
      { property: "og:title", content: "1:1 Money Consultation — ₹199 · Vybe Money" },
      {
        property: "og:description",
        content: "15 minutes, one focused money conversation. Book for ₹199 (regular ₹1,999).",
      },
      { property: "og:type", content: "product" },
      { property: "og:url", content: `${SITE}/consultation` },
    ],
    links: [{ rel: "canonical", href: `${SITE}/consultation` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Personal finance consultation",
          provider: { "@type": "Organization", name: "Vybe Money", url: SITE },
          areaServed: "IN",
          offers: {
            "@type": "Offer",
            price: "199",
            priceCurrency: "INR",
            url: `${SITE}/consultation`,
            availability: "https://schema.org/InStock",
            priceValidUntil: "2026-12-31",
          },
        }),
      },
    ],
  }),
  component: ConsultationPage,
});

function ConsultationPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <header className="px-4 sm:px-6 pt-6 pb-2 max-w-4xl mx-auto flex items-center justify-between">
        <Link to="/" className="font-display text-2xl text-sage leading-none">
          vybe<span className="text-terracotta">.</span>
        </Link>
        <Link to="/" className="text-[11px] font-mono uppercase tracking-widest text-ink-soft hover:text-sage">
          ← Home
        </Link>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 pb-16">
        <div className="inline-flex items-center gap-2 rounded-full border border-terracotta/40 bg-terracotta/10 px-3 py-1 text-[11px] uppercase tracking-widest text-terracotta font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-terracotta animate-pulse" />
          Limited-period introductory offer
        </div>
        <h1 className="mt-5 font-display text-4xl sm:text-5xl leading-tight text-balance">
          15 minutes. One focused money conversation.
        </h1>
        <p className="mt-5 text-lg text-ink-soft leading-relaxed max-w-2xl">
          Bring one real question — a SIP restructure, tax regime choice, credit card confusion, a
          retirement gap, a rent-vs-buy call. Get a clear, private, unbiased opinion from someone
          who has spent years thinking about Indian personal finance.
        </p>

        <div className="mt-10 rounded-3xl border border-line bg-white p-8 shadow-[0_20px_60px_-30px_rgba(20,32,26,0.25)]">
          <div className="flex flex-wrap items-baseline gap-3">
            <div className="font-display text-5xl text-sage">₹199</div>
            <div className="text-ink-soft line-through text-lg font-mono">₹1,999</div>
            <div className="rounded-full bg-butter/60 text-ink text-[11px] font-semibold px-2.5 py-1 uppercase tracking-widest">
              Save 90%
            </div>
          </div>
          <div className="mt-2 text-xs font-mono text-ink-soft uppercase tracking-widest">
            15-minute private call · pay securely via Razorpay
          </div>

          <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-sm">
            {[
              "One clear question, one honest opinion",
              "Zero product sales, zero commissions",
              "Written summary sent after the call",
              "Reschedule free within 7 days",
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-sage mt-0.5">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={RAZORPAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sage text-cream font-semibold text-sm hover:bg-sage/90 transition-colors"
            >
              Pay ₹199 & book →
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=Consultation%20booking`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-ink/15 font-semibold text-sm hover:bg-cream-2 transition-colors"
            >
              Email {CONTACT_EMAIL}
            </a>
          </div>
          <div className="mt-4 text-[11px] text-ink-soft font-mono">
            After payment, forward the receipt to {CONTACT_EMAIL} with two preferred time slots.
            You'll get a Google Meet link within 24 hours.
          </div>
        </div>

        <section className="mt-12">
          <h2 className="font-display text-2xl">Who this is for</h2>
          <div className="mt-4 grid sm:grid-cols-3 gap-3 text-sm text-ink-soft">
            {[
              { t: "Career start", d: "First salary, first SIP, first tax return." },
              { t: "Mid-career", d: "Home loan vs SIP, tax regime, insurance gaps." },
              { t: "Near retirement", d: "Corpus check, withdrawal plan, safety net." },
            ].map((c) => (
              <div key={c.t} className="rounded-2xl border border-line bg-cream-2 p-4">
                <div className="font-semibold text-ink">{c.t}</div>
                <div className="mt-1">{c.d}</div>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-10 text-xs text-ink-soft">
          Vybe Money is a planning aid, not a SEBI-registered investment advisor. Consultations are
          educational and personalised opinions — not regulated investment advice.
        </p>
      </main>

      <footer className="border-t border-ink/10 px-6 py-8 text-center text-xs text-ink-soft">
        <Link to="/" className="hover:text-sage">← Back to Vybe Money</Link>
        <div className="mt-2">© {new Date().getFullYear()} Vybe Money · {CONTACT_EMAIL}</div>
      </footer>
    </div>
  );
}
