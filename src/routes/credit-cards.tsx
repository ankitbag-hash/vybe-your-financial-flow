import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";

const SITE = "https://vybemoney.co.in";
const PATH = "/credit-cards";
const DESC =
  "Curated best credit cards in India for 2026 — reward rates, milestone benefits, lounge access, best-fit spends and honest downsides. Compare HDFC Infinia, Axis Magnus Burgundy, ICICI Emeralde, AmEx MRCC and more.";

export const Route = createFileRoute("/credit-cards")({
  head: () => ({
    meta: [
      { title: "Best Credit Cards India 2026 — Reward Rates, Lounge & Milestones · Vybe Money" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Best Credit Cards India 2026 · Vybe Money" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}${PATH}` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "keywords", content: "best credit cards india 2026, hdfc infinia, axis magnus burgundy, icici emeralde, amex mrcc, tata neu infinity, sbi cashback, credit card rewards, lounge access, milestone benefits, savesage, technofino" },
    ],
    links: [{ rel: "canonical", href: `${SITE}${PATH}` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Best credit cards in India — 2026",
          itemListElement: CARDS.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            url: `${SITE}${PATH}#${c.slug}`,
          })),
        }),
      },
    ],
  }),
  component: CreditCardsPage,
});

type Card = {
  slug: string;
  name: string;
  bank: string;
  tier: "Super-premium" | "Premium" | "Everyday" | "Fuel & travel" | "Cashback";
  fee: string;
  waiver: string;
  reward: string;
  bestFor: string[];
  lounge: string;
  milestone?: string;
  fx: string;
  downside: string;
  applyUrl: string;
};

