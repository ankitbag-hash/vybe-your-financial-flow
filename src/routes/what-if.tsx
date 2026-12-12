import { createFileRoute, Link } from "@tanstack/react-router";
import { MarketingNav } from "@/components/MarketingNav";
import { MarketingFooter } from "@/components/MarketingFooter";
import { useMemo, useState } from "react";
import { LineChart } from "@/components/charts";

const SITE = "https://vybemoney.co.in";
const PATH = "/what-if";
const DESC =
  "What-if money simulator for India. See how a career break, home loan, ₹5K extra SIP or 10% pay cut changes your FIRE year, retirement corpus and financial freedom.";

export const Route = createFileRoute("/what-if")({
  head: () => ({
    meta: [
      { title: "What-if Money Simulator — India · Vybe Money" },
      { name: "description", content: DESC },
      { property: "og:title", content: "What-if Simulator · Vybe Money" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: `${SITE}${PATH}` },
    ],
    links: [{ rel: "canonical", href: `${SITE}${PATH}` }],
  }),
  component: WhatIfPage,
});

// Indian number formatter — ₹1,23,45,678 or 12.3 L / 1.23 Cr
function fmtINR(n: number): string {
  const abs = Math.abs(Math.round(n));
  if (abs >= 1_00_00_000) return `₹${(n / 1_00_00_000).toFixed(2)} Cr`;
  if (abs >= 1_00_000) return `₹${(n / 1_00_000).toFixed(2)} L`;
  return `₹${abs.toLocaleString("en-IN")}`;
}

type Scenario = { age: number; sip: number; corpus: number; expense: number; retAge: number; equityReturn: number };

function fireYear(s: Scenario, track?: { x: string; y: number }[]): { years: number; corpus: number; target: number } {
  // 25x rule at retirement age, inflated to that year
  const infl = 0.06;
  let corpus = s.corpus;
  const r = s.equityReturn / 12;
  const monthsMax = 12 * 40;
  let months = 0;
  const expenseAtAge = (age: number) => s.expense * 12 * Math.pow(1 + infl, age - s.age);
  while (months < monthsMax) {
    const ageNow = s.age + months / 12;
    const target = 25 * expenseAtAge(ageNow);
    if (months % 12 === 0) track?.push({ x: `Age ${Math.round(ageNow)}`, y: corpus });
    if (corpus >= target) return { years: months / 12, corpus, target };
    corpus = corpus * (1 + r) + s.sip;
    months++;
  }
  return { years: monthsMax / 12, corpus, target: 25 * expenseAtAge(s.age + 40) };
}

