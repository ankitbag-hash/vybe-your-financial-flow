# VybeMoney: handover guide for any AI tool or developer

This guide is for whoever changes vybemoney.co.in next: Codex, Jules, Gemini CLI, Cursor, GitHub Copilot, Claude, Lovable or a person.
It explains how the site is built and published, how to make a change safely, how to check it, and how to undo it.
Read all of it before the first change. The short version is in `AGENTS.md`.

Last checked: 14 Dec 2026, planner version `2026-12-14.15`.

---

## 1. The setup in one picture

```
GitHub repo  ankitbag-hash/vybe-your-financial-flow   (branch main = what is live)
   │
   ├── every push to main ──► Netlify builds and publishes vybemoney.co.in   (costs one Netlify build credit)
   │
   └── also syncs both ways with Lovable (project "Your Financial Vybe")
          Lovable publishes its own copy at vybe-your-financial-flow.lovable.app, but only when you press
          Publish in Lovable. That host is in live use: it runs Rupi (the planner's chat, via
          public/creditcardplanner/assist.json), Coach and Ask (src/lib/ai-host.ts) and the monthly email
          hook, because the AI gateway key and the Lovable Cloud database live there. Its planner page
          forwards visitors to vybemoney.co.in, and its planner data routes answer "Use vybemoney.co.in" (421).
```

- **Hosting:** Netlify, site id `4b373c52-7dbd-4fb0-ade6-cb02f745e487`, team on the Pro plan. Build command `bun run build`, output `dist` (see `netlify.toml`).
- **Databases:** two Supabase projects. Never delete either.
  - Lovable Cloud's Supabase (managed in Lovable): sign-in accounts, signed-in users' saved plans (`card_planner_state`, `planner_state`), Ask threads, score history, email opt-ins, and the monthly email job (1st of the month, 08:30 IST).
  - The owner's own Supabase (Mumbai, reached by Netlify through `VM_SHARED_DB_URL` and `VM_SHARED_DB_KEY`): the live card data (`card_planner_data`, the active version plus 4 recent ones), rate limits and usage counts. If it is unreachable, the server falls back to the card data built into the site.
- **AI:** Rupi uses Google Gemini, with Groq or Claude as backups. Coach and Ask use the Lovable AI gateway. Other services: Ignav (live fares), Travelpayouts (booking links), Resend (monthly email; its domain is not verified yet), Google Analytics 4, Google Workspace (mail), Google Search Console.
- **A picture of all of this:** the whiteboard "VybeMoney system map" in the owner's Claude account.
- **Domain:** vybemoney.co.in at GoDaddy. Email runs on Google Workspace. Do not touch DNS or MX records without the owner's yes.

## 2. What is in the repo

There are two separate products in one repo.

### 2a. The main site (React)
Everything under `src/` except the planner pieces listed below. It is a TanStack Start app (React, Vite, Tailwind).
Pages are in `src/routes/*.tsx`, components in `src/components/`. Any AI tool can work on this like a normal React app.

- Check: `bun install` (or `npm install`), then `npx tsc --noEmit -p .` must pass, and `npm run build` must pass.
- `npm run dev` runs it locally.
- Lovable keeps short notes on design decisions in `AGENTS.md`; follow them.

### 2b. The credit card planner (vybemoney.co.in/creditcardplanner/)
This is not React. It is one hand-built web app whose readable source is in **`planner-src/`**:

| Source file | What it holds |
|---|---|
| `planner-src/core.b.js` | All card data (`CARDS`: fees, earn rates, caps, waivers, eligibility, dated rule changes), categories, point values, transfer partners, referral links (`REF`), and the calculation engine |
| `planner-src/ui.b.js` | Every screen, button and piece of wording. Card images list is `CI`; image versions are in `CIU` |
| `planner-src/shell.html` | The page frame, all CSS, the launch screen, the static tab bar |
| `planner-src/split/` | The build (`build_all.sh`), the boot loader (`boot.js`), security headers (`planner_headers.txt`), card-page and share-picture generators, size budgets (`perf_budget.js`) |
| `planner-src/tests/` | Test suites (engine, golden figures, screens, security) |
| `planner-src/tools/` | Setup, build, test runner, local server, screenshots |
| `planner-src/devsrv/` | The local server that imitates the live one for tests |

The build turns that source into these **generated files**, which are what the live site serves. **Never edit these by hand**, because the next build overwrites them:

- `public/creditcardplanner/index.html` (page and boot loader)
- `public/creditcardplanner/version.json`
- `public/creditcardplanner/card/*.html` (one page per card)
- `src/server/card-planner/bundle.server.ts` (the planner code, served only to visitors with a valid pass)
- `src/server/card-planner/dataset-seed.server.ts` (card data; copied into the Supabase table `card_planner_data` when `DATASET_VERSION` changes)
- `src/server/card-planner/search-seed.server.ts` (precomputed answers for the first visit)
- `src/data/credit-cards-shortlist.ts`, `src/data/card-pages.ts`

