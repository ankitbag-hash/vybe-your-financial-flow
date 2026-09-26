import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { Download, Link2, Check, ArrowRight, Sparkles } from "lucide-react";
import { ageBandFor, debtFirstPlan, isDebtFirst, type QuizResult } from "@/lib/score-quiz";
import { encodeScoreCode } from "@/lib/score-code";
import { ScoreArc } from "@/components/score/ScoreQuiz";
import { Sparkline } from "@/components/score/Sparkline";
import { usePercentile } from "@/hooks/use-percentile";
import { useScoreHistory } from "@/hooks/use-score-history";
import { downloadScoreCard } from "@/lib/share-card";
import { track } from "@/lib/analytics";
import { BadgesRail } from "@/components/BadgesRail";
import { RealCheckCount } from "@/components/RealCheckCount";
import { DigestOptIn } from "@/components/DigestOptIn";

const SITE = "https://vybemoney.co.in";

function ordinal(n: number) {
  const v = n % 100;
  if (v >= 11 && v <= 13) return `${n}th`;
  return `${n}${["th", "st", "nd", "rd"][n % 10] ?? "th"}`;
}

/**
 * The number moment. One loud, dark surface in an otherwise quiet site —
 * and the only thing on this page built to be forwarded.
 *
 * Order matters: band in words → number → percentile → one strength, one fix →
 * share → come back on the 1st. On a return visit the DELTA leads, because a
 * number that moved is interesting and a number sitting still is not.
 */
