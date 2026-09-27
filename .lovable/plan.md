# Round 6 — Correct HTML, trustworthy examples, one returning home

## Goal
Keep VybeMoney’s current warm-paper, forest, sage, charcoal, Ledger and First Light system while fixing what crawlers receive, enforcing the existing type tokens, and giving every saved-plan user one private monthly home.

## Part A — Correctness first
- Preserve TanStack server rendering for `/` and remove any static fallback that can bypass it. Re-check the deployed homepage with normal and Googlebot requests for the required current phrase, stale phrase, skip link, status and cache headers.
- Retune `EXAMPLE_PROFILE` into a plausible 30-year-old profile. Add explicit loan rate and remaining tenure and derive the EMI with the existing amortisation maths; calculate FIRE from living costs only; rename the monthly remainder to “Saved but not yet invested”; project each asset class at its own stored return; state the exact SIP compounding convention.
- Keep all public example values derived from the profile and existing engines. Expand the consistency tests to cover EMI, retirement spending, per-asset projection, score bands, budget reconciliation and every showcase output.
- Replace unsourced card verification dates with the requested change-warning and official issuer link.
- Remove the duplicate RBI/EPFO/SEBI promise and ensure the Full Vybe Score explanation appears no more than once per page.

## Part B — Enforce the type scale
- Make the global type tokens the only source for display, h2, h3, body, support, card-title, quiz-question and score sizes.
- Replace fixed heading/numeral sizes and responsive size overrides across the homepage, planner, calculators, decisions and coach while preserving Fraunces for editorial text and Inter/tabular figures everywhere else.
- Measure computed styles at 390px and adjust until the exact Round 6 limits pass.

## Part C — One “Your month” home
- Treat `userTouched` as the saved-plan gate regardless of sign-in state. Render one returning home and omit the public quiz, examples, showcases, life stages, trust and FAQ.
- Add the statement header, time-aware greeting, score/band/next-move lede, Money Date CTA and plan link. Use the signed-in profile name when available and “Welcome back” for a device-only plan.
- Add a session-only home privacy control. Amounts begin hidden on every visit to `/`; revealing them affects only the returning home, while `/plan` remains fully visible.
- Build seven compact question-led modules from real saved data: score history with band zones; net-worth snapshots; monthly cash flow; target-marked score drivers ordered with the shared next-move rule; allocation drift; 8/10/12% retirement range against required corpus; and upcoming money date/card waiver/document events.
- Add accessible summaries and hidden data tables to every chart. With insufficient history, show the current point plus the exact honest trend-empty-state message.
- Add a monthly snapshot store: local-first for device plans and an RLS-protected cloud table for signed-in plans. Snapshot only settled monthly plan values; never backfill invented history.
- Show the Month in Review card only when a new month is due, using the last two genuine snapshots/history points. Missing comparisons remain unavailable rather than estimated.
- Keep only a compact Plan · Track · Decide row, one Learn card, one consultation line and a bottom “Retake the quick estimate” link beneath the charts.

## Part D — Real visitor charts
- Replace showcase bars with reusable SVG charts driven only by `EXAMPLE_PROFILE`: SIP contributions versus growth, FIRE trajectory versus today’s-rupee target with crossing marker, one directly labelled monthly allocation bar, and an explicitly illustrative 12-month net-worth projection with signed change.
- Keep sliders live and recompute the affected series through existing maths; do not alter formulas.

## Part E — Visible theme
- Add one full-width inline SVG compounding signature line behind both opening states, ending at the current/example score; draw once, with a static reduced-motion state.
- Set First Light visibility to the requested desktop/mobile alpha while preserving text contrast.
- Enforce the paper → pale sage → warm stone → paper chapter rhythm and keep the charcoal interlude as the only dark pause.
- Increase lamplight to 0.18 and apply the h2 token to its headline.

## Part F — Verification and report
- Validate builds, focused tests and the complete central flows.
- Inspect screenshots at 390px and 1440px for the public home; returning home hidden/revealed; Month in Review; and every chart. Also verify 360px chart containment, no horizontal scrolling, keyboard focus, reduced motion, console/runtime errors and crawler HTML.
- Report A1–F item by item. Mark ✅ only after direct measurement or preview evidence, list every changed file, show both curl checks, the revised profile/figure table, measured 390px sizes, every chart’s data source, screenshot evidence and any honest blocker.

## Technical details
- Shared SVG primitives stay presentation-only; calculations remain in existing engines and new pure example/snapshot derivation helpers.
- Monthly snapshots store month, score, assets, liabilities, income, living costs, EMI and SIP totals. Public-schema migration includes authenticated/service-role grants before RLS policies.
- No score weights, calculator formula implementations, auth flow, route URLs or saved planner data shapes are changed.
