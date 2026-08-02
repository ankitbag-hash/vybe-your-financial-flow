import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageTransition } from "@/components/motion/PageTransition";
import { MarketingNav } from "@/components/MarketingNav";
import { MarketingFooter } from "@/components/MarketingFooter";
import { ScoreQuiz, ScoreArc, DEFAULT_QUIZ } from "@/components/score/ScoreQuiz";
import { computeQuizScore, type QuizInput } from "@/lib/score-quiz";
import { combineHousehold, decodePartnerCode, encodePartnerCode } from "@/lib/household";
import { canonical } from "@/lib/site";

export const Route = createFileRoute("/household")({
  head: () => ({
    meta: [
      { title: "Household Vybe Score — one number for two people" },
      {
        name: "description",
        content:
          "Money decisions are household decisions. Combine two people into one Vybe Score without either of you sharing a bank account or a salary slip.",
      },
      { property: "og:title", content: "Household Vybe Score — one number for two people" },
      {
        property: "og:description",
        content: "Combine two people into one honest household money score. No sign-up, no bank login.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonical("/household") }],
  }),
  component: HouseholdPage,
});

function HouseholdPage() {
  const [mine, setMine] = useState<QuizInput>(DEFAULT_QUIZ);
  const [codeIn, setCodeIn] = useState("");
  const [copied, setCopied] = useState(false);

  const partner = decodePartnerCode(codeIn);
  const myCode = encodePartnerCode(mine);
  const combined = partner ? combineHousehold(mine, partner) : null;
  const solo = computeQuizScore(mine);
  const joint = combined ? computeQuizScore(combined) : null;
  const shown = joint ?? solo;

  return (
    <PageTransition>
      <MarketingNav />
      <main className="mx-auto max-w-3xl px-5 py-12">
        <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-ink-soft">
          Household score
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl leading-tight">
          Most money decisions in India are made by two people.
        </h1>
        <p className="mt-4 text-ink-soft leading-relaxed max-w-xl">
          So a solo score only ever tells half the story. Fill in your side. Send your partner the
          link, let them fill in theirs, and paste the short code they get back. Nothing is stored
          and nothing is sent anywhere — the code holds rounded figures only, no names, no accounts.
        </p>

        <section className="mt-10 rounded-3xl border border-line bg-cream-2/60 p-5 sm:p-7">
          <h2 className="font-display text-2xl">Your side</h2>
          <div className="mt-5">
            <ScoreQuiz value={mine} onChange={setMine} />
          </div>

          <div className="mt-6 rounded-2xl border border-line bg-cream p-4">
            <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">
              Your code — send this to your partner
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <code className="num text-xl tracking-[0.2em]">{myCode}</code>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(myCode);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1600);
                  } catch {
                    /* ignore */
                  }
                }}
                className="rounded-full border border-line px-4 py-2 text-sm text-ink hover:bg-cream-2"
              >
                {copied ? "Copied" : "Copy code"}
              </button>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `Let's check our household money score together — takes a minute, no sign-up: ${canonical("/household")}`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-sage px-4 py-2 text-sm font-semibold text-cream"
              >
                Invite on WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-3xl border border-line bg-cream-2/60 p-5 sm:p-7">
          <h2 className="font-display text-2xl">Their side</h2>
          <p className="mt-2 text-sm text-ink-soft">
            Paste the code your partner sends back. If they'd rather not share the detail, that's
            fine — the code is all you need, and their raw numbers stay on their phone.
          </p>
          <input
            value={codeIn}
            onChange={(e) => setCodeIn(e.target.value)}
            placeholder="e.g. 30001000080000"
            aria-label="Partner code"
            className="mt-4 w-full rounded-xl border border-line bg-cream px-4 py-3 num tracking-[0.15em] focus:outline-none focus:ring-2 focus:ring-sage/40"
          />
          {codeIn && !partner ? (
            <p className="mt-2 text-sm text-clay">
              That code doesn't look complete yet — it should be 14 characters.
            </p>
          ) : null}
        </section>

        <section className="mt-8 rounded-3xl bg-inkwell text-on-inkwell p-6 sm:p-10 text-center">
          <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-on-inkwell-soft">
            {joint ? "Your household score" : "Just you, so far"}
          </div>
          <div className="mt-4">
            <ScoreArc score={shown.score} colorVar={shown.band.cssVar} size={220} />
          </div>
          <div
            className="mt-2 text-sm font-mono uppercase tracking-[0.2em]"
            style={{ color: `var(${shown.band.cssVar})` }}
          >
            {shown.band.label}
          </div>
          <p className="mt-4 mx-auto max-w-md font-display italic text-lg text-on-inkwell/90">
            {shown.band.blurb}
          </p>
          {joint ? (
            <p className="mt-5 text-sm text-on-inkwell-soft max-w-lg mx-auto leading-relaxed">
              Combined, the household keeps{" "}
              {Math.round(joint.savingsRate * 100)}% of what comes in and sends{" "}
              {Math.round(joint.emiRate * 100)}% back out as loan repayments. On your own, that was{" "}
              {Math.round(solo.savingsRate * 100)}% and {Math.round(solo.emiRate * 100)}%. One of you
              is likely carrying more of the load than the conversation admits — this is the number
              worth having that conversation over.
            </p>
          ) : (
            <p className="mt-5 text-sm text-on-inkwell-soft">
              Add a partner code above to see the household picture.
            </p>
          )}
          <div className="mt-6">
            <Link
              to="/vybe-score"
              className="text-sm underline underline-offset-4 decoration-jade/60"
            >
              Or check just your own score →
            </Link>
          </div>
          <p className="mt-6 text-[10px] font-mono uppercase tracking-widest text-on-inkwell-soft">
            Education only · not financial advice
          </p>
        </section>
      </main>
      <MarketingFooter />
    </PageTransition>
  );
}
