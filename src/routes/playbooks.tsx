import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

const SITE = "https://vybemoney.co.in";
const PATH = "/playbooks";
const DESC =
  "Life-stage money playbooks for India — Student, First Job, DINK, New Parent, Mid-career, Pre-retire. What to do this year, the SIPs to run, the insurance to buy, the tax moves to make.";

export const Route = createFileRoute("/playbooks")({
  head: () => ({
    meta: [
      { title: "Money Playbooks by Life Stage — Student, First Job, Parent, Pre-Retire · Vybe Money" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Life-stage Money Playbooks · Vybe Money" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}${PATH}` },
      { name: "keywords", content: "money playbook india, financial planning by age, first job finance, dink couple finance, new parent financial planning, pre-retirement checklist india" },
    ],
    links: [{ rel: "canonical", href: `${SITE}${PATH}` }],
  }),
  component: PlaybooksPage,
});

type Section = { title: string; items: string[] };
type Playbook = {
  slug: string;
  emoji: string;
  title: string;
  who: string;
  oneLine: string;
  sections: Section[];
};

const PLAYBOOKS: Playbook[] = [
  {
    slug: "student",
    emoji: "🎓",
    title: "The Student",
    who: "18–22 · college / early skills",
    oneLine: "Learn the language of money before you have any.",
    sections: [
      {
        title: "This month",
        items: [
          "Open a zero-balance savings account in your own name (Jupiter / Fi / Federal Selfie / IDFC First).",
          "Set up UPI, but keep one bank strictly for savings — never link its UPI.",
          "Get a lifetime-free credit card the moment you're eligible (IDFC First LTF or ICICI Amazon Pay). Use it for one small subscription — build history.",
          "Track every rupee for 30 days in the Vybe Budget Planner. Just observe, don't judge.",
        ],
      },
      {
        title: "This year",
        items: [
          "Start a ₹500/month SIP in Nifty 50 Index Fund. Doesn't matter that it's small. It's a rehearsal.",
          "Learn PPF, EPF, ELSS, index funds — one concept per week from Zerodha Varsity.",
          "Get health insurance if not on parents' cover — ₹5L base plan is ~₹6,000/yr at your age.",
          "Never carry a credit card balance. Pay in full, always. That's the whole game.",
        ],
      },
      {
        title: "Don't do",
        items: [
          "Don't buy an endowment / ULIP / money-back policy 'because uncle sells it'.",
          "Don't trade F&O, crypto or 'signal groups'. You are the product, not the trader.",
          "Don't take a personal loan for anything except a laptop for skill-building.",
        ],
      },
    ],
  },
  {
    slug: "first-job",
    emoji: "💼",
    title: "First Job",
    who: "22–27 · first salary, still figuring out",
    oneLine: "The 3 years that decide your next 30. Set the defaults right.",
    sections: [
      {
        title: "In your first 90 days",
        items: [
          "Automate savings first. 20% of in-hand salary to a separate savings account the day it credits.",
          "Emergency fund target: 3 months of expenses in a Liquid Fund or FD. Not equity.",
          "Employer health insurance is not enough — add a personal ₹10L base + ₹90L super-top-up. Combined ≈ ₹8–12K/yr.",
          "Term insurance = 15× annual income. ~₹500–800/month for a 25-year-old, non-smoker. Only pure term, never with returns.",
        ],
      },
      {
        title: "Your first SIP setup",
        items: [
          "60% Nifty 50 / Nifty 500 Index Fund (UTI, Nippon, Navi — pick the cheapest expense ratio).",
          "20% Parag Parikh Flexi Cap OR one active flexi cap you'll actually hold for 10+ years.",
          "10% International (Motilal S&P 500 / Navi Nasdaq 100) if the subscription window is open.",
          "10% Gold via Gold ETF or SGB (SGB tranches).",
          "Step up SIP by 8–10% every year. This one habit doubles your final corpus.",
        ],
      },
      {
        title: "Tax — new vs old",
        items: [
          "At entry-level CTC, new regime almost always wins (higher standard deduction, simpler slabs). Check with Vybe Tax Planner.",
          "If you rent + 80C is maxed + you have NPS, run both regimes annually.",
          "Max out employer NPS (80CCD-2) if offered — it's above the ₹1.5L 80C limit.",
        ],
      },
    ],
  },
  {
    slug: "dink",
    emoji: "🥂",
    title: "DINK / Couple, No Kids",
    who: "27–34 · double income, high optionality",
    oneLine: "The best window in Indian personal finance. Don't sleep on it.",
    sections: [
      {
        title: "The savings sprint",
        items: [
          "Push savings rate to 40–50%. Two incomes, one household — this is the compounding window.",
          "Emergency fund: 6 months of joint expenses, in one spouse's name.",
          "Combined health cover: ₹25L family floater + ₹1Cr super-top-up. Individual term for each spouse (15× own income).",
          "Talk money weekly. 20 minutes on a Sunday. Non-negotiable.",
        ],
      },
      {
        title: "The house question",
        items: [
          "Rent-vs-buy: only buy if you can put 40% down, EMI ≤ 30% of joint in-hand, and you'll stay ≥ 7 years.",
          "If those don't hold, keep renting and SIP the difference. Vybe Home Loan calculator has the real math.",
          "If you buy, take home loan in joint names — both get 80C principal + Section 24 interest deduction.",
        ],
      },
      {
        title: "Investing upgrade",
        items: [
          "Increase equity allocation to 70–80%. You have 25+ years of runway.",
          "Add small & mid cap (10–15% only). Volatile but under-owned by Indians.",
          "Start a separate 'joint dream' portfolio — sabbatical, world trip, early sabbatical. Name it, fund it monthly.",
        ],
      },
    ],
  },
  {
    slug: "new-parent",
    emoji: "🍼",
    title: "New Parent",
    who: "28–38 · first kid, ~10-year horizon to school fees",
    oneLine: "The 3 things you must do in the first year — everything else can wait.",
    sections: [
      {
        title: "First 90 days after the baby",
        items: [
          "Add the baby to your health insurance the day PAN comes. Some insurers cover from day 1 with a rider.",
          "Rewrite your term cover: 20× annual income. Cheaper if you re-price early.",
          "Write a simple Will naming a guardian. Doesn't need a lawyer. Handwritten, signed, two witnesses.",
        ],
      },
      {
        title: "The two goals to fund",
        items: [
          "Higher education: target ₹40–60L in today's money for private engineering / abroad UG. Assume 8% education inflation.",
          "Start a dedicated equity SIP of ₹15–25K/month. Nifty 500 Index + Parag Parikh Flexi Cap, 50/50. Rename the folio 'Kid Education'.",
          "Sukanya Samriddhi (girl child, ~7.6% tax-free) is worth ₹1.5L/year if you'll hold 21 years.",
          "PPF in the child's name is optional — locks money for a very long time.",
        ],
      },
      {
        title: "Don't panic-buy",
        items: [
          "Child ULIPs, 'baby savings plans', 'guaranteed education plans' — all are terrible. Simple SIP + term insurance beats them 2×.",
          "Don't buy a bigger house 'for the kid'. Kids need a room, not square footage.",
          "You don't need to save for their wedding. You need to save for your own retirement first.",
        ],
      },
    ],
  },
  {
    slug: "mid-career",
    emoji: "🚀",
    title: "Mid-career",
    who: "34–45 · peak income, peak obligations",
    oneLine: "Retirement is closer than you feel. Compounding still helps — barely.",
    sections: [
      {
        title: "The corpus check",
        items: [
          "By 40, target 3× annual salary as net worth. By 45, 5×. By 50, 8×.",
          "Run the FIRE calculator quarterly. If FI-year > 60, increase SIPs or cut recurring spend.",
          "Consolidate scattered EPFs from job changes into one UAN. Check EPFO passbook every quarter.",
        ],
      },
      {
        title: "The tax lever nobody uses",
        items: [
          "NPS Tier-1: extra ₹50K deduction under 80CCD(1B), above ₹1.5L 80C limit. That's ₹15K/year saved for a 30%-slab taxpayer.",
          "Employer NPS (80CCD-2) up to 10% (14% for govt) of basic — enrol if not already.",
          "Old regime with HRA + 80C + 80D + NPS + home loan interest often still wins at ₹18–30L salary. Re-check every year.",
        ],
      },
      {
        title: "Insurance re-price",
        items: [
          "Term cover: bump to 20× income. Cheaper to buy at 40 than 50.",
          "Health: move to ₹1Cr+ super-top-up. Big claims come from cancers, transplants, ICU — not fevers.",
          "Critical illness rider: ₹25L covers your income for 2–3 years post-diagnosis. Under-bought in India.",
        ],
      },
    ],
  },
  {
    slug: "pre-retire",
    emoji: "🌅",
    title: "Pre-Retirement",
    who: "50–60 · 5–10 years from stopping work",
    oneLine: "Preserve capital, plan withdrawal, rehearse retirement — in that order.",
    sections: [
      {
        title: "The glide-path",
        items: [
          "Start moving 10% of equity to debt every year from 55. By 60, you want 40–50% in debt (Gilt Funds, Corporate Bond Funds, SCSS, RBI Bonds).",
          "Build a 3-year 'income bucket' of ultra-safe money for post-retirement expenses. Immune to any crash.",
          "Rehearse retirement — live off your projected pension income for 2 months while still working. It's harder than it looks.",
        ],
      },
      {
        title: "Withdrawal engine",
        items: [
          "SCSS: ₹30L limit per person, 8.2% quarterly. Both spouses = ₹60L @ 8.2% = ₹4.92L/yr taxable interest.",
          "PMVVY replaced by SCSS extension; check the current best pension plan on the LIC/PFRDA site.",
          "Annuity (from NPS or LIC) — buy only what you need for the fixed floor. Rest keeps growing in mutual funds.",
          "Systematic Withdrawal Plan (SWP) from equity funds is more tax-efficient than dividend option.",
        ],
      },
      {
        title: "Estate & health",
        items: [
          "Register a Will. Add nominees on every account. Share a 'password vault + doc list' with spouse and one adult child.",
          "Senior health insurance: buy before 60, renewability is guaranteed lifelong after that.",
          "Consider a small critical-illness / cancer cover — most premium jumps happen after 60.",
        ],
      },
    ],
  },
];

function PlaybooksPage() {
  const [active, setActive] = useState(PLAYBOOKS[0].slug);
  const pb = PLAYBOOKS.find((p) => p.slug === active) ?? PLAYBOOKS[0];

  return (
    <div className="min-h-screen bg-cream text-ink">
      <header className="px-4 sm:px-6 pt-6 pb-2 max-w-6xl mx-auto flex items-center justify-between">
        <Link to="/" className="font-display text-2xl text-sage leading-none">
          vybe<span className="text-terracotta">.</span>
        </Link>
        <Link to="/" className="text-[11px] font-mono uppercase tracking-widest text-ink-soft hover:text-sage">
          ← Home
        </Link>
      </header>

      <section className="px-4 sm:px-6 pt-8 pb-6 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-[11px] uppercase tracking-widest text-ink-soft font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-sage animate-pulse" />
          Playbooks · by life stage
        </div>
        <h1 className="mt-6 font-display text-4xl sm:text-5xl leading-tight">
          Where you are is <span className="italic text-terracotta">the</span> plan.
        </h1>
        <p className="mt-4 text-ink-soft max-w-2xl">
          Six honest, India-specific playbooks. Each one tells you what to do this month, this year, and what
          to stop worrying about. No shame, no cross-selling.
        </p>
      </section>

      <section className="px-4 sm:px-6 max-w-6xl mx-auto sticky top-0 bg-cream/85 backdrop-blur z-10 py-3 border-b border-line/60">
        <div className="flex gap-2 overflow-x-auto">
          {PLAYBOOKS.map((p) => (
            <button
              key={p.slug}
              onClick={() => setActive(p.slug)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-colors border ${
                active === p.slug
                  ? "bg-ink text-cream border-ink"
                  : "bg-cream-2 text-ink-soft hover:text-ink border-line"
              }`}
            >
              <span className="mr-1.5">{p.emoji}</span>
              {p.title}
            </button>
          ))}
        </div>
      </section>

      <section className="px-4 sm:px-6 py-10 max-w-4xl mx-auto">
        <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
          {pb.who}
        </div>
        <h2 className="mt-2 font-display text-3xl sm:text-4xl">
          {pb.emoji} {pb.title}
        </h2>
        <p className="mt-3 text-lg text-ink-soft italic">"{pb.oneLine}"</p>

        <div className="mt-10 space-y-8">
          {pb.sections.map((s) => (
            <div key={s.title} className="rounded-3xl bg-cream-2 border border-line p-6">
              <h3 className="font-display text-xl text-terracotta">{s.title}</h3>
              <ul className="mt-4 space-y-3">
                {s.items.map((it) => (
                  <li key={it} className="flex gap-3 text-sm text-ink leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-3xl bg-ink text-cream p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-butter">Ready?</div>
            <p className="mt-1 text-cream">Turn this playbook into numbers in your Vybe planner.</p>
          </div>
          <div className="flex gap-2">
            <Link to="/" className="rounded-full bg-butter text-ink font-semibold text-sm px-5 py-2.5 hover:bg-butter/90">
              Open planner
            </Link>
            <Link to="/consultation" className="rounded-full border border-cream/30 text-cream font-semibold text-sm px-5 py-2.5 hover:bg-cream/10">
              1:1 · ₹199
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
