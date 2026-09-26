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
      className="overflow-hidden rounded-3xl border border-line bg-cream text-ink shadow-soft"
      aria-live="polite"
    >
      {/* The score moment — the one dark surface on the page. */}
      <div className="relative bg-inkwell text-on-inkwell">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background: `radial-gradient(520px 320px at 50% 30%, color-mix(in oklch, var(${band.cssVar}) 22%, transparent), transparent 70%)`,
          }}
        />
        <div className="relative px-5 py-10 sm:px-10 sm:py-12">
          <div className="text-center text-[11px] font-medium uppercase tracking-[0.22em] text-on-inkwell-soft">
            Your Vybe Score
          </div>

          {hasDelta ? (
            <motion.div {...revealItem(0.1)} className="mt-5 text-center">
              <div
                className="num text-5xl leading-none sm:text-6xl"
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

          <div className="mt-4 text-on-inkwell">
            <ScoreArc score={result.score} colorVar={band.cssVar} size={hasDelta ? 200 : 260} />
          </div>

          <motion.div {...revealItem(0.15)} className="mt-3 text-center">
            <span
              className="inline-flex items-center rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em]"
              style={{
                color: `var(${band.cssVar})`,
                background: `color-mix(in oklch, var(${band.cssVar}) 16%, transparent)`,
              }}
            >
              {band.label}
            </span>
          </motion.div>

          <p className="mx-auto mt-4 max-w-md text-center font-display text-xl leading-snug text-on-inkwell">
            {band.blurb}
          </p>
        </div>
      </div>

      <div className="px-5 py-10 sm:px-10">
        {plan ? (
          <div className="mx-auto mb-10 max-w-2xl rounded-2xl bg-cream-2 p-5 sm:p-6">
            <div className="eyebrow text-clay">Your path starts here</div>
            <h3 className="mt-2 font-display text-2xl">{plan.headline}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{plan.why}</p>
            <div className="mt-4 rounded-xl border border-line bg-cream p-4">
              <div className="eyebrow text-sage">One thing, this month</div>
              <p className="mt-1.5 text-base leading-relaxed">{plan.firstStep}</p>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">{plan.payoff}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">{plan.nextWin}</p>
          </div>
        ) : null}

        {/* Your score in 3 moves */}
        <motion.div {...revealItem(0.4)} className="mx-auto max-w-2xl">
          <div className="eyebrow text-ink-soft">Your score in 3 moves</div>
          <div className="mt-5 grid gap-8 sm:grid-cols-2">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sage">01 · What&apos;s working</div>
              <div className="mt-4 space-y-4">
                {strengths.map((pillar) => (
                  <div key={pillar.id} className="border-l-2 border-sage pl-4">
                    <div className="text-sm font-semibold">{pillar.label}</div>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{pillar.good}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-clay">02 · What needs attention</div>
              <div className="mt-4 space-y-4">
                {opportunities.map((pillar) => (
                  <div key={pillar.id} className="border-l-2 border-amber pl-4">
                    <div className="text-sm font-semibold">{pillar.label}</div>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{pillar.step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-8 rounded-2xl bg-sage-soft p-5 sm:p-6">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-sage">
              <Sparkles className="h-4 w-4" strokeWidth={1.5} /> 03 · Your next move
            </div>
            <p className="mt-3 font-display text-xl leading-snug sm:text-2xl">{nextMove}</p>
          </div>
        </motion.div>

        <motion.div {...revealItem(0.55)} className="mx-auto mt-10 max-w-2xl border-t border-line pt-8">
          <div className="eyebrow text-ink-soft">How you compare</div>
          {percentile ? (
            <>
              <p className="mt-2 font-display text-xl">{percentileLine}</p>
              {!percentile.live && (
                <span className="mt-2 inline-block rounded-full border border-line px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-ink-soft">
                  Modelled benchmark · not live user data
                </span>
              )}
            </>
          ) : null}
          {history.points.length > 1 ? (
            <div className="mt-5 flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-widest text-ink-soft">
              <span>Your monthly trend</span>
              <Sparkline points={history.points} />
              <Link to="/score-history" className="underline decoration-sage/50 underline-offset-4">See every check</Link>
            </div>
          ) : null}
        </motion.div>

        <motion.div {...revealItem(0.65)} className="mx-auto mt-10 max-w-2xl border-t border-line pt-8">
          <div className="eyebrow text-sage">What if…</div>
          <p className="mt-2 font-display text-xl">What would one small change do to your future?</p>
          <Link to="/what-if" className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-sage underline decoration-sage/40 underline-offset-4">
            Try a change without touching your plan <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        {/* Share your Vybe */}
        <motion.div {...revealItem(0.75)} className="mx-auto mt-10 max-w-2xl rounded-2xl border border-line bg-cream-2 p-5 sm:p-7">
          <div className="grid items-center gap-6 sm:grid-cols-[1fr_auto]">
            <div>
              <div className="font-display text-2xl">Share your Vybe</div>
              <p className="mt-1 text-sm text-ink-soft">Your score, band and one next move. Never your pay or any rupee amount.</p>
            </div>
            <div aria-hidden className="hidden w-40 rounded-xl border border-line bg-cream p-3 sm:block">
              <div className="font-display text-sm">vybe<span className="text-sage">.</span></div>
              <div className="num mt-1 text-3xl leading-none">{result.score}</div>
              <div className="mt-1 text-[9px] font-semibold uppercase tracking-widest" style={{ color: `var(${band.cssVar})` }}>{band.label}</div>
            </div>
          </div>
          <div className="mt-5 grid gap-2">
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("score_shared", { channel: "whatsapp", band: result.band.id })}
              className="btn-primary w-full justify-center py-4"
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
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-cream px-4 py-3.5 text-sm transition-transform active:scale-[0.98]"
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
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-cream px-4 py-3.5 text-sm transition-transform active:scale-[0.98]"
              >
                {copied ? <Check className="h-4 w-4 text-sage" /> : <Link2 className="h-4 w-4" />}
                {copied ? "Copied" : "Copy link"}
              </button>
            </div>
          </div>
        </motion.div>

        <div className="mx-auto mt-10 max-w-2xl border-t border-line pt-8">
          <div className="eyebrow text-ink-soft">Come back on the 1st</div>
          <p className="mt-2 text-base leading-relaxed">
            Re-check next month. Three numbers, thirty seconds — then see which way this moved.
          </p>
          <div className="mt-4">
            <DigestOptIn />
          </div>
          <Link
            to="/plan"
            hash="chapter-1"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-sage underline decoration-sage/40 underline-offset-4"
          >
            Go deeper — build the full plan <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mx-auto mt-10 max-w-2xl">
          <BadgesRail />
          <RealCheckCount className="mt-3 text-center" />
        </div>

        <p className="mt-8 text-center text-[11px] uppercase tracking-widest text-ink-soft">
          Education only · not financial advice
        </p>
      </div>
    </motion.section>
  );
}
