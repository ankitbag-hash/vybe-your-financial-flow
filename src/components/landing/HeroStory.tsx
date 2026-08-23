import { useEffect, useMemo, useState } from "react";
import { usePlanner, netWorth } from "@/planner/store";
import { computeVybeScore } from "@/planner/insights";
import { ScoreQuiz, DEFAULT_QUIZ } from "@/components/score/ScoreQuiz";
import { ScoreReveal } from "@/components/score/ScoreReveal";
import { computeQuizScore, type QuizInput } from "@/lib/score-quiz";
import { useDoor } from "@/hooks/use-door";
import { useScoreHistory } from "@/hooks/use-score-history";
import { track } from "@/lib/analytics";
import { Link } from "@tanstack/react-router";
import { ShieldCheck, PhoneOff, Timer } from "lucide-react";

function fmtINR(n: number): string {
  const abs = Math.abs(Math.round(n));
  if (abs >= 1_00_00_000) return `₹${(n / 1_00_00_000).toFixed(2)} Cr`;
  if (abs >= 1_00_000) return `₹${(n / 1_00_000).toFixed(2)} L`;
  return `₹${abs.toLocaleString("en-IN")}`;
}

const TRUST_LINE = "No sign-up. No bank login. And nobody from here will ever call you.";

/**
 * The front door. A plain question, four inputs, and a number — above the
 * fold. Nothing in the first screen fades in: the H1 and the quiz are painted
 * immediately so LCP never waits on JavaScript.
 */
export function HeroStory({ initialScore }: { initialScore?: number } = {}) {
  const planner = usePlanner();
  const { preset } = useDoor();
  const { delta, previousLabel } = useScoreHistory();

  const [input, setInput] = useState<QuizInput>(DEFAULT_QUIZ);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (!preset || touched) return;
    setInput((v) => ({ ...v, ...preset.defaults }));
  }, [preset, touched]);

  const result = useMemo(() => computeQuizScore(input), [input]);

  useEffect(() => {
    if (touched) track("score_computed", { band: result.band.id });
  }, [touched, result.band.id]);

  const hasSavedPlan = planner.userTouched;
  // The saved planner score is the real one; the quiz below is a quick
  // estimate. They are labelled so the two numbers can never be confused.
  const savedScore = useMemo(
    () => (hasSavedPlan ? Math.round(computeVybeScore(planner).overall) : null),
    [hasSavedPlan, planner],
  );

  return (
    <>
      {/* Returning user: a slim ribbon, never a card that eats the fold. */}
      {hasSavedPlan && savedScore !== null ? (
        <div className="surface-ink">
          <div className="mx-auto flex min-h-[48px] max-w-5xl flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2.5 sm:px-6">
            <span className="font-mono text-[10px] uppercase tracking-widest text-on-inkwell-soft">
              Welcome back
            </span>
            <span className="type-body text-surface-cream">
              Your full plan score{" "}
              <span className="tnum font-display text-xl text-amber">{savedScore}</span>
              {delta !== null && delta !== 0 && previousLabel ? (
                <span className="tnum ml-1.5 text-sm text-on-inkwell-soft">
                  {delta > 0 ? "+" : ""}
                  {Math.round(delta)} since {previousLabel}
                </span>
              ) : null}
            </span>
            <Link
              to="/plan"
              hash="chapter-1"
              className="ml-auto shrink-0 text-sm font-semibold text-amber underline-offset-4 hover:underline"
            >
              Resume →
            </Link>
          </div>
        </div>
      ) : null}

      <section className="relative isolate overflow-hidden inkwell-stage grain">
        <div aria-hidden className="pointer-events-none absolute -right-20 top-24 h-72 w-72 rounded-full border border-jade/25 sm:h-[28rem] sm:w-[28rem] animate-breathe-ring" />
        <div aria-hidden className="pointer-events-none absolute right-1 top-44 h-52 w-52 rounded-full border border-amber/20 sm:right-28 sm:h-80 sm:w-80 animate-breathe-ring" />
        <div aria-hidden className="editorial-rule absolute left-0 top-[44%] h-px w-40 opacity-60 animate-drift-line" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-14 sm:pb-20">
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(32rem,1.12fr)] lg:gap-14">
            <div className="lg:sticky lg:top-28">
              <p className="type-eyebrow text-jade">Free · 60 seconds · no sign-up</p>

              <h1 className="mt-4 max-w-2xl text-balance font-display text-[3.25rem] leading-[0.92] text-on-inkwell sm:text-7xl lg:text-[6.6rem]">
                How healthy is <span className="italic text-amber">your money?</span>
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-on-inkwell-soft sm:text-lg">
                Four ordinary numbers become one honest view of where you stand—and what to do next.
              </p>

          {/* One line, with icons — not a paragraph. */}
          <ul className="mt-6 grid gap-2 border-l border-inkwell-line pl-4">
            {[
              { icon: Timer, t: "Four questions" },
              { icon: ShieldCheck, t: "No bank login" },
              { icon: PhoneOff, t: "Nobody will call you" },
            ].map(({ icon: Icon, t }) => (
              <li key={t} className="flex items-center gap-2 text-sm text-on-inkwell-soft">
                <Icon className="h-4 w-4 shrink-0 text-jade" strokeWidth={1.5} aria-hidden />
                {t}
              </li>
            ))}
          </ul>

          {initialScore ? (
            <p className="mt-5 type-body text-on-inkwell">
              Someone scored{" "}
              <span className="tnum font-display text-lg">{Math.round(initialScore)}</span>. What&apos;s
              yours?
            </p>
          ) : null}

            </div>

            <div className="relative rounded-3xl border border-inkwell-line bg-inkwell-2/90 p-5 shadow-2xl sm:p-8">
              <div aria-hidden className="absolute right-5 top-5 font-display text-7xl text-amber/10">01</div>
            <p className="relative mb-5 type-eyebrow text-on-inkwell-soft">
              Quick estimate {savedScore !== null ? "· separate from your saved plan" : ""}
            </p>
            <div
              onPointerDownCapture={() => setTouched(true)}
              onKeyDownCapture={() => setTouched(true)}
            >
              <ScoreQuiz value={input} onChange={setInput} onInk />
            </div>
            <p className="mt-6 border-t border-inkwell-line pt-4 font-mono text-[10px] uppercase leading-relaxed tracking-wide text-on-inkwell-soft">
              {TRUST_LINE}{" "}
              <Link to="/why-we-wont-call" className="underline underline-offset-4">
                Why
              </Link>
            </p>
            </div>
          </div>

          {savedScore !== null ? (
            <p className="mt-4 text-sm text-on-inkwell-soft">
              Your saved plan scores <span className="tnum">{savedScore}</span> using every figure
              you entered. The estimate above uses only these four.{" "}
              <Link to="/methodology" className="underline underline-offset-4">
                How they differ
              </Link>
            </p>
          ) : null}

          {hasSavedPlan ? (
            <p className="mt-1 text-sm text-on-inkwell-soft">
              Net worth {fmtINR(netWorth(planner))} · saved on this device.
            </p>
          ) : null}
        </div>
      </section>

       {/* The score reveal continues the opening dark chapter. */}
       <div className="surface-ink grain border-t border-inkwell-line">
         <div className="relative z-10 mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-14">
          <ScoreReveal
            result={result}
            age={input.age}
            ready={input.takeHome > 0}
            income={input.takeHome}
          />
        </div>
      </div>
    </>
  );
}
