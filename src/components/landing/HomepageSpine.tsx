import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Surface } from "@/components/Surface";
import { EXAMPLE_PROFILE, EXAMPLE_RESULTS, formatExampleInr } from "@/lib/example-profile";
import { sipFV } from "@/planner/math";
import { usePlanner } from "@/planner/store";

const INSIGHTS = [
  { n: "01", label: "Your strength", title: "Savings", body: "A steady saving habit is supporting this illustrative result." },
  { n: "02", label: "Your opportunity", title: "Emergency fund", body: "More cash runway would make the plan more resilient." },
  { n: "03", label: "Your next move", title: "Build more runway", body: "Add to the emergency fund before increasing long-term risk." },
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
          <div className="mt-5 flex items-end gap-4 border-b border-line pb-7">
             <span className="num example-score ledger-total font-medium leading-[0.8] text-accent-forest">{EXAMPLE_RESULTS.full.overall}</span>
            <div className="pb-1">
               <p className="text-sm font-semibold uppercase text-accent-forest">{EXAMPLE_RESULTS.band.label}</p>
              <p className="mt-1 text-sm text-ink-soft">Illustrative score</p>
            </div>
          </div>
          <p className="mt-6 font-display text-2xl leading-snug text-ink-body sm:text-3xl">
            The number is not the verdict. It is the shortest route to what deserves attention.
          </p>
        </div>
        <div>
          <p className="type-eyebrow text-ink-soft">What your score means — and your next move</p>
          <div className="mt-5 divide-y divide-line border-y border-line">
            {INSIGHTS.map((item) => (
              <div key={item.n} className="grid gap-2 py-5 sm:grid-cols-[3rem_9rem_minmax(0,1fr)] sm:items-baseline">
                <span className="num text-sm text-accent-terracotta">{item.n}</span>
                <span className="text-xs font-semibold uppercase text-ink-soft">{item.label}</span>
                <div><h3 className="text-base font-semibold text-ink-body">{item.title}</h3><p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.body}</p></div>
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
      <div className="mt-12 flex flex-col items-center">
        <Link to="/vybe-score" className="rounded-[10px] border border-accent-forest bg-accent-forest px-6 py-3 text-sm font-semibold text-surface-cream">Vybe Score</Link>
        <span className="h-10 w-px bg-line" aria-hidden />
        <div className="relative w-full">
          <span className="absolute left-[16.66%] right-[16.66%] top-0 hidden h-px bg-line md:block" aria-hidden />
          <div className="grid gap-8 md:grid-cols-3 md:gap-6">
            {BRANCHES.map((b) => (
              <div key={b.title} className="flex flex-col items-center">
                <span className="hidden h-8 w-px bg-line md:block" aria-hidden />
                <h3 className="font-display text-3xl text-ink-body">{b.title}</h3>
                <ul className="mt-4 w-full max-w-xs divide-y divide-line border-y border-line">
                  {b.tools.map(([label, to]) => (
                    <li key={to}><Link to={to} className="group flex items-center justify-between py-3 text-sm text-ink-body hover:text-accent-forest">{label}<ArrowRight className="h-3.5 w-3.5 text-ink-soft transition-transform group-hover:translate-x-1" /></Link></li>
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

function Bars({ values }: { values: number[] }) {
  const max = Math.max(...values);
  return (
    <div className="flex h-24 items-end gap-1.5" aria-hidden>
      {values.map((v, i) => <span key={i} className={`flex-1 rounded-t-sm ${i === values.length - 1 ? "bg-accent-forest" : "bg-surface-green-tint"}`} style={{ height: `${(v / max) * 100}%` }} />)}
    </div>
  );
}

function ShowcaseRow({ row, index }: { row: Row; index: number }) {
  const [value, setValue] = useState(index === 0 ? 5000 : index === 1 ? 5 : index === 2 ? 18400 : 7200);
  const display = index === 0 ? `+₹${(value * 728 / 100000).toFixed(1)} L` : index === 1 ? `${2049 - value}` : index === 2 ? `₹${value.toLocaleString("en-IN")}` : `+₹${value.toLocaleString("en-IN")}`;
  const min = index === 0 ? 1000 : index === 1 ? 1 : index === 2 ? 5000 : 1000;
  const max = index === 0 ? 25000 : index === 1 ? 10 : index === 2 ? 50000 : 25000;
  const step = index === 0 ? 1000 : index === 1 ? 1 : index === 2 ? 1000 : 500;
  return <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"><div className={index % 2 ? "lg:order-2" : ""}><h2 className="type-h2 text-ink-body">{row.q}</h2><p className="mt-4 max-w-md type-body-lg text-ink-soft">{row.body}</p><label className="mt-6 block max-w-sm text-xs font-medium text-ink-soft"><span className="flex justify-between"><span>{index === 0 ? "Extra each month" : index === 1 ? "Years earlier" : index === 2 ? "Free to spend" : "Monthly change"}</span><span className="num amount text-ink">{index === 1 ? value : `₹${value.toLocaleString("en-IN")}`}</span></span><input className="vybe mt-3" type="range" min={min} max={max} step={step} value={value} onChange={(e) => setValue(Number(e.target.value))} /></label><Link to={row.to} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent-forest underline underline-offset-4">Open the full calculator <ArrowRight className="h-4 w-4" /></Link></div><div className="relative pb-10 pr-8 sm:pr-16"><DeviceFrame kind="desktop"><p className="text-[10px] uppercase text-ink-soft">Example result · not a real user</p><p className="mt-3 text-xs uppercase text-ink-soft">{row.label}</p><p className="num ledger-total amount mt-1 inline-block text-3xl font-medium text-ink-body sm:text-4xl">{row.big}</p><p className="mt-2 text-xs text-ink-soft">{row.sub}<sup>1</sup></p><div className="mt-5 border-t border-line pt-4"><Bars values={row.bars} /></div><p className="mt-3 text-[10px] text-ink-soft">¹ Illustrative example; assumptions shown above.</p></DeviceFrame><div className="absolute bottom-0 right-0"><DeviceFrame kind="phone"><p className="text-[10px] uppercase text-ink-soft">{row.phoneLabel}</p><p className="num amount mt-1 text-2xl font-medium text-accent-forest">{display}</p><p className="mt-3 text-[10px] text-ink-soft">Example result · not a real user</p></DeviceFrame></div></div></div>;
}

type Row = { q: string; body: string; to: string; cta: string; label: string; big: string; sub: string; phoneLabel: string; phoneBig: string; bars: number[] };
const ROWS: Row[] = [
  { q: `What if you save ${formatExampleInr(EXAMPLE_RESULTS.sip.extraMonthly, 0)} more?`, body: "See how a slightly bigger SIP compounds into a different future.", to: "/sip-calculator", cta: "Open SIP calculator", label: "Corpus in 20 years", big: formatExampleInr(EXAMPLE_RESULTS.sip.corpus), sub: `${formatExampleInr(EXAMPLE_RESULTS.sip.monthly, 0)}/mo · ${EXAMPLE_RESULTS.sip.rate}% assumed · ${EXAMPLE_RESULTS.sip.years} years`, phoneLabel: `Extra from +${formatExampleInr(EXAMPLE_RESULTS.sip.extraMonthly, 0)}`, phoneBig: `+${formatExampleInr(EXAMPLE_RESULTS.sip.extraCorpus)}`, bars: [8, 14, 22, 33, 48, 68, 94] },
  { q: "Retire five years earlier?", body: "Find the number that makes work optional, and the date you reach it.", to: "/fire-calculator", cta: "Open FIRE calculator", label: "FIRE number", big: formatExampleInr(EXAMPLE_RESULTS.fire.todayRupees), sub: `${EXAMPLE_RESULTS.fire.multiple}× yearly expenses · today's rupees`, phoneLabel: "Projected at age 55", phoneBig: formatExampleInr(EXAMPLE_RESULTS.fire.projectedCorpus), bars: [10, 18, 27, 39, 54, 72, 96] },
  { q: "Where did your money go?", body: "Split the month into needs, wants and future — and see what is truly free.", to: "/budget-planner", cta: "Open budget planner", label: "Free to spend", big: formatExampleInr(EXAMPLE_RESULTS.freeToSpend, 0), sub: "after living costs, EMIs and SIP", phoneLabel: "Saved this month", phoneBig: formatExampleInr(EXAMPLE_RESULTS.monthlySavings, 0), bars: [40, 22, 18, 12, 30] },
  { q: "Is your wealth actually growing?", body: "Track assets, loans and investments in one net-worth line.", to: "/net-worth-calculator", cta: "Open net worth", label: "Net worth", big: formatExampleInr(EXAMPLE_RESULTS.netWorth), sub: "assets minus liabilities", phoneLabel: "Monthly savings", phoneBig: `+${formatExampleInr(EXAMPLE_RESULTS.monthlySavings, 0)}`, bars: [30, 32, 35, 34, 38, 41, 44] },
];

export function ShowcaseRows() {
  return (
    <Surface surface="green-tint" innerClassName="max-w-6xl mx-auto">
      <p className="type-eyebrow text-accent-forest">Try the decision before you live with it</p>
      <div className="mt-6 space-y-20 sm:space-y-28">
         {ROWS.map((r, i) => <ShowcaseRow key={r.q} row={r} index={i} />)}
      </div>
    </Surface>
  );
}

/* ---------- Dark interlude ---------- */
export function Interlude() {
  return (
    <Surface surface="ink" grain className="lamplight" innerClassName="relative z-10 max-w-5xl mx-auto !py-28 sm:!py-40 text-center">
      <p className="font-display text-5xl leading-[1.05] text-surface-cream sm:text-7xl lg:text-8xl">
        Your money isn't a spreadsheet. <span className="italic text-jade">It's a story.</span>
      </p>
    </Surface>
  );
}

/* ---------- Privacy with diagram ---------- */
export function PrivacyPromise() {
  const cols = [
    { icon: Laptop, title: "On your device", items: ["Quiz answers while you use it signed out", "Your plan, until you choose to sign in"] },
    { icon: Cloud, title: "In your account (optional)", items: ["Your plan, so it follows you across devices", "Score history, only if you save it"] },
    { icon: X, title: "Never asked for", items: ["Bank logins", "Phone number", "Figures in reminder emails"] },
  ];
  return (
    <Surface surface="cream" innerClassName="max-w-6xl mx-auto">
      <div className="max-w-2xl">
        <p className="type-eyebrow text-accent-forest">Privacy</p>
        <h2 className="mt-3 type-h2 text-ink-body">Your money should feel private.</h2>
      </div>
      <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
        {cols.map(({ icon: Icon, title, items }, i) => (
          <div key={title} className="bg-surface-cream p-6">
            <div className="flex items-center gap-3"><Icon className={`h-5 w-5 ${i === 2 ? "text-accent-terracotta" : "text-accent-forest"}`} strokeWidth={1.5} /><h3 className="text-sm font-semibold text-ink-body">{title}</h3></div>
            <ul className="mt-4 space-y-2">
              {items.map((t) => <li key={t} className="flex gap-2 text-sm text-ink-soft">{i === 2 ? <X className="mt-0.5 h-3.5 w-3.5 shrink-0" /> : <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-forest" />}{t}</li>)}
            </ul>
          </div>
        ))}
      </div>
       <Link to="/how-your-data-is-stored" className="mt-5 inline-block text-sm font-semibold text-accent-forest underline underline-offset-4">See exactly how your data is stored →</Link>
       <p className="mt-8 border-t border-line pt-4 text-xs text-ink-soft">Where our numbers come from: RBI · EPFO · Income Tax Department · SEBI</p>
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
          {STAGES.map((item, index) => <button key={item.label} type="button" role="tab" aria-selected={active === index} onClick={() => setActive(index)} className={`flex min-h-11 w-full items-center justify-between py-4 text-left text-base transition-colors ${active === index ? "font-semibold text-accent-forest" : "text-ink-soft hover:text-ink-body"}`}><span>{item.label}</span><span className="num text-xs">0{index + 1}</span></button>)}
        </div>
        <div role="tabpanel" className="border-l-2 border-accent-forest pl-6 sm:pl-9">
          <p className="font-display text-3xl leading-tight text-ink-body sm:text-4xl">{stage.title}</p>
          <p className="mt-4 max-w-xl type-body-lg text-ink-soft">{stage.body}</p>
          <Link to={stage.to} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-forest underline underline-offset-4">{stage.cta} <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </Surface>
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
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {READS.map((r) => (
          <Link key={r.to} to={r.to} className="group flex flex-col rounded-2xl border border-line bg-card p-6 transition-shadow hover:shadow-soft">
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
