import { createFileRoute, Link } from "@tanstack/react-router";
import { MarketingNav } from "@/components/MarketingNav";
import { MarketingFooter } from "@/components/MarketingFooter";
import { canonical } from "@/lib/site";
import { FULL_SCORE_BANDS, FULL_SCORE_WEIGHTS } from "@/planner/insights";

const QUICK = [
  { name: "How much you keep", tag: "Savings rate", weight: "35%", what: "Monthly savings divided by monthly take-home pay.", target: "30% earns full marks; the score scales linearly below that.", source: "30% is a personal-finance rule of thumb, not a population claim." },
  { name: "How much you owe", tag: "Debt load", weight: "25%", what: "Total monthly EMIs divided by monthly take-home pay.", target: "0% is full marks; 40% or more scores zero.", source: "40% is used here as a modelled fixed-obligation ceiling." },
  { name: "Money left over", tag: "Breathing room", weight: "15%", what: "Take-home minus savings minus EMIs, as a share of take-home.", target: "35% of pay left as breathing room earns full marks.", source: "A modelled target based on common budgeting rules." },
  { name: "Pace for your age", tag: "Age-adjusted", weight: "25%", what: "Your savings rate measured against an age-adjusted target.", target: "10% under 25, 15% to 29, 20% to 34, 25% to 39, 30% to 49, 35% from 50.", source: "A modelled ladder: a later start needs a higher savings rate." },
] as const;

const FULL = [
  ["Retirement readiness", FULL_SCORE_WEIGHTS.retirement, "Projected retirement corpus ÷ required corpus", "100% covered"],
  ["Savings rate", FULL_SCORE_WEIGHTS.savings, "Income minus expenses, as a share of income", "30%"],
  ["SIP rate", FULL_SCORE_WEIGHTS.sip, "Monthly SIPs as a share of income", "25%"],
  ["Emergency fund", FULL_SCORE_WEIGHTS.emergency, "Cash / FD divided by monthly expenses", "6 months"],
  ["Debt load", FULL_SCORE_WEIGHTS.debt, "Liabilities as a share of annual income", "Below 100%; score reaches zero at 200%"],
  ["Equity mix", FULL_SCORE_WEIGHTS.equity, "Actual equity share versus an age-adjusted allocation", "max(30%, 100 − age)"],
  ["Life cover", FULL_SCORE_WEIGHTS.insurance, "Recorded term cover as a multiple of annual income", "10×"],
] as const;

export const Route = createFileRoute("/methodology")({
  head: () => ({ meta: [
    { title: "Quick estimate and Full Vybe Score methodology · Vybe Money" },
    { name: "description", content: "The formulas, targets and weights behind Vybe Money's four-input Quick estimate and seven-benchmark Full Vybe Score." },
    { property: "og:title", content: "How Vybe Money's two scores are calculated" },
    { property: "og:description", content: "Four inputs for a quick estimate; seven connected benchmarks for the full plan score." },
    { property: "og:type", content: "article" }, { property: "og:url", content: "https://vybemoney.co.in/methodology" }, { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "How Vybe Money's two scores are calculated" },
    { name: "twitter:description", content: "Four inputs for a quick estimate; seven connected benchmarks for the full plan score." },
  ], links: [{ rel: "canonical", href: canonical("/methodology") }] }), component: MethodologyPage,
});

function MethodologyPage() {
  return <div className="bg-cream text-ink"><MarketingNav /><main id="main">
    <header className="page-wrap max-w-5xl py-14 sm:py-20"><p className="eyebrow text-sage">Methodology</p><h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight sm:text-6xl">Two layers. Both in the open.</h1><p className="mt-5 max-w-2xl text-lg text-ink-soft">The homepage gives a fast directional estimate. Your saved plan uses seven connected benchmarks and more of your real numbers.</p></header>

    <section className="border-y border-line bg-cream-2"><div className="page-wrap max-w-5xl py-12"><p className="eyebrow text-sage">Quick estimate · 4 inputs</p><h2 className="mt-2 font-display text-3xl">A fast first reading</h2><div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">{["Age", "Take-home pay", "Monthly savings", "Monthly EMIs"].map((label, i) => <div key={label} className="border-t border-line py-3"><span className="num text-xs text-ink-soft">0{i + 1}</span><p className="mt-1 text-sm font-semibold">{label}</p></div>)}</div><div className="mt-8 divide-y divide-line border-y border-line">{QUICK.map((item) => <article key={item.name} className="grid gap-4 py-6 md:grid-cols-[180px_1fr]"><div><span className="status-tag">{item.tag}</span><h3 className="mt-2 font-display text-2xl">{item.name}</h3><p className="num mt-1 text-2xl text-sage">{item.weight}</p></div><dl className="grid gap-4 text-sm sm:grid-cols-3"><div><dt className="eyebrow">What it measures</dt><dd className="mt-1">{item.what}</dd></div><div><dt className="eyebrow">Threshold</dt><dd className="mt-1">{item.target}</dd></div><div><dt className="eyebrow">Where the rule comes from</dt><dd className="mt-1 text-ink-soft">{item.source}</dd></div></dl></article>)}</div><div className="mt-6 bg-ink p-5 text-cream"><p className="eyebrow text-on-inkwell-soft">Formula</p><code className="num mt-2 block">0.35·keep + 0.25·owe + 0.15·left + 0.25·pace</code></div></div></section>

    <section className="page-wrap max-w-5xl py-14"><p className="eyebrow text-sage">Full Vybe Score · 7 benchmarks</p><h2 className="mt-2 font-display text-3xl">The score inside your plan</h2><p className="mt-3 max-w-2xl text-ink-soft">Each benchmark becomes a 0–100 sub-score, then the weighted sum is rounded once. No benchmark changes the weights of another.</p><div className="mt-7 divide-y divide-line border-y border-line">{FULL.map(([name, weight, measure, target]) => <div key={name} className="grid gap-2 py-4 sm:grid-cols-[1fr_5rem_1.5fr_1fr]"><strong>{name}</strong><span className="num text-sage">{Math.round(Number(weight) * 100)}%</span><span className="text-sm text-ink-soft">{measure}</span><span className="text-sm">Modelled target · {target}</span></div>)}</div><div className="mt-8 grid gap-3 sm:grid-cols-4">{FULL_SCORE_BANDS.map((band) => <div key={band.id} className="border-t border-line py-4"><p className="num text-sm">{band.min}–{band.max}</p><h3 className="mt-1 font-display text-xl">{band.label}</h3><p className="mt-2 text-sm text-ink-soft">{band.line}</p></div>)}</div></section>

    <section className="border-t border-line bg-sage-soft"><div className="page-wrap max-w-5xl grid gap-8 py-12 md:grid-cols-2"><div><h2 className="font-display text-3xl">Comparisons</h2><p className="mt-3 text-ink-soft">Benchmarks are labelled as modelled targets or rules of thumb. They are not presented as population facts.</p></div><div><h2 className="font-display text-3xl">What this is not</h2><p className="mt-3 text-ink-soft">Not a credit score and not investment advice. It is a planning aid built from your entries and clearly stated rules of thumb.</p></div><p className="border-t border-line pt-4 text-xs text-ink-soft md:col-span-2">Where our numbers come from: RBI · EPFO · Income Tax Department · SEBI</p></div></section>
    <div className="page-wrap max-w-5xl flex gap-3 py-12"><Link to="/" hash="score" className="btn-primary">Take the Quick estimate</Link><Link to="/plan" hash="chapter-1" className="btn-quiet">Open the Full Vybe Score</Link></div>
  </main><MarketingFooter /></div>;
}