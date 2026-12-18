// Release G2: performance budget, checked at the end of every build (bash split/build_all.sh fails if a limit is passed).
// Sizes are gzip -9, the way the browser receives them. Raise a limit only on purpose, with a note in the release.
const fs = require('fs'), zlib = require('zlib');
const gz = b => zlib.gzipSync(b, { level: 9 }).length;
const LAZY = ['TG', 'AIRPORTS', 'TGX', 'TGY'];
const d = JSON.parse(fs.readFileSync('out/dataset.json', 'utf8')).data;
const lean = JSON.stringify(Object.fromEntries(Object.entries(d).filter(([k]) => !LAZY.includes(k))));
const runtime = Buffer.concat([Buffer.from(lean), fs.readFileSync('out/engine.client.js'), fs.readFileSync('out/ui.min.js')]);
const travel = Buffer.from(JSON.stringify({ TG: d.TG, AIRPORTS: d.AIRPORTS }));
const rows = [
  ['page (index.html)', gz(fs.readFileSync('lovable/public/creditcardplanner/index.html')), 80e3], // 18 Dec (.5): raised on purpose, the 17-18 Dec premium styles and card score had already passed 76 KB, plus Gmail bills and programme rules styles; 15 Dec (audit fixes, +1 KB; one stylesheet in release C will bring it down); 14 Dec (.16 premium Home): +0.9 KB new first-visit Home and trip guide emoji tiles; 14 Dec (.15 calmer screens): +2.5 KB launch screen B with card fan and flight arc, one fold style, fee check groups, compact spends; tab colours removed; 13 Dec (Gemini check): +0.6 KB hero fan, sliding tab highlight, in-page notices; 13 Dec UX batch: +0.4 KB (band number, Pay source and share, list chevrons, placeholder icons); +1.5 KB on 13 Dec (slim example bar, strip arrow, renewal fold, next-steps card); +1 KB on 12 Dec (RF11 intro laid out like the app, checklist and menu styles); +1 KB on 10 Dec (report H: CSS fixes); +0.5 KB on 10 Dec: open-tab version check in the loader; +4 KB on 9 Dec: phone type scale (split/phone_type.py),
  ['boot loader', gz(fs.readFileSync('out/boot.min.js')), 3e3], // 10 Dec: +0.3 KB for the open-tab version check
  ['runtime (data + engine + interface)', gz(runtime), 418e3], // 18 Dec (.5): +Gmail bills, programme rules and seat links (gmail.js itself loads only on tap); 16 Dec: +1.5 KB trip length at the top, airport lounges by card and trip rewards; Release D (code split) is the planned cut; 14 Dec (.15): +1 KB fee check groups, Pay folds, Big spend assumptions; 13 Dec (Gemini check): +1.2 KB card-set link, held+1 default, pill bars; 13 Dec (playbook): +1.4 KB trip insurance tile, tool filter, points value bars; 13 Dec (data batch): +1.5 KB for the RBL, BOBCARD, Kotak, ICICI and IndusInd changes and their notes; 13 Dec (pending batch): +3 KB for the change log, ICICI choice, catch lines, ticket offers and analytics opt-out; 13 Dec (decisions): +2 KB for nav polish, This month, kill switches and events; 13 Dec (audit): +2.5 KB for the eligibility tag, swap verdicts, input parsing, apply tracking and the EarnKaro note; 13 Dec: +1 KB for free eSIM offers by card tier and the eSIM section in each country guide; 12 Dec: +8 KB for the 12 Dec decisions batch (OneCard, Accor tick, checklist, settings page);  10 Dec report H: +1 KB (fixes, notes, health counters)
  ['Travel data (loaded later)', gz(travel), 90e3],
  ['largest card page', Math.max(...fs.readdirSync('lovable/public/creditcardplanner/card').map(f => gz(fs.readFileSync('lovable/public/creditcardplanner/card/' + f)))), 8.3e3], // 18 Dec: regalia.html was already 8.08 KB
];
let bad = 0;
for (const [n, v, max] of rows) { const ok = v <= max; bad += !ok; console.log(`${ok ? 'ok  ' : 'OVER'} ${n}: ${(v / 1024).toFixed(1)} KB gz (budget ${(max / 1024).toFixed(1)} KB)`); }
if (bad) { console.error('performance budget exceeded'); process.exit(1); }
