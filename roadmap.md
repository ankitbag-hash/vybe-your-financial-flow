# Roadmap — Premium redesign (4 passes, stop for review after each)
## Planner Google tracking and search
- [x] Enable and verify Google Analytics on the standalone planner without changing its calculations (Google collection returned 204; three tests passed).
- [x] Check existing search metadata and sitemap coverage (already enabled).
- [x] Inspect Google indexing using the owner's selected https://vybemoney.co.in/ property — planner submitted and indexed, canonical matches, crawling allowed; sitemap has zero errors and warnings.
## Draft optional card planner account saving
- [x] Copy six owner files verbatim, add private account storage, CSP, sign-in return and deletion support.
- [x] Verify guest use, RLS, build and remove synthetic accounts; do not deploy.
- [x] Apply owner-provided browser-facing account fixes; verify saving (1.56 seconds), same-browser sign-out, six RLS tests and synthetic-account cleanup without deploying.
## Standalone Card Planner and beta labels
- [x] Add static planner mappings without touching owner-managed HTML or planner data (HTML supplied separately by owner)
- [x] Add nav/footer beta copy and scoped homepage highlight; verify desktop/mobile

- [x] Pass 1: design system, nav, hero, stepped quiz, locked score state
- [x] Pass 2: result (interpretation, Strength/Opportunity/Next move), "MY VYBE" share card, "Share My Vybe →", return loop
- [x] Pass 3: homepage lower half incl. One Financial Home (Score→Plan→Track→Decide), less card-heavy
- [x] Pass 4: calculator template + all other pages

# Round 2 — Full-site premium revamp (stop for review after each)
- [x] Pass A: design system tokens, header, hero composition, quiz + EXAMPLE preview
- [x] Pass B: homepage journey (diagram, showcase rows, interlude, privacy, life stages, footer)
- [x] Pass C: score reveal, share card, methodology
- [x] Pass D: calculators + app pages
- [x] Pass E: editorial pages + full QA
Rules: no contact page; modelled benchmark labelled; QA at 390/768/1024/1440 each pass.

# Round 4 — Trust integrity + calm premium
- [x] Parts A–D: data integrity, calm density, connection/return, mobile
- [x] Parts A–D report and preview verification
- [x] Part E: First Light + Ledger refinement
- [x] Part E report and full viewport/accessibility/performance verification

# Round 5 — Calm conversion polish
- [x] Tighten the homepage opening and mobile handoff into the score
- [x] Remove remaining distracting motion and action-shape inconsistencies
- [x] Normalize financial numerals and verify key routes

# Round 5 Final — Numbers you can trust, safe decisions, calmer type
- [x] Part A: one computed EXAMPLE_PROFILE, replace public example numbers, consistency test
- [x] Part B: neutral decision trade-offs, private coach handoff, coach/card/tax disclosures
- [x] Part C: one returning-user status band and one shared next-move rule
- [x] Part D: one fluid type scale and compact spacing
- [x] Part E: shorter responsive homepage, calculator order, metadata/copy fixes
- [x] Final QA: tests, diagnostics, 360/390/412/768/1440, required screenshots and report

## Round 5 — Product density
- [x] Chart primitives, signed-in money dashboard, score drivers
- [x] Public preview projection + allocation, life-stage cues
- [x] What-if before/after, FIRE trajectory, score-history chart
- [x] Mobile type/spacing tightened
- [ ] Net worth / portfolio over time — needs saved monthly snapshots (not stored today)

# Round 6 — Correct HTML, trustworthy examples, one returning home
- [x] A: crawler HTML, realistic example, card dates, copy cleanup
- [x] B: enforced type tokens and measured 390px acceptance
- [x] C: one saved-plan monthly home, seven real charts, snapshots, month review, empty states
- [x] D: real visitor showcase charts
- [x] E: signature line, First Light, chapter bands, lamplight
- [x] F: full QA, screenshots and mandatory report

# Publish
- [x] Update planner assistant Gemini effort and model timeout; measure five requests (three full answers; two blocked by existing daily cap).
- [x] Replace planner with latest owner upload verbatim and verify serving.
- [x] Verify visitor-ID header handling with simulated different networks. Latest message supersedes eight-second/order change: retain gemini-3.8-flash first and ten-second timeout; five timing tests ran, two hit the existing daily cap.
- [ ] Confirm published deployment and post-deploy reply timing — waiting on deployment and daily allowance.
- [x] Serve the owner's latest planner upload verbatim; publish and verify planner, live fares, nav link and beta labels on the published URL
- [x] Serve the owner's updated planner upload (creditcardplanner-index-4.html) verbatim; verify tabs, live fares and nav link in preview
- [x] Serve the owner's latest planner upload (creditcardplanner-index-5.html) verbatim; verify tabs, live fares and beta labels in preview
- [x] Live site serves the planner — owner added the fare key on Netlify and confirmed live fares work there

## Current planner instructions update
- [x] Replace owner planner exactly and only replace assistant SYSTEM/TOOLS from index-4.ts.
- [x] Verify planner and assistant, request publishing, then clear today's assist_usage.
- [x] Serve owner's latest planner upload (creditcardplanner-index_4.html, 1,025,271 bytes, fdf1264d…) verbatim; both planner URLs byte-identical; assist.json untouched; desktop/mobile render clean with no overflow or page errors; Rupi answered live with card details; fare search returns 200 with 25 itineraries. Root-level /assist.json 404 is pre-existing relative-fetch behavior, graceful fallback.
- [x] Serve owner's latest planner upload (creditcardplanner-index-7-2.html, 1,101,159 bytes, 7ddf1f17…) verbatim; both planner URLs byte-identical; assist.json untouched; all seven sections render at 1440/390/360 with zero overflow and zero console or page errors; Ask Rupi answered live with Infinia fee, criteria, SmartBuy rewards, lounges and forex markup; live fare endpoint returned verified ₹6,333 IndiGo BOM→DEL. In-app Flights tab stays hidden by the owner's own "coming soon" list (same gating as the previous build, not a regression). Preview only — publish on request; Netlify separate.
