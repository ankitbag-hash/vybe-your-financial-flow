// Engine pass (10 Dec, OQ2 + OQ25): one per-card figure, moves on the same scale as the plan, adding a free card never lowers it.
const fs = require('fs');
const src = fs.readFileSync(process.argv[2] || 'core.b.js', 'utf8');
const { ENG, CARDS, CATS } = new Function('const VM_TODAY="2026-12-10";' + src + ';return {ENG,CARDS,CATS};')();
const base = JSON.parse(fs.readFileSync(__dirname + '/../suite/runtime.json')).state;
const cfg = (spend, extra) => { const st = JSON.parse(JSON.stringify(base)); st.spend = Object.fromEntries(CATS.map(c => [c.id, 0])); Object.assign(st.spend, spend || {}); return Object.assign(st, { val: 'easy', mode: 'around', max: 5 }, extra || {}); };
let pass = 0, fail = 0;
const t = (name, ok, got) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok ? '' : '  got ' + JSON.stringify(got))); };
const SP = { online: 30000, dining: 15000, flights: 48000, hotels: 15000, groceries: 12000 };
// N3: each held card's figure is the full plan minus the full plan without it (both with the milestone push)
for (const held of [['sbicb', 'liveplus', 'travelone'], ['magnus', 'atlas', 'amazonpay', 'sbicb', 'icicisapphiro'], ['infinia', 'regalia', 'millennia', 'pixelplay']]) {
  const st = cfg(SP, { held }), V = ENG.optimise(st), e = ENG.scorer(st, V.M), tot = e.full(held);
  t('Full scoring of your cards equals the plan total (' + held.join('+') + ')', Math.abs(tot - V.current.net) < 1, [tot, V.current.net]);
  const off = V.current.per.map(p => [p.c.id, Math.round(p.marg - (tot - e.full(held.filter(x => x !== p.c.id))))]).filter(x => Math.abs(x[1]) > 1);
  t('Each card adds = plan with it − plan without it, same scoring (' + held.join('+') + ')', !off.length, off);
}
// Before the fix: a card that does nothing (Amazon Pay with no Amazon spend) still showed +₹1,300
{ const held = ['magnus', 'atlas', 'amazonpay', 'sbicb', 'icicisapphiro'], V = ENG.optimise(cfg(SP, { held })), ap = V.current.per.find(p => p.c.id === 'amazonpay');
  t('A card with no spend routed to it adds about ₹0', ap && Math.abs(ap.marg) < 50, ap && ap.marg); }
// OQ25: on the live example the swap beats the 5-card set, measured the same way
{ const held = ['sbicb', 'liveplus', 'travelone'], st = JSON.parse(fs.readFileSync(__dirname + '/../suite/state_reportH.json')), V = ENG.optimise(st), e = ENG.scorer(st, V.M); // the planner's own saved state for the report H wallet
  const swap = e.full(['regalia', 'liveplus', 'sbicb']) - V.current.net, setGain = V.best.net - V.current.net;
  t('Swap TravelOne for Regalia Gold beats the set built around your cards', swap > setGain + 500, [Math.round(swap), Math.round(setGain)]);
  t('…and the set keeps every card you hold', held.every(h => V.best.ids.includes(CARDS.findIndex(c => c.id === h))), V.best.cards.map(c => c.id)); }
// E4: adding a free card never lowers the plan (full scoring)
{ const free = CARDS.filter(c => (!c.fee || c.ltf) && c.status !== 'paused').map(c => c.id); let bad = [];
  for (const sp of [SP, { amazon: 20000, online: 15000, utilities: 6000, fuel: 5000, dining: 8000 }, { groceries: 15000, upi: 20000, utilities: 8000, amazon: 6000, offline: 25000 }, { flights: 20000, hotels: 30000, intl: 25000, dining: 10000 }]) {
    const st = cfg(sp, { held: ['sbicb'] }), V = ENG.optimise(st), e = ENG.scorer(st, V.M);
    for (const b of [['epm'], ['icicisapphiro'], ['infinia', 'sbicb'], ['regalia', 'amazonpay']]) { const v0 = e.full(b); for (const f of free) if (!b.includes(f)) { const v = e.full(b.concat(f)); v < v0 - 1 && bad.push([b.join('+'), f, Math.round(v0 - v)]); } } }
  t('Adding a free card never lowers the plan (4 spend patterns × 4 wallets × every free card)', !bad.length, bad.slice(0, 5)); }
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
