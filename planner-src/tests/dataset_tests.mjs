// Release G: the server reads only the active data version on a cold start and uses the bundled data set when it
// matches. node --experimental-strip-types tests/dataset_tests.mjs   (after bash devsrv/sync.sh)
import { pathToFileURL } from "node:url";
const url = pathToFileURL(process.cwd() + "/devsrv/tmp/planner.server.ts").href;
const { DATASET_VERSION } = await import(pathToFileURL(process.cwd() + "/devsrv/tmp/dataset-seed.server.ts").href);
let pass = 0, fail = 0, n = 0;
const t = (name, ok, got) => { ok ? pass++ : fail++; console.log((ok ? "PASS " : "FAIL ") + name + (ok ? "" : "  " + JSON.stringify(got))); };
function mock(active) {
  const rows = active ? [{ version: active.version, dataset: active.dataset, active: true }] : [], calls = [];
  return { calls, from() { return {
    select(cols) { return { eq() { return { async maybeSingle() { calls.push("select " + cols); const r = rows.find((r) => r.active); return { data: r ? (cols === "version" ? { version: r.version } : { version: r.version, dataset: r.dataset }) : null, error: null }; } }; } }; },
    async upsert(r) { calls.push("upsert " + r.version); rows.forEach((x) => x.version === r.version && Object.assign(x, r)); rows.some((x) => x.version === r.version) || rows.push({ ...r }); return { error: null }; },
  }; }, async rpc(f, a) { calls.push(f); if (f === "card_planner_data_activate") rows.forEach((r) => r.active = r.version === a.p_version); return { error: null }; } };
}
const fresh = () => import(url + "?case=" + (++n));
const seedSet = JSON.parse((await import(pathToFileURL(process.cwd() + "/devsrv/tmp/dataset-seed.server.ts").href)).DATASET_SEED);
{ const P = await fresh(), db = mock(null); await P.runtimeFor(db, "x");
  t("empty database: stores and activates the bundled version", db.calls.join("|") === "select version|upsert " + DATASET_VERSION + "|card_planner_data_activate", db.calls); }
{ const P = await fresh(), db = mock({ version: DATASET_VERSION, dataset: seedSet }); await P.runtimeFor(db, "x");
  t("same version active: reads only the version, no data set download", db.calls.join("|") === "select version", db.calls); }
{ const P = await fresh(), db = mock({ version: "2026-01-01.1", dataset: seedSet }); await P.runtimeFor(db, "x");
  t("older version active: replaced by the bundled version", db.calls.join("|") === "select version|upsert " + DATASET_VERSION + "|card_planner_data_activate", db.calls); }
{ const P = await fresh(), db = mock({ version: "2099-01-01.1", dataset: seedSet }); const js = await P.runtimeFor(db, "x");
  t("newer version active: downloads that data set", db.calls.join("|") === "select version|select version,dataset" && js.includes("data 2099-01-01.1"), db.calls); }
console.log(`${pass} / ${pass + fail} passed`); process.exit(fail ? 1 : 0);
