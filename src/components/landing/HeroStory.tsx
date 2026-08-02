import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { usePlanner, netWorth } from "@/planner/store";
import { computeVybeScore } from "@/planner/insights";
import { PressableLink } from "@/components/motion/PressableButton";
import { ScoreQuiz, DEFAULT_QUIZ } from "@/components/score/ScoreQuiz";
import { ScoreReveal } from "@/components/score/ScoreReveal";
import { computeQuizScore, type QuizInput } from "@/lib/score-quiz";
import { useDoor } from "@/hooks/use-door";
import { useScoreHistory } from "@/hooks/use-score-history";
import { track } from "@/lib/analytics";
import { Link } from "@tanstack/react-router";

function fmtINR(n: number): string {
  const abs = Math.abs(Math.round(n));
  if (abs >= 1_00_00_000) return `₹${(n / 1_00_00_000).toFixed(2)} Cr`;
  if (abs >= 1_00_000) return `₹${(n / 1_00_000).toFixed(2)} L`;
  return `₹${abs.toLocaleString("en-IN")}`;
}

function ParallaxBg() {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="absolute -top-28 -right-24 h-80 w-80 rounded-full blur-3xl"
        style={{ background: "color-mix(in oklch, var(--jade) 12%, transparent)" }}
      />
      <div
        className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full blur-3xl"
        style={{ background: "color-mix(in oklch, var(--terracotta) 10%, transparent)" }}
      />
    </div>
  );
}

const TRUST_LINE = "No sign-up. No bank login. And nobody from here will ever call you.";

/**
 * The front door. A plain question, four inputs, and a number — above the fold.
 */
export function HeroStory({ initialScore }: { initialScore?: number } = {}) {
  const planner = usePlanner();
  const { preset } = useDoor();
  const { delta, previousLabel } = useScoreHistory();

  const [input, setInput] = useState<QuizInput>(DEFAULT_QUIZ);
  const [touched, setTouched] = useState(false);

  // A door preset seeds sensible starting numbers, until the user types.
  useEffect(() => {
    if (!preset || touched) return;
    setInput((v) => ({ ...v, ...preset.defaults }));
  }, [preset, touched]);

  const result = useMemo(() => computeQuizScore(input), [input]);

  useEffect(() => {
    if (touched) track("score_computed", { band: result.band.id });
    // one ping per band change, not per keystroke
  }, [touched, result.band.id]);

  const hasSavedPlan = planner.userTouched;
  const returningScore = useMemo(
    () => (hasSavedPlan ? computeVybeScore(planner) : null),
    [hasSavedPlan, planner],
  );

  return (
    <section className="relative overflow-hidden">
      <ParallaxBg />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-14">
        {/* Returning user: resume, never re-onboard. */}
        {hasSavedPlan && returningScore ? (
          <div className="mb-10 rounded-3xl border border-line bg-cream-2/70 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">Welcome back</div>
              <div className="mt-1 font-display text-2xl">
                Your score is <span className="num text-3xl align-baseline">{returningScore.overall}</span>
                {delta !== null && delta !== 0 && previousLabel ? (
                  <span className={`ml-2 num text-lg ${delta > 0 ? "text-jade" : "text-amber"}`}>
                    {delta > 0 ? "+" : ""}
                    {delta} since {previousLabel}
                  </span>
                ) : null}
              </div>
              <div className="mt-1 text-sm text-ink-soft">Net worth {fmtINR(netWorth(planner))} · saved on this device.</div>
            </div>
            <PressableLink
              to="/plan"
              hash="chapter-1"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sage text-cream font-semibold text-sm"
            >
              Continue Chapter 1 →
            </PressableLink>
          </div>
        ) : null}

        <div className="text-[11px] font-mono uppercase tracking-widest text-jade">
          Free · 60 seconds · no sign-up · nobody will call you
        </div>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl leading-[1.03] text-balance max-w-2xl">
          How healthy is <span className="italic text-sage">your money?</span>
        </h1>
        <p className="mt-4 text-lg text-ink-soft leading-relaxed max-w-lg">
          Four questions. One honest number. {preset ? preset.tone : "Nothing to install, nothing to sign."}
        </p>

        {initialScore ? (
          <p className="mt-3 text-sm text-ink">
            Someone scored <span className="num text-lg">{initialScore}</span>. What's yours?
          </p>
        ) : null}

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="What we don't ask for">
          {["No phone number", "No bank login", "No sign-up", "Nobody will call you"].map((b) => (
            <li
              key={b}
              className="rounded-full border border-line bg-cream-2 px-3 py-1.5 text-[11px] font-mono uppercase tracking-wide text-ink-soft"
            >
              {b}
            </li>
          ))}
        </ul>

        <div className="mt-6 rounded-3xl border border-line bg-cream-2/50 p-5 sm:p-7">
          <div onPointerDownCapture={() => setTouched(true)} onKeyDownCapture={() => setTouched(true)}>
            <ScoreQuiz value={input} onChange={setInput} />
          </div>
          <p className="mt-5 text-[11px] font-mono uppercase tracking-wide text-ink-soft">
            {TRUST_LINE}{" "}
            <Link to="/why-we-wont-call" className="underline underline-offset-4">
              Why
            </Link>
          </p>
        </div>


        <div className="mt-6">
          <ScoreReveal result={result} age={input.age} ready={input.takeHome > 0} income={input.takeHome} />
        </div>

        <p className="mt-6 text-sm text-ink-soft italic font-display">
          Your money isn't a spreadsheet. It's a story.
        </p>
      </div>
    </section>
  );
}
