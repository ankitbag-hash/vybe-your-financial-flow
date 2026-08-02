import { useEffect, useMemo, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { computeQuizScore, type QuizInput, type QuizResult } from "@/lib/score-quiz";
import { BigStepper } from "@/components/score/BigStepper";
import { useDoor } from "@/hooks/use-door";
import { usePlainLanguage } from "@/hooks/use-plain-language";

/** Plain-language money label with the jargon term kept as a tooltip. */
export function Jargon({ children, term }: { children: React.ReactNode; term: string }) {
  return (
    <span title={term} className="underline decoration-dotted underline-offset-4 cursor-help">
      {children}
    </span>
  );
}

function lakhCrore(n: number): string {
  const abs = Math.abs(Math.round(n));
  if (abs >= 1_00_00_000) return `₹${(n / 1_00_00_000).toFixed(2)} Cr`;
  if (abs >= 1_00_000) return `₹${(n / 1_00_000).toFixed(2)} L`;
  return `₹${abs.toLocaleString("en-IN")}`;
}

export const DEFAULT_QUIZ: QuizInput = { age: 30, takeHome: 60000, savings: 8000, emi: 0 };

/**
 * The whole product in four inputs. No sign-up, no email gate, ever.
 */
export function ScoreQuiz({
  value,
  onChange,
  onInk = false,
}: {
  value: QuizInput;
  onChange: (v: QuizInput) => void;
  onInk?: boolean;
}) {
  const { preset } = useDoor();
  const { plain } = usePlainLanguage();
  const set = (patch: Partial<QuizInput>) => onChange({ ...value, ...patch });

  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <BigStepper
        label="Your age"
        value={value.age}
        onChange={(n) => set({ age: n })}
        min={16}
        max={75}
        step={1}
        suffix="yrs"
        onInk={onInk}
      />
      <BigStepper
        label={
          preset?.incomeLabel ??
          (plain ? "Money that reaches your account each month" : "Monthly take-home pay")
        }
        hint={plain ? "the amount you actually get, after everything is cut" : "after tax and deductions"}
        value={value.takeHome}
        onChange={(n) => set({ takeHome: n })}
        min={0}
        max={1000000}
        step={5000}
        prefix="₹"
        format={lakhCrore}
        onInk={onInk}
      />
      <BigStepper
        label={
          preset?.savingsLabel ??
          (plain ? "Money you put away each month" : "What you save each month")
        }
        hint={plain ? "SIP, RD, gold, anything you don't spend" : "SIPs, RD, anything set aside"}
        value={value.savings}
        onChange={(n) => set({ savings: n })}
        min={0}
        max={500000}
        step={1000}
        prefix="₹"
        format={lakhCrore}
        onInk={onInk}
      />
      <BigStepper
        label={
          preset?.emiLabel ??
          (plain ? "Money that goes to loans each month" : "Monthly loan repayments")
        }
        hint={plain ? "home, car, personal, card — all EMIs together" : "all EMIs added together"}
        value={value.emi}
        onChange={(n) => set({ emi: n })}
        min={0}
        max={500000}
        step={1000}
        prefix="₹"
        format={lakhCrore}
        onInk={onInk}
      />
    </div>
  );
}


export function useQuiz(initial: QuizInput = DEFAULT_QUIZ) {
  const [input, setInput] = useState<QuizInput>(initial);
  const result: QuizResult = useMemo(() => computeQuizScore(input), [input]);
  return { input, setInput, result };
}

/**
 * Big animated number with a coloured band arc. Transform/opacity only.
 *
 * The numeral is amber by default — the one reserved "moment" colour in the
 * palette. It counts up once and settles with a single soft ease; nothing
 * bounces, nothing loops.
 */
export function ScoreArc({
  score,
  colorVar,
  size = 260,
  numeralVar = "--amber",
}: {
  score: number;
  colorVar: string;
  size?: number;
  numeralVar?: string;
}) {
  const reduce = useReducedMotion();
  const mv = useMotionValue(reduce ? score : 0);
  const spring = useSpring(mv, { stiffness: 60, damping: 22, mass: 1 });
  const [shown, setShown] = useState(reduce ? score : 0);

  useEffect(() => {
    mv.set(score);
  }, [score, mv]);

  useEffect(() => spring.on("change", (v) => setShown(Math.round(v))), [spring]);


  const CIRC = 2 * Math.PI * 42 * 0.72; // 72% of the circle is the sweep
  const offset = useTransform(spring, (v) => CIRC - (Math.max(0, Math.min(100, v)) / 100) * CIRC);

  return (
    <div className="relative mx-auto" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-[140deg]">
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke="currentColor"
          strokeOpacity={0.12}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={`${CIRC} 999`}
        />
        <motion.circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke={`var(${colorVar})`}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={`${CIRC} 999`}
          style={{ strokeDashoffset: offset }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="num leading-none"
          style={{ fontSize: size * 0.46, color: `var(${numeralVar})` }}
        >
          {shown}
        </span>
        <span className="mt-1 text-[10px] font-mono uppercase tracking-[0.2em] opacity-60">
          out of 100
        </span>
      </div>
    </div>
  );
}

