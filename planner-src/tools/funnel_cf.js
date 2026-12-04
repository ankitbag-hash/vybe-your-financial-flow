const { chromium } = require(require.resolve('playwright', { paths: ['/home/claude/b'] }));
const U=process.env.U||'http://localhost:8790/creditcardplanner/';
(async()=>{const b=await chromium.launch();
for(const scheme of (process.env.SC||'dark,light').split(',')){
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,colorScheme:scheme});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.goto(U+'#home',{waitUntil:'networkidle'});await p.waitForTimeout(1500);
const shot=async n=>{await p.screenshot({path:`/tmp/aud/fn_${scheme}_${n}.png`})};
await p.evaluate(()=>[...document.querySelectorAll('[data-wizard]')].find(x=>x.offsetParent).click());await p.waitForTimeout(900);
await shot(0);
await p.click('#wizIn [data-wz-next]');await p.waitForTimeout(600);
// add 3 cards via search
for(const q of ['Infinia','Premier','Amazon Pay']){await p.fill('#wzFind',q);await p.waitForTimeout(300);await p.keyboard.press('Enter');await p.waitForTimeout(300);}
await shot(1);
await p.click('#wizIn [data-wz-next]');await p.waitForTimeout(600);
const bk=await p.$$('#wizIn [data-wz-bk]');const vals=['25000','20000','15000','30000','5000','20000'];for(let i=0;i<bk.length;i++){await bk[i].fill(vals[i%vals.length]);}
await p.waitForTimeout(300);await shot(2);
await p.click('#wizIn [data-wz-next]');await p.waitForTimeout(600);
await p.click('#wizIn [data-wz-use="accor"]');await p.waitForTimeout(500);await shot(3);
await p.click("#wizIn [data-wz-next]");let cf=false;for(let i=0;i<40&&!cf;i++){await p.waitForTimeout(200);cf=await p.evaluate(()=>!!document.querySelector(".vm-confetti"));}await p.waitForTimeout(350);console.log(scheme,"confetti",cf);await shot(4);
await p.waitForTimeout(6000);await shot(5);
await p.evaluate(()=>{const w=document.querySelector('#wizIn');const t=w.querySelector('.wz-tl');t&&t.scrollIntoView({block:'center'})});await p.waitForTimeout(400);await shot(6);
const txt=await p.evaluate(()=>document.querySelector('#wizIn').innerText.slice(0,700));
await p.click('#wizIn [data-wz-next]');await p.waitForTimeout(1200);await shot(7);
console.log(scheme,'errors',errs,'\n',txt.replace(/\n+/g,' | '));
await ctx.close();}
await b.close();})();
