// node tests/math_smoke.js BUILT.html SHOTS_DIR   : plays EVERY unlocked topic of a math unit (guess, cards, sort, lab, quiz E/M/H) and prints a short verdict.
const {chromium}=require('playwright');const [file,shots]=process.argv.slice(2);
(async()=>{process.on('unhandledRejection',async e=>{console.error('FAIL',String(e).slice(0,300));try{await global.__pg.screenshot({path:shots+'/smoke_fail.png',fullPage:true});console.error(await global.__pg.evaluate(()=>document.querySelector('#flow').innerText.slice(0,400)));}catch(x){}process.exit(1)});const b=await chromium.launch();const pg=await b.newPage({viewport:{width:360,height:780}});
global.__pg=pg;const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!/api\/me|net::ERR|Failed to load/.test(m.text()))errs.push(m.text())});
const pop=async()=>{await pg.evaluate(()=>{let n=0;const o=document.getElementById('ov');while(o&&o.classList.contains('on')&&n++<20)document.getElementById('popOk').click()});};
const _c=pg.click.bind(pg);pg.click=async(a,o)=>{await pop();return _c(a,{force:true,...(o||{})})};
await pg.goto('file://'+file);await pg.waitForTimeout(800);
if(await pg.locator('#cpGate').count()&&await pg.locator('#cpGate').isVisible()){await pg.fill('#cpName','Test');await pg.click('#cpGate button[data-g="m"]');await pg.waitForTimeout(500);}
for(let k=0;k<12;k++){const o=await pg.$('#flPre .opts button');if(!o)break;await o.click();await pg.click('#flPre .fb button');}
await pg.click('#flToMap');await pg.waitForTimeout(300);
const info=await pg.evaluate(()=>__flow.LS.map((l,i)=>({i,locked:!!l.locked||!!l.href,lab:!!l.extra,cards:(l.cards||[]).length,t:l.t})));
const rep=[];
const gbad=await pg.evaluate(()=>{const bad=[];__flow.LS.filter(l=>!l.locked&&!l.href).forEach(l=>['E','H','X'].forEach(lv=>l.q[lv].forEach((g,gi)=>{for(let k=0;k<400;k++){let q;try{q=g(lv==='E'?3:4);}catch(e){bad.push(l.num+lv+gi+' throws '+e.message);break;}
 const o=q.opts;if(o.length<3||!o.includes(q.ans)||new Set(o).size!==o.length||/undefined|NaN/.test(JSON.stringify(q))){bad.push(l.num+lv+gi+' '+JSON.stringify(q).slice(0,160));break;}}})));return bad;});
console.log('spec questions:',gbad.length?'BAD '+gbad.slice(0,6).join(' || '):'ok');
for(const L of info.filter(x=>!x.locked)){const r={t:L.num||L.i+' '+L.t};
 await pg.evaluate(i=>__flow.lesson(i,0),L.i);await pg.waitForTimeout(400);
 r.cards=await pg.evaluate(()=>document.querySelectorAll('#flBody .fl-part, #flBody .leaf').length);
 await pg.click('#flNext');await pg.waitForTimeout(450);
 let n=0;while(await pg.$('#flFc .fl-fc')&&n++<60){await pg.click('#flFc .fl-fc');await pg.waitForTimeout(450);await pg.click('#flFcOk');}
 await pg.click('#flNext');await pg.waitForTimeout(450);
 if(!await pg.$('#flSort .chips button')){console.error('sort not shown yet for',r.t,'- retry next');await pg.click('#flNext');await pg.waitForTimeout(600);}
 const items=await pg.evaluate(i=>__flow.LS[i].sort.items.map(x=>[x[0],x[1]]),L.i);
 for(const [t,j] of items){const ci=await pg.evaluate(t=>[...document.querySelectorAll('#flSort .chips button')].findIndex(x=>x.textContent.trim()===t),t);if(ci<0){console.error('no chip',t,JSON.stringify(await pg.evaluate(()=>[...document.querySelectorAll('#flSort .chips button')].map(x=>x.textContent))));continue;}await pg.locator('#flSort .chips button').nth(ci).click();await pg.locator('#flSort .bin').nth(j).click();}
 if(L.lab){r.lab=await pg.evaluate(()=>{try{window.__labSolve();return 'ran'}catch(e){return 'ERR '+e.message}});await pg.waitForTimeout(200);}
 if(L.i===info.find(x=>!x.locked).i)await pg.screenshot({path:shots+'/smoke_first_sort.png',fullPage:true});
 await pg.click('#flNext');await pg.waitForTimeout(450);let bad=0;
 for(let lv=0;lv<3;lv++){for(let k=0;k<8&&await pg.$('#flBody .opts button');k++){const ix=await pg.evaluate(()=>{const d=document.createElement('div');d.innerHTML=__fq.ans;const t=d.textContent.trim();return [...document.querySelectorAll('#flBody .opts button')].findIndex(x=>x.innerHTML===__fq.ans||x.textContent.trim()===t);});
   let hit=ix>=0;if(hit)await pg.locator('#flBody .opts button').nth(ix).click();
   if(!hit)bad++;const okc=await pg.evaluate(()=>{const f=document.querySelector('#flBody .fb');return f?f.className:'none'});if(/bad/.test(okc)){console.error('NOT CORRECT:',await pg.evaluate(()=>JSON.stringify([__fq.q,__fq.ans,__fq.opts])),okc);}await pg.click('#flBody .fb button');}
  if(lv<2)await pg.click('#flNext');}
 r.noAnswerMatch=bad;rep.push(r);console.error("done",r.t,bad);await pg.evaluate(()=>__flow.map());}
await pg.screenshot({path:shots+'/smoke_end.png'});
const st=await pg.evaluate(()=>S.earned.join(','));
console.log(JSON.stringify(rep));console.log('earned:',st);console.log('errors:',errs.length?errs.slice(0,5):'none');await b.close();})();
