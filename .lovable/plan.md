## Goal

Redesign VybeMoney into a calm, premium product with one clear path: **Check your Vybe Score, understand it, fix one thing, plan, track, come back.** This is a redesign of what's already there. Nothing gets rebuilt from scratch. All math, sign-in, saved data, sharing, SEO and page addresses stay as they are.

The brief is large, so the work ships in 4 passes. You review after each one.

## Pass 1: Design system, navigation, homepage top half

- **One design system across the whole site.** Warm off-white, deep charcoal text, one forest-green accent, amber only for score moments. Thin borders, very light shadows. The experimental dark "inkwell" hero and the separate homepage-only fonts are retired, so every page shares one look.
- **Type.** Fraunces for headings and big numbers, Inter for body text. Every rupee figure and score uses fixed-width digits, with a dedicated style for figures like ₹1.42 Cr, +₹7,200 and 12.4%.
- **Header.** Logo · Vybe Score · Plan · Tools · Learn, plus a **Check My Score** button that is always visible.
  - Tools opens a grouped menu:
    - **Plan:** Planner, Budget, FIRE, Retirement
    - **Track:** Net Worth, Portfolio, Score History, Household
    - **Decide:** What-if, Decision Engine, Money Coach, Card Rewards
    - **Learn:** Money Explained, Playbooks, How the Score Works
  - On mobile, the same menu slides down as a sheet.
- **Hero.** Uses your exact copy: "Your financial health. One number.", the subhead, "Free · 60 seconds · No sign-up", and "No phone number · No bank login · No sales calls". The story line ("Your money isn't a spreadsheet…") sits below.
- **Score questions, one at a time.** The 4 questions (01 age → 04 EMIs) appear one after another, then a "Reveal my Vybe Score →" button.
- **Fix: no score before you finish.** Before all 4 answers are in, a calm "Your score is waiting" state replaces the current 0 score and percentile. The comparison is labelled **"Modelled benchmark"** until enough real, anonymous data exists.

## Pass 2: Score result and sharing

- **Result order.** Score + band → What's working (2) → What needs attention (2) → Your next move (1) → How you compare (modelled) → What if… → Share your Vybe → Build your plan. Each step unfolds in turn instead of everything at once.
- **"Your score in 3 moves."** Your strength, your biggest opportunity, your next move, in plain language. These come from the existing score parts; no formulas change.
- **Share card.** Redesigned as a 1200×630 image showing only the score, band, one insight and the site address. It never includes salary, savings, EMIs or holdings.
  - WhatsApp is the main button. Download and Copy link are secondary.
  - The shared-link preview image gets the same design.
- **Return loop for signed-in users.** "Last check 72 → Today 78, +6" with a monthly trend line and the next action. No coins or game mechanics.

## Pass 3: Homepage bottom half

New order: trust strip → example score → why the score matters → 3 insights → **One Financial Home** diagram (Score → Plan → Budget → SIP → Portfolio → Net Worth → Retirement → FIRE → Tax, with the line "Change one number…") → what-if preview → privacy → shortened storytelling → "Where are you right now?" (4 life stages that change wording and examples, not the math) → education → ₹199 consultation → FAQ.

- The existing stories stay but get shorter and move lower. The best lines are kept.
- The long essays move to the Story and Learn pages.
- Some current homepage sections get merged into these slots.

## Pass 4: Every other page

- **One calculator layout.** Title · one-line explanation · inputs · live result · chart · key takeaway · "What changes the result?" · methodology · disclaimer · related tools.
  - Applied to SIP, FIRE, Retirement, Budget, Tax, Net Worth and Portfolio.
- **Same system everywhere else:** Planner, What-if, Decide, Coach, Household, Score History, Card Rewards, Life OS, Playbooks, Learn, About, privacy pages and Consultation.
- **Charts.** Cleaned up into sparklines, progress rings, area charts and benchmark bars. A chart stays only if it answers a question.

## Things to decide or note

- **Contact page.** The brief lists one, but none exists today. I'll add a simple one with an email address only; you'll need to give me the real address.
- **Buy vs Rent.** There's no dedicated calculator yet, so the menu links to the Decision Engine instead.
- **No invented content.** No made-up user counts, testimonials or claims. Wherever real data is missing, you'll see a clearly marked placeholder.

## Technical details

- **Styles.** Rebuild the colour and type tokens in `src/styles.css` as one set. Remove the `.home-editorial` scoping and the inkwell utilities. Keep the surface utility names as aliases so pages don't break mid-migration.
- **Header.** `MarketingNav.tsx` is rewritten to use a shadcn `NavigationMenu` on desktop and a `Sheet` on mobile. The ⌘K `CommandPalette` stays.
- **Score screens.**
  - `ScoreQuiz` gets a stepper mode.
  - `ScoreReveal` gets a locked state, a 3-moves block and a benchmark label switch driven by the sample count from `use-percentile`.
  - The strength and opportunity pickers are pure helpers in `src/lib/score-quiz.ts` that read the existing sub-scores.
- **Share images.** `share-card.ts` and `api/public/og.$code.ts` are restyled; the data they carry doesn't change.
- **Calculators.** `CalcPage.tsx` is extended with named slots (takeaway, drivers, methodology, related) and the 7 calculator pages are moved onto it.
- **Pages.** New `src/routes/contact.tsx` with its own head metadata, and add it to the sitemap.
- **Untouched:** `planner/math.ts`, `store.ts`, `insights.ts`, Supabase integration, hooks, all existing routes and their head metadata, and analytics events.
- **Speed.** The hero stays text-first and never fades in (for fast first paint). Animation uses transform and opacity only, and respects reduced-motion settings.
