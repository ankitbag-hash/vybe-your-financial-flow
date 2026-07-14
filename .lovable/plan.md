# Vybe Money — Trust, Onboarding, Insights & Calm Retention Pass

Preserves cream / Instrument Serif / coral italic / mono-caps identity. No fabricated metrics, no seals, no advice, no bank/AA integrations, no LLM.

## 1. Trust architecture
- **New route** `src/routes/how-your-data-is-stored.tsx` — serif H1, plain-language body, three mono-caps cards (ON-DEVICE ENCRYPTION · NO BANK ACCESS · NO ACCOUNT AGGREGATOR), outbound MDN localStorage link + `[CHANGELOG_URL]` placeholder. Route-level `head()` with title/description/canonical.
- **`public/.well-known/security.txt`** with `Contact: [SECURITY_EMAIL]` placeholder + expiry.
- **Footer** (`MarketingFooter.tsx`): add "How your data is stored" link under Company.
- **Score widget microcopy** (`HeroSnapshot.tsx`): small mono-caps line under income + expense inputs — "STORED ONLY ON THIS DEVICE · WE NEVER SEE YOUR NUMBERS", with "device" as Link to the new page. Small lock icon (lucide `Lock`) beside widget heading linking there.

## 2. Progressive plan-builder
- New component `src/components/PlanBuilder.tsx` — renders after score reveal in `HeroSnapshot`. Coral pill "Build your plan →" opens 3-step flow (own local state, thin coral progress bar "Step N of 3"):
  1. Goal — 4 radio cards
  2. Timeline — slider 1–30 years (reuses existing `NumInput`/slider primitives)
  3. Monthly investable — ₹ numeric input with on-device microcopy
- On completion → "Your plan" summary card: uses existing planner math (`src/planner/math.ts`) to compute FV, freedom year, gap. Writes goal into `usePlanner` store.
- Only after card renders → show `AuthMenu` "Save your plan" prompt (reuse existing component, gated by local state).
- Fires Plausible `plan_builder_completed` (prop: goal category only).

## 3. Monetization placement
- `MarketingNav.tsx`: replace "★ BOOK · ₹199" chip with plain text link "Talk to the founder" → `/consultation`.
- "Your plan" card CTA at bottom: "Want a 15-minute review of this plan with the CFO who built Vybe? [Book a call]" → `/consultation`.
- `/consultation` page keeps ₹199 display; no price shown before.

## 4. Rule-based insights engine
- New `src/lib/insights-templates.ts` — pure deterministic functions returning `{title, body}[]` from user numbers:
  - FV at ₹X SIP for Y years @ 8%
  - Expense ratio vs 70% calm zone
  - "Small stuff adds up" ₹/day → ₹/year
- New component `src/components/InsightCard.tsx` — serif headline, body, mandatory mono-caps footer "EDUCATION ONLY · NOT INVESTMENT ADVICE".
- Rendered on "Your plan" card and appended to each calculator's result panel (1–3 cards, no fund/stock names — enforced by template design).
- Fires `insight_viewed` on first render per session.

## 5. Live calculators + SEO + share
- Sweep all 8 calc routes (`sip-`, `fire-`, `retirement-`, `net-worth-`, `budget-planner`, `tax-planner`, `investment-tracker`, `vybe-score`): remove any "Calculate" buttons; ensure results/charts derive from state directly (most already are — audit + fix stragglers).
- SIP: add second SIP input for side-by-side comparison chart.
- Tax Planner: old vs new regime displayed side by side; delta chip in coral.
- New `src/lib/share-card.ts` — canvas-based image generator (cream bg, serif headline via `document.fonts`, key number, mono-caps footer). Downloads PNG client-side. "Share result" button added to each calc; fires `calc_shared` (prop: calc name).
- Per-route `head()` audit: unique title + meta description with target keyword; FAQPage JSON-LD (3–5 Q&As each, education-only); 150–250 word editorial explainer block rendered above FAQ on each calc page.

## 6. Retention ritual
- New `src/hooks/use-money-date.ts` — reads/writes `vybe.moneyDate` in localStorage `{cadence: 'weekly'|'monthly', lastCheckin, streak}`.
- Setting UI in `_authenticated/account.tsx` + on planner "Home" tab: cadence picker.
- On plan/net-worth view: "Nothing changed this month" button — timestamps checkin, increments streak, shows quiet mono-caps "Last reviewed · N-week streak". No emoji/badges.
- Email template scaffold `src/emails/money-date-digest.tsx` (JSX-as-HTML string, not wired) with `// [OWNER TASK: email API key later.]` comment.
- Fires `money_date_checkin`.

## 7. Calm progress visualization
- Goal progress bar in "Your plan" card: thin coral fill toward target, serif milestone label. Quiet 25/50/75/100% one-liners.
- Asset-accumulation curve: reuse recharts area chart already in planner with staggered draw-on via existing animation utilities; honors `prefers-reduced-motion` (already respected in `analytics.ts` helper).

## 8. Dark mode (auto)
- Extend `src/styles.css`: `@media (prefers-color-scheme: dark)` block redefining the cream tokens to warm charcoal equivalents (`--bg`, `--cream-2`, `--ink`, `--ink-soft`, `--line`); coral + sage retained. Serif unchanged. No toggle. Leave `[OWNER DECISION]` CSS comment on any surface deferred to light-only.

## 9. Analytics
- Extend `src/lib/analytics.ts` usage sites to fire the 4 new events. No numeric props ever — only category strings.

## Technical notes
- Zero new backend routes; everything client-side. localStorage remains authoritative; existing cloud sync unchanged.
- No new npm deps expected (canvas share card uses browser Canvas API; PlanBuilder uses existing Radix + shadcn primitives).
- Route tree autogenerates from new file.
- All copy passes: no fabricated metrics, no seals, no buy/sell language.

## Out of scope (explicit)
- No LLM chat, no AA/bank pulls, no live email provider, no manual dark toggle, no confetti/badges/points, no third-party security seals.
