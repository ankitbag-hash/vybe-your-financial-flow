import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import { usePlanner, netWorth } from "@/planner/store";
import { computeVybeScore } from "@/planner/insights";
import { DEFAULT_QUIZ } from "@/components/score/ScoreQuiz";
import { BigStepper } from "@/components/score/BigStepper";
import { ScoreReveal } from "@/components/score/ScoreReveal";
import { computeQuizScore, type QuizInput } from "@/lib/score-quiz";
import { useDoor } from "@/hooks/use-door";
import { useScoreHistory } from "@/hooks/use-score-history";
import { track } from "@/lib/analytics";

function fmtINR(n: number): string {
  const abs = Math.abs(Math.round(n));
  if (abs >= 1_00_00_000) return `₹${(n / 1_00_00_000).toFixed(2)} Cr`;
  if (abs >= 1_00_000) return `₹${(n / 1_00_000).toFixed(2)} L`;
  return `₹${abs.toLocaleString("en-IN")}`;
}

type Step = {
  key: keyof QuizInput;
  q: string;
  hint: string;
  min: number;
  max: number;
  step: number;
  prefix?: string;
  suffix?: string;
  money?: boolean;
};

const STEPS: Step[] = [
  { key: "age", q: "How old are you?", hint: "Benchmarks shift with age.", min: 16, max: 75, step: 1, suffix: "yrs" },
  { key: "takeHome", q: "What comes home each month?", hint: "Take-home, after tax and deductions.", min: 0, max: 1000000, step: 5000, prefix: "₹", money: true },
  { key: "savings", q: "How much stays saved or invested?", hint: "SIPs, RDs, anything set aside monthly.", min: 0, max: 500000, step: 1000, prefix: "₹", money: true },
  { key: "emi", q: "How much goes to EMIs?", hint: "All loan repayments together. Zero is fine.", min: 0, max: 500000, step: 1000, prefix: "₹", money: true },
];

/**
 * The front door. Product proposition first, brand line second, and a
 * four-step diagnostic that shows no number until every answer is in.
 * Hero text is never faded in — LCP paints immediately.
 */
