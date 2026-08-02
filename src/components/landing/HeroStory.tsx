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

      <section className="relative isolate wash-warm grain">
        <div className="relative z-10 mx-auto max-w-5xl px-4 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16">
          <p className="type-eyebrow text-accent-forest">Free · 60 seconds · no sign-up</p>

          <h1 className="mt-3 type-display max-w-2xl text-balance text-ink-body">
            How healthy is <span className="italic text-accent-forest">your money?</span>
          </h1>

          {/* One line, with icons — not a paragraph. */}
          <ul className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            {[
              { icon: Timer, t: "Four questions" },
              { icon: ShieldCheck, t: "No bank login" },
              { icon: PhoneOff, t: "Nobody will call you" },
            ].map(({ icon: Icon, t }) => (
              <li key={t} className="flex items-center gap-1.5 text-sm text-ink-soft">
                <Icon className="h-4 w-4 shrink-0 text-accent-forest" strokeWidth={1.5} aria-hidden />
                {t}
              </li>
            ))}
          </ul>

          {initialScore ? (
            <p className="mt-3 type-body text-ink-body">
              Someone scored{" "}
              <span className="tnum font-display text-lg">{Math.round(initialScore)}</span>. What&apos;s
              yours?
            </p>
          ) : null}

          <div className="mt-6 rounded-3xl border border-line bg-surface-cream/80 p-5 sm:p-7">
            <p className="mb-4 type-eyebrow text-ink-soft">
              Quick estimate {savedScore !== null ? "· separate from your saved plan" : ""}
            </p>
            <div
              onPointerDownCapture={() => setTouched(true)}
              onKeyDownCapture={() => setTouched(true)}
            >
              <ScoreQuiz value={input} onChange={setInput} />
            </div>
            <p className="mt-5 font-mono text-[11px] uppercase tracking-wide text-ink-soft">
              {TRUST_LINE}{" "}
              <Link to="/why-we-wont-call" className="underline underline-offset-4">
                Why
              </Link>
            </p>
          </div>

          {savedScore !== null ? (
            <p className="mt-3 text-sm text-ink-soft">
              Your saved plan scores <span className="tnum">{savedScore}</span> using every figure
              you entered. The estimate above uses only these four.{" "}
              <Link to="/methodology" className="underline underline-offset-4">
                How they differ
              </Link>
            </p>
          ) : null}

          {hasSavedPlan ? (
            <p className="mt-1 text-sm text-ink-soft">
              Net worth {fmtINR(netWorth(planner))} · saved on this device.
            </p>
          ) : null}
        </div>
      </section>

      {/* The dark moment. Its top edge peeks above the fold on mobile. */}
      <div className="surface-ink grain">
        <div className="relative z-10 mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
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
