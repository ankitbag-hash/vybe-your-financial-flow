import { createFileRoute } from "@tanstack/react-router";
import { MarketingNav } from "@/components/MarketingNav";
import { MarketingFooter } from "@/components/MarketingFooter";
import { SHORTLIST, SHORTLIST_COUNT, type ShortlistCard } from "@/data/credit-cards-shortlist";
import { CARD_PAGE_PATHS } from "@/data/card-pages";

const CARD_PAGES = new Set(CARD_PAGE_PATHS);
const cardPage = (id: string) => {
  const p = `/creditcardplanner/card/${id}`;
  return CARD_PAGES.has(p) ? p : null;
};

// Every fee, waiver, forex markup, status, source and check date on this page comes from the card planner's
// verified data (generated into src/data/credit-cards-shortlist.ts). Only the one-line picks are editorial.
const SITE = "https://vybemoney.co.in";
const PATH = "/credit-cards";
const PLANNER = "/creditcardplanner/";
const TITLE = "Best Credit Cards in India by How You Spend (2026) · VybeMoney";
const DESC = `${SHORTLIST_COUNT} Indian credit cards grouped by how you spend, with the fee, waiver, forex markup and the catch for each, from the bank's own terms.`;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const dateLabel = (iso: string | null) => {
  if (!iso) return "Terms reviewed Oct–Nov 2026";
  const [y, m, d] = iso.split("-").map(Number);
  return `Checked ${d} ${MONTHS[m - 1]} ${y}`;
};

export const Route = createFileRoute("/credit-cards")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: "Best credit cards in India by how you spend" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}${PATH}` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE}${PATH}` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Credit cards in India by how you spend",
          itemListElement: SHORTLIST.flatMap((g) => g.cards).map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            url: `${SITE}${PATH}#${c.id}`,
          })),
        }),
      },
    ],
  }),
  component: CreditCardsPage,
});

// Card faces from each bank's own site, stored under /creditcardplanner/cards/.
const CARD_IMG = new Set<string>(["ace", "airtelaxis", "amazonpay", "amexgold", "amexmrcc", "amexplat", "amexpr", "amexpt", "atlas", "auixigo", "aurum", "aviosind", "axiscash", "axisiocl", "axisioilprem", "axisneo", "bizblack", "bizgrow", "bizpower", "bobetihad", "bpclsbi", "burgprivate", "dcb", "eazydiner", "emeralde", "epm", "eterna", "eternalsbi", "flipkartaxis", "flipkartsbi", "hdfcfreedom", "horizon", "hsbcplat", "icicicoral", "icicihpcl", "icicimmt", "icicirubyx", "icicisapphiro", "idfcselect", "idfcwow", "infinia", "iochdfc", "irctcsbi", "jupiteredge", "krisflyersbi", "liveplus", "magnus", "marquee", "marriott", "mayura", "millennia", "myzone", "octane", "paytmselect", "phonepeblack", "phonepepurple", "phonepeultimo", "phonepeuno", "pioneerheritage", "powermiles", "powerplus", "premier", "rblsafari", "rblsafarilite", "regalia", "relianceprime", "reserve", "rupaycb", "samsungaxissig", "sbicb", "sbielite", "sbimiles", "sbimileselite", "sbimilesprime", "sbiprime", "scultimate", "simplyclick", "simplysave", "smartsc", "solitaire", "swiggy", "swiggyblck", "swiggyornge", "tataneu", "tataneusbi", "timesblack", "titansbi", "travelone", "zenithplus"]);

function CardFace({ c }: { c: ShortlistCard }) {
  if (CARD_IMG.has(c.id)) {
    return (
      <img
        src={`/creditcardplanner/cards/${c.id}.webp?v=${({ sbicb: 3, liveplus: 3, travelone: 3 } as Record<string, number>)[c.id] || 2}`}
        alt=""
        aria-hidden="true"
        width={96}
        height={60}
        loading="lazy"
        decoding="async"
        className="h-[60px] w-24 shrink-0 rounded-md object-cover shadow-sm ring-1 ring-black/10"
      />
    );
  }
  return (
    <div
      aria-hidden="true"
      className="relative h-[60px] w-24 shrink-0 rounded-md shadow-sm ring-1 ring-black/10"
      style={{ background: `linear-gradient(135deg, ${c.colors[0]}, ${c.colors[1]})` }}
    >
      <span className="absolute left-2.5 top-4 h-3 w-4 rounded-[2px] bg-[#d9c48f]/90" />
      <span className="absolute bottom-1.5 right-2 text-[8px] font-semibold tracking-wide text-white/85">{c.bank}</span>
    </div>
  );
}

function PlannerButton() {
  return (
    <a
      href={PLANNER}
      className="inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-ink/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
    >
      Find my best cards in the planner
    </a>
  );
}

