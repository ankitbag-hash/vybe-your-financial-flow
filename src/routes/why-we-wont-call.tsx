import { createFileRoute, Link } from "@tanstack/react-router";
import { MarketingNav } from "@/components/MarketingNav";
import { MarketingFooter } from "@/components/MarketingFooter";

const SITE = "https://vybemoney.co.in";

export const Route = createFileRoute("/why-we-wont-call")({
  head: () => ({
    meta: [
      { title: "Why nobody from Vybe will ever call you" },
      {
        name: "description",
        content:
          "No sign-up, no bank login, no sales calls. What we ask for, what we never ask for, and why.",
      },
      { property: "og:title", content: "Why nobody from Vybe will ever call you" },
      {
        property: "og:description",
        content: "No sign-up, no bank login, no sales calls. Here's exactly what we do and don't collect.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE}/why-we-wont-call` }],
  }),
  component: WhyPage,
});

const POINTS: { q: string; a: string }[] = [
  {
    q: "We don't ask for your phone number.",
    a: "There is no phone field anywhere in the score flow. We couldn't call you if we wanted to.",
  },
  {
    q: "We never connect to your bank.",
    a: "No net-banking login, no Account Aggregator, no read access to any account. You type four numbers; that's the whole input.",
  },
  {
    q: "Your numbers stay on your device.",
    a: "The planner saves to your browser's local storage. If you sign in, it is also saved to your account so it follows you across devices. We never sell it, share it or use it to call you.",
  },
  {
    q: "We don't sell leads.",
    a: "There is nobody on the other side buying your details, because we don't collect details worth buying.",
  },
  {
    q: "The only call is one you book.",
    a: "The ₹199 founder consultation is the single place a conversation happens, and it only happens because you chose it and picked the slot.",
  },
];

function WhyPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <MarketingNav />
      <article className="max-w-2xl mx-auto px-4 sm:px-6 py-14">
        <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">Trust</div>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl leading-tight">
          Why nobody from here will <span className="italic text-sage">ever call you.</span>
        </h1>
        <p className="mt-5 text-lg text-ink-soft leading-relaxed">
          Most money websites in India ask for your number first and give you something second. That's the
          business model, and it's why a calculator turns into six missed calls. We built this the other way
          round.
        </p>

        <div className="mt-10 space-y-6">
          {POINTS.map((p) => (
            <div key={p.q} className="rounded-2xl border border-line bg-cream-2/60 p-6">
              <h2 className="font-display text-2xl">{p.q}</h2>
              <p className="mt-2 text-ink-soft leading-relaxed">{p.a}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-ink-soft leading-relaxed">
          If you want the technical detail — what's stored and where — that's written out
          in full on{" "}
          <Link to="/how-your-data-is-stored" className="text-sage underline underline-offset-4">
            how your data is stored
          </Link>
          .
        </p>

        <p className="mt-10 text-[10px] font-mono uppercase tracking-widest text-ink-soft">
          Education only · not financial advice
        </p>
      </article>
      <MarketingFooter />
    </div>
  );
}