function WhatIfPage() {
  const [age, setAge] = useState(30);
  const [sip, setSip] = useState(30000);
  const [corpus, setCorpus] = useState(1500000);
  const [expense, setExpense] = useState(60000);
  const [retAge, setRetAge] = useState(60);
  const [equityReturn, setEquityReturn] = useState(0.11);

  const base: Scenario = { age, sip, corpus, expense, retAge, equityReturn };

  const scenarios = useMemo(() => {
    const variants: { label: string; note: string; s: Scenario }[] = [
      { label: "Base case", note: "What you're doing today", s: base },
      { label: "+₹5K SIP", note: "Step up SIP by ₹5,000/month", s: { ...base, sip: base.sip + 5000 } },
      { label: "+₹10K SIP", note: "Aggressive step-up", s: { ...base, sip: base.sip + 10000 } },
      { label: "10% pay cut", note: "SIP drops proportionally", s: { ...base, sip: Math.max(0, Math.round(base.sip * 0.9)) } },
      { label: "1-yr sabbatical", note: "No SIP for 12 months, then resume", s: { ...base, corpus: Math.max(0, base.corpus - base.expense * 12) } },
      { label: "Cut expenses 15%", note: "Lower spend = lower FIRE target", s: { ...base, expense: Math.round(base.expense * 0.85) } },
      { label: "Home loan (₹4L EMI/yr)", note: "SIP drops by that much", s: { ...base, sip: Math.max(0, base.sip - 33333) } },
      { label: "Poor returns (9%)", note: "Conservative equity assumption", s: { ...base, equityReturn: 0.09 } },
    ];
    return variants.map((v) => ({ ...v, result: fireYear(v.s) }));
  }, [base]);

  return (
    <div className="min-h-screen bg-cream text-ink">
      <MarketingNav />

      <section className="px-4 sm:px-6 pt-8 pb-6 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded border border-line px-3 py-1 text-[11px] uppercase tracking-widest text-ink-soft font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-terracotta" />
          What-if · Simulator
        </div>
        <h1 className="mt-6 font-display text-4xl sm:text-5xl leading-tight">
          One knob at a time. See what your <span className="italic text-terracotta">future</span> does.
        </h1>
        <p className="mt-4 text-ink-soft max-w-2xl">
          Change one number — extra SIP, pay cut, sabbatical, home loan. See how your Financial Freedom (FIRE) year moves.
          All rule-based, and saved on your device.
        </p>

      </section>

      <section className="px-4 sm:px-6 max-w-6xl mx-auto grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl bg-cream-2 border border-line p-6 space-y-4">
          <h2 className="font-display text-xl">Your base case</h2>
          <NumberField label="Current age" value={age} onChange={setAge} min={20} max={60} />
          <NumberField label="Monthly SIP (₹)" value={sip} onChange={setSip} min={0} max={500000} step={1000} format="inr" />
          <NumberField label="Total savings & investments today (₹)" value={corpus} onChange={setCorpus} min={0} max={50000000} step={10000} format="inr" />
          <NumberField label="Monthly expense (₹)" value={expense} onChange={setExpense} min={5000} max={500000} step={1000} format="inr" />
          <NumberField label="Target retirement age" value={retAge} onChange={setRetAge} min={35} max={70} />
          <div>
            <label className="text-xs text-ink-soft">Expected equity return: {(equityReturn * 100).toFixed(0)}%</label>
            <input type="range" aria-label="Expected equity return, % a year" min={7} max={14} value={equityReturn * 100} onChange={(e) => setEquityReturn(Number(e.target.value) / 100)} className="w-full accent-sage" />
          </div>
        </div>

        <div className="rounded-3xl bg-ink text-cream p-6 flex flex-col justify-center">
          <div className="text-[11px] font-mono uppercase tracking-widest text-butter">Base result</div>
          <div className="mt-2 font-display text-3xl">
            Financial Freedom at age <span className="text-butter">{(age + scenarios[0].result.years).toFixed(1)}</span>
          </div>
          <p className="mt-3 text-sm text-cream/70">
            Target amount: {fmtINR(scenarios[0].result.target)} · You reach it in ~{scenarios[0].result.years.toFixed(1)} yrs.
          </p>
          <div className="mt-4 text-xs text-cream/60">
            Assumes {(equityReturn * 100).toFixed(0)}% CAGR, 6% inflation, 25× yearly-expense target (a.k.a. FIRE).
          </div>

        </div>
      </section>

      <BeforeAfter base={base} />

      <section className="px-4 sm:px-6 py-8 max-w-6xl mx-auto">
        <h2 className="font-display text-2xl mb-4">Scenarios</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {scenarios.slice(1).map((v) => {
            const delta = v.result.years - scenarios[0].result.years;
            const better = delta < 0;
            return (
              <div key={v.label} className="rounded-2xl border border-line bg-cream-2 p-4 flex items-center justify-between">
                <div>
                  <div className="font-medium text-ink">{v.label}</div>
                  <div className="text-xs text-ink-soft mt-0.5">{v.note}</div>
                  <div className="text-xs mt-1 text-ink-soft">
                    Financial Freedom at age <span className="text-ink font-medium">{(age + v.result.years).toFixed(1)}</span>
                  </div>

                </div>
                <div
                  className={`text-sm font-mono tabular-nums rounded-full px-3 py-1 ${
                    better ? "bg-sage/15 text-sage" : "bg-terracotta/10 text-terracotta"
                  }`}
                  title="Years earlier / later than base"
                >
                  {better ? "▼" : "▲"} {Math.abs(delta).toFixed(1)} yr
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <MarketingFooter />
    </div>
  );
}

function BeforeAfter({ base }: { base: Scenario }) {
  const [extra, setExtra] = useState(5000);
  const beforeTrack: { x: string; y: number }[] = [];
  const afterTrack: { x: string; y: number }[] = [];
  const before = fireYear(base, beforeTrack);
  const after = fireYear({ ...base, sip: base.sip + extra }, afterTrack);
  const rows = [
    { k: "Financial Freedom age", b: (base.age + before.years).toFixed(1), a: (base.age + after.years).toFixed(1) },
    { k: "Years to freedom", b: before.years.toFixed(1), a: after.years.toFixed(1) },
    { k: "Corpus at freedom", b: fmtINR(before.corpus), a: fmtINR(after.corpus) },
  ];
  return (
    <section aria-labelledby="ba-title" className="px-4 sm:px-6 pt-8 max-w-6xl mx-auto">
      <div className="grid gap-6 border-y border-line py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-10">
        <div className="min-w-0">
          <p className="eyebrow">Before / after</p>
          <h2 id="ba-title" className="mt-2 font-display text-2xl">Increase SIP by <span className="num">{fmtINR(extra)}</span></h2>
          <input type="range" min={0} max={50000} step={1000} value={extra} onChange={(e) => setExtra(Number(e.target.value))} aria-label="Extra monthly SIP" className="mt-4 h-11 w-full accent-sage" />
          <dl className="mt-3 divide-y divide-line text-sm">
            {rows.map((r) => (
              <div key={r.k} className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-baseline gap-4 py-2">
                <dt className="text-ink-soft">{r.k}</dt>
                <dd className="num text-ink-soft">{r.b}</dd>
                <dd key={r.a} className="num chart-draw font-semibold text-sage">{r.a}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[12px] text-ink-soft">Same assumptions as your base case · illustrative, not a forecast.</p>
        </div>
        <div className="min-w-0">
          <p className="eyebrow">Freedom trajectory · with extra SIP</p>
          <div className="mt-3"><LineChart label="Projected corpus by age" points={afterTrack} target={after.target} format={fmtINR} height={150} /></div>
        </div>
      </div>
    </section>
  );
}

function NumberField({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  format,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  min: number;
  max: number;
  step?: number;
  format?: "inr";
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label className="text-xs text-ink-soft">{label}</label>
        {format === "inr" && value >= 100000 && (
          <span className="text-[11px] text-ink-soft font-mono">
            {value >= 10000000 ? `${(value / 10000000).toFixed(2)} Cr` : `${(value / 100000).toFixed(2)} L`}
          </span>
        )}
      </div>
      <div className="mt-1 flex gap-2 items-center">
        <input
          type="number"
          aria-label={label}
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(e) => onChange(Math.max(min, Math.min(max, Number(e.target.value) || 0)))}
          className="w-28 rounded-lg border border-line bg-cream px-2 py-1.5 text-sm tabular-nums"
        />
        <input
          type="range"
          aria-label={label}
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="flex-1 accent-sage"
        />
      </div>
    </div>
  );
}
