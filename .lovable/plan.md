# Round 5 Final — Trustworthy Numbers and Safer Decisions

## Goal
Finish the requested integrity pass without redesigning the product or changing score weights, financial formulas, authentication, saved data, or routes. The existing warm-paper, forest, sage, charcoal, Fraunces/Inter, Ledger, and First Light system remains intact.

## Part A — One computed public example
- Add one exported `EXAMPLE_PROFILE` containing the complete age-30 example: income, expenses, EMIs, SIP, cash/FD, asset-class investments, liabilities, life cover, 12% expected return, and 6% inflation.
- Add a single derived example-results module that calls the existing Quick estimate, Full Vybe Score, SIP, FIRE, budget, and net-worth functions. Tune only the example inputs until both scores round to 78, net worth is approximately ₹42.6 L, Savings is strongest, Emergency fund is weakest, and SIP does not exceed monthly savings.
- Replace every typed public example value in the hero, locked Quick estimate preview, score explainer, and all four homepage showcases with those derived results. Every card will state its basis; FIRE will explicitly say today’s or future rupees.
- Split the homepage hero by state: signed-out visitors see computed example visuals; visitors with a saved plan see only their own Full score, band, saved-history change, and one next move—no example amounts or inferred private amounts.
- Add automated consistency tests covering every displayed example result and permitted display rounding. The test will import the same derived values used by the UI, so hard-coded drift fails immediately.

## Part B — Trade-offs and coach safety
- Refactor the Decision Engine result presentation into two modes:
  - Investment decisions (`Sell or hold?`, `MF vs FD?`, `Bump the SIP?`) show neutral side-by-side outcomes, assumptions, taxes where relevant, and the required non-recommendation notice—no Go/Wait/Don’t or imperative recommendation.
  - Non-investment decisions use “Where the numbers lean,” retain the visible rule, and avoid “Verdict” language.
- Update `/decide` heading, title, description, and editorial copy as specified.
- Replace coach query-string handoff with same-origin `sessionStorage`; `/coach` reads and clears the pending question. No financial figures will enter URLs.
- Strengthen the coach system prompt and visible disclosure, update the suggested question and “Set up to answer…” copy, and update the data-storage page to identify the coach as the sole typed-data exception. The unknown provider retention period remains an explicit owner task in the final report.
- Add “Last verified {month year}” and official issuer links to every credit-card entry; preserve the existing no-affiliate disclosure and add per-card disclosure support if a link is ever non-official.
- Move the tax “Lower tax” label inside the winning regime with correct accessible text and adjust default inputs so the delta is distinct from both regime totals.

## Part C — Returning-user integrity
- Create one shared next-move function used by the homepage status band, saved-plan hero, Chapter 1, and score/share output. Document its weakest-driver rule and destination mapping in the final report.
- Merge homepage returning status into one Full-score band backed by Full-score history. Show the score alone without history, or “Full Vybe Score {current} · last check {date}: {previous} → {current}” when history exists.
- For saved plans, change the primary action to “Update this month’s numbers →” into Money Date, collapse the Quick estimate to “Retake the quick estimate,” and hide both public example score cards.

## Part D — Calm type and spacing
- Define the requested fluid display, h2, h3, lede, body, supporting, label, KPI, real-score, example-score, navigation, and button tokens once in global styles; migrate affected homepage, score, calculator, decide, and coach elements to those tokens.
- Apply the requested line heights, balanced headings, non-wrapping labels, 48px mobile controls, 56px/96px section rhythm, 20px mobile card padding, and 12px heading-to-copy spacing.
- Remove inherited fixed/minimum heights from Quiet promises, privacy groups, Learn cards, and desktop-derived homepage grids.
- Verify the 390px first screen separately for first-time and returning states.

## Part E — Shorter homepage and clearer calculators
- Merge Quiet promises, privacy, and sources into one compact trust section with each claim appearing once.
- Convert the four mobile showcases into one accessible segmented module (SIP, FIRE, Budget, Net worth), preserving one live input and complete basis/footnote per view; retain the four-row desktop layout.
- Compact One Financial Home into three short mobile columns/rows and make Learn a horizontal compact-card scroller.
- Reorder every shared calculator page to inputs → result → chart → one “What this means” line → supporting explanation, assumptions, FAQ, and related tools, ensuring mobile explanation never precedes the result.
- Apply all listed copy/metadata fixes: separated Quick-example labels, standard consultation button, revised FIRE footnote, shorter footer disclaimer, methodology canonical URL, and matching Twitter/OG titles and descriptions on methodology, plan, and coach.
- Measure the 390px homepage before and after; reduce its total height by at least 35% without hiding required content.

## Verification and report
- Capture the baseline 390px homepage height before implementation.
- Run the new example-consistency test, focused existing tests, TypeScript checks, and preview build diagnostics.
- Exercise keyboard focus, segmented controls, calculator ordering, coach handoff URL privacy, returning-state rendering, reduced motion, and broken-link checks.
- Verify at 360, 390, 412, 768, and 1440px with no overflow, console errors, hydration warnings, or broken central flows.
- Capture requested 390px and 1440px screenshots for signed-out and signed-in hero states, showcases, `/decide`, and `/coach`.
- Deliver the mandatory A1–E6 checklist with files changed, the full example figure/formula/input/value table, all `EXAMPLE_PROFILE` inputs, the shared next-move rule, homepage height before/after, screenshot paths, and any owner blockers.

## Technical notes
- Protected scoring and calculator modules remain unchanged; the new example layer only calls their exported functions.
- Existing local/cloud plan and score-history interfaces remain authoritative for returning users.
- The coach handoff stores one pending prompt in `sessionStorage`, removes it after reading, and never serializes it into navigation or analytics.
- Any architectural source-of-truth decision introduced here will be recorded once in `AGENTS.md`.