Files you can edit directly although they belong to the planner:

- `src/server/card-planner/planner.server.ts` (the planner's server logic: visitor pass, search, rate limits). The build copies it into `planner-src/server/`.
- `src/routes/creditcardplanner.ts` and `src/routes/api/public/card-planner/*.ts` (server routes)
- `public/creditcardplanner/cards/*.webp` (card images)

Why this design: the owner does not want the card data and calculations copied. So the planner code and data are served only after a short-lived visitor pass, the optimiser search runs on the server, and the readable source is not served by the website.

## 3. Rules the owner has set (follow all of them)

1. **Recommendations stay unbiased.** A referral payout never changes a ranking. Only when two cards give similar value may the one with the better payout be suggested.
2. **Card images come only from the bank's or issuer's own website.** No stock pictures, no other sites.
3. **Referral links are the owner's own** (EarnKaro bitli.in links in `REF` in `core.b.js`). No other creators' affiliate links. No other blogs' or sites' names anywhere on the site.
4. **The brand is "VybeMoney"**, one word. No "Beta" labels anywhere.
5. **Colours:** plum and coral for the chrome. Green, amber and red only carry money meaning (gain, cap or watch, loss). Do not change the palette without the owner's yes. Do not add per-tab colours (removed on purpose on 14 Dec).
6. **Keep screens calm:** little text per screen, secondary detail in folds (`details.vd-f`), one answer first. A voucher or portal step, or a 0% exclusion warning, must never be folded away.
7. **No pop-ups that open by themselves.**
8. **Keep the Google Analytics tag** in the planner page and its CSP.
9. **Never put secrets in code or in a chat with an AI tool.** Server keys live in Netlify's environment settings only (section 9).
10. **Never weaken security:** do not disable TLS checks, do not loosen the CSP beyond what a change needs, and do not remove the visitor-pass or origin checks.
11. **Account, privacy, sign-in, DNS, MX and Supabase changes need the owner's explicit yes first.** Keep the old Netlify sites and the Supabase project.
12. **Do not claim** the planner keeps data only on the phone, keeps nothing, or never sends anything, unless the code proves it.
13. **Card terms:** use the bank's official pages. If a change is announced for a later date, add it as a dated rule (section 7.2) rather than changing today's numbers.
14. **Netlify build credits:** bundle work into one push to `main`. Do not push empty commits to retry a deploy.
15. **Test data only:** never add cards, spends or reminders to a real person's saved planner profile. The tests use synthetic data (`planner-src/audit/runtime.json`).

## 4. One-time setup (on any computer)

You need Node 22 or newer, Python 3, git and bash (macOS, Linux, or Windows through WSL or Git Bash).

```bash
git clone https://github.com/ankitbag-hash/vybe-your-financial-flow.git
cd vybe-your-financial-flow
bash planner-src/tools/setup.sh
```

`setup.sh` does four things:
- installs the planner's tools (terser, acorn, playwright) in `planner-src/node_modules`;
- downloads the test browser;
- creates `planner-src/out/` and `planner-src/devsrv/tmp/`;
- makes `planner-src/lovable` a link to the repo root. The build scripts reach the app through the name `lovable/`, so every built file lands straight in the right place in the repo.

For the main site, also run `bun install` (or `npm install`) at the repo root.

## 5. Making a planner change, step by step

1. **Work on a branch,** not on `main`: `git checkout -b my-change`.
2. **Edit the source** in `planner-src/core.b.js`, `ui.b.js` or `shell.html`.
3. **If you changed card data** (anything in `CARDS`, point values, partners), bump the version in `planner-src/split/build_all.sh`, line `V='2026-12-14.15'`. Use today's date and the next number, e.g. `V='2026-12-15.16'`. Without the bump, Supabase keeps serving the old card data. For screen-only changes a bump is still recommended: open tabs compare it with `version.json` and offer a refresh.
4. **Build:** `bash planner-src/tools/build.sh`. This:
   - checks syntax and engine invariants (a failure stops the build);
   - minifies;
   - writes all the generated files in section 2b;
   - regenerates card pages and the first-visit search answers;
   - checks the size budgets;
   - runs `tools/csp_fix.py`, which updates the boot-script hash in the Content-Security-Policy.

   Use `FULL=1 bash planner-src/tools/build.sh` to also redraw the share picture (`og.jpg`). Do that when card data or the brand changed.
5. **Test:** `bash planner-src/tools/run_tests.sh quick` takes about 10 minutes, and `... all` takes about 40. It must end with `ALL PASSED`. See section 8.
6. **Look at it:**
   - `bash planner-src/tools/restart.sh`, then open http://127.0.0.1:8790/creditcardplanner/ (the local server uses throwaway test secrets).
   - For phone screenshots with a 13-card test wallet: `cd planner-src && node tools/shots.js dark /tmp/v 390 home cards spends plan`. Check light mode too: replace `dark` with `light`.
7. **Type-check the app:** at the repo root, `npx tsc --noEmit -p .`.
8. **Commit everything:** the source and the generated files together. Open a pull request. When it is merged into `main`, Netlify publishes it.
9. **Check it is live** (section 10).

### If you skip a step

- Edited a generated file instead of the source: the next build silently undoes your change.
- Forgot `csp_fix.py`, which `build.sh` runs for you: if the boot loader changed, the live planner page is blank. The browser refuses the unlisted script.
- Forgot the version bump after a data change: visitors keep the old card data.
- Size budget failed: do not just raise the number. Find what grew. Raise it only with a one-line reason next to it, as earlier entries show.

## 6. Making a main-site change

1. Branch, edit under `src/`, then run `npx tsc --noEmit -p .` and `npm run build`.
2. Run `npm test` (vitest) if you touched the server code under `src/server/`.
3. Do not touch the planner's generated files (section 2b).
4. Pull request, then merge, and Netlify publishes it.

## 7. Common planner tasks

### 7.1 Change a card's fee, earn rate or cap
Find the card in `core.b.js` by its id (e.g. `id: "premier"`). Common fields:
- `fee`: yearly fee in rupees before GST
- `r`: earn rules per category. `r` is the rate, `via` is the text shown to users, and `p` names the cap pool it uses.
- `pools`: monthly caps
- `waiver`: yearly spend that waives the fee
- `ms`: milestones
- `gate` and `status`: eligibility; the rules for each gate are in `ELIG`
- `fx`: forex markup %
- `intl`: spend abroad
- `notes` and `perks`: text shown on the card

Copy the style of a nearby card. Bump `V`, then build and test. `tests/golden_release*.js` lock key figures; if one fails because the change is intended, update that test with a comment saying why and on what date.

### 7.2 A bank announces a change from a future date
Do not edit today's values. Add `dated: [{ from: "YYYY-MM-DD", set: { field: value }, why: "..." }]` to the card. The engine applies it from that date (India time). See "Dated card terms" in `planner-src/README.md`.

### 7.3 Add a new card
1. Add the card object to `CARDS` in `core.b.js`.
2. If it has a referral link, add it under its id in `REF`.
3. Add its image as `public/creditcardplanner/cards/<id>.webp`: 640×404, taken from the issuer's site only. Then add the id to the `CI` set in `ui.b.js`.

   For a vertical card design, rotate it upright on a transparent 640×404 canvas. Then give it version 3 in `CIU` (`ui.b.js`) and `split/gen_cardpages.js`, and add it to the transparent-image `:has(...)` list in `shell.html`; `premier`, `rupaycb` and `hsbcplat` are examples.
4. Bump `V`, build, and run the tests.

### 7.4 Change wording or a screen
Find the text in `ui.b.js` (search for a few words of it) and edit it there. Styles are in `shell.html`. Late overrides are in `<style id="vm-late">` and `<style id="vm-calm">`; add new rules at the end of `vm-calm`. Build, test, and take screenshots in dark and light.

### 7.5 Change a security header
The planner's CSP is written in four places, which must match:
- `planner-src/split/planner_headers.txt`
- `public/_headers`
- `src/routes/creditcardplanner.ts`
- `planner-src/out/csp.txt` (made by `tools/restart.sh` from `planner_headers.txt`)

`tools/csp_fix.py` only swaps the boot-script hash. Other CSP changes must be made by hand in all of them.

## 8. Tests

| Command | What it covers |
|---|---|
| `bash planner-src/tools/run_tests.sh quick` | Engine invariants, golden figures for each release, the 42 screen checks, the security split, the 14 Dec calm-screens checks, the Gemini-check items |
| `bash planner-src/tools/run_tests.sh all` | All of the above, plus every browser suite used for releases |
| `bash planner-src/tools/run_tests.sh r2_tests t3_tests` | Named suites only |
| `BASE=https://vybemoney.co.in node planner-src/tests/cal14_tests.js` | The same checks against the live site (run from `planner-src/`) |

- **When a test fails,** first decide whether your change was meant to change that behaviour.
  - If it was not, fix the code.
  - If it was, update the test and add a dated comment saying what changed and why. Never delete a test just to get a pass.
- **Test files whose names start with `_`** are scratch helpers and are not part of the suite.

## 9. Secrets and environment settings (names only)

Set in Netlify → Site configuration → Environment variables. Values are never in the repo and must never be pasted into an AI chat:

| Name | Used for |
|---|---|
| `CARD_PLANNER_PASS_SECRET` | Signs the planner's visitor pass |
| `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` | Database and sign-in |
| `IGNAV_API_KEY` | Live flight fares |
| `TRAVELPAYOUTS_TOKEN` | Flight affiliate links |
| `LOVABLE_API_KEY` | The Rupi assistant's AI calls |
| `ASSIST_SALT` | Hashing visitor addresses for rate limits |
| `VM_SHARED_DB_URL`, `VM_SHARED_DB_KEY` | Shared database for the main site |
| `VM_OFF` | Kill switch. `VM_OFF=rupi` turns the AI assistant off; the planner then answers on its own |

## 10. Publishing and checking

- **Publishing:** a merge or push to `main` starts a Netlify build (about 2–4 minutes). Commits that change only documentation can skip the build: put `[skip netlify]` in the commit message.
- **Checking:**
  - The live planner version is at https://vybemoney.co.in/creditcardplanner/version.json and must show your new `V`.
  - Then run `BASE=https://vybemoney.co.in node planner-src/tests/cal14_tests.js` from `planner-src/`. On a cold start over the network the launch screen may show briefly; that is expected.
  - Open the site on a phone in both dark and light mode.
- **If a deploy is skipped:** if Netlify shows "Skipped due to account credit usage exceeded", the plan's credits are used up. Retrying will not help; the owner must top up or upgrade.

## 11. Undoing a bad release

- **Fastest, no code:** Netlify → the site → Deploys → open the last good deploy → **Publish deploy**. The site goes back within seconds. Then fix the code properly. The next push publishes normally again.
- **In git:** `git revert <commit>` and push. Never force-push or rewrite pushed history: Lovable syncs this repo and would lose its history (see the Lovable note in `AGENTS.md`).

## 12. Prompts you can give another AI tool

You can paste the prompts below into Codex, Jules, Cursor or Copilot as they are.
For Gemini CLI, first tell it to read `AGENTS.md` and this file.

**Planner change**
> Read AGENTS.md and docs/AI-HANDOVER.md first and follow them exactly. In the credit card planner, <describe the change>. Edit only the source in planner-src (core.b.js, ui.b.js or shell.html), never the generated files. Then run `bash planner-src/tools/setup.sh` if not done, `bash planner-src/tools/build.sh`, `bash planner-src/tools/run_tests.sh quick` and `npx tsc --noEmit -p .`. All must pass. Commit the source and the generated files together on a new branch and open a pull request. List what you changed and the test results.

**Card data update from a bank page**
> Read AGENTS.md and docs/AI-HANDOVER.md. The bank's official page <URL> says <what changed> from <date>. Update that card in planner-src/core.b.js. If the change starts in the future, use a dated rule. Bump V in planner-src/split/build_all.sh, build, run the quick tests, and open a pull request. Quote the exact line from the bank page in the pull request.

**Main site change**
> Read AGENTS.md and docs/AI-HANDOVER.md. On the main site (src/, not the planner), <describe the change>. Keep the VybeMoney brand spelling and colours. Run `npx tsc --noEmit -p .` and `npm run build`, then open a pull request.

**Review another tool's pull request**
> Review this pull request against docs/AI-HANDOVER.md. Check that no generated planner file was edited by hand, that the tests were run and passed, that no secret or referral link was added or changed without reason, and that the owner's rules in section 3 hold.

## 13. Tool notes

- **Codex** (OpenAI): connect the GitHub repo. It reads `AGENTS.md` automatically. Let it open pull requests rather than push to `main`.
- **Jules** (Google): connect the GitHub repo. It reads `AGENTS.md`.
- **Gemini CLI** and **Claude Code**: run on your computer in a clone. They read `GEMINI.md` and `CLAUDE.md`, which point here.
- **Google AI Studio**: a chat and app builder that cannot change this repo by itself. You can paste a file and ask for an edit, but a tool that runs the build and the tests is much safer for the planner.
- **Cursor** and **GitHub Copilot**: read `AGENTS.md` and `.github/copilot-instructions.md`.
- **Lovable**: already connected. It edits the main site well. For the planner, it must follow section 5 like any other tool.

## 14. Where history is recorded

Release notes for each planner version are kept in the owner's Claude project "Credit Card" (docs named `release-*`). Inside the repo, `planner-src/README.md` has more engine details: dated rules and spend abroad. Comments in the code carry dates and reasons; keep that habit, because it explains why a number or rule is the way it is.
