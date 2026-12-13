// 13 Dec issue audit (10): the "checked" period, worked out exactly as the planner's CHKR() does (ui.b.js), so the
// static page, the loaded planner and the share image all say the same months. Prints it, e.g. "Dec 2026".
const fs = require('fs');
const { CARDS } = new Function(fs.readFileSync(process.argv[2] || 'core.b.js', 'utf8') + ';return {CARDS};')();
const d = CARDS.filter(c => c && c.checked && c.status !== 'paused' && !c.directoryOnly).map(c => String(c.checked)).sort();
const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], a = d[Math.floor(0.1 * d.length)], b = d[d.length - 1];
const fm = x => M[+x.slice(5, 7) - 1], fy = x => x.slice(0, 4);
process.stdout.write(fy(a) === fy(b) ? (fm(a) === fm(b) ? fm(b) + ' ' + fy(b) : fm(a) + '–' + fm(b) + ' ' + fy(b)) : fm(a) + ' ' + fy(a) + '–' + fm(b) + ' ' + fy(b));
