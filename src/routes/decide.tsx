import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState, type ReactNode } from "react";
import { CalcPage, calcSchemas, ogImageMeta, SITE } from "@/components/CalcPage";

const PATH = "/decide";
const NAME = "Decision Engine — Should I do it? | Vybe Money";
const DESC =
  "Money decisions, made simple. Sell or hold? MF vs FD? Buy a house or keep renting? Prepay the loan or invest? Vybe Money's decision engine gives you a clear verdict with the numbers behind it — in seconds.";

export const Route = createFileRoute("/decide")({
  head: () => ({
    meta: [
      { title: "Money Decision Engine — Should I Sell, Buy, Rent, Prepay? | Vybe Money" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Money Decision Engine | Vybe Money" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}${PATH}` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Money Decision Engine | Vybe Money" },
      { name: "twitter:description", content: DESC },
      ...ogImageMeta(),
    ],
    links: [{ rel: "canonical", href: `${SITE}${PATH}` }],
    scripts: calcSchemas({ path: PATH, name: NAME, description: DESC, breadcrumbLabel: "Decision Engine" }),
  }),
  component: DecidePage,
});

/* ─────────────────────── shared UI ─────────────────────── */

const fmtINR = (n: number) => {
  if (!isFinite(n)) return "—";
  const abs = Math.abs(n);
  const sign = n < 0 ? "-" : "";
  if (abs >= 1e7) return `${sign}₹${(abs / 1e7).toFixed(2)} Cr`;
  if (abs >= 1e5) return `${sign}₹${(abs / 1e5).toFixed(2)} L`;
  return `${sign}₹${Math.round(abs).toLocaleString("en-IN")}`;
};

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="text-[11px] uppercase tracking-widest text-ink-soft font-mono">{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  );
}

function Num({
  value,
  onChange,
  step = 1,
  suffix,
  prefix,
}: {
  value: number;
  onChange: (n: number) => void;
  step?: number;
  suffix?: string;
  prefix?: string;
}) {
  const [txt, setTxt] = useState(String(value));
  return (
    <div className="flex items-center rounded-lg bg-cream ring-1 ring-line/70 focus-within:ring-sage px-3">
      {prefix && <span className="text-ink-soft text-sm mr-1">{prefix}</span>}
      <input
        inputMode="decimal"
        value={txt}
        onFocus={() => setTxt(String(value))}
        onChange={(e) => {
          setTxt(e.target.value);
          const n = Number(e.target.value.replace(/,/g, ""));
          if (!isNaN(n)) onChange(n);
        }}
        onBlur={() => setTxt(value.toLocaleString("en-IN"))}
        step={step}
        className="w-full bg-transparent py-2.5 text-sm outline-none tabular-nums"
      />
      {suffix && <span className="text-ink-soft text-sm ml-1">{suffix}</span>}
    </div>
  );
}

type Verdict = "go" | "wait" | "no";