export function HeroStory({ initialScore }: { initialScore?: number } = {}) {
  const planner = usePlanner();
  const { preset } = useDoor();
  const { delta, previousLabel } = useScoreHistory();
  const reduce = useReducedMotion();

  const [input, setInput] = useState<QuizInput>(DEFAULT_QUIZ);
  const [touched, setTouched] = useState(false);
  const [step, setStep] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!preset || touched) return;
    setInput((v) => ({ ...v, ...preset.defaults }));
  }, [preset, touched]);

  const result = useMemo(() => computeQuizScore(input), [input]);

  useEffect(() => {
    if (revealed) track("score_computed", { band: result.band.id });
  }, [revealed, result.band.id]);

  const hasSavedPlan = planner.userTouched;
  const savedScore = useMemo(
    () => (hasSavedPlan ? Math.round(computeVybeScore(planner).overall) : null),
    [hasSavedPlan, planner],
  );

  const s = STEPS[step];
  const last = step === STEPS.length - 1;
  const labelFor = (k: keyof QuizInput, fallback: string) =>
    (k === "takeHome" && preset?.incomeLabel) ||
    (k === "savings" && preset?.savingsLabel) ||
    (k === "emi" && preset?.emiLabel) ||
    fallback;

  const next = () => {
    setTouched(true);
    if (!last) return setStep(step + 1);
    if (input.takeHome <= 0) return;
    setRevealed(true);
    requestAnimationFrame(() =>
      revealRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }),
    );
  };

  return (
    <>
      {hasSavedPlan && savedScore !== null ? (
        <div className="border-b border-line bg-cream-2">
          <div className="mx-auto flex min-h-[44px] max-w-6xl flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2 sm:px-6">
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-soft">Welcome back</span>
            <span className="text-[14px] text-ink">
              Your plan score <span className="num text-[16px] text-sage">{savedScore}</span>
              {delta !== null && delta !== 0 && previousLabel ? (
                <span className="num ml-1.5 text-[13px] text-ink-soft">
                  {delta > 0 ? "+" : ""}
                  {Math.round(delta)} since {previousLabel}
                </span>
              ) : null}
            </span>
            <Link to="/plan" hash="chapter-1" className="ml-auto text-[14px] font-medium text-sage underline-offset-4 hover:underline">
              Resume →
            </Link>
          </div>
        </div>
      ) : null}

      <section id="score" className="relative scroll-mt-16 bg-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-14 pt-8 sm:px-6 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-16 lg:pb-24 lg:pt-20">
          {/* Proposition */}
          <div className="min-w-0 lg:pt-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink-soft">
              VybeMoney · Financial health for India
            </p>
            <h1 className="mt-4 font-display text-[2.9rem] font-normal leading-[0.98] tracking-[-0.02em] text-ink sm:text-[4.4rem] lg:text-[5.2rem]">
              Your financial health.
              <br />
              <span className="italic text-sage">One number.</span>
            </h1>
            <p className="mt-5 max-w-md text-[17px] leading-relaxed text-ink-soft sm:text-[19px]">
              Get your Vybe Score in 60 seconds — then see what to improve next.
            </p>
            <p className="mt-6 text-[13px] font-medium text-ink">Free · 60 seconds · No sign-up</p>
            <p className="mt-1.5 text-[13px] text-ink-soft">No phone number · No bank login · No sales calls</p>

            {initialScore ? (
              <p className="mt-6 text-[15px] text-ink">
                Someone scored <span className="num">{Math.round(initialScore)}</span>. What&apos;s yours?
              </p>
            ) : null}

            <p className="mt-10 hidden border-t border-line pt-5 font-display text-[18px] italic text-ink-soft lg:block">
              Your money isn&apos;t a spreadsheet. It&apos;s a story.
            </p>
          </div>

          {/* Diagnostic */}
          <div className="min-w-0 rounded-3xl border border-line bg-card p-5 shadow-[0_24px_60px_-40px_rgba(26,26,23,0.35)] sm:p-7">
            <div className="flex items-center justify-between">
              <span className="num text-[13px] text-ink">
                {String(step + 1).padStart(2, "0")} <span className="text-ink-soft">/ 04</span>
              </span>
              <span className="text-[12px] text-ink-soft">
                {last ? "Last one — then your score" : `${STEPS.length - step - 1} more to your score`}
              </span>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-1.5" aria-hidden>
              {STEPS.map((_, i) => (
                <span key={i} className="h-1 overflow-hidden rounded-full bg-line">
                  <motion.span
                    className="block h-full origin-left bg-sage"
                    initial={false}
                    animate={{ scaleX: i <= step ? 1 : 0 }}
                    transition={{ duration: reduce ? 0 : 0.2 }}
                  />
                </span>
              ))}
            </div>

            <div className="relative mt-7 min-h-[196px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={s.key}
                  initial={reduce ? false : { opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? undefined : { opacity: 0, x: -12 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h2 className="font-display text-[26px] leading-tight text-ink sm:text-[30px]">
                    {labelFor(s.key, s.q)}
                  </h2>
                  <p className="mt-1.5 text-[14px] text-ink-soft">{s.hint}</p>
                  <div
                    className="mt-5"
                    onKeyDown={(e) => {
                      if (e.key !== "Enter") return;
                      e.preventDefault();
                      next();
                    }}
                  >
                    <BigStepper
                      label={s.q}
                      value={input[s.key]}
                      onChange={(n) => {
                        setTouched(true);
                        setRevealed(false);
                        setInput((v) => ({ ...v, [s.key]: n }));
                      }}
                      min={s.min}
                      max={s.max}
                      step={s.step}
                      prefix={s.prefix}
                      suffix={s.suffix}
                      format={s.money ? fmtINR : undefined}
                      hideLabel
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 grid grid-cols-[auto_minmax(0,1fr)] gap-2">
              <button
                type="button"
                onClick={() => setStep(Math.max(0, step - 1))}
                disabled={step === 0}
                aria-label="Previous question"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink/40 disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/40"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={next}
                disabled={last && input.takeHome <= 0}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 text-[15px] font-medium text-cream transition-transform active:scale-[0.98] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/50"
              >
                {last ? "Reveal my Vybe Score" : "Continue"}
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            {/* Locked preview — never a 0 or a percentile before completion. */}
            {!revealed ? (
              <div className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cream-2 text-ink-soft">
                  <Lock className="h-4 w-4" strokeWidth={1.5} />
                </span>
                <div className="min-w-0">
                  <p className="text-[14px] font-medium text-ink">Your score is waiting.</p>
                  <p className="text-[13px] text-ink-soft">Score, strength, and your one next move.</p>
                </div>
              </div>
            ) : null}
            {!revealed && last && input.takeHome <= 0 ? (
              <p role="alert" className="mt-3 text-[13px] text-clay">Add your monthly take-home to see your score.</p>
            ) : null}
          </div>

          <p className="font-display text-[17px] italic text-ink-soft lg:hidden">
            Your money isn&apos;t a spreadsheet. It&apos;s a story.
          </p>
        </div>

        {savedScore !== null || hasSavedPlan ? (
          <div className="mx-auto max-w-6xl px-4 pb-8 text-[13px] text-ink-soft sm:px-6">
            {savedScore !== null ? (
              <>
                Your saved plan scores <span className="num">{savedScore}</span> using every figure you entered; this
                quick estimate uses four.{" "}
                <Link to="/methodology" className="underline underline-offset-4">How they differ</Link>
                {" · "}
              </>
            ) : null}
            Net worth {fmtINR(netWorth(planner))} · saved on this device.
          </div>
        ) : null}
      </section>

      <div ref={revealRef} className="scroll-mt-16">
        {revealed ? (
          <div className="surface-ink grain border-t border-inkwell-line">
            <div className="relative z-10 mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
              <ScoreReveal result={result} age={input.age} ready={revealed} income={input.takeHome} />
            </div>
          </div>
        ) : null}
      </div>
    </>
  );
}
