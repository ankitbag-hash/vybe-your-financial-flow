import { LineChart, HBar, CashFlow } from "@/components/charts";
import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Surface } from "@/components/Surface";
import { EXAMPLE_MONTHLY_EMIS, EXAMPLE_PROFILE, EXAMPLE_RESULTS, formatExampleInr, projectExampleAssets } from "@/lib/example-profile";
import { usePlanner } from "@/planner/store";
import { corpusAtAge, sipFV } from "@/planner/math";

const INSIGHTS = [
  { n: "01", label: "Your strength", title: EXAMPLE_RESULTS.strength, body: "A steady saving habit is supporting this illustrative result." },
  { n: "02", label: "Your opportunity", title: EXAMPLE_RESULTS.opportunity, body: "More cash runway would make the plan more resilient." },
  { n: "03", label: "Your next move", title: EXAMPLE_RESULTS.nextMove, body: "Add to the emergency fund before increasing long-term risk." },
] as const;

const BRANCHES = [
  { title: "Plan", tools: [["Planner", "/plan"], ["Budget", "/budget-planner"], ["SIP", "/sip-calculator"], ["FIRE", "/fire-calculator"]] },
  { title: "Track", tools: [["Net worth", "/net-worth-calculator"], ["Portfolio", "/investment-tracker"], ["Score history", "/score-history"], ["Household", "/household"]] },
  { title: "Decide", tools: [["What-if", "/what-if"], ["Decision engine", "/decide"], ["Money coach", "/coach"], ["Cards", "/credit-cards"]] },
] as const;

const STAGES = [
  { label: "Building", title: "Make the first salary last", body: "See what is truly free to spend after savings, rent and the bills that repeat.", to: "/budget-planner", cta: "Shape the month" },
  { label: "Growing", title: "Turn a habit into momentum", body: "Connect today's SIP to the future date when work becomes optional.", to: "/sip-calculator", cta: "Project the habit" },
  { label: "Together", title: "Make one plan hold two lives", body: "Put shared goals, loans and safety buffers in the same honest picture.", to: "/household", cta: "Check together" },
  { label: "Freedom", title: "Replace 'someday' with a date", body: "Test retirement and FIRE choices without changing the plan you already saved.", to: "/retirement-calculator", cta: "Find the date" },
] as const;

const READS = [
  { kind: "Learn", title: "How the two scores differ", body: "A four-input Quick estimate, then seven benchmarks in your Full Vybe Score.", to: "/methodology" },
  { kind: "Playbook", title: "How to spend without losing the future", body: "A payday routine that protects savings first.", to: "/playbooks" },
  { kind: "Story", title: "Why consistency can beat a better return", body: "The quiet maths behind staying invested.", to: "/learn" },
] as const;

