import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import { usePlanner } from "@/planner/store";
import { computeVybeScore, fullScoreBand } from "@/planner/insights";
import { DEFAULT_QUIZ } from "@/components/score/ScoreQuiz";
import { BigStepper } from "@/components/score/BigStepper";
import { ScoreReveal } from "@/components/score/ScoreReveal";
import { computeQuizScore, type QuizInput } from "@/lib/score-quiz";
import { useDoor } from "@/hooks/use-door";
import { useScoreHistory } from "@/hooks/use-score-history";
import { track } from "@/lib/analytics";
import { EXAMPLE_PROFILE, EXAMPLE_RESULTS, formatExampleInr } from "@/lib/example-profile";
import { nextMoveForScore } from "@/lib/next-move";
import { useAuthSession } from "@/hooks/use-auth-session";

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
  const { history } = useScoreHistory();
  const { signedIn } = useAuthSession();
  const reduce = useReducedMotion();

  const [input, setInput] = useState<QuizInput>(DEFAULT_QUIZ);
  const [touched, setTouched] = useState(false);
  const [step, setStep] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const revealRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!preset || touched) return;
    setInput((v) => ({ ...v, ...preset.defaults }));
  }, [preset, touched]);

  const result = useMemo(() => computeQuizScore(input), [input]);

  useEffect(() => {
    if (revealed) track("score_computed", { band: result.band.id });
  }, [revealed, result.band.id]);
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => hero.classList.toggle("hero-offscreen", !entry.isIntersecting));
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const hasSavedPlan = planner.userTouched;
  const showPrivateSavedPlan = signedIn && hasSavedPlan;
  const savedScore = useMemo(
    () => (hasSavedPlan ? Math.round(computeVybeScore(planner).overall) : null),
    [hasSavedPlan, planner],
  );
  const savedNextMove = useMemo(
    () => (hasSavedPlan ? nextMoveForScore(computeVybeScore(planner)) : null),
    [hasSavedPlan, planner],
  );
  const latest = history.points.at(-1) ?? null;
  const previous = history.points.at(-2) ?? null;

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
       {showPrivateSavedPlan && savedScore !== null ? (
        <div className="border-b border-line bg-cream-2">
          <div className="mx-auto flex min-h-[44px] max-w-6xl flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2 sm:px-6">
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-soft">Welcome back</span>
             <span className="text-[14px] text-ink">
               Full Vybe Score <span className="num text-[16px] text-sage">{savedScore}</span>
               {latest && previous ? (
                 <span className="num ml-1.5 text-[13px] text-ink-soft">· last check {new Date(latest.t).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}: {previous.s} → {savedScore}</span>
               ) : null}
             </span>
             {savedNextMove ? <Link to={savedNextMove.to} hash={savedNextMove.hash} className="ml-auto text-[14px] font-medium text-sage underline underline-offset-4">{savedNextMove.label} →</Link> : null}
          </div>
        </div>
      ) : null}

      {/* Hero — proposition + the product as the visual */}
      <section ref={heroRef} className="first-light-hero relative overflow-hidden">
        <div className="first-light-layer" aria-hidden="true" />
        <div className="hero-opening page-wrap grid items-center gap-12 pb-16 pt-10 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10 lg:pb-24 lg:pt-20">
          <div className="relative z-10 min-w-0">
            <p className="hero-eyebrow eyebrow">VybeMoney · Financial health for India</p>
            <h1 className="hero-headline mt-5 font-display text-[2.9rem] font-normal leading-[0.98] text-ink sm:text-[4.4rem] lg:text-[5.25rem]">
              Your financial health.
              <br />
              <span className="italic text-sage">One number.</span>
            </h1>
            <p className="hero-support mt-6 max-w-md text-[17px] leading-relaxed text-ink-body sm:text-[19px]">
              Get your Vybe Score in 60 seconds — then see what to improve next.
            </p>
            <div className="hero-actions mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              {showPrivateSavedPlan ? <Link to="/plan" hash="chapter-4" className="btn-primary">Update this month&apos;s numbers <ArrowRight className="h-4 w-4" strokeWidth={1.75} /></Link> : <a href="#score" className="btn-primary">Check my Vybe Score <ArrowRight className="h-4 w-4" strokeWidth={1.75} /></a>}
              {showPrivateSavedPlan ? <a href="#score" className="btn-quiet">Retake the quick estimate</a> : <a href="#how-vybe-works" className="btn-quiet">Explore how Vybe works</a>}
            </div>
            <div className="hero-trust mt-8 border-t border-line pt-5"><div className="grid grid-cols-3 gap-4">{[["4", "questions"], ["60", "seconds"], ["0", "bank logins"]].map(([n, label]) => <div key={label}><span className="num block text-3xl">{n}</span><span className="font-mono text-[10px] uppercase text-ink-soft">{label}</span></div>)}</div>
              <p className="mt-4 text-[13px] text-ink-soft">Free · No sign-up · No phone number · No sales calls</p>
            </div>
            {initialScore ? (
              <p className="mt-6 text-[15px] text-ink">
                Someone scored <span className="num">{Math.round(initialScore)}</span>. What&apos;s yours?
              </p>
            ) : null}
          </div>
           <div className="hero-composition relative z-10"><HeroComposition savedScore={showPrivateSavedPlan ? savedScore : null} savedNextMove={showPrivateSavedPlan ? savedNextMove?.label : undefined} /></div>
        </div>
        <div className="hero-story-line page-wrap pb-12">
          <p className="max-w-xl font-display text-[19px] italic leading-snug text-ink-soft sm:text-[22px]">
            Your money isn&apos;t a spreadsheet. It&apos;s a story.
          </p>
        </div>
      </section>

      {/* Diagnostic */}
       <section id="score" className={`relative scroll-mt-16 border-y border-line bg-cream ${showPrivateSavedPlan ? "py-8" : ""}`}>
        {showPrivateSavedPlan ? <div className="page-wrap flex flex-wrap items-center justify-between gap-4"><div><p className="eyebrow">Quick estimate</p><p className="mt-2 text-sm text-ink-soft">Your Full Vybe Score is already saved.</p></div><button type="button" onClick={() => document.getElementById("quick-estimate-form")?.removeAttribute("hidden")} className="btn-quiet">Retake the quick estimate</button></div> : null}
         <div id="quick-estimate-form" hidden={showPrivateSavedPlan || undefined} className="page-wrap grid gap-10 py-14 sm:py-20 lg:grid-cols-[minmax(0,30rem)_minmax(0,1fr)] lg:gap-16">
          <div className="min-w-0 rounded-3xl border border-line bg-card p-5 shadow-soft sm:p-7">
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
                <span key={i} className="h-1 overflow-hidden rounded bg-line">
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
                className="inline-flex h-12 w-12 items-center justify-center rounded-[10px] border border-line text-ink transition-colors hover:border-ink/40 disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/40"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={next}
                disabled={last && input.takeHome <= 0}
                className="btn-primary disabled:opacity-40"
              >
                {last ? "Reveal my Vybe Score" : "Continue"}
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>
            {!revealed && last && input.takeHome <= 0 ? (
              <p role="alert" className="mt-3 text-[13px] text-clay">Add your monthly take-home to see your score.</p>
            ) : null}
          </div>

          {/* Locked preview — clearly an example, never a fake result. */}
          {!hasSavedPlan ? <div className="min-w-0 lg:pt-4">
            <p className="eyebrow flex items-center gap-2"><Lock className="h-3.5 w-3.5" strokeWidth={1.5} /> Your score is waiting</p>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-ink-soft">
              Four answers. Then a score, what&apos;s working, and one move to make next.
            </p>
            <div className="relative mt-6 max-w-md rounded-2xl border border-dashed border-line bg-cream-2/60 p-6">
              <p className="eyebrow">Quick estimate</p>
              <span className="status-tag mt-2 border border-line bg-cream text-ink-soft">Example result · not a real user</span>
              <div className="mt-2 flex items-baseline gap-3">
                <span className="num example-score leading-none text-ink">{EXAMPLE_RESULTS.quick.score}</span>
                <span className="text-[13px] font-medium uppercase tracking-[0.14em] text-sage">{EXAMPLE_RESULTS.quick.band.label}</span>
              </div>
              <dl className="mt-6 divide-y divide-line border-t border-line text-[14px]">
                {[["Your strength", EXAMPLE_RESULTS.strength], ["Your opportunity", EXAMPLE_RESULTS.opportunity], ["Your next move", EXAMPLE_RESULTS.nextMove]].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-ink-soft">{k}</dt>
                    <dd className="text-right font-medium text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div> : <div className="min-w-0 lg:pt-4"><p className="eyebrow">Your saved plan</p><p className="mt-3 text-support text-ink-soft">Your full figures stay inside your plan.</p><Link to="/plan" className="mt-5 inline-flex text-sm font-semibold text-sage underline underline-offset-4">Open your private plan →</Link></div>}
        </div>

        {savedScore !== null || hasSavedPlan ? (
          <div className="page-wrap pb-8 text-[13px] text-ink-soft">
            {savedScore !== null ? (
              <>
                 Your Full Vybe Score is <span className="num">{savedScore}</span> using every figure you entered; this
                quick estimate uses four.{" "}
                <Link to="/methodology" className="underline underline-offset-4">How they differ</Link>
                {" · "}
              </>
            ) : null}
             Your plan is saved on this device.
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

/** The product is the hero visual: a desktop dashboard, a score panel and a phone, overlapping. */
function HeroComposition({ savedScore, savedNextMove }: { savedScore: number | null; savedNextMove?: string }) {
  const bars = [0.68, 0.73, 0.71, 0.79, 0.82, 0.88, 0.94, 1].map((ratio) => Math.round(EXAMPLE_RESULTS.netWorth * ratio));
  const score = savedScore ?? EXAMPLE_RESULTS.full.overall;
  const band = savedScore === null ? "On track" : fullScoreBand(savedScore).label;
  if (savedScore !== null) return <div className="mx-auto max-w-sm border-y border-line py-8"><p className="eyebrow">Your saved plan</p><div className="mt-4 flex items-end gap-3"><span className="num real-score ledger-total text-7xl text-sage">{savedScore}</span><span className="pb-2 text-sm font-semibold uppercase text-sage">{band}</span></div><p className="mt-6 text-sm text-ink-soft">Next move</p><p className="mt-1 font-display text-2xl text-ink">{savedNextMove}</p><p className="mt-6 text-xs text-ink-soft">Amounts stay inside your private plan.</p></div>;
  return (
      <div className="hero-product relative mx-auto w-full max-w-[36rem] min-w-0 pb-10 lg:pb-0" aria-hidden>
      {/* desktop */}
      <div className="hero-ledger rounded-2xl border border-line bg-card shadow-lift">
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
          <span className="h-2 w-2 rounded-full bg-line" /><span className="h-2 w-2 rounded-full bg-line" /><span className="h-2 w-2 rounded-full bg-line" />
          <span className="ml-3 text-[10px] text-ink-soft">vybemoney.co.in/plan</span>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-6 p-5 sm:p-7">
          <div className="min-w-0">
            <p className="eyebrow">Net worth</p>
             <p className="num mt-1 text-[26px] text-ink sm:text-[32px]">{formatExampleInr(EXAMPLE_RESULTS.netWorth)}</p>
             <p className="num text-[12px] text-sage">+{formatExampleInr(EXAMPLE_RESULTS.monthlySavings, 0)} this month</p>
            <div className="mt-5 flex h-24 items-end gap-1.5">
               {bars.map((amount, i) => (
                  <span key={i} className={`hero-bar flex-1 rounded-t-sm ${i === bars.length - 1 ? "bg-sage" : "bg-sage-soft"}`} style={{ height: `${(amount / EXAMPLE_RESULTS.netWorth) * 100}%`, animationDelay: `${1.22 + i * .06}s` }} />
              ))}
            </div>
            <div className="mt-2 flex justify-between text-[10px] text-ink-soft"><span>Jan</span><span>Aug</span></div>
          </div>
          <div className="hidden w-28 space-y-3 border-l border-line pl-5 sm:block lg:mr-16">
             {[["Savings rate", `${Math.round(EXAMPLE_RESULTS.savingsRate * 100)}%`], ["Runway", `${EXAMPLE_RESULTS.runwayMonths.toFixed(1)} mo`], ["EMI load", `${Math.round(EXAMPLE_RESULTS.emiRate * 100)}%`]].map(([k, v]) => (
              <div key={k}><p className="text-[10px] uppercase tracking-[0.14em] text-ink-soft">{k}</p><p className="num text-[16px] text-ink">{v}</p></div>
            ))}
          </div>
        </div>
      </div>
      {/* score panel */}
      <div className="hero-score-card absolute -bottom-2 left-3 w-[13.5rem] rounded-2xl bg-ink p-5 text-cream shadow-lift sm:-left-6 lg:-bottom-10">
        <p className="text-[10px] uppercase tracking-[0.18em] text-on-inkwell-soft">My Vybe</p>
        <div className="mt-1 flex items-baseline gap-2">
           <span className="num ledger-total text-[52px] leading-none text-amber">{score}</span>
           <span className="text-[11px] uppercase tracking-[0.14em]">{band}</span>
        </div>
         <div className="mt-3 h-1 rounded-full bg-inkwell-line"><div className="h-1 rounded-full bg-amber" style={{ width: `${score}%` }} /></div>
         <p className="mt-3 text-[12px] leading-snug text-on-inkwell-soft">Next move: {savedNextMove ?? EXAMPLE_RESULTS.nextMove}.</p>
      </div>
      {/* phone */}
      <div className="hero-phone absolute -right-1 top-28 hidden w-[9.5rem] rounded-[1.6rem] border-[5px] border-ink bg-cream p-3 shadow-lift sm:block lg:-right-6">
        <div className="mx-auto mb-3 h-1 w-8 rounded-full bg-line" />
        <p className="text-[9px] uppercase tracking-[0.16em] text-ink-soft">What if</p>
         <p className="mt-1 text-[11px] leading-snug text-ink">Save {formatExampleInr(EXAMPLE_RESULTS.ageSixty.extraMonthly, 0)} more a month</p>
         <p className="num mt-3 text-[20px] text-sage">+{formatExampleInr(EXAMPLE_RESULTS.ageSixty.extraCorpus)}</p>
         <p className="text-[9px] text-ink-soft">12% assumed · by age 60</p>
        <div className="mt-3 space-y-1.5">
          <div className="h-1.5 rounded-full bg-sage-soft"><div className="h-1.5 w-2/3 rounded-full bg-sage/60" /></div>
          <div className="h-1.5 rounded-full bg-sage-soft"><div className="h-1.5 w-5/6 rounded-full bg-sage" /></div>
        </div>
      </div>
        <p className="absolute -bottom-9 right-0 text-[10px] uppercase tracking-[0.16em] text-ink-soft lg:-bottom-16">{savedScore === null ? "Example result · not a real user" : "Your saved plan · amounts hidden"}</p>
    </div>
  );
}
