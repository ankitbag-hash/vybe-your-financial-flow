import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Eye, LockKeyhole, ShieldCheck } from "lucide-react";
import { Surface } from "@/components/Surface";

const INSIGHTS = [
  { n: "01", label: "Strength", title: "Your loans are manageable", body: "Debt is taking a small enough share of the month to leave you room." },
  { n: "02", label: "Opportunity", title: "Your savings pace can rise", body: "A small payday transfer would improve the part of your score with the most room." },
  { n: "03", label: "Next move", title: "Move ₹3,000 on payday", body: "One specific action is easier to repeat than a complete financial makeover." },
] as const;

const HOME = [
  { title: "Vybe Score", tools: "Health check · benchmark · next move" },
  { title: "Plan", tools: "Planner · Budget · SIP · Retirement · FIRE" },
  { title: "Track", tools: "Net worth · Portfolio · Score history · Household" },
  { title: "Decide", tools: "What-if · Decision engine · Money coach · Cards" },
] as const;

const STAGES = [
  { label: "Starting out", title: "Make the first salary last", body: "See what is truly free to spend after savings, rent and the bills that repeat.", to: "/budget-planner", cta: "Shape the month" },
  { label: "Building", title: "Turn a habit into momentum", body: "Connect today’s SIP to the future date when work becomes optional.", to: "/sip-calculator", cta: "Project the habit" },
  { label: "Family years", title: "Make one plan hold two lives", body: "Put shared goals, loans and safety buffers in the same honest picture.", to: "/household", cta: "Check together" },
  { label: "Freedom ahead", title: "Replace ‘someday’ with a date", body: "Test retirement and FIRE choices without changing the plan you already saved.", to: "/retirement-calculator", cta: "Find the date" },
] as const;

const LESSONS = [
  { k: "01", title: "What your Vybe Score measures", to: "/vybe-score" },
  { k: "02", title: "Why consistency can beat a better return", to: "/learn" },
  { k: "03", title: "How to spend without losing the future", to: "/playbooks" },
] as const;

