import { createFileRoute, Link } from "@tanstack/react-router";
import { MarketingNav } from "@/components/MarketingNav";
import { MarketingFooter } from "@/components/MarketingFooter";

const SITE = "https://vybemoney.co.in";
const PATH = "/how-your-data-is-stored";
const DESC =
  "Where Vybe Money keeps your plan: in your browser, and in your account only if you sign in. What AI questions send, and what we never ask for.";



export const Route = createFileRoute("/how-your-data-is-stored")({
  head: () => ({
    meta: [
      { title: "How your data is stored — Vybe Money" },
      { name: "description", content: DESC },
      { property: "og:title", content: "How your data is stored — Vybe Money" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: `${SITE}${PATH}` },
    ],
    links: [{ rel: "canonical", href: `${SITE}${PATH}` }],
  }),
  component: Page,
});

function Card({ label }: { label: string }) {
  return (
    <div className="rounded-2xl border border-line bg-cream-2 px-5 py-6 text-center">
      <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">{label}</div>
    </div>
  );
}

function Page() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <MarketingNav />
      <article className="px-4 sm:px-6 pt-10 pb-16 max-w-3xl mx-auto">
        <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">Privacy · Trust</div>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl leading-tight text-balance">
           Your plan stays private. <span className="italic text-terracotta">You control what leaves.</span>
        </h1>
        <p className="mt-6 text-lg text-ink-soft leading-relaxed">
          Your plan is saved in your browser. If you sign in, it is also saved to your account so it follows you across devices, kept private to your account. We do not ask for bank logins or connect to an Account Aggregator. AI questions are different: the text and numbers you choose to send go to an AI provider to generate an answer.
        </p>

        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          <Card label="Saved in your browser" />
          <Card label="No bank access" />
          <Card label="No Account Aggregator" />
        </div>

        <div className="mt-10 rounded-2xl bg-cream-2 border border-line p-6 text-sm text-ink-soft leading-relaxed">
          <div className="text-[10px] font-mono uppercase tracking-widest text-ink mb-2">The technical version</div>
          Your data is written to your browser's <a
            href="https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage"
            target="_blank" rel="noopener noreferrer"
            className="underline text-sage"
          >localStorage</a>, an isolated per-origin store no other website can read. When you sign in, your plan, a monthly snapshot of your key figures, your score history and your Ask conversations are also saved to our database (Lovable Cloud), where access rules let each account read only its own rows. It is not end-to-end encrypted, so the people who run the service can technically reach it; we look only to fix a problem you report or keep the service secure. AI questions (Coach, Ask, Rupi) send their text and any numbers you include to an AI provider to generate the answer.
        </div>

        <section className="mt-12">
          <h2 className="font-display text-3xl">Where we stand on the DPDP Act, 2023</h2>
          <p className="mt-4 text-ink-soft leading-relaxed">
            India's Digital Personal Data Protection Act and its Rules govern how personal data is
            collected and used. We would rather say plainly how we meet it than leave you to infer
            it.
          </p>
          <dl className="mt-6 grid gap-4 text-sm">
            <div>
              <dt className="font-semibold text-ink">What we collect</dt>
              <dd className="mt-1 text-ink-soft leading-relaxed">
                If you never sign in: nothing that identifies you. To answer, the card planner sends
                your spends, cards and eligibility answers (work type, income band, city, credit-score
                band) to our server, and an AI question or fare search sends what it needs; none of it
                is saved to a database. If you sign in: your email address (and name, with
                Google), your plan, monthly snapshots, score history and Ask conversations. If you
                check your Vybe Score: an anonymous score and age bracket, with no identifier
                attached to it. The full list is in the privacy policy.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Why we collect it</dt>
              <dd className="mt-1 text-ink-soft leading-relaxed">
                Your account data exists so your plan works across devices. The anonymous score
                exists so we can tell you how you compare with others your age. We do not use either
                for anything else.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Data minimisation</dt>
              <dd className="mt-1 text-ink-soft leading-relaxed">
                There is no phone number field. No PAN, no Aadhaar, no bank credential, no Account
                Aggregator consent, no address. The score needs four numbers; if you are not signed
                in, they stay in your browser.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Your consent, and taking it back</dt>
              <dd className="mt-1 text-ink-soft leading-relaxed">
                Signing in is the consent, and it is specific to running your account. Monthly
                emails are a separate opt-in you switch on yourself, with one-click unsubscribe and
                no sign-in required. "Delete everything saved to my account" on your account page
                removes all of it.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">No sale, no sharing, no calls</dt>
              <dd className="mt-1 text-ink-soft leading-relaxed">
                We do not sell data, do not share it with lenders or distributors, and nobody from
                Vybe will call you.{" "}
                <Link to="/why-we-wont-call" className="underline text-sage">
                  Why we won't call
                </Link>
                .
              </dd>
            </div>
          </dl>
        </section>

        <div className="mt-10 text-sm text-ink-soft">
          Security disclosures: <a href="/.well-known/security.txt" className="underline text-sage">security.txt</a>.
          Full details: <Link to="/privacy" className="underline text-sage">privacy policy</Link>. Questions? <Link to="/contact" className="underline text-sage">Contact</Link>.
        </div>
      </article>
      <MarketingFooter />
    </div>
  );
}
