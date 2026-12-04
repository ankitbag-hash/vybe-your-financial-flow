const { chromium } = require(require.resolve('playwright', { paths: ['/home/claude/b'] }));
const U=process.env.U||'http://localhost:8790/creditcardplanner/';
const THEME=process.env.TH||'light', OUT='/tmp/da/'+THEME+'/';
require('fs').mkdirSync(OUT,{recursive:true});
const WAL={theme:THEME,held:['infinia','premier','epm','amexmrcc','tataneu','marriott','travelone','amexplat','swiggyornge','timesblack','amazonpay','idfcselect','myzone'],onb:true,use:'accor',spend:{dining:20000,flights:40000,hotels:30000,online:50000,offline:60000,grocery:20000,utilities:10000,fuel:5000,upi:7000,insurance:10250,rent:30000,intl:15000},bal:{hdfc:150000,hsbc:40000}};
const S=(process.env.ONLY?process.env.ONLY.split(','):['home','pay/merchant','pay/oneoff','pay/trip','pay/cats','pay/deals','pay/tricks','cards','spends','plan/build','plan/route','plan/compare','plan/cguide','plan/accelerate','plan/implement','travel/points','travel/guide','travel/fly','travel/stay','travel/country','travel/benefits','travel/cover','travel/cancel','travel/track','pro']);
const log=[];
(async()=>{const b=await chromium.launch();
 const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1});
 await ctx.addInitScript(s=>{if(!sessionStorage.x){sessionStorage.x=1;localStorage.setItem('four-card-ledger.v1',s);}},JSON.stringify(WAL));
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,160)));
 const shotDlg=async name=>{const id=await p.evaluate(()=>{const d=document.querySelector('dialog[open]');if(!d)return null;d.querySelectorAll('details:not([open])').forEach(x=>x.open=true);return d.id});
   if(!id)return null; await p.waitForTimeout(350);
   await p.screenshot({path:OUT+name+'.png'});
   const h=await p.evaluate(()=>{const d=document.querySelector('dialog[open]');const s=d.querySelector('.dlg-in')||d;return {sh:s.scrollHeight,ch:s.clientHeight}});
   if(h.sh>h.ch+40){await p.evaluate(()=>{const d=document.querySelector('dialog[open]');const s=d.querySelector('.dlg-in')||d;s.scrollTop=s.scrollHeight});await p.waitForTimeout(250);await p.screenshot({path:OUT+name+'_end.png'});}
   await p.keyboard.press('Escape');await p.waitForTimeout(400);return id};
 for(const key of S){const [h,sub]=key.split('/');const nm=key.replace('/','_');
  await p.goto(U+'#'+h,{waitUntil:'networkidle'});await p.waitForTimeout(900);
  if(sub){await p.evaluate(([h,s])=>{const b=document.querySelector(`#v-${h} .subnav [data-sub="${s}"]`);if(b)b.click();else location.hash='#'+s},[h,sub]);await p.waitForTimeout(1200);}
  await p.evaluate(()=>scrollTo(0,0));
  await p.screenshot({path:OUT+nm+'.png',fullPage:true});
  // expanded
  await p.evaluate(()=>{const v=document.querySelector('.view:not([hidden])');v.querySelectorAll('details:not([open])').forEach(d=>d.open=true)});await p.waitForTimeout(500);
  await p.screenshot({path:OUT+nm+'_x.png',fullPage:true});
  // dialogs reachable from this view (first visible of each opener type)
  const openers=await p.evaluate(()=>{const v=document.querySelector('.view:not([hidden])');return ['[data-ptsopen]','[data-eligopen]','[data-ptsadd]','[data-card]','[data-pick]','[data-wizard]','[data-ask]','[data-cmpgo]','[data-pop]','.inf-b','.pop-i2'].filter(s=>[...v.querySelectorAll(s)].some(x=>x.offsetParent))});
  for(const s of openers){
   await p.evaluate(s=>{const x=[...document.querySelectorAll('.view:not([hidden]) '+s)].find(x=>x.offsetParent);x&&(x.scrollIntoView({block:'center'}),x.click())},s);await p.waitForTimeout(800);
   const tag=nm+'__'+s.replace(/[^a-z]/gi,'');
   const id=await shotDlg(tag);
   if(!id){const pop=await p.evaluate(()=>!!document.querySelector('.vpop:not([hidden]),.vpop.on,[role=tooltip]:not([hidden])'));if(pop){await p.screenshot({path:OUT+tag+'_pop.png'});await p.keyboard.press('Escape');}}
   log.push(tag+' -> '+(id||'(no dialog)'));
  }
 }
 // global
 await p.goto(U+'#home',{waitUntil:'networkidle'});await p.waitForTimeout(900);
 for(const s of ['[data-settings]','[data-ask]','[data-alerts],.bell,[aria-label*=otif]']){await p.evaluate(s=>{const x=[...document.querySelectorAll(s)].find(x=>x.offsetParent);x&&x.click()},s);await p.waitForTimeout(900);log.push('global '+s+' -> '+await shotDlg('global_'+s.replace(/[^a-z]/gi,'').slice(0,12)));}
 // home hero chips
 for(const s of ['.hx-chip','[data-hxbrk]','[data-hxpts]']){const ok=await p.evaluate(s=>{const x=document.querySelector(s);if(x){x.click();return true}return false},s);if(ok){await p.waitForTimeout(800);const id=await shotDlg('home_'+s.replace(/[^a-z]/gi,''));if(!id)await p.screenshot({path:OUT+'home_'+s.replace(/[^a-z]/gi,'')+'.png'});log.push('home '+s+' -> '+id);}}
 console.log(log.join('\n'));console.log('errs',errs);await b.close();})();