export function ScoreMeaning() {
  return (
    <Surface surface="sand" innerClassName="max-w-6xl mx-auto">
      <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
        <div>
          <p className="type-eyebrow text-ink-soft">An example, not a testimonial</p>
          <div className="mt-5 flex items-end gap-4 border-b border-line pb-7">
            <span className="num text-[6.5rem] font-medium leading-[0.8] text-accent-forest sm:text-[8rem]">68</span>
            <div className="pb-1">
              <p className="text-sm font-semibold uppercase text-accent-forest">On track</p>
              <p className="mt-1 text-sm text-ink-soft">Illustrative score</p>
            </div>
          </div>
          <p className="mt-6 font-display text-2xl leading-snug text-ink-body sm:text-3xl">
            The number is not the verdict. It is the shortest route to what deserves attention.
          </p>
        </div>
        <div>
          <p className="type-eyebrow text-ink-soft">What the score gives you</p>
          <div className="mt-5 divide-y divide-line border-y border-line">
            {INSIGHTS.map((item) => (
              <div key={item.n} className="grid gap-2 py-5 sm:grid-cols-[4rem_9rem_minmax(0,1fr)] sm:items-baseline">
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

export function FinancialHome() {
  return (
    <Surface surface="ink" grain id="how-vybe-works" className="scroll-mt-16" innerClassName="max-w-6xl mx-auto">
      <div className="max-w-3xl">
        <p className="type-eyebrow text-amber">One financial home</p>
        <h2 className="mt-3 type-display text-surface-cream">Your money is connected. <span className="italic text-jade">So are your tools.</span></h2>
      </div>
      <ol className="mt-10 border-y border-inkwell-line lg:grid lg:grid-cols-4 lg:divide-x lg:divide-inkwell-line">
        {HOME.map((step, index) => (
          <li key={step.title} className="relative border-b border-inkwell-line py-6 last:border-b-0 lg:border-b-0 lg:px-6 first:lg:pl-0 last:lg:pr-0">
            <div className="flex items-center gap-3"><span className="num text-xs text-amber">0{index + 1}</span><h3 className="font-display text-2xl text-surface-cream">{step.title}</h3></div>
            <p className="mt-3 text-sm leading-relaxed text-on-inkwell-soft">{step.tools}</p>
            {index < HOME.length - 1 ? <ArrowDown className="absolute -bottom-3 right-2 h-6 w-6 rounded-full bg-surface-ink p-1 text-jade lg:hidden" aria-hidden /> : null}
          </li>
        ))}
      </ol>
      <div className="mt-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <p className="font-display text-2xl text-surface-cream">Change one number. See what it changes across your financial life.</p>
        <Link to="/plan" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-jade underline underline-offset-4">Open your financial home <ArrowRight className="h-4 w-4" /></Link>
      </div>
    </Surface>
  );
}

export function WhatIfPreview() {
  return (
    <Surface surface="green-tint" innerClassName="max-w-6xl mx-auto">
      <div className="grid gap-9 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="type-eyebrow text-accent-forest">What if…</p>
          <h2 className="mt-3 type-h2 text-ink-body">Try the decision before you live with it.</h2>
          <p className="mt-4 max-w-xl type-body-lg text-ink-soft">Raise a SIP. Add an EMI. Retire two years earlier. See the ripple across the plan without changing anything you saved.</p>
          <Link to="/what-if" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-forest underline underline-offset-4">Open the simulator <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="border-y border-line py-6">
          <div className="flex items-center justify-between text-sm"><span className="text-ink-soft">Monthly SIP</span><span className="num text-ink-body">₹15,000 → ₹20,000</span></div>
          <div className="my-5 h-2 overflow-hidden rounded-full bg-surface-cream"><div className="h-full w-[72%] bg-accent-forest" /></div>
          <div className="grid grid-cols-2 gap-5 border-t border-line pt-5"><div><p className="text-xs uppercase text-ink-soft">Future value</p><p className="num mt-1 text-2xl text-ink-body">+₹1.76 Cr</p></div><div><p className="text-xs uppercase text-ink-soft">Freedom date</p><p className="num mt-1 text-2xl text-ink-body">2y earlier</p></div></div>
          <p className="mt-5 text-xs text-ink-soft">Illustrative preview · your result uses your assumptions</p>
        </div>
      </div>
    </Surface>
  );
}

export function PrivacyPromise() {
  return (
    <Surface surface="cream" innerClassName="max-w-6xl mx-auto !py-10">
      <div className="grid gap-6 border-y border-line py-8 md:grid-cols-[1fr_1.3fr] md:items-center">
        <div className="flex items-center gap-4"><LockKeyhole className="h-8 w-8 text-accent-forest" strokeWidth={1.25} /><h2 className="font-display text-3xl text-ink-body">Your numbers stay yours.</h2></div>
        <div className="grid gap-4 sm:grid-cols-2"><p className="flex gap-3 text-sm leading-relaxed text-ink-soft"><Eye className="mt-0.5 h-4 w-4 shrink-0 text-accent-forest" />No bank login. No phone number. No financial figures in reminder emails.</p><p className="flex gap-3 text-sm leading-relaxed text-ink-soft"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-forest" />Use it without an account; sign in only when you want your plan across devices.</p></div>
      </div>
      <Link to="/how-your-data-is-stored" className="mt-4 inline-block text-sm text-accent-forest underline underline-offset-4">See exactly how your data is stored →</Link>
    </Surface>
  );
}

export function LifeStages() {
  const [active, setActive] = useState(0);
  const stage = STAGES[active] ?? STAGES[0];
  return (
    <Surface surface="sand" innerClassName="max-w-6xl mx-auto">
      <p className="type-eyebrow text-ink-soft">Where are you right now?</p>
      <h2 className="mt-3 type-h2 text-ink-body">The same money system, for a different season.</h2>
      <div className="mt-8 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div role="tablist" aria-label="Life stage" className="divide-y divide-line border-y border-line">
          {STAGES.map((item, index) => <button key={item.label} type="button" role="tab" aria-selected={active === index} onClick={() => setActive(index)} className={`flex w-full items-center justify-between py-4 text-left text-base transition-colors ${active === index ? "font-semibold text-accent-forest" : "text-ink-soft hover:text-ink-body"}`}><span>{item.label}</span><span className="num text-xs">0{index + 1}</span></button>)}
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

export function MoneyExplained() {
  return (
    <Surface surface="terracotta-tint" innerClassName="max-w-6xl mx-auto">
      <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
        <div><p className="type-eyebrow text-ink-soft">Money, explained</p><h2 className="mt-3 type-h2 text-ink-body">Enough to act. Never enough to bore you.</h2></div>
        <ol className="divide-y divide-line border-y border-line">{LESSONS.map((lesson) => <li key={lesson.k}><Link to={lesson.to} className="group flex items-center gap-5 py-5"><span className="num text-xs text-accent-terracotta">{lesson.k}</span><span className="flex-1 font-display text-xl text-ink-body sm:text-2xl">{lesson.title}</span><ArrowRight className="h-4 w-4 text-accent-forest transition-transform group-hover:translate-x-1" /></Link></li>)}</ol>
      </div>
    </Surface>
  );
}