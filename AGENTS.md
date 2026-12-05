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
