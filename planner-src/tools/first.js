const {chromium}=require('playwright');
(async()=>{const U='http://localhost:8790/creditcardplanner/';const b=await chromium.launch();
for(const [w,h] of [[390,844],[1366,900]]){const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1});const p=await c.newPage();
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(U+'#home',{waitUntil:'networkidle'});await p.waitForTimeout(1500);
const el=await p.$('.hm-intro');if(el){await el.screenshot({path:`/tmp/da/first_${w}.png`});}else console.log('no intro');
console.log(w, await p.evaluate(()=>{const x=document.querySelector('.hm-proof');return x&&x.textContent}));
// tab touch-down test
if(w===390){await p.dispatchEvent('#tabbar a[data-tab="pay"]','pointerdown',{isPrimary:true,button:0,pointerType:'touch'});await p.waitForTimeout(50);console.log('hash after pointerdown',await p.evaluate(()=>location.hash));}
await c.close();}
await b.close();})();