export function ScoreReveal({
  result,
  age,
  ready,
  income,
}: {
  result: QuizResult;
  age: number;
  ready: boolean;
  income?: number;
}) {
  const reduce = useReducedMotion();
  const percentile = usePercentile(result.score, age, ready);
  const { history, record, delta, previousLabel } = useScoreHistory();
  // Generated after mount only — Math.random() at render would break hydration.
  const [code, setCode] = useState("");
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (ready && result.score > 0) record(result.score);
  }, [ready, result.score, record]);

  useEffect(() => {
    if (!ready || result.score <= 0) return;
    setCode(
      encodeScoreCode({
        score: result.score,
        ageBand: ageBandFor(age),
        percentile: percentile?.betterThan ?? 0,
      }),
    );
  }, [ready, result.score, age, percentile?.betterThan]);


  if (!ready || result.score <= 0) return null;

  const band = result.band;
  const shareUrl = code ? `${SITE}/s/${code}` : `${SITE}/vybe-score`;
  const percentileLine = percentile
    ? percentile.live
      ? `Better than ${percentile.betterThan}% of people your age who checked.`
      : `Around the ${ordinal(percentile.betterThan)} mark against our benchmark for your age.`
    : "";

  const debtFirst = isDebtFirst(result);
  const plan = debtFirst ? debtFirstPlan(result, income ?? 0) : null;

  const strengths = [...result.pillars].sort((a, b) => b.value - a.value).slice(0, 2);
  const opportunities = [...result.pillars].sort((a, b) => a.value - b.value).slice(0, 2);
  const nextMove = result.weakest.step;

  const cardInput = {
    score: result.score,
    bandLabel: band.label,
    bandId: band.id,
    insight: nextMove,
  };

  const hasDelta = delta !== null && delta !== 0 && !!previousLabel;

  const whatsapp = `https://wa.me/?text=${encodeURIComponent(
    hasDelta
      ? `My Vybe Score moved ${delta! > 0 ? "+" : ""}${delta} since ${previousLabel} — now ${result.score}, ${band.label}. What's yours? ${shareUrl}`
      : `My Vybe Score is ${result.score} — ${band.label}. ${percentileLine} What's yours? ${shareUrl}`,
  )}`;

  const revealItem = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.45, ease: "easeOut" as const },
  });

  return (
    <motion.section
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative overflow-hidden rounded-3xl bg-inkwell text-on-inkwell"
      aria-live="polite"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-70 pointer-events-none"
        style={{
          background: `radial-gradient(520px 320px at 50% 20%, color-mix(in oklch, var(${band.cssVar}) 22%, transparent), transparent 70%)`,
        }}
      />
      <div className="relative px-5 sm:px-10 py-10 sm:py-12">
        <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-on-inkwell-soft text-center">
          Your Vybe Score
        </div>

        {/* Return visit: the movement is the headline, not the number. */}
        {hasDelta ? (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
            className="mt-5 text-center"
          >
            <div
              className="num leading-none text-5xl sm:text-6xl"
              style={{ color: `var(${delta! > 0 ? "--jade" : "--clay"})` }}
            >
              {(delta ?? 0) > 0 ? "+" : ""}
              {delta}
            </div>
            <div className="mt-1 text-sm text-on-inkwell-soft">
              since {previousLabel}
              {history.streak > 1 ? ` · ${history.streak}-month streak` : ""}
            </div>
          </motion.div>
        ) : null}

        {/* 1 · the verdict, in words */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="mt-4 text-center"
        >
          <span
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.2em]"
            style={{
              color: `var(${band.cssVar})`,
              background: `color-mix(in oklch, var(${band.cssVar}) 14%, transparent)`,
            }}
          >
            {band.label}
          </span>
        </motion.div>

        {/* 2 · the number, in amber on ink */}
        <div className={`mt-4 text-on-inkwell ${hasDelta ? "opacity-95" : ""}`}>
          <ScoreArc score={result.score} colorVar={band.cssVar} size={hasDelta ? 200 : 260} />
        </div>

        <p className="mt-4 mx-auto max-w-md text-center font-display italic text-lg leading-snug text-on-inkwell/90">
          {band.blurb}
        </p>

        {/* Debt-first route out — nobody sees a low score with no way forward. */}
        {plan ? (
          <div className="mt-8 max-w-2xl mx-auto rounded-2xl border border-inkwell-line bg-inkwell-2 p-5 sm:p-6">
            <div className="text-[10px] font-mono uppercase tracking-widest text-amber">
              Your path starts here
            </div>
            <h3 className="mt-2 font-display text-2xl">{plan.headline}</h3>
            <p className="mt-2 text-sm text-on-inkwell-soft leading-relaxed">{plan.why}</p>
            <div className="mt-4 rounded-xl bg-inkwell p-4">
              <div className="text-[10px] font-mono uppercase tracking-widest text-jade">
                One thing, this month
              </div>
              <p className="mt-1.5 text-base leading-relaxed">{plan.firstStep}</p>
            </div>
            <p className="mt-3 text-sm text-on-inkwell-soft leading-relaxed">{plan.payoff}</p>
            <p className="mt-3 text-sm text-on-inkwell-soft leading-relaxed">{plan.nextWin}</p>
          </div>
        ) : null}

        <motion.div {...revealItem(0.45)} className="mx-auto mt-8 max-w-2xl border-t border-inkwell-line pt-8">
          <div className="text-[10px] font-mono uppercase tracking-widest text-on-inkwell-soft">Your score in 3 moves</div>
          <div className="mt-5 grid gap-7 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-2xl text-on-inkwell">What&apos;s working</h3>
              <div className="mt-4 space-y-4">
                {strengths.map((pillar) => (
                  <div key={pillar.id} className="border-l-2 border-jade pl-4">
                    <div className="text-sm font-medium text-on-inkwell">{pillar.label}</div>
                    <p className="mt-1 text-sm leading-relaxed text-on-inkwell-soft">{pillar.good}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-display text-2xl text-on-inkwell">What needs attention</h3>
              <div className="mt-4 space-y-4">
                {opportunities.map((pillar) => (
                  <div key={pillar.id} className="border-l-2 border-amber pl-4">
                    <div className="text-sm font-medium text-on-inkwell">{pillar.label}</div>
                    <p className="mt-1 text-sm leading-relaxed text-on-inkwell-soft">{pillar.step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-7 border-t border-inkwell-line pt-6">
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-amber">
              <Sparkles className="h-4 w-4" strokeWidth={1.5} /> Your next move
            </div>
            <p className="mt-3 font-display text-xl leading-snug text-on-inkwell sm:text-2xl">{nextMove}</p>
          </div>
        </motion.div>

        <motion.div {...revealItem(0.6)} className="mx-auto mt-8 max-w-2xl border-t border-inkwell-line pt-7 text-center">
          <div className="text-[10px] font-mono uppercase tracking-widest text-on-inkwell-soft">How you compare</div>
          {percentile ? (
            <p className="mt-2 font-display text-xl text-on-inkwell">
              {percentileLine}{" "}
              {!percentile.live && <span className="block mt-2 font-sans text-[11px] uppercase text-on-inkwell-soft">Modelled benchmark · not live user data</span>}
            </p>
          ) : null}
          {history.points.length > 1 ? (
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-[10px] font-mono uppercase tracking-widest text-on-inkwell-soft">
              <span>Your monthly trend</span><Sparkline points={history.points} />
              <Link to="/score-history" className="underline underline-offset-4 decoration-jade/60">See every check</Link>
            </div>
          ) : null}
        </motion.div>

        <motion.div {...revealItem(0.72)} className="mx-auto mt-8 max-w-2xl border-t border-inkwell-line pt-7">
          <div className="text-[10px] font-mono uppercase tracking-widest text-jade">What if…</div>
          <p className="mt-2 font-display text-xl text-on-inkwell">What would one small change do to your future?</p>
          <Link to="/what-if" className="mt-4 inline-flex items-center gap-2 text-sm text-on-inkwell underline decoration-jade/60 underline-offset-4">
            Try a change without touching your plan <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        {/* Share your Vybe */}
        <motion.div {...revealItem(0.84)} className="mt-8 max-w-md mx-auto grid gap-2">
          <div className="mb-2 text-center">
            <div className="font-display text-2xl text-on-inkwell">Share your Vybe</div>
            <p className="mt-1 text-sm text-on-inkwell-soft">Your score, band and one useful next move. Nothing private.</p>
          </div>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("score_shared", { channel: "whatsapp", band: result.band.id })}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-jade text-inkwell font-semibold text-sm px-6 py-4 active:scale-[0.98] transition-transform"
          >
             Share My Vybe →
          </a>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                try {
                  await downloadScoreCard(cardInput);
                  track("score_shared", { channel: "image", band: result.band.id });
                } finally {
                  setBusy(false);
                }
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-inkwell-line text-on-inkwell text-sm px-4 py-3.5 active:scale-[0.98] transition-transform"
            >
              <Download className="h-4 w-4" /> {busy ? "Preparing…" : "Download image"}
            </button>
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(shareUrl);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1800);
                  track("score_shared", { channel: "link", band: result.band.id });
                } catch {
                  /* ignore */
                }
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-inkwell-line text-on-inkwell text-sm px-4 py-3.5 active:scale-[0.98] transition-transform"
            >
              {copied ? <Check className="h-4 w-4 text-jade" /> : <Link2 className="h-4 w-4" />}
              {copied ? "Copied" : "Copy link"}
            </button>
          </div>
          <p className="mt-1 text-center text-[11px] font-mono uppercase tracking-wide text-on-inkwell-soft">
            The image never shows your pay or any rupee amount.
          </p>
        </motion.div>

        {/* 6 · come back on the 1st */}
        <div className="mt-8 max-w-2xl mx-auto rounded-2xl border border-inkwell-line bg-inkwell-2 p-5">
          <div className="text-[10px] font-mono uppercase tracking-widest text-on-inkwell-soft">
            Next step
          </div>
          <p className="mt-2 text-base leading-relaxed">
            Re-check on the 1st of next month. Three numbers, thirty seconds — and then you'll see
            which way this moved.
          </p>
          <div className="mt-4">
            <DigestOptIn onInk />
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link
            to="/plan"
            hash="chapter-1"
            className="inline-flex items-center gap-2 text-sm text-on-inkwell underline underline-offset-4 decoration-jade/60"
          >
            Go deeper — build the full plan →
          </Link>
        </div>

        <div className="mt-8 rounded-2xl bg-cream p-4 text-ink">
          <BadgesRail />
          <RealCheckCount className="mt-3 text-center" />
        </div>

        <p className="mt-6 text-center text-[10px] font-mono uppercase tracking-widest text-on-inkwell-soft">
          Education only · not financial advice
        </p>
      </div>
    </motion.section>
  );
}