function VerdictCard({
  verdict,
  headline,
  reason,
  numbers,
  askCoach,
}: {
  verdict: Verdict;
  headline: string;
  reason: string;
  numbers: { label: string; value: string }[];
  askCoach: string;
}) {
  const tone =
    verdict === "go"
      ? "bg-sage/10 ring-sage/40 text-sage"
      : verdict === "wait"
        ? "bg-butter/25 ring-butter/50 text-ink"
        : "bg-terracotta/10 ring-terracotta/40 text-terracotta";
  const badge = verdict === "go" ? "Go for it" : verdict === "wait" ? "Wait / rethink" : "Don't do it";
  return (
    <div className={`rounded-2xl ring-1 p-5 ${tone}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-mono uppercase tracking-widest">Verdict</span>
        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-cream/70 text-ink">{badge}</span>
      </div>
      <h3 className="font-display text-2xl text-ink leading-tight">{headline}</h3>
      <p className="text-sm text-ink-soft mt-2">{reason}</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
        {numbers.map((n) => (
          <div key={n.label} className="rounded-lg bg-cream/70 ring-1 ring-line/50 px-3 py-2">
            <div className="text-[10px] uppercase tracking-widest text-ink-soft font-mono">{n.label}</div>
            <div className="text-sm font-semibold text-ink tabular-nums">{n.value}</div>
          </div>
        ))}
      </div>
      <Link
        to="/coach"
        search={{ q: askCoach } as never}
        className="inline-flex mt-4 items-center gap-2 text-xs font-semibold text-sage hover:underline"
      >
        🤖 Ask Vybe Coach to explain →
      </Link>
    </div>
  );
}

function Panel({ children }: { children: ReactNode }) {
  return <div className="rounded-2xl bg-cream-2 ring-1 ring-line/60 p-5 space-y-4">{children}</div>;
}

/* ─────────────────────── decision engines ─────────────────────── */

function SellOrHold() {
  const [buy, setBuy] = useState(100000);
  const [now, setNow] = useState(160000);
  const [years, setYears] = useState(3);
  const [thesis, setThesis] = useState<"yes" | "no" | "unsure">("yes");
  const gain = now - buy;
  const cagr = buy > 0 ? Math.pow(now / buy, 1 / Math.max(0.1, years)) - 1 : 0;
  const isLTCG = years >= 1;
  const taxable = Math.max(0, gain - (isLTCG ? 125000 : 0));
  const tax = taxable * (isLTCG ? 0.125 : 0.2);
  const netGain = gain - tax;

  let verdict: Verdict = "wait";
  let headline = "Trim, don't dump.";
  let reason = "";
  if (thesis === "no") {
    verdict = "go";
    headline = "Sell. Your thesis broke.";
    reason = "If the reason you bought no longer holds, price doesn't matter — exit and redeploy.";
  } else if (cagr > 0.25 && thesis === "unsure") {
    verdict = "wait";
    headline = "Book part. Ride the rest.";
    reason = `A ${(cagr * 100).toFixed(0)}% CAGR is unusually strong. Trim 25–33% to lock gains, let the winner run.`;
  } else if (thesis === "yes" && cagr > 0) {
    verdict = "no";
    headline = "Hold. Compounding is your edge.";
    reason = "Thesis intact, in profit — selling triggers tax and forces a re-entry decision. Do nothing.";
  } else {
    verdict = "wait";
    headline = "Give it more time.";
    reason = "Losers can turn if the thesis holds. Set a review date 6 months out.";
  }

  return (
    <Panel>
      <div className="grid gap-3 sm:grid-cols-4">
        <Field label="Buy price"><Num value={buy} onChange={setBuy} step={1000} prefix="₹" /></Field>
        <Field label="Current value"><Num value={now} onChange={setNow} step={1000} prefix="₹" /></Field>
        <Field label="Years held"><Num value={years} onChange={setYears} step={0.5} suffix="yr" /></Field>
        <Field label="Original thesis still true?">
          <select value={thesis} onChange={(e) => setThesis(e.target.value as typeof thesis)} className="w-full rounded-lg bg-cream ring-1 ring-line/70 px-3 py-2.5 text-sm">
            <option value="yes">Yes</option>
            <option value="unsure">Unsure</option>
            <option value="no">No — it broke</option>
          </select>
        </Field>
      </div>
      <VerdictCard
        verdict={verdict}
        headline={headline}
        reason={reason}
        numbers={[
          { label: "Gain", value: fmtINR(gain) },
          { label: "CAGR", value: `${(cagr * 100).toFixed(1)}%` },
          { label: isLTCG ? "LTCG @ 12.5%" : "STCG @ 20%", value: fmtINR(tax) },
          { label: "Net after tax", value: fmtINR(netGain) },
        ]}
        askCoach={`I bought at ₹${buy}, worth ₹${now} after ${years} years — should I sell or hold?`}
      />
    </Panel>
  );
}

function MfVsFd() {
  const [amt, setAmt] = useState(500000);
  const [years, setYears] = useState(5);
  const [fd, setFd] = useState(7);
  const [mf, setMf] = useState(11);
  const [slab, setSlab] = useState(30);
  const fdFv = amt * Math.pow(1 + fd / 100, years);
  const fdInterest = fdFv - amt;
  const fdTax = fdInterest * (slab / 100);
  const fdNet = fdFv - fdTax;
  const mfFv = amt * Math.pow(1 + mf / 100, years);
  const mfGain = mfFv - amt;
  const mfTax = years >= 1 ? Math.max(0, mfGain - 125000) * 0.125 : mfGain * 0.2;
  const mfNet = mfFv - mfTax;
  const diff = mfNet - fdNet;
  const verdict: Verdict = years >= 5 ? "go" : years >= 3 ? "wait" : "no";
  const headline =
    verdict === "go" ? "Equity MF wins. Comfortably." : verdict === "wait" ? "Split it: 60% MF, 40% FD." : "Stay in FD.";
  const reason =
    verdict === "go"
      ? "Over 5+ years, equity's edge over post-tax FD is worth the volatility."
      : verdict === "wait"
        ? "3–5 year horizon is the messy middle. Hybrid the decision."
        : "Under 3 years, sequence risk kills equity. FD (or arbitrage) is honest.";
  return (
    <Panel>
      <div className="grid gap-3 sm:grid-cols-5">
        <Field label="Amount"><Num value={amt} onChange={setAmt} step={10000} prefix="₹" /></Field>
        <Field label="Years"><Num value={years} onChange={setYears} step={1} suffix="yr" /></Field>
        <Field label="FD rate"><Num value={fd} onChange={setFd} step={0.25} suffix="%" /></Field>
        <Field label="MF return (est.)"><Num value={mf} onChange={setMf} step={0.5} suffix="%" /></Field>
        <Field label="Your tax slab"><Num value={slab} onChange={setSlab} step={5} suffix="%" /></Field>
      </div>
      <VerdictCard
        verdict={verdict}
        headline={headline}
        reason={reason}
        numbers={[
          { label: "FD net", value: fmtINR(fdNet) },
          { label: "MF net", value: fmtINR(mfNet) },
          { label: "Edge", value: fmtINR(diff) },
        ]}
        askCoach={`Should I put ₹${amt} in FD or equity MF for ${years} years? I'm in the ${slab}% tax bracket.`}
      />
    </Panel>
  );
}

function SipIncrease() {
  const [sip, setSip] = useState(20000);
  const [step, setStep] = useState(10);
  const [years, setYears] = useState(20);
  const [ret, setRet] = useState(12);
  const monthly = (m: number) => {
    const r = ret / 100 / 12;
    let bal = 0;
    let cur = m;
    for (let y = 0; y < years; y++) {
      for (let mo = 0; mo < 12; mo++) bal = (bal + cur) * (1 + r);
      cur *= 1 + step / 100;
    }
    return bal;
  };
  const flat = monthly(sip);
  const stepped = (() => {
    const r = ret / 100 / 12;
    let bal = 0;
    let cur = sip;
    for (let y = 0; y < years; y++) {
      for (let mo = 0; mo < 12; mo++) bal = (bal + cur) * (1 + r);
      cur *= 1 + step / 100;
    }
    return bal;
  })();
  const noStep = (() => {
    const r = ret / 100 / 12;
    let bal = 0;
    for (let y = 0; y < years; y++) for (let mo = 0; mo < 12; mo++) bal = (bal + sip) * (1 + r);
    return bal;
  })();
  const diff = stepped - noStep;
  const verdict: Verdict = step >= 10 ? "go" : step >= 5 ? "wait" : "no";
  return (
    <Panel>
      <div className="grid gap-3 sm:grid-cols-4">
        <Field label="Current monthly SIP"><Num value={sip} onChange={setSip} step={1000} prefix="₹" /></Field>
        <Field label="Annual step-up"><Num value={step} onChange={setStep} step={1} suffix="%" /></Field>
        <Field label="Years"><Num value={years} onChange={setYears} step={1} suffix="yr" /></Field>
        <Field label="Expected return"><Num value={ret} onChange={setRet} step={0.5} suffix="%" /></Field>
      </div>
      <VerdictCard
        verdict={verdict}
        headline={verdict === "go" ? "Step it up. Every year." : verdict === "wait" ? "Bump to at least 10%/yr." : "You're barely keeping pace with inflation."}
        reason={
          verdict === "go"
            ? "A 10% annual step-up compounds faster than most rate arbitrage. It's the single most under-used lever."
            : "Your income likely grows 8–12%/yr. Your SIP should too, or you're saving less in real terms."
        }
        numbers={[
          { label: "No step-up", value: fmtINR(noStep) },
          { label: `With ${step}% step`, value: fmtINR(stepped) },
          { label: "Extra corpus", value: fmtINR(diff) },
        ]}
        askCoach={`Should I increase my SIP of ₹${sip}/month by ${step}% every year for ${years} years?`}
      />
      <p className="text-[10px] text-ink-soft">Flat baseline ({fmtINR(flat)}) shown for reference.</p>
    </Panel>
  );
}

function BuyVsRent() {
  const [price, setPrice] = useState(15000000);
  const [rent, setRent] = useState(45000);
  const [years, setYears] = useState(10);
  const [loanRate, setLoanRate] = useState(8.5);
  const [mfRet, setMfRet] = useState(11);
  const [down, setDown] = useState(20);
  const [propGrowth, setPropGrowth] = useState(5);
  const [rentInf, setRentInf] = useState(7);

  const dp = price * (down / 100);
  const loan = price - dp;
  const m = loanRate / 100 / 12;
  const n = 240;
  const emi = m > 0 ? (loan * m * Math.pow(1 + m, n)) / (Math.pow(1 + m, n) - 1) : loan / n;
  // Buy: cash out = DP + EMI × 12 × years (approx interest+principal). Asset = price × (1+g)^years - loan balance.
  const propValue = price * Math.pow(1 + propGrowth / 100, years);
  const bal = (() => {
    let b = loan;
    for (let i = 0; i < years * 12; i++) {
      const interest = b * m;
      b = b - (emi - interest);
    }
    return Math.max(0, b);
  })();
  const buyNet = propValue - bal - dp - emi * 12 * years * 0.15; // 15% carrying costs (tax, maintenance)

  // Rent: invest DP + (EMI - rent) monthly at mfRet.
  let rentCorpus = dp;
  let cur = rent;
  for (let y = 0; y < years; y++) {
    for (let mo = 0; mo < 12; mo++) {
      const invest = Math.max(0, emi - cur);
      rentCorpus = (rentCorpus + invest) * (1 + mfRet / 100 / 12);
    }
    cur *= 1 + rentInf / 100;
  }
  const diff = rentCorpus - buyNet;
  const verdict: Verdict = diff > 500000 ? "no" : diff < -500000 ? "go" : "wait";
  return (
    <Panel>
      <div className="grid gap-3 sm:grid-cols-4">
        <Field label="Home price"><Num value={price} onChange={setPrice} step={100000} prefix="₹" /></Field>
        <Field label="Down payment"><Num value={down} onChange={setDown} step={5} suffix="%" /></Field>
        <Field label="Loan rate"><Num value={loanRate} onChange={setLoanRate} step={0.25} suffix="%" /></Field>
        <Field label="Rent (equivalent)"><Num value={rent} onChange={setRent} step={1000} prefix="₹" /></Field>
        <Field label="Horizon"><Num value={years} onChange={setYears} step={1} suffix="yr" /></Field>
        <Field label="Property growth"><Num value={propGrowth} onChange={setPropGrowth} step={0.5} suffix="%" /></Field>
        <Field label="Rent inflation"><Num value={rentInf} onChange={setRentInf} step={0.5} suffix="%" /></Field>
        <Field label="MF return"><Num value={mfRet} onChange={setMfRet} step={0.5} suffix="%" /></Field>
      </div>
      <VerdictCard
        verdict={verdict}
        headline={
          verdict === "go"
            ? "Buy the house."
            : verdict === "no"
              ? "Keep renting. Invest the difference."
              : "It's a lifestyle call, not a math call."
        }
        reason={
          verdict === "go"
            ? "The property beats the invest-the-difference strategy after accounting for EMI, interest and 15% carrying costs."
            : verdict === "no"
              ? "Renting + SIP wins by a meaningful margin over your horizon. Property growth would need to accelerate to change this."
              : "Numbers are close. Buy if you want stability and staying put; rent if you value mobility."
        }
        numbers={[
          { label: "EMI (20yr)", value: fmtINR(emi) },
          { label: "Buy net worth", value: fmtINR(buyNet) },
          { label: "Rent + invest", value: fmtINR(rentCorpus) },
          { label: "Edge (rent vs buy)", value: fmtINR(diff) },
        ]}
        askCoach={`Should I buy a ₹${price} home or keep renting at ₹${rent}/month? ${years}-year horizon.`}
      />
    </Panel>
  );
}

function WhichLoan() {
  const [aRate, setARate] = useState(9);
  const [aTenure, setATenure] = useState(20);
  const [aFee, setAFee] = useState(10000);
  const [bRate, setBRate] = useState(8.6);
  const [bTenure, setBTenure] = useState(20);
  const [bFee, setBFee] = useState(25000);
  const [amount, setAmount] = useState(5000000);
  const calc = (rate: number, tenure: number, fee: number) => {
    const m = rate / 100 / 12;
    const n = tenure * 12;
    const e = m > 0 ? (amount * m * Math.pow(1 + m, n)) / (Math.pow(1 + m, n) - 1) : amount / n;
    return { emi: e, total: e * n + fee, interest: e * n - amount + fee };
  };
  const A = calc(aRate, aTenure, aFee);
  const B = calc(bRate, bTenure, bFee);
  const diff = A.total - B.total;
  const verdict: Verdict = Math.abs(diff) < 20000 ? "wait" : "go";
  return (
    <Panel>
      <div className="grid gap-3 sm:grid-cols-3">
        <Field label="Loan amount"><Num value={amount} onChange={setAmount} step={100000} prefix="₹" /></Field>
        <div />
        <div />
        <div className="rounded-lg ring-1 ring-line/60 p-3 space-y-2">
          <div className="text-xs font-semibold text-ink">Lender A</div>
          <Field label="Rate"><Num value={aRate} onChange={setARate} step={0.05} suffix="%" /></Field>
          <Field label="Tenure"><Num value={aTenure} onChange={setATenure} step={1} suffix="yr" /></Field>
          <Field label="Processing fee"><Num value={aFee} onChange={setAFee} step={1000} prefix="₹" /></Field>
        </div>
        <div className="rounded-lg ring-1 ring-line/60 p-3 space-y-2">
          <div className="text-xs font-semibold text-ink">Lender B</div>
          <Field label="Rate"><Num value={bRate} onChange={setBRate} step={0.05} suffix="%" /></Field>
          <Field label="Tenure"><Num value={bTenure} onChange={setBTenure} step={1} suffix="yr" /></Field>
          <Field label="Processing fee"><Num value={bFee} onChange={setBFee} step={1000} prefix="₹" /></Field>
        </div>
      </div>
      <VerdictCard
        verdict={verdict}
        headline={
          Math.abs(diff) < 20000
            ? "It's a wash. Pick the one with better service."
            : diff > 0
              ? "Take Lender B."
              : "Take Lender A."
        }
        reason={
          Math.abs(diff) < 20000
            ? "Total cost gap is smaller than the annoyance of switching. Base it on prepayment flexibility and turnaround."
            : "Total-cost-of-loan (interest + fees) is the honest comparison, not the headline rate."
        }
        numbers={[
          { label: "A · Total cost", value: fmtINR(A.total) },
          { label: "B · Total cost", value: fmtINR(B.total) },
          { label: "Saving", value: fmtINR(Math.abs(diff)) },
          { label: "A EMI", value: fmtINR(A.emi) },
          { label: "B EMI", value: fmtINR(B.emi) },
        ]}
        askCoach={`Compare a ₹${amount} home loan: Lender A ${aRate}% ${aTenure}yr fee ₹${aFee} vs Lender B ${bRate}% ${bTenure}yr fee ₹${bFee}. Which should I take?`}
      />
    </Panel>
  );
}

function PrepayVsInvest() {
  const [balance, setBalance] = useState(3000000);
  const [rate, setRate] = useState(8.5);
  const [mfRet, setMfRet] = useState(11);
  const [slab, setSlab] = useState(30);
  const postTaxLoan = rate; // home loan interest — assume no 80EE, treat post-tax loan = rate
  const postTaxMf = mfRet - mfRet * 0.125; // approx LTCG drag
  const edge = postTaxMf - postTaxLoan;
  const verdict: Verdict = edge > 1.5 ? "no" : edge < -0.5 ? "go" : "wait";
  return (
    <Panel>
      <div className="grid gap-3 sm:grid-cols-4">
        <Field label="Outstanding loan"><Num value={balance} onChange={setBalance} step={10000} prefix="₹" /></Field>
        <Field label="Loan rate"><Num value={rate} onChange={setRate} step={0.25} suffix="%" /></Field>
        <Field label="MF return (est.)"><Num value={mfRet} onChange={setMfRet} step={0.5} suffix="%" /></Field>
        <Field label="Tax slab"><Num value={slab} onChange={setSlab} step={5} suffix="%" /></Field>
      </div>
      <VerdictCard
        verdict={verdict}
        headline={
          verdict === "go"
            ? "Prepay. Guaranteed return beats hoped return."
            : verdict === "no"
              ? "Keep investing. The spread favours equity."
              : "Do both. 50-50 the surplus."
        }
        reason={
          verdict === "go"
            ? "Loan interest exceeds post-tax MF returns. Prepaying is a risk-free 'return' equal to your loan rate."
            : verdict === "no"
              ? "Equity's post-tax edge over the loan is real. Keep the loan, ride the SIP."
              : "Edge is thin. Split the surplus and reduce regret risk either way."
        }
        numbers={[
          { label: "Loan cost", value: `${rate.toFixed(2)}%` },
          { label: "MF net", value: `${postTaxMf.toFixed(2)}%` },
          { label: "Edge", value: `${edge.toFixed(2)}%` },
          { label: "On balance", value: fmtINR(balance) },
        ]}
        askCoach={`Should I prepay my ₹${balance} home loan at ${rate}% or keep investing in MFs (${mfRet}% expected)?`}
      />
    </Panel>
  );
}

function LeaseVsBuyCar() {
  const [price, setPrice] = useState(1200000);
  const [years, setYears] = useState(5);
  const [rate, setRate] = useState(10);
  const [lease, setLease] = useState(22000);
  const [resale, setResale] = useState(50);
  const m = rate / 100 / 12;
  const n = years * 12;
  const emi = m > 0 ? (price * m * Math.pow(1 + m, n)) / (Math.pow(1 + m, n) - 1) : price / n;
  const buyCost = emi * n - price * (resale / 100);
  const leaseCost = lease * n;
  const diff = leaseCost - buyCost;
  const verdict: Verdict = diff > 100000 ? "go" : diff < -100000 ? "no" : "wait";
  return (
    <Panel>
      <div className="grid gap-3 sm:grid-cols-4">
        <Field label="On-road price"><Num value={price} onChange={setPrice} step={10000} prefix="₹" /></Field>
        <Field label="Ownership years"><Num value={years} onChange={setYears} step={1} suffix="yr" /></Field>
        <Field label="Loan rate"><Num value={rate} onChange={setRate} step={0.25} suffix="%" /></Field>
        <Field label="Lease / EMI-alt"><Num value={lease} onChange={setLease} step={500} prefix="₹" /></Field>
        <Field label="Expected resale"><Num value={resale} onChange={setResale} step={5} suffix="%" /></Field>
      </div>
      <VerdictCard
        verdict={verdict}
        headline={
          verdict === "go"
            ? "Buy the car."
            : verdict === "no"
              ? "Lease — it's cheaper for your horizon."
              : "Coin toss. Pick on convenience."
        }
        reason={
          verdict === "go"
            ? "Total cost of ownership (EMI × months − resale) is well below the lease cash-out."
            : verdict === "no"
              ? "Lease costs less over the horizon, and you're not stuck with a depreciating asset."
              : "Numbers land close. Decide on flexibility, tax structure and how long you'll actually keep it."
        }
        numbers={[
          { label: "Buy TCO", value: fmtINR(buyCost) },
          { label: "Lease TCO", value: fmtINR(leaseCost) },
          { label: "EMI", value: fmtINR(emi) },
          { label: "Edge", value: fmtINR(Math.abs(diff)) },
        ]}
        askCoach={`Should I buy a ₹${price} car on ${years}-year loan at ${rate}% or lease it at ₹${lease}/month?`}
      />
    </Panel>
  );
}

function EmergencyCheck() {
  const [expense, setExpense] = useState(60000);
  const [cash, setCash] = useState(150000);
  const months = cash / Math.max(1, expense);
  const verdict: Verdict = months >= 6 ? "no" : months >= 3 ? "wait" : "go";
  return (
    <Panel>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Monthly expense"><Num value={expense} onChange={setExpense} step={1000} prefix="₹" /></Field>
        <Field label="Cash + liquid funds"><Num value={cash} onChange={setCash} step={10000} prefix="₹" /></Field>
      </div>
      <VerdictCard
        verdict={verdict}
        headline={
          verdict === "no"
            ? "You're covered. Deploy the rest."
            : verdict === "wait"
              ? "Halfway there. Keep building."
              : "Stop investing new money. Fix this first."
        }
        reason={
          verdict === "no"
            ? "6+ months of expenses in liquid form is the target. Anything more is idle."
            : verdict === "wait"
              ? "3–6 months is workable but thin for job loss or medical hit."
              : "One layoff or health event and you're borrowing. Build 3 months minimum, this month."
        }
        numbers={[
          { label: "Cover", value: `${months.toFixed(1)} months` },
          { label: "Target", value: "6 months" },
          { label: "Gap", value: fmtINR(Math.max(0, expense * 6 - cash)) },
        ]}
        askCoach={`I have ₹${cash} in cash and spend ₹${expense}/month. Is my emergency fund enough?`}
      />
    </Panel>
  );
}

/* ─────────────────────── page ─────────────────────── */

const DECISIONS = [
  { id: "sell", label: "Sell or hold?", emoji: "📉", C: SellOrHold },
  { id: "mfvsfd", label: "MF vs FD?", emoji: "🏦", C: MfVsFd },
  { id: "sip", label: "Bump the SIP?", emoji: "📈", C: SipIncrease },
  { id: "buyrent", label: "Buy vs rent?", emoji: "🏠", C: BuyVsRent },
  { id: "loan", label: "Which loan?", emoji: "🧮", C: WhichLoan },
  { id: "prepay", label: "Prepay vs invest?", emoji: "⚖️", C: PrepayVsInvest },
  { id: "carlease", label: "Lease vs buy car?", emoji: "🚗", C: LeaseVsBuyCar },
  { id: "emergency", label: "Emergency fund enough?", emoji: "🛟", C: EmergencyCheck },
] as const;

function DecidePage() {
  const [sel, setSel] = useState<(typeof DECISIONS)[number]["id"]>("sell");
  const active = useMemo(() => DECISIONS.find((d) => d.id === sel)!, [sel]);
  const ActiveComp = active.C;

  return (
    <CalcPage
      eyebrow="Decision Engine · India"
      title="Stop staring at numbers. Get a verdict."
      intro="Every money question ends the same way: what should I actually do? Pick a decision, plug two or three numbers, and Vybe Money tells you Go, Wait or Don't — with the math right beside the call. Rule-based, transparent, and you can always ask the coach to explain."
      plannerTab="home"
      cta="Open the full planner"
      related={[
        { to: "/sip-calculator", label: "SIP Calculator" },
        { to: "/fire-calculator", label: "FIRE Calculator" },
        { to: "/tax-planner", label: "Tax Planner" },
        { to: "/coach", label: "Vybe Coach (AI)" },
      ]}
    >
      <div className="rounded-2xl bg-cream-2 ring-1 ring-line/60 p-4 mb-6">
        <div className="text-[11px] uppercase tracking-widest font-mono text-ink-soft mb-3">Should I…</div>
        <div className="flex flex-wrap gap-2">
          {DECISIONS.map((d) => (
            <button
              key={d.id}
              onClick={() => setSel(d.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                sel === d.id
                  ? "bg-sage text-cream"
                  : "bg-cream border border-line text-ink-soft hover:text-ink hover:border-sage/40"
              }`}
            >
              <span aria-hidden>{d.emoji}</span>
              {d.label}
            </button>
          ))}
        </div>
      </div>

      <ActiveComp />

      <h2 className="font-display text-2xl mt-10">Why a decision engine, not another calculator</h2>
      <p className="text-ink-soft">
        Calculators give you numbers. Numbers are neutral — they don't tell you what to do. The Vybe Money decision engine takes the same math and adds a rule set: an explicit heuristic for each question that translates the numbers into <strong>Go</strong>, <strong>Wait</strong>, or <strong>Don't</strong>. The heuristics aren't magic; they're the kind of frame a good advisor uses. We show the rule right next to the verdict so you can argue with it.
      </p>
      <h2 className="font-display text-2xl mt-8">Transparent, not black-box</h2>
      <p className="text-ink-soft">
        Every verdict shows the underlying numbers — CAGR, post-tax net, edge, EMI, TCO — so you can trace the logic. The optional "Ask the coach" button routes the exact question, with your inputs, into the Vybe Coach chat so you can dig deeper without retyping. Your numbers never leave the browser unless you ask the coach.
      </p>
    </CalcPage>
  );
}
