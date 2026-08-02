import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { Download, Link2, Check } from "lucide-react";
import { ageBandFor, type QuizResult } from "@/lib/score-quiz";
import { encodeScoreCode } from "@/lib/score-code";
import { ScoreArc } from "@/components/score/ScoreQuiz";
import { usePercentile } from "@/hooks/use-percentile";
import { useScoreHistory } from "@/hooks/use-score-history";
import { downloadScoreCard } from "@/lib/share-card";
import { track } from "@/lib/analytics";
import { BadgesRail } from "@/components/BadgesRail";

const SITE = "https://vybemoney.co.in";

function ordinal(n: number) {
  const v = n % 100;
  if (v >= 11 && v <= 13) return `${n}th`;
  return `${n}${["th", "st", "nd", "rd"][n % 10] ?? "th"}`;
}


function Sparkline({ points }: { points: { t: number; s: number }[] }) {
  if (points.length < 2) return null;
  const w = 120;
  const h = 32;
  const min = Math.min(...points.map((p) => p.s)) - 4;
  const max = Math.max(...points.map((p) => p.s)) + 4;
  const d = points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * w;
      const y = h - ((p.s - min) / Math.max(1, max - min)) * h;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-[120px] h-8" aria-hidden>
      <path d={d} fill="none" stroke="var(--jade)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * The number moment. One loud, dark surface in an otherwise quiet site —
 * and the only thing on this page built to be forwarded.
 */
export function ScoreReveal({
  result,
  age,
  ready,
}: {
  result: QuizResult;
  age: number;
  ready: boolean;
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

  const cardInput = {
    score: result.score,
    bandLabel: band.label,
    bandId: band.id,
    percentileLine,
    strongest: result.strongest.label,
    weakest: result.weakest.label,
  };

  const whatsapp = `https://wa.me/?text=${encodeURIComponent(
    `My Vybe Score is ${result.score} — ${band.label}. ${percentileLine} What's yours? ${shareUrl}`,
  )}`;

  return (
    <motion.section
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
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

        {/* 1 · the verdict, in words */}
        <div className="mt-4 text-center">
          <span
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.2em]"
            style={{
              color: `var(${band.cssVar})`,
              background: `color-mix(in oklch, var(${band.cssVar}) 14%, transparent)`,
            }}
          >
            {band.label}
          </span>
        </div>

        {/* 2 · the number */}
        <div className="mt-4 text-on-inkwell">
          <ScoreArc score={result.score} colorVar={band.cssVar} size={240} />
        </div>

        {delta !== null && delta !== 0 && previousLabel ? (
          <div
            className="mt-2 text-center num text-lg"
            style={{ color: `var(${delta > 0 ? "--jade" : "--amber"})` }}
          >
            {delta > 0 ? "+" : ""}
            {delta} since {previousLabel}
          </div>
        ) : null}

        <p className="mt-4 mx-auto max-w-md text-center font-display italic text-lg leading-snug text-on-inkwell/90">
          {band.blurb}
        </p>


        {percentile ? (
          <p className="mt-3 text-center text-sm text-on-inkwell-soft">
            {percentileLine}{" "}
            {!percentile.live && (
              <span className="text-[11px] font-mono uppercase tracking-wide opacity-70">
                · modelled benchmark, not live data
              </span>
            )}
          </p>
        ) : null}

        {history.points.length > 1 ? (
          <div className="mt-5 flex items-center justify-center gap-3 text-[10px] font-mono uppercase tracking-widest text-on-inkwell-soft">
            <span>Your score over time</span>
            <Sparkline points={history.points} />
            {history.streak > 1 ? <span>{history.streak}-month streak</span> : null}
          </div>
        ) : null}

        {/* One strength, one thing to fix. Not a list of seven. */}
        <div className="mt-8 grid gap-3 sm:grid-cols-2 max-w-2xl mx-auto">
          <div className="rounded-2xl border border-inkwell-line bg-inkwell-2 p-5">
            <div className="text-[10px] font-mono uppercase tracking-widest text-jade">Strongest</div>
            <div className="mt-2 font-display text-xl">{result.strongest.label}</div>
            <p className="mt-1 text-sm text-on-inkwell-soft leading-relaxed">{result.strongest.good}</p>
          </div>
          <div className="rounded-2xl border border-inkwell-line bg-inkwell-2 p-5">
            <div className="text-[10px] font-mono uppercase tracking-widest text-amber">Do this one thing</div>
            <div className="mt-2 font-display text-xl">{result.weakest.label}</div>
            <p className="mt-1 text-sm text-on-inkwell-soft leading-relaxed">{result.weakest.step}</p>
          </div>
        </div>

        {/* Share */}
        <div className="mt-8 max-w-md mx-auto grid gap-2">
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("score_shared", { channel: "whatsapp", band: result.band.id })}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-jade text-inkwell font-semibold text-sm px-6 py-4 active:scale-[0.98] transition-transform"
          >
            Share on WhatsApp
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
        </div>

        <div className="mt-8 text-center">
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
        </div>

        <p className="mt-6 text-center text-[10px] font-mono uppercase tracking-widest text-on-inkwell-soft">
          Education only · not financial advice
        </p>
      </div>
    </motion.section>
  );
}
