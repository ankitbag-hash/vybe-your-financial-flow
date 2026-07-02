
# Rebuild: One consistent app, calculators that talk to each other

The current setup ships two apps stitched together — the React landing site and an iframed `public/app.html` (vanilla JS, its own state, its own layout system). That's why the look breaks between sections and why calculators can't share data. To fix it properly, I'll rebuild the entire planner natively in React so every module lives inside the same design system and reads from a single shared store.

## What the rebuild delivers

**One shared money profile.** All calculators read/write to a single Zustand store (persisted to `localStorage`, on-device only). Change your income once → cashflow, tax, retirement, FIRE, HRA and health-score all update. Change your monthly SIP once → portfolio projection, FIRE date and goals all shift.

**One design system, everywhere.** Same cream/sage/terracotta palette, same Instrument Serif + Inter typography, same card/stat/chart styling as the landing page. No more iframe. No visual breaks between sections.

**Same tab-switching UX you liked.** Five tabs across the top (Home · Plan · Track · Discover · More). Tap a tab, that tab's modules render open and inline (as you asked). Fluid switching, no drilling.

## The 20 modules, grouped

```text
HOME       Dashboard · Overview
PLAN       Retirement · Goals · Taxes · Calculators
TRACK      Money flow · Spending · Portfolio · Stocks · Banking · Cards
DISCOVER   Health check · MF Insights · Projections · True returns (XIRR) · Wrapped
MORE       Documents · Life events · Settings
```

## How calculators will "talk to each other"

Shared inputs (income, expenses, age, current corpus, monthly SIP, asset allocation, expected returns per asset class, inflation, tax regime) live in one place. Each module derives its numbers from that store:

- **Money flow** → income − expenses feeds **Retirement**, **Goals**, **FIRE**, **Health score**
- **Portfolio** allocation + per-asset returns feed **Projections**, **Retirement corpus**, **XIRR**
- **Tax regime** feeds **Cashflow take-home** and **Health score**
- **Spending categories** feed **Money flow** and **Wrapped**
- **Banking + Cards + Stocks** balances aggregate into **Portfolio → Net worth → Dashboard**

## Portfolio module (called out — was missing visually)

Full asset-class breakdown with a live donut + table:
Equity (India), Equity (Global), Debt/Bonds, Gold, Real Estate, Cash/FD, Crypto. Each row: current value, monthly SIP, expected return %, actual XIRR. Rebalance suggestions. Feeds every other planner.

## Retirement page (fuller)

Current age, retire age, life expectancy, current corpus, monthly savings, per-asset expected returns, inflation, post-retirement return, desired lifestyle spend. Outputs: corpus at retirement, monthly income sustainable, shortfall/surplus, three FIRE numbers side-by-side (Lean · Regular · Fat FIRE), years-to-FI countdown, drawdown chart.

## Delivery plan (in order)

1. **Foundation** — shared Zustand store + design tokens audit + tab shell that replaces the iframe.
2. **Home** — Dashboard (net worth, health score, alerts) + Overview (every number on one page).
3. **Plan** — Retirement, Goals, Taxes (old vs new FY24-25), Calculators (SIP, lumpsum, EMI, HRA, capital gains, gratuity, rent-vs-buy, prepay, FD, SWR, insurance).
4. **Track** — Money flow (Sankey), Spending, Portfolio (donut + table), Stocks, Banking, Cards.
5. **Discover** — Health check, MF Insights, Projections (long-range), XIRR, Wrapped.
6. **More** — Documents (with expiry alerts), Life events, Settings (export/import JSON backup, reset).

Between each step you can review and steer. Everything stays on-device, no login, no upload — same promise as today.

## Technical notes (for reference)

- State: Zustand + `persist` middleware → `localStorage`.
- Charts: lightweight SVG components in the site's palette (already the pattern in `WrappedSection`); no heavy chart library.
- Math is ported line-for-line from the current `public/app.html` — same numbers, same formulas, verified against the existing calculators.
- The old `public/app.html` will be kept as a fallback download link so nothing is lost during the rebuild.

## What to confirm before I start

Building all 20 modules natively is a lot of code. Two decisions from you would help me sequence it right — please answer with the questions I'll ask next.
