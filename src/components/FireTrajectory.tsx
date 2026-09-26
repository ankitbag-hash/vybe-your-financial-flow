import { useEffect, useState } from "react";
import { usePlanner, totalAssets, totalMonthlySip } from "@/planner/store";
import { corpusAtAge, achievableAge, fmtINR } from "@/planner/math";
import { LineChart } from "@/components/charts";

/**
 * FIRE: current corpus, 25× target and estimated FIRE age, with a trajectory
 * that updates as the controls move. Uses planner math only; all figures are
 * in today's rupees (growth at return minus inflation).
 */
export function FireTrajectory() {
  const s = usePlanner();
  const [age, setAge] = useState(30);
  const [expense, setExpense] = useState(50000);
  const [corpus, setCorpus] = useState(1000000);
  const [sip, setSip] = useState(20000);
  const [ret, setRet] = useState(12);
  const infl = 6;

  // Seed from the saved plan once, after hydration.
  useEffect(() => {
    if (!s.userTouched) return;
    setAge(s.age); setExpense(s.monthlyExpense); setCorpus(totalAssets(s)); setSip(totalMonthlySip(s));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s.userTouched]);

  const real = ret - infl;
  const target = expense * 12 * 25;
  const fireAge = achievableAge(target, age, corpus, sip, 0, real, 80);
  const end = Math.min(80, (fireAge ?? 70) + 3);
  const points = Array.from({ length: end - age + 1 }, (_, i) => ({ x: `Age ${age + i}`, y: corpusAtAge(corpus, sip, 0, real, i) }));

  const field = (label: string, value: number, set: (n: number) => void, min: number, max: number, step: number, fmt: (n: number) => string) => (
    <label className="block">
      <span className="flex justify-between text-[13px]"><span className="text-ink-soft">{label}</span><span className="num text-ink">{fmt(value)}</span></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} className="h-11 w-full accent-sage" aria-label={label} />
    </label>
  );

  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] md:gap-10">
      <div className="min-w-0 space-y-1">
        {field("Age", age, setAge, 20, 60, 1, String)}
        {field("Monthly expenses", expense, setExpense, 10000, 300000, 1000, fmtINR)}
        {field("Corpus today", corpus, setCorpus, 0, 50000000, 50000, fmtINR)}
        {field("Monthly SIP", sip, setSip, 0, 300000, 1000, fmtINR)}
        {field("Expected return", ret, setRet, 7, 14, 0.5, (n) => `${n}%`)}
      </div>
      <div className="min-w-0">
        <dl className="grid grid-cols-3 border-y border-line">
          {[["Current corpus", fmtINR(corpus)], ["Target corpus", fmtINR(target)], ["FIRE age", fireAge ? String(fireAge) : "80+"]].map(([k, v]) => (
            <div key={k} className="py-3 pr-2"><dt className="text-[11px] uppercase tracking-[0.12em] text-ink-soft">{k}</dt><dd className="num mt-1 text-[1.4rem] leading-none text-ink sm:text-[1.75rem]">{v}</dd></div>
          ))}
        </dl>
        <p className="eyebrow mt-5">Freedom trajectory</p>
        <div className="mt-2"><LineChart label="Corpus by age, today's rupees" points={points} target={target} format={fmtINR} height={150} /></div>
        <p className="mt-2 text-[12px] text-ink-soft">Today&apos;s rupees · {ret}% return, {infl}% inflation assumed · target 25× yearly expenses · illustrative.</p>
      </div>
    </div>
  );
}