/* ---------- Result preview: what the score means + next move ---------- */
export function ScoreMeaning() {
  const hasSavedPlan = usePlanner((state) => state.userTouched);
  if (hasSavedPlan) return null;
  return (
    <Surface surface="sand" innerClassName="max-w-6xl mx-auto">
      <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
        <div>
          <p className="type-eyebrow text-ink-soft">Example result · not a real user</p>
           <div className="mt-3 flex items-end gap-4 border-b border-line pb-4 sm:mt-5 sm:pb-7">
             <span className="num example-score ledger-total font-medium leading-[0.8] text-accent-forest">{EXAMPLE_RESULTS.full.overall}</span>
            <div className="pb-1">
               <p className="text-sm font-semibold uppercase text-accent-forest">{EXAMPLE_RESULTS.band.label}</p>
              <p className="mt-1 text-sm text-ink-soft">Illustrative score</p>
            </div>
          </div>
           <p className="mt-4 font-display text-xl leading-snug text-ink-body sm:mt-6 sm:text-3xl">
            The number is not the verdict. It is the shortest route to what deserves attention.
          </p>
        </div>
        <div>
          <p className="type-eyebrow text-ink-soft">What your score means — and your next move</p>
           <div className="mt-3 divide-y divide-line border-y border-line sm:mt-5">
            {INSIGHTS.map((item) => (
               <div key={item.n} className="grid grid-cols-[2rem_7rem_1fr] gap-2 py-3 sm:grid-cols-[3rem_9rem_minmax(0,1fr)] sm:items-baseline sm:py-5">
                <span className="num text-sm text-accent-terracotta">{item.n}</span>
                <span className="text-xs font-semibold uppercase text-ink-soft">{item.label}</span>
                 <div><h3 className="text-sm font-semibold text-ink-body sm:text-base">{item.title}</h3><p className="mt-1 hidden text-sm leading-relaxed text-ink-soft sm:block">{item.body}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Surface>
  );
}

/* ---------- One Financial Home: thin-line diagram ---------- */
export function FinancialHome() {
  return (
    <Surface surface="cream" id="how-vybe-works" className="scroll-mt-16" innerClassName="max-w-6xl mx-auto">
      <div className="mx-auto max-w-2xl text-center">
        <p className="type-eyebrow text-accent-forest">One financial home</p>
        <h2 className="mt-3 type-display text-ink-body">Your money is connected. <span className="italic text-accent-forest">So are your tools.</span></h2>
      </div>
      <div className="mt-8 flex flex-col items-center md:mt-12">
        <Link to="/vybe-score" className="rounded-[10px] border border-accent-forest bg-accent-forest px-6 py-3 text-sm font-semibold text-surface-cream">Vybe Score</Link>
        <span className="h-10 w-px bg-line" aria-hidden />
        <div className="relative w-full">
          <span className="absolute left-[16.66%] right-[16.66%] top-0 hidden h-px bg-line md:block" aria-hidden />
          <div className="grid grid-cols-3 gap-3 md:gap-6">
            {BRANCHES.map((b) => (
              <div key={b.title} className="flex flex-col items-center">
                <span className="hidden h-8 w-px bg-line md:block" aria-hidden />
                 <h3 className="font-display text-xl text-ink-body md:text-3xl">{b.title}</h3>
                 <ul className="mt-3 w-full max-w-xs divide-y divide-line border-y border-line md:mt-4">
                  {b.tools.map(([label, to]) => (
                     <li key={to}><Link to={to} className="group flex items-center justify-between py-2 text-[11px] text-ink-body hover:text-accent-forest md:py-3 md:text-sm">{label}<ArrowRight className="hidden h-3.5 w-3.5 text-ink-soft transition-transform group-hover:translate-x-1 md:block" /></Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-xl text-center font-display text-2xl text-ink-body">Change one number. See what it changes across your financial life.</p>
    </Surface>
  );
}

/* ---------- Showcase rows with device frames ---------- */
function DeviceFrame({ kind, children }: { kind: "desktop" | "phone"; children: ReactNode }) {
  if (kind === "phone") {
    return (
      <div className="w-[11.5rem] rounded-[2rem] border border-line bg-ink-body p-1.5 shadow-lift">
        <div className="overflow-hidden rounded-[1.6rem] bg-surface-cream p-4">{children}</div>
      </div>
    );
  }
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-lift">
      <div className="flex gap-1.5 border-b border-line bg-surface-sand px-4 py-2.5" aria-hidden>
        <span className="h-2 w-2 rounded-full bg-line" /><span className="h-2 w-2 rounded-full bg-line" /><span className="h-2 w-2 rounded-full bg-line" />
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </div>
  );
}

function ShowcaseRow({ row, index, compact = false }: { row: Row; index: number; compact?: boolean }) {
  const [value, setValue] = useState(index === 0 ? EXAMPLE_RESULTS.sip.extraMonthly : index === 1 ? 5 : index === 2 ? 5_000 : Math.round(EXAMPLE_RESULTS.monthlySavings));
  const display = index === 0 ? `+${formatExampleInr(sipFV(value, EXAMPLE_RESULTS.sip.rate, EXAMPLE_RESULTS.sip.years))}` : index === 1 ? `Age ${EXAMPLE_PROFILE.retireAge - value}` : index === 2 ? formatExampleInr(EXAMPLE_RESULTS.savedNotInvested + value, 0) : `+${formatExampleInr(value, 0)}`;
  const min = index === 0 ? 1000 : index === 1 ? 1 : index === 2 ? 5000 : 1000;
  const max = index === 0 ? 25000 : index === 1 ? 10 : index === 2 ? 50000 : 25000;
  const step = index === 0 ? 1000 : index === 1 ? 1 : index === 2 ? 1000 : 500;
  const sipPoints=[0,4,8,12,16,20].map(years=>({x:`Yr ${years}`,y:sipFV(EXAMPLE_RESULTS.sip.monthly+value,EXAMPLE_RESULTS.sip.rate,years)}));
  const fireAge=EXAMPLE_PROFILE.retireAge-value,fireYears=fireAge-EXAMPLE_PROFILE.age,firePoints=[0,5,10,15,20,fireYears].filter((v,i,a)=>v>=0&&v<=fireYears&&a.indexOf(v)===i).sort((a,b)=>a-b).map(years=>({x:`Age ${EXAMPLE_PROFILE.age+years}`,y:projectExampleAssets(years)}));
  const nwPoints=Array.from({length:12},(_,i)=>({x:new Date(2025,9+i,1).toLocaleDateString("en-IN",{month:"short"}),y:EXAMPLE_RESULTS.netWorth+value*i}));
  const chart=index===0?<LineChart area label="Example SIP corpus: monthly contributions and compounded growth" points={sipPoints} format={formatExampleInr}/>:index===1?<LineChart label="Example projected net worth against the FIRE number" points={firePoints} target={EXAMPLE_RESULTS.fire.todayRupees} format={formatExampleInr}/>:index===2?<CashFlow income={EXAMPLE_PROFILE.takeHomePay} fixed={Math.max(0,EXAMPLE_PROFILE.monthlyLivingExpenses-value)} variable={EXAMPLE_MONTHLY_EMIS} investing={EXAMPLE_PROFILE.monthlySip} fmt={(n)=>formatExampleInr(n,0)}/>:<LineChart area label="Illustrative twelve-month net-worth projection" points={nwPoints} format={formatExampleInr}/>;
  return <div className={`chart-deferred grid items-center gap-8 ${compact ? "" : "lg:grid-cols-2 lg:gap-16"}`}><div className={index % 2 && !compact ? "lg:order-2" : ""}><h2 className="type-h2 text-ink-body">{row.q}</h2><p className="mt-3 max-w-md type-body text-ink-soft">{row.body}</p><label className="mt-5 block max-w-sm text-xs font-medium text-ink-soft"><span className="flex justify-between"><span>{index === 0 ? "Extra each month" : index === 1 ? "Years earlier" : index === 2 ? "Lower living costs by" : "Monthly change"}</span><span className="num amount text-ink">{index === 1 ? value : `₹${value.toLocaleString("en-IN")}`}</span></span><input className="vybe mt-3" type="range" min={min} max={max} step={step} value={value} onChange={(e) => setValue(Number(e.target.value))} /></label><Link to={row.to} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent-forest underline underline-offset-4">Open the full calculator <ArrowRight className="h-4 w-4" /></Link></div><div className="relative"><DeviceFrame kind="desktop"><p className="type-label text-ink-soft">Example result · not a real user</p><p className="mt-3 text-xs uppercase text-ink-soft">{row.label}</p><p className="num ledger-total amount mt-1 inline-block type-score font-medium text-ink-body">{row.big}</p><p className="mt-2 text-xs text-ink-soft">{row.sub}<sup>1</sup></p><div className="mt-5 border-t border-line pt-4">{chart}</div><p className="mt-3 text-[10px] text-ink-soft">¹ Illustrative example; assumptions shown above.</p><div className="mt-4 border-t border-line pt-3"><p className="type-label text-ink-soft">{row.phoneLabel}</p><p className="num amount mt-1 text-xl text-accent-forest">{display}</p></div></DeviceFrame></div></div>;
}

type Row = { q: string; body: string; to: string; cta: string; label: string; big: string; sub: string; phoneLabel: string; phoneBig: string };
const ROWS: Row[] = [
  { q: `What if you save ${formatExampleInr(EXAMPLE_RESULTS.sip.extraMonthly, 0)} more?`, body: "See how a slightly bigger SIP compounds into a different future.", to: "/sip-calculator", cta: "Open SIP calculator", label: "Corpus in 20 years", big: formatExampleInr(EXAMPLE_RESULTS.sip.corpus), sub: `${formatExampleInr(EXAMPLE_RESULTS.sip.monthly, 0)}/mo · 12% a year, compounded monthly at the equivalent monthly rate · ${EXAMPLE_RESULTS.sip.years} years`, phoneLabel: `Extra from +${formatExampleInr(EXAMPLE_RESULTS.sip.extraMonthly, 0)}`, phoneBig: `+${formatExampleInr(EXAMPLE_RESULTS.sip.extraCorpus)}` },
  { q: "Retire five years earlier?", body: "Find the number that makes work optional, and the date you reach it.", to: "/fire-calculator", cta: "Open FIRE calculator", label: "FIRE number", big: formatExampleInr(EXAMPLE_RESULTS.fire.todayRupees), sub: `${EXAMPLE_RESULTS.fire.multiple}× yearly living costs · today's rupees; projection uses class-specific returns`, phoneLabel: "Projected at age 55", phoneBig: formatExampleInr(EXAMPLE_RESULTS.fire.projectedCorpus) },
  { q: "Where did your money go?", body: "Split the month into living costs, debt, investing and what remains saved.", to: "/budget-planner", cta: "Open budget planner", label: "Saved but not yet invested", big: formatExampleInr(EXAMPLE_RESULTS.savedNotInvested, 0), sub: "after living costs, amortised EMI and SIP", phoneLabel: "Saved but not yet invested", phoneBig: formatExampleInr(EXAMPLE_RESULTS.savedNotInvested, 0) },
  { q: "Is your wealth actually growing?", body: "Track assets, loans and investments in one net-worth line.", to: "/net-worth-calculator", cta: "Open net worth", label: "Net worth", big: formatExampleInr(EXAMPLE_RESULTS.netWorth), sub: "assets minus liabilities · forward illustration, not history", phoneLabel: "Monthly savings", phoneBig: `+${formatExampleInr(EXAMPLE_RESULTS.monthlySavings, 0)}` },
];

export function ShowcaseRows() {
  const [active, setActive] = useState(0);
  return (
    <Surface surface="green-tint" innerClassName="max-w-6xl mx-auto">
      <p className="type-eyebrow text-accent-forest">Try the decision before you live with it</p>
      <div className="mt-5 grid grid-cols-4 gap-1 rounded-[10px] border border-line bg-surface-cream p-1 md:hidden" role="tablist" aria-label="Example calculators">{["SIP", "FIRE", "Budget", "Net worth"].map((label, index) => <button key={label} type="button" role="tab" aria-selected={active === index} onClick={() => setActive(index)} className={`min-h-11 rounded-[8px] px-2 text-xs ${active === index ? "bg-accent-forest text-surface-cream" : "text-ink-soft"}`}>{label}</button>)}</div>
      <div className="mt-6 md:hidden" role="tabpanel"><ShowcaseRow key={active} row={ROWS[active] ?? ROWS[0]} index={active} compact /></div>
      <div className="mt-6 hidden space-y-20 md:block sm:space-y-28">
         {ROWS.map((r, i) => <ShowcaseRow key={r.q} row={r} index={i} />)}
      </div>
    </Surface>
  );
}

/* ---------- Dark interlude ---------- */
export function Interlude() {
  return (
    <Surface surface="ink" grain className="lamplight" innerClassName="relative z-10 max-w-5xl mx-auto !py-16 sm:!py-40 text-center">
      <p className="type-h2 text-surface-cream">
         Your money isn't a spreadsheet. <span className="italic text-jade">It's a story.</span>
      </p>
    </Surface>
  );
}

/* ---------- Life stages ---------- */
export function LifeStages() {
  const [active, setActive] = useState(0);
  const stage = STAGES[active] ?? STAGES[0];
  return (
    <Surface surface="sand" innerClassName="max-w-6xl mx-auto">
      <p className="type-eyebrow text-ink-soft">Where are you right now?</p>
      <h2 className="mt-3 type-h2 text-ink-body">The same money system, for a different season.</h2>
      <div className="mt-8 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div role="tablist" aria-label="Life stage" className="divide-y divide-line border-y border-line">
          {STAGES.map((item, index) => <button key={item.label} type="button" role="tab" aria-selected={active === index} onClick={() => setActive(index)} className={`flex min-h-11 w-full items-center justify-between py-3 text-left text-base transition-colors ${active === index ? "font-semibold text-accent-forest" : "text-ink-soft hover:text-ink-body"}`}><span>{item.label}</span><span className="num text-xs">0{index + 1}</span></button>)}
        </div>
        <div role="tabpanel" className="border-l-2 border-accent-forest pl-6 sm:pl-9">
          <p className="font-display text-2xl leading-tight text-ink-body sm:text-3xl">{stage.title}</p>
          <p className="mt-4 max-w-xl type-body-lg text-ink-soft">{stage.body}</p>
          <StageCue index={active} />
          <Link to={stage.to} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-forest underline underline-offset-4">{stage.cta} <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </Surface>
  );
}

/** Small computed cue per stage, from EXAMPLE_PROFILE only. */
function StageCue({ index }: { index: number }) {
  const r = EXAMPLE_RESULTS;
  const cover = EXAMPLE_PROFILE.lifeCover / (EXAMPLE_PROFILE.takeHomePay * 12 * 10);
  const rows: [string, number, string][] = [
    ["Emergency runway", r.runwayMonths / 6, `${r.runwayMonths.toFixed(1)} of 6 months`],
    ["", 0, ""],
    ["Life cover vs 10× yearly income", cover, `${Math.round(cover * 100)}% · rule of thumb`],
    ["Progress to FIRE number", r.totalAssets / r.fire.todayRupees, `${Math.round((r.totalAssets / r.fire.todayRupees) * 100)}% · today's rupees`],
  ];
  const [label, pct, note] = rows[index] ?? rows[0];
  return (
    <div className="mt-5 max-w-sm">
      {index === 1 ? (
        <LineChart label="Example SIP compounding" height={70} format={(n) => formatExampleInr(n)} points={[0, 5, 10, 15, 20].map((y) => ({ x: `Yr ${y}`, y: sipFV(EXAMPLE_PROFILE.monthlySip, EXAMPLE_PROFILE.expectedReturn, y) }))} />
      ) : (
        <><div className="flex justify-between text-[12px]"><span className="text-ink-soft">{label}</span><span className="num text-ink">{note}</span></div><div className="mt-1.5"><HBar value={pct * 100} /></div></>
      )}
      <p className="mt-2 text-[10px] uppercase tracking-[0.14em] text-ink-soft">Example result · not a real user{index === 1 ? " · 12% assumed" : ""}</p>
    </div>
  );
}

/* ---------- Learn / Playbooks teasers ---------- */
export function MoneyExplained() {
  return (
    <Surface surface="cream" innerClassName="max-w-6xl mx-auto">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><p className="type-eyebrow text-ink-soft">Money, explained</p><h2 className="mt-3 type-h2 text-ink-body">Enough to act. Never enough to bore you.</h2></div>
        <Link to="/learn" className="text-sm font-semibold text-accent-forest underline underline-offset-4">All reads →</Link>
      </div>
       <div className="scrollbar-none mt-8 flex max-w-full snap-x gap-3 overflow-x-auto pr-5 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:pr-0">
        {READS.map((r) => (
           <Link key={r.to} to={r.to} className="group flex min-w-[16rem] snap-start flex-col rounded-2xl border border-line bg-card p-5 transition-shadow hover:shadow-soft md:min-w-0 md:p-6">
            <span className="type-eyebrow text-accent-terracotta">{r.kind}</span>
            <h3 className="mt-3 font-display text-2xl leading-snug text-ink-body">{r.title}</h3>
            <p className="mt-2 flex-1 text-sm text-ink-soft">{r.body}</p>
            <ArrowRight className="mt-5 h-4 w-4 text-accent-forest transition-transform group-hover:translate-x-1" />
          </Link>
        ))}
      </div>
    </Surface>
  );
}
