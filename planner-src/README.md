# VybeMoney Credit Card Planner: source

This folder is the readable source of the planner at vybemoney.co.in/creditcardplanner/.
The website does not serve anything from this folder. The site runs from the built files that the build writes into the app:

- `public/creditcardplanner/index.html`: page shell and boot loader
- `src/server/card-planner/bundle.server.ts`: the planner code, served by the server after a visit check
- `src/server/card-planner/dataset-seed.server.ts`: card data, copied into the Supabase table `card_planner_data` whenever `DATASET_VERSION` changes
- `src/server/card-planner/search-seed.server.ts`: precomputed searches
- `public/creditcardplanner/cards/*.webp`: card images

Edit the files here, rebuild, then copy the built files into the app. Do not edit the built files by hand.

## What is where

| File | Contents |
|---|---|
| `core.b.js` | Card data (`CARDS`, categories, point values, transfer partners, referral links `REF`, and more) and the calculation engine |
| `ui.b.js` | Every screen and interaction. Card image list is the `CI` set |
| `shell.html` | Page frame, all CSS (`<style id="aub">`), static tab bar, loading screen |
| `split/build_all.sh` | Builds everything. Data version is `V=` on line 13; bump it when card data changes |
| `split/boot.js` | Boot loader (caches the runtime in Cache Storage `vm-rt`) |
| `split/planner_headers.txt` | Security headers, including the CSP hash of the boot script |
| `server/planner.server.ts` | Server routes for the planner |
| `devsrv/` | Local dev server used by the tests |
| `tests/` | UI (42), split (21), account (14), engine (19), data (21) and golden (Release A, 13; Release B, 12; Release C, 12; Release D, 13; Release E, 13; Release F, 9; Release F2/F3, 13) tests, `link_check.mjs` (every card's source link; needs open internet), `math_drawer_test.js` (Show the math drawer, against the dev server), plus `diff_profiles.js` for before/after checks |
| `tools/` | Tap-through crawl, onboarding walk-through, screenshot and card-image scripts |
| `PRODUCT.md` | Product notes |

## Set up, build and test

The full guide for any AI tool or developer is `../docs/AI-HANDOVER.md`. Run these commands from the repo root:

1. `bash planner-src/tools/setup.sh`: one time. It installs terser, acorn and playwright, downloads the test browser, and links `planner-src/lovable` to the repo root so the build writes straight into the app.
2. Edit `core.b.js`, `ui.b.js` or `shell.html`. When card data changes, bump `V=` in `split/build_all.sh`.
3. `bash planner-src/tools/build.sh`: builds everything and fixes the boot-script hash in the CSP (`tools/csp_fix.py`). `FULL=1` also redraws `og.jpg`.
4. `bash planner-src/tools/run_tests.sh quick` (about 10 minutes) or `... all` (about 40). It must end with ALL PASSED.
5. `bash planner-src/tools/restart.sh` starts the local server at http://127.0.0.1:8790/creditcardplanner/. For phone screenshots with a 13-card test wallet, run `cd planner-src && node tools/shots.js dark /tmp/v 390 home cards`.
6. Extra checks:
   - Before/after: `node tests/diff_profiles.js <old core.b.js> core.b.js 400`. Every move over ₹100 a year must trace back to an intended change.
   - Data: export `out/dataset.json`'s `data` to a file, then run `python3 tests/test_data.py <file>`.
   - Crawl: `WS=390 node tools/crawl.js` (with the server running) should report no PAGE errors.
   - Live: `BASE=https://vybemoney.co.in node tests/cal14_tests.js`.

`audit/runtime.json` holds the synthetic starting state the tests load. It contains no real person's data.

## Release flow

Commit the source and the generated files together, then push to `main`, ideally through a pull request. Netlify publishes the commit to vybemoney.co.in, and Lovable syncs it. Check https://vybemoney.co.in/creditcardplanner/version.json for the new version. To undo, open Netlify → Deploys → last good deploy → Publish deploy.

## Rules kept so far

- Card images only from each bank's or issuer's own website.
- Referral links are the owner's EarnKaro bitli.in links only. No other creators' affiliate links.
- Recommendations stay unbiased; referral payout never changes the ranking.
- No secrets in this folder. Server keys live in the hosting environment only.

## Dated card terms
A card can carry `dated: [{ from: "YYYY-MM-DD", set: { field: value }, why }]`. The engine (`vmDated` in core.b.js) applies each change from that date (India time) on the server and in the browser, and `ENG.datedKey()` is added to the search seed/cache keys so older results are not reused. Test a date with `const VM_TODAY = "2027-02-01"` before the source (see tests/golden_releaseB.js).

## Spend abroad
Every card has an `intl` rule (`r` earn, `fx: 1` charges the card's markup incl. GST, `wv: 1` counts the spend toward waivers and milestones). `intlSrc` on the card says where it came from: `terms` (bank's terms exclude no foreign spends), `issuer` (bank says nothing is earned), `assumed` (base rate assumed, not confirmed in writing), `unclear` (counted as earning nothing). UPI-only cards carry `noIntl`.
Spend abroad has to be paid with some card, so after the paying rules the engine routes what is left to the least-bad card in the set (`FP` in core.b.js), even at a cost. Search scores charge spend abroad that no card in the set can take at 3.5% + GST (`B().unc`), so a set cannot look better by being unable to pay abroad.

## Engine detail (Release D)
- Kiwi Neon milestones are top-ups (`ms[].topup`): the tier % of eligible spend up to the milestone, less the cashback the card actually earned on it (gokiwi.in/neon).
- Cards whose rate rises with spend (Axis Cashback slabs) or that need a minimum spend to unlock a bonus (`poolMin`, Biz cards) are also scored with all their spend types routed to them, and for slab cards with none of the slab spend; the higher yearly result is kept (`B()`, scoring modes other than the coarse search passes).
- One-off purchases and Pay: rules described "per ₹N" earn per full block (`round`); `minTxn` drops a rule below a minimum transaction (Swiggy 10%/5% under ₹249, super.money and PIXEL under ₹100).
- HDFC's Global Value Programme rules carry `opt: "gvp"` and a card switch, off by default.
- Search accepts up to 10 cards so someone holding 7–10 can keep them all; the open (from scratch) search stays at 6.

## New cards (Release E)
Kotak Cashback+ (`kotakcbplus`), BOBCARD Cashback (`bobcashback`) and IDFC FIRST Wealth (`idfcwealth`) are added in a block just before `DIRECTORY` in core.b.js, so the engine's card index includes them; their lounge and eligibility rows are added at the end of the file. They have no card images yet, so the planner draws them.

## Speed (Release G)
- `split/seed_cfgs.json` holds the searches a new visitor sends (first load and the setup flow's sample, with the "Easy" points setting); `split/gen_seed.mjs` answers them at build time. `tests/seed_tests.js` (against the dev server) fails if the interface starts sending a set-up that is not seeded.
- The server reads only the active data version on a cold start and uses the bundled data set when the versions match (`tests/dataset_tests.mjs`).
- Server search beam 120 → 60 (about 15% faster; same answers on 180 sampled profiles). Cache and seed keys use key-sorted JSON.

- Card data checks: a card's `checked` date (YYYY-MM-DD) and `source` link show in the card sheet and the card guide. Set `checked` only after reading the issuer's current page or terms. `node tests/link_check.mjs` lists source links that no longer open.

## Release H2–H3 (5–6 Dec 2026)
- First-year view: `join` (joining fee when it differs from the annual fee) and `wel` (welcome benefit: `v` rupees at face, `pts` in the card's currency or `cur`, `spend`/`days` condition, `first`, `stay`, `uc` = condition not published, shown but not counted). `ENG.firstYear(state, card, perEntry)` returns the first-year figure; the card sheet and "Why" show it.
- Usual payment size: `opts.ticket` (₹200–₹1,000). "Per ₹N" rules on everyday spends (food, groceries, shopping, fuel, UPI) earn on whole blocks of each payment; minimum-order rules above that size drop out. Kept in `opts` so the server search accepts it unchanged.
- Quarterly milestones: milestones written "each quarter … (all four quarters)" carry `q` (the per-quarter bar). Once-a-year spends (big buys, yearly bills) are tracked per card (`cl` in the allocation) and can lift one quarter over the bar on their own.
- Two devices: before saving, the account copy's time is compared with this browser's last sync; if another device saved in between, the planner asks which plan to keep. Coming back to a tab with no unsaved changes loads a newer copy from another device.
- Card pages: `split/gen_cardpages.js` writes one static page per card to `public/creditcardplanner/card/` (no scripts) and `src/data/card-pages.ts`, which the site's `/sitemap.xml` lists.

## Release G2 (6 Dec 2026): speed
- First visit makes one request instead of two: `POST /api/public/card-planner/runtime` returns the runtime with the visitor pass in `x-vm-pass` (and the public sign-in settings in `x-vm-sb`). `GET` with a pass still works; boot falls back to session + GET if the POST fails.
- The Travel tab's country guides (`TG`) and airport table (`AIRPORTS`) are no longer in the runtime: they start empty and `ensureTravel()` fetches them from `GET /api/public/card-planner/travel` when Travel opens, or a few seconds after load. `TGX`/`TGY` are merged into `TG` at build time and not sent. Runtime: about 437 KB → 355 KB gzipped.
- The card list on My cards shows 24 cards and a "Show all" button unless you search.
- `split/perf_budget.js` runs at the end of every build and fails it when the page, boot loader, runtime, Travel data or a card page passes its gzip budget.
- Boot changed, so its CSP hash changed: `sha256-IFErKuRLzoeJtGAlbDXv4LlwpbyAiKVCTAr8ulDUINk=` in `public/_headers` and `src/routes/creditcardplanner.ts` (and `split/planner_headers.txt`).
- The planner page loads `/creditcardplanner/analytics.js` (Google Analytics, added on 5 Dec) from `shell.html`, so every build keeps it. Release H3 (aud38) dropped it for a day because the shell did not have it yet.

## Release S1 (6 Dec 2026): speed and loading states
- No welcome splash: the planner shows as soon as the plan is ready.
- Someone with a saved plan sees an outline of the home page (`.boot-skel` in shell.html, shown by the `vm-ret` class that boot sets) and "Loading your plan…" instead of the intro text while the planner loads.
- A new build no longer waits for the server on the first visit: the last result for the same inputs and the same card list (in the same order) is kept under `four-card-ledger.fs` and shown at once, then the server's fresh search replaces it quietly (`fSig`, `sGet`, `sPut`). A kept result this build cannot read falls back to a normal search.
- On a new build, boot fetches the planner and lines up the account at the same time, and starts the first search as soon as the pass arrives; the planner's first identical search reuses it (`VM_SEARCH(cfg, 1)`).
- A spend change re-scores the last ranking at once (`fIn`, `lastFIn`) and shows "Checking for better cards…" while the server's search refines it. Other changes show "Updating your plan…" after 0.45 s, with the page only slightly dimmed.
- The add, swap and drop suggestions (`V.opts`) are worked out the first time a page asks for them (`vmLazyOpts`), or in a quiet moment 1.5 s after the page shows (`vmWarm`). With many cards held, swaps are tried only against the 4 (quick check) or 6 (exact check) held cards that add least: same suggestions on the 14-card test profile, about 45% less work.
- "Every card you can apply for" is scored only when the panel is opened.
- Numbers no longer count up from zero on first show; a change still rolls from the old number to the new one.
- Measured locally (14 cards, CPU slowed 4×): first visit to the number 15.9 s → 6.0 s; Get a card first open 1.7 s → 0.5 s.
- Boot changed, so its CSP hash is now `sha256-uCJEoK9BSDfHfg+dxO+vZdhvYlJKn9b3EXMabqQCiOY=` in `public/_headers`, `src/routes/creditcardplanner.ts` and `split/planner_headers.txt`. `public/_headers` also caches `/creditcardplanner/vendor/*` for 7 days and `account.js` for a day.

## Release T1 (6 Dec 2026): trip guide for families, Tanzania, Indian travellers, lounges
- Trip guide travellers are Adults (1–6), Children 2–11 (0–4) and Infants under 2 (0–2) (`k.ctry.pax`, `kids`, `inf`). Budget: up to 2 children share the adults' room (family room or extra bed, +10%); a child's flight about 85% of an adult fare and an infant's about 12%; food and sights 60% for a child, 20% for an infant; Schengen visas half for children, nothing for infants; insurance 60%. Points flights count children as seats.
- Tanzania (`tz`) added with e-visa, the mandatory inbound travel insurance from 1 Oct 2026 (`mi`, `mn`: USD 44 an adult, half for children), a safari extra (`xt`), costs, cities and food. Data version 2026-12-06.2.
- Country fields (merged into `TG` in an expression block after `TGY`, so they travel with the lazy Travel data): `ind` (Indian restaurants [name, where]), `mand` (India connections), `apt` (main-airport lounge, sleep and spa notes), `isrc` (sources). Filled for UAE, Thailand, Singapore, Malaysia, Bali, Vietnam, Japan, UK, US and Tanzania; other countries show a generic airport how-to.
- `C.ref = { visa, sim, taxi, hotel, act }`, each `[label, https url]`, shows a "Book for this trip" block marked as referral links. None are set yet.
- "Download as PDF" prints only the guide (all sections opened, light colours) through the browser's Save as PDF. A small disclaimer closes every guide.
- Home has a "Planning a trip abroad?" card with country shortcuts; `#country.tz` opens one country's guide directly.
- Lounges page: "How lounge programmes work" (Priority Pass, LoungeKey, DragonPass, Diners, bank-direct after DreamFolks left in September 2025) and which programme each held card uses abroad.
- When the Travel data arrives while Travel is open, the page re-renders instead of running a new plan search.

## Release T2 (6 Dec 2026): every country
- `ind`, `mand` and, for the main hubs, `apt` added for the other 42 countries in a second expression block after T1's (data 2026-12-06.3). Airport notes checked for Colombo, Seoul, Hong Kong, Doha, Istanbul, London and Amsterdam; elsewhere the guide shows how to look the airport up in the programme's app.
- `noPP: 1` on a country shows a warning when your card's lounge visits come through Priority Pass (Doha: Priority Pass left Hamad on 15 May 2026).
- IDFC FIRST Wealth lounge note: domestic visits by showing the card (EliteAssist), international visits with the DreamFolks card. Lounge programmes list adds DreamFolks for international visits.

## Release P1 (6 Dec 2026): wording, tap sizes, spacing, trust line (design plan Phase 1)
- "My wallet" replaced by "My cards" everywhere. Sentences that told you to add cards somewhere now carry an "Add my cards" button (Pay, Trip costs, spending abroad, card year, My points, Spending, "Should I get it?").
- Card fan: "Anchor" shows as "Main card", "Idle" as "Not needed", and the figure under each card is the monthly spend that goes on it ("₹51k a month goes on this card"). Plan headline: "…: up to N cards, after fees and GST, in a typical year from year 2". Spending and Plan say "Points counted as vouchers or cashback" (same words as Home). Eligibility note: "Hide cards you can't get."
- Alerts empty state has an "Open the tracker" button. Settings shows the points chooser once.
- Desktop side menu cuts long labels at a word (up to about 60 characters) instead of mid-word.
- First-visit Home: "Set up my cards" and "See an example first" sit directly under the headline, with "About a minute · No card numbers or bank logins · Saved on this device · Method designed by a Chartered Accountant" under them; the three task rows follow. Both buttons clear the bottom bar at 360×640.
- Phones: a solid band (page colour) behind the floating tab bar; header icons 44px; under 900px wide, buttons 48px (small ones 44px), chips, tab strips, segmented controls and section headers at least 40px.
- Light-mode "Card planner" subtitle on the dark bar: #A99AA2 (6.89:1); brand reads "Card planner · part of VybeMoney" on wider screens.
- My points hides the ₹0 total until a balance is entered. Card guides open on Amazon Pay ICICI and Compare on Amazon Pay ICICI against SBI Cashback when no cards are held.
- Rupi's input hint is "Your spends, or a question". "Delete my saved copy" and "Yes, delete it" use the danger style (account.js).
- Privacy text and Settings > Your data now say that Google Analytics counts page visits (page address, referring site, device type) and never receives cards, spends or amounts. Event counting (`track()`) is unchanged: names only, once per visit.
- Lounge programmes box: wider label column so "DreamFolks (abroad)" does not spill.
- Data version 2026-12-06.4 (text in core.b.js changed). Boot unchanged, so the CSP hash is unchanged.


P1.1 (7 Dec 2026, build 2026-12-07.1): on screens narrower than 375px the "Up to [2-6] cards" row on Get a card kept "cards" on one line by narrowing the number buttons to 34px and their gap to 2px. No other change.

## Release T3 (7 Dec 2026): trip guide audit fixes and a new look (build 2026-12-07.2)

Fixes, for all 52 countries:
- Sources no longer say "Tanzania" for every country; each country shows its own check date, duplicate links are merged and each link shows the page it points to.
- Network perks are filtered by country: the ITC hotel offer (India only) no longer shows abroad, and Visa's IHG 20% offer shows only in the countries Visa lists (until 31 Dec 2026, book 7 days ahead).
- "Before you go" shows the infant tips only with an infant, and separate tips for children.
- Trip budget and Flights now show the same points saving: both price a child at about 85% of an adult cash fare (tpVal takes k.tp.cw); infants are left out of the points maths.
- Money rule 3 names the IDFC FIRST exception (interest-free ATM cash up to 48 days).
- The visa step is worded by type (visa-free, on arrival, through an agent, online, visa centre) instead of always "Apply on the official site only".
- One room rate everywhere: budget, Hotels and Accor nights use the same rate, including about 30% in peak months and about 10% for a family room.
- Lounges are listed once (At the airport), negative amounts read −₹, the Flights table merges identical Dubai/Abu Dhabi rows and marks 1-stop options, UAE mentions Emirates and Etihad (not estimated: dynamic pricing).
- The card table shows "Rewards ₹X − forex ₹Y" for each card and explains that point values come from Settings.
- Hotel points cover only the trip's nights ("your 5 nights: move N points, keep the rest").
- Short routes (under about 3,500 km) use a narrower tax band and no long-haul example; multi-step transfers get a heads-up.

Look and feel:
- A "trip at a glance" panel under the trip line: visa, budget, card to swipe, cash, flights on points and lounges, with Save as PDF, Share and Open all.
- The trip form folds into one line once a country is picked; popular destinations as flag chips.
- Emoji headings and an emoji checklist; section headers are at least 44px tall.
- Print/PDF (button or the browser's own Print): white page in dark mode too, no dropdowns, inputs, chips or chevrons, page 1 is a cheat sheet, tables and short sections don't split.

## Release P2 (7 Dec 2026): Phase 2 items that need no design decision (build 2026-12-07.3)

Setup:
- Step 1: each card pill has a bank-colour dot; Popular lists entry-level cards first, and a card you pick moves up to Your cards (F-14).
- Step 2: the seven sample profiles sit at the top ("Young professional · ₹85k" first, the seeded profile); the + and − buttons move ₹1,000 below ₹10,000 and ₹5,000 above (F-11).
- Home keeps "Your next 3 moves" after setup: open Pay, the biggest card change, and where to edit (F-17/F-80).

Cold screens:
- Home: the card fan shows cards a beginner can get (Amazon Pay ICICI, Millennia, SBI Cashback); "Paying somewhere right now?" and "Planning a trip abroad?" now show before setup (F-09, F-92, F-93).
- Get a card: one primary button, "Find my best cards (about a minute)", with the monthly-spend pills folded under "Or just pick a monthly spend" (F-40). "Hide cards you can't get" is a full-width button (F-65).
- My cards: "New here?" is a one-line banner, eight popular card tiles sit under search, and the "No cards yet / Next: spending" bar appears only after the first pick (F-20). "Card network and points" moved below the card list (F-25).
- Spending: profiles first, one line about cards, no "Not sure what you spend?" box, the points line only at the foot (F-22), and a "₹X a month · See my best cards" bar (F-24).
- Pay: merchant and amount on one row; on a phone the answer scrolls into view once a shop is picked (F-30).

Structure and chrome:
- Tab strips fade at the cut edge and keep the open tab in view (F-21).
- Card guides: Back, dots and Next stay visible above the bottom bar while a slide is on screen (F-44 part 2); swiping already worked.
- Phone header: Ask Rupi icon beside Alerts and Menu (F-60). Desktop top bar: Ask Rupi · Alerts · Settings, and the in-page bell is hidden on desktop (F-67).
- Menu: "Use on another device" explains signing in or copy-and-paste and shows Your data (F-66).
- Bottom bar: a plane for Travel and a card-with-plus for Get a card.
- A one-time strip for people who arrive through a shared link: what the site is, Set up my cards, See an example (F-91); once a session, never again after Close.
- Leftover "Idle" wording in the Get a card list now reads "Not needed for your spending".

Not done here: F-10, F-15, the section 8 tab labels and F-64 wait for decisions 1, 8, 7/10/11 and 3; F-13 (a separate sample wallet) and F-42's visual part need a design choice; Tell Rupi inside setup step 2 is held back because Rupi opens as a second sheet over setup.

## Release C1 (7 Dec 2026, build 2026-12-07.4): five-card chart check
Checked the planner's Pay results against an Instagram chart of Axis Magnus Burgundy, HDFC Infinia, HDFC Biz Black, HSBC Premier and ICICI EPM.
- Pay, "Other options": when a voucher route tied with paying directly, it was shown nowhere. The list now leaves out only the routes already shown above it.
- Pay, single shop: brand-voucher rules no longer show "(counted on 30% of this spend type)". That share applies only to monthly category planning, never to one purchase, and the value was already right.
- Pay search: new entries "Any petrol pump", "UPI payment at a shop" and "Traffic challan or government fee". FASTag, wallet and NPS searches now say the planner does not model them, instead of showing a default-category answer.
- Data unchanged. Not changed without a bank source: EPM iShop Blinkit/BigBasket limit (₹2,000 kept), Infinia voucher convenience fee, HSBC Premier NPS.
- Removed a local-only debug hook before build.

## Release C2 (7 Dec 2026, build 2026-12-07.5): matched to the Dec-26 five-card chart
Pay now matches the everypaisamatters chart (Magnus Burgundy, Infinia, Biz Black, HSBC Premier, EPM) except where noted. The data changes sit in one block in core.b.js ("7 Dec 2026: aligned with the Dec-26 five-card comparison").
- Best value now puts the highest-value route first. Paying directly comes first only on a tie, and stays listed below as "Or pay directly".
- Voucher routes: a voucher rule for one brand no longer hides the generic brand-voucher rule for another brand in the same category. JioMart, Amazon Fresh, Apollo 24|7, BookMyShow and Swiggy Dineout now get their SmartBuy/iShop voucher. A brand's own monthly voucher limit (for example Amazon Fresh ₹2,000) is applied, and the rest is paid directly.
- PharmEasy on SmartBuy (10X, up to ₹11,225 a month) shows as "Order on SmartBuy".
- HDFC Amazon and Flipkart vouchers: ~4.2% fee (also on Insta Deals); Flipkart voucher ₹10,000 a month on its own; Myntra uses Myntra on SmartBuy.
- ICICI iShop: Amazon and Flipkart voucher fee 3.5% + GST; Blinkit and BigBasket vouchers 6X up to ₹12,000 a month.
- New merchants: Amazon Pay balance or gift card (Infinia base only, Biz Black voucher 6.2%) and NPS (Biz Black ~2.5%, HSBC Premier 2 points per ₹100 inside ₹1L, others nil).
- Biz Black: Airtel bills at base rate.
- HSBC Premier offers: EazyDiner 30% (up to ₹1,500, bill ₹3,000+), District 12% (up to ₹500, bill ₹5,000+), BookMyShow buy one get one (up to ₹750). EPM BookMyShow buy one get one.
- Kept on purpose: rent and tax fees are deducted (chart shows gross); Biz Black tax uses the 21 Dec 2026 rate; HDFC GVP counts only when switched on.

## Release C3 (7 Dec 2026, build 2026-12-07.6)
- HDFC Global Value Programme assumed on (Infinia and Biz Black abroad 1.97% within ₹1 lakh). The opt-in switch is gone; card notes and the country guide say to activate it before travelling.
- HSBC TravelOne: EazyDiner PayEazy 10% off, up to ₹1,000.

## Release S1 (8 Dec 2026, build 2026-12-08.1): first screen speed, less text, smaller type
- Signed-in visitors with a plan already in this browser no longer wait for the account check before the planner starts (it waited up to 6 seconds; about 3.5 seconds on Ankit's phone). The planner starts at once from this browser's plan; the account is lined up in the background and the page reloads once only if the account copy replaces this browser's plan. A new device with no plan still waits for the account copy.
- Boot screen for returning visitors: the real logo and "Your cards earn you" instead of grey bars; the search-engine text block no longer shows under it (a CSS specificity bug: `body.booting .view .seo-static` beat `html.vm-ret .seo-static`); the static tab bar uses the current Get a card and Travel icons.
- Home hero: one line ("6 cards · ₹1,70,000 a month · about 8% back, after fees. How it adds up") and "Points valued for flights and hotels (₹X as cash). Change". "Your next 3 moves" starts closed, so Pay shows in the first screen.
- Phones (≤600px): type one step smaller (body 15px, hero figure clamp(36px,11vw,46px), titles clamp(26px,7.2vw,36px)).
- Card pages regenerated (they still showed the 6 Dec voucher rows).
- Boot changed, so its CSP hash is now `sha256-ZWFM+htcIButS65pS/d8ht1Q8whCZR9cC4BptodyOXE=` in `public/_headers`, `src/routes/creditcardplanner.ts` and `split/planner_headers.txt`.
- Measured with a 2.5-second account server: time to Home went from 3.4–4.9 s to 0.8–1.2 s.

## Release S2 (8 Dec 2026, build 2026-12-08.2): faster first visit after a release; account-copy fix
The planner and its data stay behind the visitor pass (owner's decision, 8 Dec): no public runtime file, no change to watermarking or rate limits.
- Returning browsers no longer wait for the new build after a release. If the browser holds a plan and a runtime from the previous build, that runtime starts the page at once and the new one is fetched in the background for the next visit (`staleGet` in boot.js). A kept runtime is used only when its `x-vm-shell` matches the page's `<meta name="vm-shell">`: raise that number in shell.html whenever the page markup changes in a way an older runtime cannot handle. Runtimes cached by S1 and earlier carry no shell number and are not used.
- Server: the first request after a release no longer waits while the 750 KB data set is written to the database; the bundled copy answers and the write and activation run in the background (`seeding` in planner.server.ts). The runtime route runs its two rate checks and the runtime build at the same time instead of one after another. The search route still checks its rate limit before searching, on purpose.
- Google's analytics tag (155 KB) loads 2.5 seconds after the page has loaded, so it does not compete with the planner on slow connections; events queued before then are still sent.
- Fix (introduced by S1): a signed-in person whose browser plan differed from the account copy could have the account copy overwritten by this browser's plan before choosing which to keep, because saving to the account started when the planner started. Account saving now waits until the account check is done (`preparing` in account.js), and the planner no longer writes its older plan back while the page reloads to the account copy (`VM_HOLD_SAVE`). account.js is now loaded as `?v=3`.
- New test: tests/stale_tests.js (6 checks).
- Boot changed, so its CSP hash is now `sha256-LzRvz1AWN8rHJZTIJ87WsmSCJ+BB7UIiGauQy51B4Tc=` in `public/_headers`, `src/routes/creditcardplanner.ts` and `split/planner_headers.txt`.

## Release P3 (8 Dec 2026, build 2026-12-08.3): Phase 2 leftovers (owner decisions of 7 Dec)
- D1: Home's "Set up my cards" button opens setup at question 1; the promise splash is kept only for other entry points (`El(0, noIntro)`).
- D3: Rupi's robot face is replaced by the vybe V mark (the `#rbot` symbol in shell.html; same id, so every place that used the robot now shows the mark). Colours unchanged.
- D7: the Get a card sub-tab "Best combination" is now "Best set"; All tools says "Best set of cards for me".
- D8: setup step 3 asks "What do you want your rewards for?" (Cash back and vouchers / Cheaper flights and hotels / Business-class flights) and shows under each option what that choice is worth a year for the person's cards, or for the best cards when none are held (`WZ_USE`, `wzPv`, using `ENG.scorer` on a copy of the state; nothing is saved).
- D9: sample cardholder names on 29 bank card images are blurred in the image files themselves (ace, airtelaxis, amexgold, amexmrcc, amexplat, amexpr, amexpt, atlas, axisiocl, axisioilprem, axisneo, bobcashback, bobetihad, burgprivate, eazydiner, eterna, flipkartaxis, horizon, magnus, myzone, paytmselect, pioneerheritage, rblsafari, rblsafarilite, reserve, samsungaxissig, scultimate, smartsc, swiggyornge). Image URLs now end in `?v=2` (planner, card pages and src/routes/credit-cards.tsx) so the 30-day cache refreshes.
- P1: sub-tab rows no longer add a "More" link; the extra tools stay in Menu → All tools.
- P2: "See an example" now fills every tab: three sample cards (Amazon Pay ICICI, Regalia Gold, Flipkart Axis) and a sample 8,500 HDFC points balance stand in while the example is on (`SAMPLE_HELD`, `SAMPLE_BAL`, `sampleOn`, `sampleOff`). A bar on every tab except Home says it is an example and offers "Clear the example". Clearing it, or adding a real card, removes the sample cards and balance.
- P3: in Best set's card stack, a bank image keeps its logos clear: role, card name and monthly amount sit in a strip above the image (`.cc-i`, `.cc-strip`, `.cc-art`); stacked cards step 92px.
- P4: setup step 2 has "Or tell Rupi in one line" ("25k Swiggy, 20k groceries, 15k petrol"); it uses Rupi's own spend reader (`li`) and fills the boxes (`wzOne`).
- New test: tests/p3_tests.js (17 checks). The repo's analytics unit test now fires the page load event, because Google's tag loads after it (Release S2).
- Boot unchanged, so the CSP hash stays `sha256-LzRvz1AWN8rHJZTIJ87WsmSCJ+BB7UIiGauQy51B4Tc=`.

## Release D1 (8 Dec 2026, build 2026-12-08.4): card data E3, E6, E8 (owner decisions of 7 Dec)
- E3: ICICI Emeralde Private Metal's BookMyShow buy-one-get-one now says it needs ₹25,000 spent on the card in the previous quarter. HSBC Premier's offer is unchanged.
- E6: HDFC Biz Black's 5X government rate covers income tax and GST only. Traffic challans and government fees, Passport Seva, VFS visa fees and stamp duty now earn the base 4 points per ₹200 and stay out of the 5X bucket.
- E8: the cash-abroad comparison counts each option's currency markup, and lists "Your bank's regular debit card" (₹125 + GST a withdrawal plus 3.5% markup, per ICICI's debit card schedule of charges; HDFC and Federal charge the same) beside the zero-markup options (Niyo Global, IDFC FIRST, Scapia). ₹50,000 in two withdrawals: regular debit card ₹2,360, Niyo Global ₹998.
- New test: tests/data_d_tests.js (8 checks).

## Release F1 (8 Dec 2026, build 2026-12-08.5): new cards from the issuers' own pages
Scored (7): IndusInd Tiger (lifetime free; yearly slabs 1/2/4/6 points per ₹100 at ₹0.40, spread evenly over the months), IDFC FIRST Ashva (5X to ₹20,000 a cycle, 10X above; 2X abroad from 26 Oct 2026; 0% markup; new currency `idfcAs`), IDFC FIRST WOW! Black (FD-backed; 4 points per ₹150; 0% markup), IDFC FIRST Hello Cashback (3% online to ₹10,000 a cycle, 5% above, ₹1,000 cap; 1% else within a ₹1,500 total cap), Google Pay Flex SBI Card (2/4/8 Stars per ₹500 at ₹1, 1,500 a cycle), Kotak Cashback+ Prime (5% online food, groceries, entertainment and auto dealers, 3% fuel, ₹750 a cycle; 0.5% else), RBL LUMIÈRE (4 points per ₹200 at ₹1 on travel or miles; 0% markup; ₹50,000 + GST; status gated; new currency `rblLum`).
Catalogue only, not scored (2): Paytm AU SFB (AU and Paytm have not published the rate on other card spends or the caps) and Union Bank Nexteria (no fee or reward rates on Union Bank's page).
Not added: Bandhan Bank's four cards (Sparks, Ignite, Flare, Lumina). Bandhan's site shows only an application form, with no fees or reward rates, so there is nothing from the issuer to build them on.
Where an issuer lists no exclusions, each card's notes say what the planner assumes. Card images are not added yet; these cards show the drawn card.
- Seeded set-ups (split/seed_cfgs.json) now carry the two new currencies, so first-load searches still come from the seed.
- tests/golden_releaseF1.js (24 checks). tests/golden_releaseD.js: the Global Value Programme check now expects it counted without a tick, as decided in Release C3.

## Release R1 (8 Dec 2026, build 2026-12-08.6): Phase 3a results layers (owner decisions R1, R3, R4, R5)
- R1 verdict first: with cards held, Best set opens with "Your N cards today earn ₹X a year after fees. This set earns ₹Y more:" above the total.
- R1 owner note: under the card stack, each suggested card has Apply (referral link, or the bank's page when there is none) and More details (the card sheet).
- F-53 "Watch out" strip under the hero: spends nothing in the set earns on, and cards whose fee is more than their own rewards.
- R3 Compare opens with an "At a glance" table (net a year, fee with GST, fee waived, extra charge abroad, airport lounges, the catch) that fits a phone without sideways scrolling.
- R4 card names open their guide: the in-app guide (#cguide.id) where one exists, otherwise the card page (/creditcardplanner/card/id.html). Used in the suggestions, the plan's card list and Compare (`gHref`, `gLink`).
- R5: the Home total is a polite live region (Pay's answer and Best set's total already were); sheets are native modal dialogs, and focus returns to the button that opened them (tested).
- New test: tests/r1_tests.js (13 checks).

## Free eSIMs (13 Dec 2026)
- `ESIM` in core.b.js lists free eSIM data by card network tier: Visa × GigSky (visa.co.in offer page), Visa × Travelgoogoo365 (travelgoogoo.com/en/visa), the Visa forex prepaid SIM (Razorpay terms of 14 May 2026, `reg` maps guide countries to the plan offered there) and Mastercard × Flexiroam (Low confidence: India terms not published). `out` lists guide countries an offer does not cover.
- Every country guide has an "eSIM and phone data" section (`ctyEsim` in ui.b.js): what the user's own card tiers get there, the local SIM line (moved from Language and food) and practical tips. Offers for a network the user does not hold are hidden once their cards' networks are set.
- The same offers sit under "Free eSIMs and travel data" in Visa and Mastercard perks (NETPERKS `cat: "esim"`); the home trip card links there (`data-npcat`). The benefits page now shows network perks even before cards are added.
- No referral links: none of these offers pays one, and the planner uses only the owner's EarnKaro links (`C.ref.sim` stays empty).