const CARDS: Card[] = [
  {
    slug: "hdfc-infinia",
    name: "HDFC Infinia (Metal)",
    bank: "HDFC Bank",
    tier: "Super-premium",
    fee: "₹12,500 + GST",
    waiver: "₹10L annual spend",
    reward: "3.3% via SmartBuy (up to 33x on flights/hotels); 1.6% base (5 pts / ₹150)",
    bestFor: ["SmartBuy flights", "5-star dining", "Big-ticket electronics", "Wealth clients"],
    lounge: "Unlimited domestic + international via Priority Pass (Amex/Diners)",
    milestone: "10K bonus points on ₹8L spend milestones (case-by-case)",
    fx: "2% + GST",
    downside: "Invite-only; SmartBuy caps mean 3.3% is a ceiling, not a floor. Devaluation risk on flight redemptions.",
    applyUrl: "https://www.hdfcbank.com/personal/pay/cards/credit-cards/infinia-credit-card-metal-edition",
  },
  {
    slug: "axis-magnus-burgundy",
    name: "Axis Magnus for Burgundy",
    bank: "Axis Bank",
    tier: "Super-premium",
    fee: "₹12,500 + GST (waived for Burgundy private clients)",
    waiver: "Auto-waived for Burgundy Private",
    reward: "12 EDGE Miles / ₹200 base (~4.8% travel); 35 EDGE Miles / ₹200 on Travel Edge (~14%)",
    bestFor: ["International travel", "Burgundy Private customers", "Miles transfer to Marriott/Accor"],
    lounge: "Unlimited domestic + international lounges + Priority Pass",
    milestone: "25K EDGE Miles on ₹10L; 5K on Burgundy relationship",
    fx: "2% + GST",
    downside: "Requires Burgundy relationship (≥₹10L AUM). Rewards capped on 'Grocery/Wallet/Rent/Utility/Gold/Insurance/Fuel/Govt' (1 pt / ₹200).",
    applyUrl: "https://www.axisbank.com/retail/cards/credit-card/magnus-credit-card-for-burgundy",
  },
  {
    slug: "icici-emeralde-private-metal",
    name: "ICICI Emeralde Private Metal",
    bank: "ICICI Bank",
    tier: "Super-premium",
    fee: "₹12,499 + GST",
    waiver: "₹10L annual spend",
    reward: "6 pts / ₹200 base (~3%); no capping on categories; 1 pt = ₹1 for flights/hotels/vouchers",
    bestFor: ["Insurance premiums", "Rent (via CRED/Mobikwik until capped)", "Everyday flat 3%", "Amex-free lounge network"],
    lounge: "Unlimited domestic + international via Priority Pass (self + guests)",
    milestone: "EazyDiner Prime, Taj Epicure, complimentary golf",
    fx: "2% + GST",
    downside: "Newer product — reward-devaluation risk high; some MCCs (fuel, government, education) don't earn.",
    applyUrl: "https://www.icicibank.com/personal-banking/cards/credit-card/emeralde-private-metal-credit-card",
  },
  {
    slug: "amex-mrcc",
    name: "American Express MRCC",
    bank: "American Express",
    tier: "Premium",
    fee: "₹4,500 + GST",
    waiver: "₹1.5L annual spend",
    reward: "1 MR / ₹50 base; 1000 bonus MR every 4 txns of ₹1500+/month (~24% on qualifying spend when redeemed as vouchers)",
    bestFor: ["MR-collectors starting out", "Amazon/Flipkart vouchers", "Tata CLiQ 18x offers"],
    lounge: "None on MRCC",
    milestone: "4000 MR welcome after ₹15K spend in 90 days",
    fx: "3.5% + GST",
    downside: "Amex acceptance still limited in tier-2/3; MR to airline miles is decent but slower than Axis/HDFC.",
    applyUrl: "https://www.americanexpress.com/in/credit-cards/membership-rewards-credit-card/",
  },
  {
    slug: "tata-neu-infinity",
    name: "Tata Neu Infinity (HDFC)",
    bank: "HDFC Bank",
    tier: "Everyday",
    fee: "₹1,499 + GST",
    waiver: "₹3L annual spend",
    reward: "5% NeuCoins on Tata Neu app spends (BigBasket, Croma, 1mg, Air India, Tata CLiQ); 1.5% everywhere else",
    bestFor: ["BigBasket groceries", "1mg pharmacy", "Croma electronics", "Air India tickets", "Vistara → Air India"],
    lounge: "8 domestic lounge visits/year via Priority Pass",
    fx: "3.5% + GST",
    downside: "Coins only usable inside Tata ecosystem; 1.5% base is below market for a paid card.",
    applyUrl: "https://www.hdfcbank.com/personal/pay/cards/credit-cards/tata-neu-infinity",
  },
  {
    slug: "sbi-cashback",
    name: "SBI Cashback",
    bank: "SBI Cards",
    tier: "Cashback",
    fee: "₹999 + GST",
    waiver: "₹2L annual spend",
    reward: "5% flat cashback on all online spends (excluding rent/wallet/utilities/insurance); 1% offline",
    bestFor: ["Amazon/Flipkart", "Zomato/Swiggy", "Online groceries", "First cashback card"],
    lounge: "None",
    fx: "3.5% + GST",
    downside: "₹5,000 cashback/month cap on online spend. Merchants like MakeMyTrip, IRCTC, jewellery, education are excluded.",
    applyUrl: "https://www.sbicard.com/en/personal/credit-cards/cashback/cashback-sbi-card.page",
  },
  {
    slug: "hdfc-diners-black",
    name: "HDFC Diners Club Black (Metal)",
    bank: "HDFC Bank",
    tier: "Premium",
    fee: "₹10,000 + GST",
    waiver: "₹8L annual spend",
    reward: "5 pts / ₹150 base (~3.3% on SmartBuy); 10x on partners (Ola/Cleartrip/BookMyShow etc.)",
    bestFor: ["Amazon Prime/Swiggy One vouchers", "Milestone flight vouchers", "SmartBuy hotels"],
    lounge: "Unlimited via Diners network + Priority Pass",
    milestone: "₹500 vouchers/quarter on ₹1.5L quarterly spend (Ola/BookMyShow/Cult.fit/TataCliQ)",
    fx: "2% + GST",
    downside: "Diners acceptance thinner than Visa/MC; SmartBuy inventory is the actual constraint.",
    applyUrl: "https://www.hdfcbank.com/personal/pay/cards/credit-cards/diners-club-black-metal-edition",
  },
  {
    slug: "axis-airtel",
    name: "Axis Airtel",
    bank: "Axis Bank",
    tier: "Cashback",
    fee: "₹500 + GST",
    waiver: "₹2L annual spend",
    reward: "25% cashback on Airtel bills; 10% on Swiggy/Zomato/BigBasket; 1% base",
    bestFor: ["Airtel postpaid/broadband/DTH users", "Utility bill payers", "Food delivery"],
    lounge: "None",
    fx: "3.5% + GST",
    downside: "Cashback capped at ₹250/month on utilities and ₹500/month on Swiggy category; low base rate makes it a category-only card.",
    applyUrl: "https://www.axisbank.com/retail/cards/credit-card/airtel-axis-credit-card",
  },
  {
    slug: "idfc-first-wealth",
    name: "IDFC FIRST Wealth",
    bank: "IDFC FIRST Bank",
    tier: "Everyday",
    fee: "Lifetime free",
    waiver: "N/A (LTF)",
    reward: "3x pts on ₹20K+ month spend; 10x on incremental spend >₹20K; 1 pt = ₹0.25 (~2.5% at 10x)",
    bestFor: ["Lifetime-free premium features", "Insurance premiums (no exclusion)", "Rent (via 3rd party wallets)"],
    lounge: "4 domestic lounges/quarter (₹5K spend/quarter)",
    fx: "1.5% + GST — one of the lowest",
    downside: "10x tier needs consistent ₹20K+ spend; rewards devalued if used for statement credit.",
    applyUrl: "https://www.idfcfirstbank.com/credit-card/wealth",
  },
  {
    slug: "hdfc-swiggy",
    name: "HDFC Swiggy",
    bank: "HDFC Bank",
    tier: "Cashback",
    fee: "₹500 + GST",
    waiver: "₹2L annual spend",
    reward: "10% cashback on Swiggy (Food/Instamart/Dineout/Genie); 5% on online (Amazon/Myntra/Zomato/Cult); 1% offline",
    bestFor: ["Heavy Swiggy users", "Swiggy One members", "Second card for food/quick-commerce"],
    lounge: "None",
    milestone: "Swiggy One 3-month membership on activation",
    fx: "3.5% + GST",
    downside: "Cashback as Swiggy Money — usable only inside Swiggy. Cap of ₹1,500/month across categories.",
    applyUrl: "https://www.hdfcbank.com/personal/pay/cards/credit-cards/swiggy-hdfc-bank-credit-card",
  },
  {
    slug: "hdfc-marriott-bonvoy",
    name: "HDFC Marriott Bonvoy",
    bank: "HDFC Bank",
    tier: "Fuel & travel",
    fee: "₹3,000 + GST",
    waiver: "₹6L annual spend for free night",
    reward: "8 Bonvoy pts / ₹150 on Marriott; 4 pts on travel/dining; 2 pts everywhere else",
    bestFor: ["Marriott loyalists", "Business travellers", "Free-night collectors"],
    lounge: "12 international + 8 domestic visits/year (Priority Pass)",
    milestone: "1 free night on ₹6L annual spend; Silver Elite from day 1; Gold on ₹15L spend",
    fx: "3.5% + GST",
    downside: "Value depends heavily on redeeming free-night at high-cash-rate properties (≥₹15K/night).",
    applyUrl: "https://www.hdfcbank.com/personal/pay/cards/credit-cards/marriott-bonvoy-hdfc-bank-credit-card",
  },
  {
    slug: "au-lit",
    name: "AU LIT (customisable)",
    bank: "AU Small Finance Bank",
    tier: "Everyday",
    fee: "₹0 (subscription-based)",
    waiver: "N/A",
    reward: "Buy 'features' — 5% on chosen category (dining/utilities/fuel/travel), lounge visits, movie tickets",
    bestFor: ["Users who want to pay only for what they use", "Category cyclers", "Lounge-visit purchasers"],
    lounge: "Buy visits à la carte (₹100 per visit)",
    fx: "3.5% + GST",
    downside: "Features expire monthly — need to actively renew. Not a set-and-forget card.",
    applyUrl: "https://www.aubank.in/credit-card/lit-credit-card",
  },
];

