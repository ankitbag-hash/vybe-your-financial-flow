import { createFileRoute, Link } from "@tanstack/react-router";
import { MarketingNav } from "@/components/MarketingNav";
import { MarketingFooter } from "@/components/MarketingFooter";

const SITE = "https://vybemoney.co.in";
const PATH = "/how-your-data-is-stored";
const DESC =
  "Your Vybe Money numbers are encrypted and stored only in your browser, on this device. No bank logins. No Account Aggregator. Nothing on a server to leak.";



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
          Your numbers never leave <span className="italic text-terracotta">this device.</span>
        </h1>
        <p className="mt-6 text-lg text-ink-soft leading-relaxed">
          Everything you type into Vybe — income, expenses, goals — is encrypted and stored only in your browser, on this device. It is locked to your Google identity. We can see your email address so we can say hello. We can never see your numbers. There are no bank logins. We do not connect to any Account Aggregator. There is nothing on a server to leak.
        </p>

        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          <Card label="On-device encryption" />
          <Card label="No bank access" />
          <Card label="No Account Aggregator" />
        </div>

        <div className="mt-10 rounded-2xl bg-cream-2 border border-line p-6 text-sm text-ink-soft leading-relaxed">
          <div className="text-[10px] font-mono uppercase tracking-widest text-ink mb-2">The technical version</div>
          Your data is written to your browser's <a
            href="https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage"
            target="_blank" rel="noopener noreferrer"
            className="underline text-sage"
          >localStorage</a>, an isolated per-origin store no other website can read. When you sign in, an encrypted copy syncs to our backend so your plan follows you across devices — the payload is opaque bytes; we hold your email for your account, never your salary, savings or holdings. Vybe Coach is the one exception: when you choose to send a question, its text and any numbers you typed are sent to our AI provider to generate the answer.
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
                If you never sign in: nothing personal at all. If you sign in with Google: your
                email address and display name, plus an encrypted blob of your plan that we cannot
                read. If you check your Vybe Score: an anonymous score and age bracket, with no
                identifier attached to it.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Why we collect it</dt>
              <dd className="mt-1 text-ink-soft leading-relaxed">
                Your email exists so your account works across devices. The anonymous score exists
                so we can tell you how you compare with others your age. That is the whole purpose,
                and we do not use either for anything else.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Data minimisation</dt>
              <dd className="mt-1 text-ink-soft leading-relaxed">
                There is no phone number field. No PAN, no Aadhaar, no bank credential, no Account
                Aggregator consent, no address. We ask for four numbers to produce a score and we do
                not keep them.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Your consent, and taking it back</dt>
              <dd className="mt-1 text-ink-soft leading-relaxed">
                Signing in is the consent, and it is specific to running your account. Monthly
                emails are a separate opt-in you switch on yourself, with one-click unsubscribe and
                no sign-in required. Delete your account and the encrypted plan goes with it.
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
          Questions? <Link to="/about" className="underline text-sage">About & FAQ</Link>.
        </div>
      </article>
      <MarketingFooter />
    </div>
  );
}
