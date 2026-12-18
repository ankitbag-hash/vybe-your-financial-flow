<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->
- Typography: Fraunces only for editorial/display headings; Inter (`.num`, tabular) for all figures, UI, inputs — legibility of financial data.
- Homepage narrative sections live in `src/components/landing/HomepageSpine.tsx`; keeping the connected product story together prevents the lower page from fragmenting into unrelated tool promos.
- Privacy mode is a shared local preference synchronized by a browser event and applied through `.amount`; one control must update every mounted view.
- Charts: shared SVG primitives in src/components/charts take plain props only; every number comes from existing engines (store, insights, math, score history, EXAMPLE_PROFILE) so visuals never duplicate business logic.
- Monthly financial trends use one genuine snapshot per saved calendar month, mirrored under per-user database policies; never backfill invented points.

- Dashboard explainer: streaming route /api/ask (bearer auth, RLS client) + threads in ask_threads/ask_messages; client sends the computed dashboard summary (src/lib/dashboard-summary.ts), which the PDF report also uses — one source for both.
- Keep the standalone card planner outside React rendering with full-document navigation; optional account sync uses owner-scoped card_planner_state RLS so guests remain local and account data stays private.
- Resolve the planner CSP connection origin through the same sbPublic helper as its session endpoint; underscore-bearing isolated draft hosts need a preview-zone wildcard because CSP rejects their literal hostname.
- Resolve assistant provider configuration inside the request handler and return the answering model ID, so Worker secrets load correctly and response timing can be attributed without logging chats.
- Every new public table or function must state its grants explicitly; anon and authenticated never get TRUNCATE, TRIGGER or REFERENCES.
- Standalone planner tracking uses its own external analytics script and public Measurement ID tag; preserve this tag across owner releases and allow Google hosts in both planner CSP definitions because React-root tracking never runs on this document.
- The phone app lives in `expo/` and reaches data only through zod-declared operations under `src/routes/api/public/` (generated client `expo/lib/api.gen.ts`); the planner engine and earn-rate data never ship in the app bundle, because the owner does not want them copied.

## Read before changing anything (any AI tool or developer)

The full guide is `docs/AI-HANDOVER.md`. Read it first. The essentials:

- **Two products in one repo.** The main site is a React (TanStack Start) app in `src/`. The credit card planner (vybemoney.co.in/creditcardplanner/) is not React: its source is `planner-src/core.b.js` (card data and engine), `planner-src/ui.b.js` (screens) and `planner-src/shell.html` (page and CSS).
- **Never hand-edit the planner's generated files:** `public/creditcardplanner/index.html`, `public/creditcardplanner/version.json`, `public/creditcardplanner/card/*.html`, `src/server/card-planner/bundle.server.ts`, `dataset-seed.server.ts`, `search-seed.server.ts`, `src/data/credit-cards-shortlist.ts`, `src/data/card-pages.ts`. Edit `planner-src/` and rebuild.
- **Planner workflow:** `bash planner-src/tools/setup.sh` (once), edit the source, bump `V=` in `planner-src/split/build_all.sh` when card data changes, `bash planner-src/tools/build.sh`, `bash planner-src/tools/run_tests.sh quick` (must print ALL PASSED), `npx tsc --noEmit -p .`, then commit the source and generated files together.
- **The build updates the CSP hash** of the planner's boot script (`tools/csp_fix.py`). Without it, the live planner page goes blank.
- **Every push to `main` costs a Netlify build credit.** Work on a branch, open a pull request, and merge once. Never force-push. Put `[skip netlify]` in commit messages that change only documentation.
- **Owner's rules** (section 3 of the guide):
  - rankings never follow referral payouts;
  - card images only from issuers' sites;
  - referral links are the owner's own;
  - brand "VybeMoney", no "Beta";
  - plum and coral chrome, with green, amber and red only for money meaning;
  - calm screens with folds, but never fold away a voucher or portal step;
  - no auto-opening pop-ups;
  - keep the Google Analytics tag;
  - no secrets in code or chats;
  - DNS, MX, Supabase and sign-in changes need the owner's yes.
- **Undo:** Netlify → Deploys → last good deploy → Publish deploy.
