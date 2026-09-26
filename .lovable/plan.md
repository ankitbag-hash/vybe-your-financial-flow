# Round 5 — Product Density + Financial Visualisation

## Goal
Keep the warm-paper, Fraunces/Inter, forest/sage/charcoal identity, but make the site smaller and more data-rich. Signed-in users see their own money before any editorial copy. No changes to auth, saved data, formulas, score weights, routes, URLs or SEO.

## Resolved decision
Signed-in homepage shows real ₹ figures (net worth, savings rate, SIP, runway). The existing privacy toggle blurs them, the same as on every other page. This replaces last round's "no ₹ on the homepage" rule.

## 1. Mobile scale and rhythm
- Adjust the shared type tokens to the brief's mobile ranges: H1 42–46, H2 30–34, card heading 21–25, body 16–18, KPI 28–40, labels 11–12. Tighten line heights.
- Section padding 48px mobile / 80–96px desktop; card padding 20px; smaller gaps between heading and copy.
- Remove back-to-back editorial statements. Each section becomes statement → number → visual → interaction → insight. No new paragraphs, and the homepage gets no taller.

## 2. Signed-in homepage (data-first)
- Hero: "YOUR VYBE SCORE" with the score ring, band, and change since the last Full-score history point (shown only when real history exists).
- "YOUR MONEY AT A GLANCE": net worth, savings rate, monthly SIP and emergency runway, taken from the saved planner. Each missing value gets a deliberate empty state with a link to add it.
- Score drivers: seven horizontal bars from the existing Full score engine (current → target → status). Each row links to the right chapter or tool.
- The single next move and the "Update this month's numbers" action stay.

## 3. Public homepage product preview
- One compact dashboard composition labelled "EXAMPLE RESULT · NOT A REAL USER", with score ring, net worth, savings rate, allocation donut and a projection line. All values are computed from EXAMPLE_PROFILE.
- It replaces part of the text-heavy product explanation. Both brand lines and the dark interlude stay.
- Each life stage gets a small visual computed from the example profile: runway bar, compounding line, protection/goal bar, FIRE trajectory.

## 4. Shared visual language (new lightweight SVG chart primitives)
- ScoreRing, LineChart (thin line, direct labels, minimal gridlines), AllocationDonut, HBar (current vs target), CashFlow (income → fixed → variable → investing → surplus/deficit).
- Colours: forest for positive, muted clay for caution, neutrals for everything else. Charts sit on the paper background with thin rules, not nested cards.
- Motion: numbers animate once on change using opacity and transform only, and respect reduced-motion.

## 5. Page upgrades (real data only)
- Net worth (planner chapter plus calculator): large value, net worth over time from saved snapshots/history only, "What you own" donut, "What changed" list. With no history, show an empty state instead of an invented line.
- Portfolio / investment tracker: value and return, allocation donut, value over time (only if saved snapshots exist), asset-class bars. All existing functions keep working.
- Plan / cash flow: income → fixed → variable → investing → surplus, using existing planner totals. A deficit shows plainly as −₹X/month.
- FIRE: current corpus, target corpus and FIRE age at the top, plus a freedom trajectory line that updates with the existing controls.
- What-if: "+₹5,000 SIP" before/after for Vybe Score, FIRE age and projected corpus, using existing functions and subtle number transitions.
- Score history: a calm line chart of real points, with current, previous and change. A single point or no points gets an empty state.

## 6. QA and report
- Check 360×800, 390×844, 412×915, 768, 1024 and 1440 for: no overflow, correct chart data, 44px touch targets, no console or hydration errors, and a working signed-in session.
- Homepage height at 390px must not grow.
- The report covers components changed, charts added, pages upgraded, mobile type changes, desktop changes, the data source for each visual, and owner decisions.

## Technical notes
- Chart primitives live in `src/components/charts/` and take plain props. All numbers come from the existing `planner/math`, `computeVybeScore`, store selectors, score history and EXAMPLE_PROFILE. No new business logic.
- `src/planner/math.ts` and `src/lib/score-quiz.ts` stay untouched.
- Record the chart-primitive decision in AGENTS.md.
