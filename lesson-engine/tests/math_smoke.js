// node tests/math_smoke.js BUILT.html SHOTS_DIR   : plays EVERY unlocked topic of a math unit (guess, cards, sort, lab, quiz E/M/H) and prints a short verdict.
const {chromium}=require('playwright');const [file,shots]=process.argv.slice(2);
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:360,height:780}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!/api\/me|net::ERR|Failed to load/.test(m.text()))errs.push(m.text())});
const pop=async()=>{await pg.evaluate(()=>{let n=0;const o=document.getElementById('ov');while(o&&o.classList.contains('on')&&n++<20)document.getElementById('popOk').click()});};
const _c=pg.click.bind(pg);pg.click=async(a,o)=>{await pop();return _c(a,{force:true,...(o||{})})};
await pg.goto('file://'+file);await pg.waitForTimeout(800);
if(await pg.locator('#cpGate').count()&&await pg.locator('#cpGate').isVisible()){await pg.fill('#cpName','Test');await pg.click('#cpGate button[data-g="m"]');await pg.waitForTimeout(500);}
for(let k=0;k<12;k++){const o=await pg.$('#flPre .opts button');if(!o)break;await o.click();await pg.click('#flPre .fb button');}
await pg.click('#flToMap');await pg.waitForTimeout(300);
const info=await pg.evaluate(()=>__flow.LS.map((l,i)=>({i,locked:!!l.locked,lab:!!l.extra,cards:(l.cards||[]).length,t:l.t})));
const rep=[];
for(const L of info.filter(x=>!x.locked)){const r={t:L.num||L.i+' '+L.t};
 await pg.evaluate(i=>__flow.lesson(i,0),L.i);await pg.waitForTimeout(400);
 r.cards=await pg.evaluate(()=>document.querySelectorAll('#flBody .fl-part, #flBody .leaf').length);
 await pg.click('#flNext');await pg.waitForTimeout(250);
 let n=0;while(await pg.$('#flFc .fl-fc')&&n++<60){await pg.click('#flFc .fl-fc');await pg.waitForTimeout(250);await pg.click('#flFcOk');}
 await pg.click('#flNext');await pg.waitForTimeout(250);
 const items=await pg.evaluate(i=>__flow.LS[i].sort.items.map(x=>[x[0],x[1]]),L.i);
 for(const [t,j] of items){await pg.locator('#flSort .chips button',{hasText:t}).first().click();await pg.locator('#flSort .bin').nth(j).click();}
 if(L.lab){r.lab=await pg.evaluate(()=>{try{window.__labSolve();return 'ran'}catch(e){return 'ERR '+e.message}});await pg.waitForTimeout(200);}
 if(L.i===info.find(x=>!x.locked).i)await pg.screenshot({path:shots+'/smoke_first_sort.png',fullPage:true});
 await pg.click('#flNext');await pg.waitForTimeout(250);let bad=0;
 for(let lv=0;lv<3;lv++){for(let k=0;k<5;k++){const a=await pg.evaluate(()=>__fq.ans);const bt=await pg.$$('#flBody .opts button');let hit=false;
   for(const x of bt){if(await x.innerHTML()===a){await x.click();hit=true;break;}}if(!hit)bad++;await pg.click('#flBody .fb button');}
  if(lv<2)await pg.click('#flNext');}
 r.noAnswerMatch=bad;rep.push(r);await pg.evaluate(()=>__flow.map());}
await pg.screenshot({path:shots+'/smoke_end.png'});
const st=await pg.evaluate(()=>S.earned.join(','));
console.log(JSON.stringify(rep));console.log('earned:',st);console.log('errors:',errs.length?errs.slice(0,5):'none');await b.close();})();
