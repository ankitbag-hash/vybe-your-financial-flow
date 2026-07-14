import { createFileRoute, Link } from "@tanstack/react-router";
import { MarketingNav } from "@/components/MarketingNav";
import { MarketingFooter } from "@/components/MarketingFooter";

const SITE = "https://vybemoney.co.in";
const PATH = "/how-your-data-is-stored";
const DESC =
  "Your Vybe Money numbers are encrypted and stored only in your browser, on this device. No bank logins. No Account Aggregator. Nothing on a server to leak.";

// [OWNER TASK: replace [CHANGELOG_URL] once a public changelog exists.]
const CHANGELOG_URL = "[CHANGELOG_URL]";

export const Route = createFileRoute("/how-your-data-is-stored")({
  head: () => ({
    meta: [
      { title: "How your data is stored — Vybe Money" },
      { name: "description", content: DESC },
      { property: "og:title", content: "How your data is stored — Vybe Money" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "article" },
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
          >localStorage</a>, an isolated per-origin store no other website can read. When you sign in, an encrypted copy syncs to our backend so your plan follows you across devices — the payload is opaque bytes; we hold your email for your account, never your salary, savings or holdings.
          <div className="mt-3">
            <a href={CHANGELOG_URL} target="_blank" rel="noopener noreferrer" className="underline text-sage">
              See our changelog →
            </a>
          </div>
        </div>

        <div className="mt-10 text-sm text-ink-soft">
          Security disclosures: <a href="/.well-known/security.txt" className="underline text-sage">security.txt</a>.
          Questions? <Link to="/about" className="underline text-sage">About & FAQ</Link>.
        </div>
      </article>
      <MarketingFooter />
    </div>
  );
}
