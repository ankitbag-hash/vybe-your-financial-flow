# VybeMoney — Premium Full-Site Revamp (Round 2)

Visual and UX revamp across the whole site. The product stays the same: score formulas, calculations, sign-in, saved data, sharing, SEO, analytics and every existing page address are kept exactly as they are. Direction is roughly 60% warm editorial paper, 25% product showcase (desktop and phone screens overlapping), 15% cinematic dark pauses. Mostly light, with dark used only as punctuation.

Work ships in 5 passes. I stop for your review after each one.

## Pass A — Design system + header + hero
- New warm palette tokens: #FAF9F5 base, #F2EEE7 beige, #E9EEE1 pale sage, #171717/#242421 charcoal, #292925 body, #77746E muted, #DEDAD2 rules. The existing forest green stays the accent; amber is only for score moments.
- One shared set of tokens for spacing (8px rhythm), content width (1200–1280), radius, shadows, buttons, inputs, cards, chart styles and section spacing. Remove the one-off styles.
- Fraunces for display and Inter for everything else, with tabular figures polished for amounts like ₹1.42 Cr, +₹7,200, 12.4%, 78.
- Slim header: Vybe Score · Plan · Tools · Learn, plus a "Check My Score" button. The Tools menu groups links into Plan, Track, Decide and Learn. On mobile it opens as a bottom sheet.
- Hero: "Your financial health. One number." with a large composition built from real product screens (score panel, insight chip, phone frame, dashboard behind). Primary CTA "Check my Vybe Score →", secondary "Explore how Vybe works", plus both trust lines. The brand line becomes a secondary editorial statement.
- Quiz: keep the 01/04–04/04 flow and restyle it. The "Your score is waiting" state shows a preview labelled EXAMPLE (78 · On track · Strength / Opportunity / Next move).

## Pass B — Homepage journey
Shorter homepage, in this order: hero → score → trust/privacy → result preview → what your score means → your next move → One Financial Home → showcase rows → dark interlude → life stages → Learn/Playbooks previews → ₹199 consultation → FAQ → footer.
- One Financial Home becomes a diagram with thin lines: Vybe Score branching into Plan / Track / Decide, with the tools under each branch.
- 4 alternating showcase rows, each built from real calculator screens inside desktop and phone frames: "What if you save ₹5,000 more?" (SIP), "Retire five years earlier?" (FIRE), "Where did your money go?" (Budget), "Is your wealth actually growing?" (Net worth / portfolio).
- Dark interlude: "Your money isn't a spreadsheet. It's a story." in very large serif, with lots of empty space around it.
- Privacy section, "Your money should feel private.", with an accurate small diagram of what stays on your device and what is saved to your account.
- Life stages become Building / Growing / Together / Freedom. Only the copy and examples change, never the math.
- Long essays move to Story/Learn. The homepage shows teaser cards instead.
- New footer and final CTA.

## Pass C — Score reveal, share card, methodology
- Restyle the reveal: MY VYBE · score · band · a one-line interpretation, then What's working / Needs attention / Next move, with more detail unfolding below. The logic stays the same.
- "Modelled benchmark" wording is used the same way on the homepage, the score page, the share card and the methodology page.
- 1200×630 share card on warm paper: a phone-style score panel, the brand mark and one insight. No private numbers. Buttons: WhatsApp "Share My Vybe →", plus Download and Copy link.
- Methodology page redesign. Each rule is tagged as Calculation, Assumption, Rule of thumb or Modelled benchmark, and the page covers weights and limitations.

## Pass D — Calculators + app pages
- Restyle the shared calculator layout with the new tokens. Result figures switch to Inter, which also fixes the serif numbers on the SIP result. Charts get one calm style: thin gridlines, labelled axes and accessible summaries.
- Apply the same product styling to Planner, Portfolio, Net Worth, What-if, Decide, Coach, Household, Score History, Card Rewards, Life OS and Account. This covers only surfaces, spacing, type and controls.

## Pass E — Editorial pages + full QA
- Learn, Playbooks, Story, About, the privacy/data page, Consultation and Why-we-won't-call get an editorial article layout and stronger preview cards.
- QA at 390 / 412 / 768 / 1024 / 1440: hierarchy, spacing, overflow, focus states, 44px touch targets, reduced motion, contrast and console errors. Then a check of the sign-in, save, share and WhatsApp flows.

## Guardrails
- No invented users, testimonials, statistics, press mentions or live percentiles.
- No changes to `src/planner/math.ts`, `src/lib/score-quiz.ts` scoring, Supabase tables, auth or routes.
- No copying of reference logos, copy, layouts or imagery.

## Technical details
- Tokens are consolidated in `src/styles.css`. Old names are kept as aliases so existing pages don't break mid-revamp.
- New shared building blocks: `DeviceFrame` (desktop and phone bezels), `ShowcaseRow`, `Interlude`, `SystemDiagram`, `PageShell` (app pages) and `ArticleShell` (editorial pages).
- Showcase mockups render real components (the SIP, FIRE, Budget and net-worth previews) inside the frames, scaled with CSS transform. No fake screenshots.
- The homepage narrative stays in `HomepageSpine.tsx`.
- `roadmap.md` is updated with passes A–E.