const TIER_ORDER: Card["tier"][] = ["Super-premium", "Premium", "Everyday", "Cashback", "Fuel & travel"];
const CATS = ["All", "Travel & lounges", "Cashback", "Groceries & food", "Fuel", "Everyday", "Insurance & rent"] as const;

const CAT_MATCH: Record<string, (c: Card) => boolean> = {
  All: () => true,
  "Travel & lounges": (c) => c.lounge !== "None" || /travel|flight|hotel|marriott|air india|miles/i.test(c.reward + c.bestFor.join(",")),
  Cashback: (c) => c.tier === "Cashback" || /cashback/i.test(c.reward),
  "Groceries & food": (c) => /grocery|bigbasket|swiggy|zomato|1mg|dining|instamart/i.test(c.reward + c.bestFor.join(",")),
  Fuel: (c) => /fuel|petrol|iocl|bpcl|hpcl/i.test(c.reward + c.bestFor.join(",")),
  Everyday: (c) => c.tier === "Everyday",
  "Insurance & rent": (c) => /insurance|rent|utility|utilities/i.test(c.reward + c.bestFor.join(",") + c.downside),
};

function CreditCardsPage() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const [spend, setSpend] = useState<number>(50000);

  const filtered = useMemo(() => {
    const list = CARDS.filter(CAT_MATCH[cat]);
    return list.sort(
      (a, b) => TIER_ORDER.indexOf(a.tier) - TIER_ORDER.indexOf(b.tier),
    );
  }, [cat]);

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

      <section className="px-4 sm:px-6 pt-8 pb-10 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-[11px] uppercase tracking-widest text-ink-soft font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-terracotta animate-pulse" />
          Credit Cards · Curated for India · 2026
        </div>
        <h1 className="mt-6 font-display text-4xl sm:text-5xl leading-tight">
          The 12 credit cards worth <span className="italic text-terracotta">actually</span> owning.
        </h1>
        <p className="mt-4 text-ink-soft max-w-2xl">
          Honest reward rates, real caps, real downsides. Curated the way SaveSage, Technofino and CardExpert
          talk about them — but without the drama. Pick the 2–3 that match your spend pattern; skip the rest.
        </p>
      </section>

      {/* Reward calculator */}
      <section className="px-4 sm:px-6 max-w-6xl mx-auto mb-8">
        <div className="rounded-3xl bg-ink text-cream px-6 py-6 sm:py-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-cream/60">
                Rough reward at your monthly spend
              </div>
              <div className="mt-1 text-2xl font-display">
                ₹{spend.toLocaleString("en-IN")}<span className="text-cream/50 text-base"> / month</span>
              </div>
            </div>
            <input
              type="range"
              min={5000}
              max={500000}
              step={5000}
              value={spend}
              onChange={(e) => setSpend(Number(e.target.value))}
              className="w-full sm:w-80 accent-butter"
            />
          </div>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            {[
              { r: 0.015, label: "at 1.5% base" },
              { r: 0.025, label: "at 2.5% (IDFC/HDFC)" },
              { r: 0.033, label: "at 3.3% (Infinia SmartBuy)" },
              { r: 0.05, label: "at 5% (SBI Cashback online)" },
            ].map((x) => (
              <div key={x.label} className="rounded-2xl bg-cream/10 px-3 py-3">
                <div className="font-display text-2xl text-butter tabular-nums">
                  ₹{Math.round(spend * x.r * 12).toLocaleString("en-IN")}
                </div>
                <div className="text-[10px] text-cream/60 mt-1">yearly · {x.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="flex flex-wrap gap-2">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors border ${
                cat === c
                  ? "bg-sage text-cream border-sage"
                  : "bg-cream-2 text-ink-soft hover:text-ink border-line"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* Cards grid */}
      <section className="px-4 sm:px-6 py-8 max-w-6xl mx-auto grid gap-4 md:grid-cols-2">
        {filtered.map((c) => (
          <article
            key={c.slug}
            id={c.slug}
            className="rounded-3xl border border-line bg-cream-2 p-6 hover:border-sage/40 transition-colors"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">
                  {c.bank} · {c.tier}
                </div>
                <h2 className="mt-1 font-display text-xl leading-tight">{c.name}</h2>
              </div>
              <span className="shrink-0 rounded-full bg-sage/10 border border-sage/30 text-sage text-[10px] font-mono uppercase tracking-widest px-2 py-1">
                {c.fee.split(" ")[0]}
              </span>
            </div>

            <p className="mt-3 text-sm text-ink-soft"><span className="text-ink font-medium">Reward:</span> {c.reward}</p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {c.bestFor.map((b) => (
                <span key={b} className="rounded-full bg-butter/25 text-ink text-[10px] px-2 py-1">
                  {b}
                </span>
              ))}
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
              <div>
                <dt className="text-ink-soft">Annual fee</dt>
                <dd className="text-ink font-medium">{c.fee}</dd>
              </div>
              <div>
                <dt className="text-ink-soft">Fee waiver</dt>
                <dd className="text-ink font-medium">{c.waiver}</dd>
              </div>
              <div>
                <dt className="text-ink-soft">Lounge</dt>
                <dd className="text-ink font-medium">{c.lounge}</dd>
              </div>
              <div>
                <dt className="text-ink-soft">Forex markup</dt>
                <dd className="text-ink font-medium">{c.fx}</dd>
              </div>
              {c.milestone && (
                <div className="col-span-2">
                  <dt className="text-ink-soft">Milestone</dt>
                  <dd className="text-ink font-medium">{c.milestone}</dd>
                </div>
              )}
            </dl>

            <div className="mt-4 rounded-xl bg-terracotta/5 border border-terracotta/20 px-3 py-2 text-xs text-ink">
              <span className="font-mono uppercase tracking-widest text-terracotta text-[10px]">Watch out</span>
              <p className="mt-1 text-ink-soft">{c.downside}</p>
            </div>

            <a
              href={c.applyUrl}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="mt-4 inline-block text-sm font-semibold text-sage hover:underline"
            >
              Official page →
            </a>
          </article>
        ))}
      </section>

      <section className="px-4 sm:px-6 py-10 max-w-3xl mx-auto text-sm text-ink-soft">
        <p>
          <strong className="text-ink">How we picked:</strong> we looked at effective reward rate after caps,
          MCC exclusions and typical Indian spend patterns (groceries, food delivery, fuel, insurance, rent,
          international travel). We do not receive affiliate commissions — application links go to the bank's
          own page. Community sources cross-checked: <a className="underline" href="https://www.technofino.in/" target="_blank" rel="noopener nofollow">Technofino</a>,
          {" "}<a className="underline" href="https://cardexpert.in/" target="_blank" rel="noopener nofollow">CardExpert</a>,
          {" "}<a className="underline" href="https://savesageapp.com/" target="_blank" rel="noopener nofollow">SaveSage</a>.
        </p>
        <p className="mt-3">
          Reward rates change frequently. Always verify the current T&C on the bank's page before applying.
          Nothing here is a recommendation to take on credit you cannot repay in full each month.
        </p>
      </section>
    </div>
  );
}