function CardRow({ c }: { c: ShortlistCard }) {
  return (
    <li id={c.id} className="scroll-mt-24 py-6">
      <div className="flex items-start gap-4">
        <CardFace c={c} />
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-semibold leading-snug text-ink">{c.name}</h3>
          <p className="text-sm text-ink-soft">
            {c.bank}
            {c.status && <span className="text-terracotta"> · {c.status}</span>}
          </p>
          <p className="mt-2 text-[15px] leading-relaxed text-ink">{c.pick}</p>
          <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1 text-sm sm:grid-cols-3">
            <div className="flex gap-1.5 sm:block">
              <dt className="text-ink-soft">Fee</dt>
              <dd className="font-medium text-ink tabular-nums">{c.fee}</dd>
            </div>
            {c.waiver && (
              <div className="flex gap-1.5 sm:block">
                <dt className="text-ink-soft">Fee waived at</dt>
                <dd className="font-medium text-ink tabular-nums">{c.waiver}</dd>
              </div>
            )}
            {c.forex && (
              <div className="flex gap-1.5 sm:block">
                <dt className="text-ink-soft">Forex markup</dt>
                <dd className="font-medium text-ink tabular-nums">{c.forex}</dd>
              </div>
            )}
          </dl>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            <span className="font-medium text-ink">The catch: </span>
            {c.catch}
          </p>
          {c.soon.map((t) => (
            <p key={t} className="mt-2 text-sm leading-relaxed text-terracotta">
              {t}
            </p>
          ))}
          <p className="mt-3 text-xs text-ink-soft">
            {cardPage(c.id) && (
              <>
                <a className="underline decoration-line underline-offset-2 hover:text-ink" href={cardPage(c.id)!}>
                  Fees and rewards in full
                </a>
                <span> · </span>
              </>
            )}
            <a className="underline decoration-line underline-offset-2 hover:text-ink" href={c.source} target="_blank" rel="noopener noreferrer nofollow">
              {c.bank}'s terms
            </a>
            <span> · {dateLabel(c.checked)}</span>
          </p>
        </div>
      </div>
    </li>
  );
}

function CreditCardsPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <MarketingNav />

      <header className="mx-auto max-w-3xl px-4 pb-8 pt-10 sm:px-6">
        <h1 className="font-display text-4xl leading-tight text-balance sm:text-5xl">Which credit card fits how you spend</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
          {SHORTLIST_COUNT} cards, grouped by where most of your money goes. Each shows the fee, when it is waived, the forex
          markup and the catch, taken from the bank's own terms.
        </p>
        <div className="mt-6">
          <PlannerButton />
          <p className="mt-2 text-sm text-ink-soft">The planner adds up your own spends with every cap and fee. Free, no card numbers.</p>
        </div>
      </header>

      <nav aria-label="Spend types" className="mx-auto max-w-3xl px-4 sm:px-6">
        <ul className="flex gap-x-5 gap-y-2 overflow-x-auto border-y border-line py-3 text-sm [scrollbar-width:none] sm:flex-wrap">
          {SHORTLIST.map((g) => (
            <li key={g.id} className="shrink-0">
              <a href={`#${g.id}`} className="text-ink-soft underline-offset-4 hover:text-ink hover:underline">
                {g.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main className="mx-auto max-w-3xl px-4 sm:px-6">
        {SHORTLIST.map((g) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="scroll-mt-20 pt-12">
            <h2 id={`${g.id}-h`} className="font-display text-2xl sm:text-3xl">{g.name}</h2>
            <p className="mt-1 text-ink-soft">{g.intro}</p>
            <ul className="mt-2 divide-y divide-line border-b border-line">
              {g.cards.map((c) => (
                <CardRow key={c.id} c={c} />
              ))}
            </ul>
          </section>
        ))}

        <section aria-labelledby="how-h" className="py-14">
          <h2 id="how-h" className="font-display text-2xl">How this list works</h2>
          <div className="mt-3 space-y-3 leading-relaxed text-ink-soft">
            <p>
              The fee, waiver and forex markup for every card come straight from the data the planner uses, built from each
              bank's product page and terms. The one-line pick and catch are written from that data, and every figure in them is
              checked against it each time the site is built. A dated change due in the next two months is shown under the card.
              Where sources disagree, we use the more conservative figure.
            </p>
            <p>
              A card that pays well on paper can lose to a cheaper one once caps and fees are counted, and the best card for you
              depends on the cards you already hold. The planner works that out from your own spends.
            </p>
            <p>
              Links on this page go to each bank's own terms. The planner shows partner links for some cards and labels them; we
              may earn a referral fee when you apply through one, and it never changes which card comes first.
            </p>
            <p>
              Terms change often, so confirm on the bank's page before you apply. This is a planning guide, not financial advice;
              use credit only if you can repay the full balance each month.
            </p>
            <p>
              Looking for a card not listed here?{" "}
              <a className="underline decoration-line underline-offset-2 hover:text-ink" href="/creditcardplanner/card/">
                See the fees and rewards of every card in the planner
              </a>
              .
            </p>
            <p>
              For one brand or one trip (Swiggy, Amazon, IRCTC, fuel, Dubai, Europe and more), see{" "}
              <a className="underline decoration-line underline-offset-2 hover:text-ink" href="/creditcardplanner/best/">
                the best card for each spend and trip
              </a>
              .
            </p>
          </div>
          <div className="mt-8">
            <PlannerButton />
          </div>
        </section>
      </main>

      <MarketingFooter />
    </div>
  );
}
