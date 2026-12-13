// 13 Dec issue audit (3): the share picture for the planner, its card pages, best pages and trip shares, drawn at build
// time in the current brand (aubergine hero, coral accent) with the checked period from the card data, so it is never a
// month behind. Three real card pictures (the same issuer images the Home hero uses), no placeholder cards.
// node split/gen_og.js <core.b.js> <out.jpg>
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const [coreF, outF] = process.argv.slice(2);
const chk = execFileSync('node', [path.join(__dirname, 'chkr.js'), coreF]).toString().trim();
const { CARDS } = new Function(fs.readFileSync(coreF, 'utf8') + ';return {CARDS};')();
const n = CARDS.filter(c => !c.directoryOnly).length;
const P = path.join(__dirname, '..', 'lovable', 'public', 'creditcardplanner');
const f64 = f => 'data:' + (f.endsWith('.woff2') ? 'font/woff2' : 'image/webp') + ';base64,' + fs.readFileSync(path.join(P, f)).toString('base64');
const cards = ['amazonpay', 'millennia', 'flipkartaxis'].map(id => f64('cards/' + id + '.webp'));
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:S;src:url(${f64('fonts/schibsted-latin.woff2')}) format('woff2');font-weight:400 900}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;font-family:S,sans-serif;color:#fff;
background:radial-gradient(120% 90% at 88% 0%,#5B2847 0%,rgba(0,0,0,0) 58%),linear-gradient(#33172C 0%,#1F0E1A 72%)}
.w{position:absolute;left:72px;top:58px;font-size:34px;font-weight:800;letter-spacing:-.5px}.w i{color:#F08A6B;font-style:normal}.w span{font-size:22px;font-weight:500;color:#d9c5d1;margin-left:12px;letter-spacing:0}
.col{position:absolute;left:72px;top:136px;width:620px;display:flex;flex-direction:column;gap:22px}
h1{font-size:62px;line-height:1.04;font-weight:800;letter-spacing:-1.5px}
p.s{font-size:25px;line-height:1.35;color:#eadbe4}
p.t{font-size:20px;color:#cdb6c4;margin-top:-6px}
.u{position:absolute;left:72px;bottom:52px;background:#F08A6B;color:#2A0E06;font-weight:700;font-size:22px;padding:12px 22px;border-radius:12px}
img{position:absolute;width:330px;border-radius:16px;box-shadow:0 24px 50px rgba(0,0,0,.45)}
</style></head><body>
<div class="w">vybe<i>.</i><span>Card planner</span></div>
<div class="col"><h1>Know which card to use, and which to get</h1>
<p class="s">Free for ${n} Indian credit cards, with reward caps, fees and milestones counted from your own spends.</p>
<p class="t">Rules checked ${chk} · No bank login · No card numbers</p></div>
<div class="u">vybemoney.co.in/creditcardplanner</div>
<img src="${cards[0]}" style="left:740px;top:150px;transform:rotate(-9deg)">
<img src="${cards[1]}" style="left:800px;top:230px;transform:rotate(-2deg)">
<img src="${cards[2]}" style="left:860px;top:320px;transform:rotate(6deg)">
</body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(200);
  await p.screenshot({ path: outF, type: 'jpeg', quality: 86 });
  await p.screenshot({ path: outF.replace(/\.jpg$/, '.png'), type: 'png' }); // links shared before 13 Dec still ask for og.png
  console.log('share image', fs.statSync(outF).size, 'bytes; checked', chk, ';', n, 'cards');
  b.close().catch(() => {}); // the browser sometimes does not close cleanly here; the files are written, so exit anyway
  process.exit(0);
})();
