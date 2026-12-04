const { chromium } = require(require.resolve('playwright', { paths: ['/home/claude/b'] }));
const U=process.env.U||'http://localhost:8790/creditcardplanner/';
const WIDTHS=(process.env.WS||'320,390').split(',').map(Number);
const WAL={held:['infinia','premier','epm','amexmrcc','tataneu','marriott','travelone','amexplat','swiggyornge','timesblack','amazonpay','idfcselect','myzone'],use:'accor',spend:{dining:20000,flights:40000,hotels:30000,online:50000,offline:60000,grocery:20000,utilities:10000,fuel:5000,upi:7000,insurance:10250,rent:30000,intl:15000},bal:{hdfc:150000,hsbc:40000}};
const S=[['home',null],['pay','merchant'],['pay','oneoff'],['pay','trip'],['pay','deals'],['pay','cats'],['pay','tricks'],['cards',null],['spends',null],['plan','build'],['plan','compare'],['plan','cguide'],['plan','apply'],['plan','route'],['plan','accelerate'],['plan','implement'],['pay','offers'],['travel','points'],['travel','guide'],['travel','benefits'],['travel','fly'],['travel','stay'],['travel','track'],['travel','country'],['travel','cover'],['travel','cancel']];
const CHECK=()=>{const vw=document.documentElement.clientWidth,out=[];
 const vis=e=>{const r=e.getBoundingClientRect();if(!r.width||!r.height)return false;const cs=getComputedStyle(e);return cs.visibility!=='hidden'&&cs.display!=='none'};
 const inScroller=e=>{for(let p=e.parentElement;p;p=p.parentElement){const o=getComputedStyle(p).overflowX;if(o==='auto'||o==='scroll'||o==='hidden'||o==='clip')return p.getBoundingClientRect().right<=vw+1}return false};
 const root=document.querySelector('dialog[open]')||document.querySelector('.view:not([hidden])')||document.body;
 const all=[...root.querySelectorAll('*'),...document.querySelectorAll('.tabbar *, nav.tabs *, #tabbar *')];
 for(const e of all){if(!vis(e))continue;const r=e.getBoundingClientRect();
  if((r.right>vw+1||r.left<-1)&&!inScroller(e)&&!e.closest('[aria-hidden=true]'))out.push('OFF '+(e.id?'#'+e.id:e.tagName.toLowerCase()+'.'+String(e.className).split(' ')[0])+' "'+(e.innerText||'').trim().slice(0,30)+'" ['+Math.round(r.left)+','+Math.round(r.right)+']');
  const cs=getComputedStyle(e);
  if(e.children.length===0&&(e.innerText||'').trim()&&e.scrollWidth>e.clientWidth+2&&cs.overflowX==='visible'&&cs.display!=='inline'&&!e.closest('[aria-hidden=true]'))out.push('SPILL '+e.tagName.toLowerCase()+'.'+String(e.className).split(' ')[0]+' "'+e.innerText.trim().slice(0,30)+'" '+e.scrollWidth+'>'+e.clientWidth);
 }
 if(document.documentElement.scrollWidth>vw+1)out.unshift('PAGE scrollWidth '+document.documentElement.scrollWidth+'>'+vw);
 return [...new Set(out)].slice(0,8)};
(async()=>{const b=await chromium.launch();const report={};
for(const W of WIDTHS){
 const ctx=await b.newContext({viewport:{width:W,height:760},deviceScaleFactor:1});
 await ctx.addInitScript(s=>{if(!sessionStorage.x){sessionStorage.x=1;localStorage.setItem('four-card-ledger.v1',s);}},JSON.stringify(WAL));
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,120)));
 for(const [h,sub] of S){
  await p.goto(U+'#'+h,{waitUntil:'networkidle'});await p.waitForTimeout(700);
  if(sub){await p.evaluate(([h,s])=>{const b=document.querySelector(`#v-${h} .subnav [data-sub="${s}"]`);if(b)b.click();else location.hash='#'+s},[h,sub]);await p.waitForTimeout(1000);}
  const key=W+' '+h+(sub?'/'+sub:'');
  const add=(what,res)=>{if(res.length){(report[key]=report[key]||[]).push(what+': '+res.join(' | '))}};
  add('load',await p.evaluate(CHECK));
  // expand everything expandable on the page (non-destructive)
  const n=await p.evaluate(()=>{const v=document.querySelector('.view:not([hidden])');let c=0;
   v.querySelectorAll('details:not([open])').forEach(d=>{d.open=true;c++});
   v.querySelectorAll('[data-hxbrk],[aria-expanded="false"]:not([data-pop]):not(a),.tmore,[data-lim-more],.lim-more,[data-spmode="detail"]').forEach(b=>{if(b.offsetParent&&!b.closest('dialog')){b.click();c++}});return c});
  await p.waitForTimeout(700);
  add('expanded '+n,await p.evaluate(CHECK));
  // each sheet/dialog opener on the page
  const openers=await p.evaluate(()=>{const v=document.querySelector('.view:not([hidden])');const sel=['[data-ptsopen]','[data-eligopen]','[data-ptsadd]','[data-info]','[data-card]','[data-settings-pv]','[data-pick]','[data-cat]'];return sel.filter(s=>[...v.querySelectorAll(s)].some(x=>x.offsetParent))});
  for(const s of openers){
   await p.evaluate(s=>{const x=[...document.querySelectorAll('.view:not([hidden]) '+s)].find(x=>x.offsetParent);x&&x.click()},s);await p.waitForTimeout(700);
   const open=await p.evaluate(()=>{const d=document.querySelector('dialog[open]');return d?d.id:null});
   if(open){await p.evaluate(()=>{const d=document.querySelector('dialog[open]');d.querySelectorAll('details:not([open])').forEach(x=>x.open=true)});await p.waitForTimeout(300);add('sheet '+s+'→'+open,await p.evaluate(CHECK));await p.keyboard.press('Escape');await p.waitForTimeout(400);}
  }
 }
 // global sheets
 await p.goto(U+'#home',{waitUntil:'networkidle'});await p.waitForTimeout(700);
 for(const s of ['[data-settings]','.avatar','[data-ask]','[data-sn-more],.sn-more','[data-alerts],.bell']){
  await p.evaluate(s=>{const x=[...document.querySelectorAll(s)].find(x=>x.offsetParent);x&&x.click()},s);await p.waitForTimeout(800);
  const open=await p.evaluate(()=>{const d=document.querySelector('dialog[open]');return d?d.id:null});
  if(open){await p.evaluate(()=>{document.querySelector('dialog[open]').querySelectorAll('details:not([open])').forEach(x=>x.open=true)});await p.waitForTimeout(300);const r=await p.evaluate(CHECK);if(r.length)(report[W+' global '+open]=[]).push(r.join(' | '));await p.keyboard.press('Escape');await p.waitForTimeout(400);}
 }
 if(errs.length)report[W+' JS errors']=errs.slice(0,5);
 await ctx.close();}
await b.close();
for(const k in report){console.log('■',k);report[k].forEach(x=>console.log('   ',x.slice(0,600)))}
console.log('sections with issues:',Object.keys(report).length);})();
