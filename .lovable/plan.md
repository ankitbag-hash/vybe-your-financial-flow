## Scope

Rebuild only the UI. Preserve verbatim:
- `src/planner/math.ts`, `store.ts`, `insights.ts`, `casImport.ts`
- `src/hooks/use-cloud-sync.ts`, `use-badges.ts`, `use-money-date.ts`
- `src/integrations/supabase/*`, `src/lib/share-card.ts`, `analytics.ts`
- All existing routes and file names, `sitemap[.]xml.ts`, `robots.txt`, `__root.tsx` metadata/JSON-LD

## Motion system (new)

Create `src/components/motion/` with:
- `MotionConfig` wrapper honoring `prefers-reduced-motion`
- `Reveal` (fade+rise 16px, 0.4s, once) — replaces existing `Reveal.tsx` API-compatibly
- `CountUp` (spring-based number tween)
- `DrawLine` (SVG `pathLength` 0→1 when in view)
- `PageTransition` (250ms crossfade in `__root.tsx` around `<Outlet />`)
- `PressableButton` (scale 0.98 on press)

All transform/opacity only. No loops.

## Landing `/` — 7 sections, in order

1. **Hero** — new `HeroStory.tsx`: tagline verbatim, one income NumInput, live Vybe Score gauge (spring needle), three what-if chips that mutate a local override and animate the gauge, privacy microline. Returning user: swaps to resume card (score, delta, "Continue Chapter X →").
2. **Signature scroll story** — new `FreedomScrollStory.tsx`: pinned section using `useScroll` + `useTransform`; single green SVG line growing 25→55, `CountUp` ₹15,000/mo → ₹5.3 Cr, three captions crossfading at scroll thresholds.
3. **Five chapters strip** — reuse trimmed `Chapters.tsx` as compact card strip only; each card deep-links to `/plan#chapter-n`.
4. **Trust row** — three pills + one-line India benchmark marquee (reuse `BenchmarkMarquee` single-row variant).
5. **₹199 founder consultation** — new `ConsultationSection.tsx` (what you get, one testimonial slot, one CTA to `/consultation`).
6. **Final CTA** — headline + "Build my full plan" → `/plan`.
7. **FAQ (4 items)** + existing `MarketingFooter`.

Remove from homepage: calculator directory, MoneyDate, badge grid, learn cards, dark stats, phone mockups, LivePeek.

## `/plan` (new route `src/routes/plan.tsx`)

Sticky top rail 01–05 with progress fill. One chapter per screen (scroll-snap on desktop, stacked mobile). Reuses `TABS` from `src/planner/Planner.tsx` (kept intact) rendered inline (not in an accordion). Autosave pulse via existing store subscription. Chapter completion check icon animates when a heuristic ("chapter has data") flips. Badges rail moved here, hidden until `badges.length > 0`. MoneyDate widget moved here.

## `/calculators` directory (new route)

Grid of 8 cards with outcome-promise one-liners:
- SIP → "See what monthly saving becomes"
- FIRE → "Find the month you're free"
- Investment tracker → "Watch your portfolio grow"
- Net worth → "Know your number in 15 seconds"
- Retirement → "Retire on your terms"
- Budget → "Where your money actually goes"
- Tax → "Old vs New, decided"
- Credit cards → "Cards that pay you back"

## Shared calculator template

Extend `src/components/CalcPage.tsx` (keep API + SEO helpers) with a new optional `calc` prop rendering:
- Inputs area: every money value uses `SliderInput` (new component pairing slider + `NumInput`).
- `<VerdictLine>` — animated plain-English sentence via `CountUp` and text crossfade.
- Charts wrapped in `DrawLine`.
- Sticky mobile mini-result bar (`StickyResultBar`).
- Footer buttons: "Save to plan" (writes to store) + existing `ShareResultButton`.

Refactor the 8 calculator route files to pass a `calc` config (inputs, verdict fn, chart data, save mapper). Math imports stay from `planner/math.ts`.

## Data coherence

- New helper `normalizeSpending(shares)` in `planner/store.ts` (pure, additive) — donut + sliders both consume it.
- Hero freedom number reads `netWorth(s)` when a plan exists; adds footnote otherwise.
- New `<RupeeToggle>` (today/future) on any chart with horizon > 10y; default today, uses existing inflation constant.
- `use-badges` streak: guard increment on `hasSavedPlan`.

## Page transitions

Wrap `<Outlet />` in `__root.tsx` with `PageTransition` keyed on `location.pathname`.

## Files created

- `src/components/motion/{index.ts,Reveal.tsx,CountUp.tsx,DrawLine.tsx,PageTransition.tsx,PressableButton.tsx}`
- `src/components/landing/{HeroStory.tsx,FreedomScrollStory.tsx,TrustRow.tsx,ConsultationSection.tsx,FinalCTA.tsx,LandingFAQ.tsx}`
- `src/components/calc/{SliderInput.tsx,VerdictLine.tsx,StickyResultBar.tsx,RupeeToggle.tsx}`
- `src/routes/plan.tsx`, `src/routes/calculators.tsx`

## Files rewritten (presentation only)

- `src/routes/index.tsx`, `src/routes/__root.tsx`
- `src/components/Chapters.tsx` (strip-only variant)
- `src/components/CalcPage.tsx` (extended)
- The 8 calculator route files

## Files preserved untouched

All under `src/planner/` (except additive `normalizeSpending`), `src/integrations/`, `src/hooks/`, `src/lib/`, `sitemap[.]xml.ts`, SEO/statistics pages.

## Non-goals

- No new backend, no schema changes, no new deps beyond confirming `framer-motion` (already installed).
- No copy about advice; keep "not financial advice" footer.

## Risks

- `/plan` needs the existing `TABS` export from `Planner.tsx` to render inline; if the module is heavy, keep the lazy import and render each chapter section with its own `Suspense`.
- Homepage removals may leave dead imports — sweep after.

Ready to build straight through in one pass on approval.