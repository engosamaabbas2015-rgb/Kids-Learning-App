const {chromium}=require('playwright');
const [file,shots]=process.argv.slice(2);
(async()=>{
 const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
 const pg=await b.newPage({viewport:{width:400,height:820}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('file://'+file);await pg.waitForTimeout(600);
 if(await pg.locator('#cpGate').isVisible().catch(()=>false)){await pg.fill('#cpName','Test');await pg.click('#cpGate button[data-g="m"]');}
 await pg.evaluate(()=>{S.flow={pre:true,done:{0:1,1:1,2:1},stars:{},reach:{}};});
 const n=await pg.evaluate(()=>__flow.LS.filter(l=>!l.locked).length);
 for(let L=0;L<n;L++){
  await pg.evaluate(L=>{__flow.lesson(L,0);},L);await pg.waitForTimeout(600);await pg.click('#flPlay');await pg.waitForTimeout(200);
  await pg.evaluate(()=>{if(window.__flow)document.querySelectorAll('audio');});
  const rep=await pg.evaluate(()=>{const s=__fx.TM.s,li=__fx.lights(),cards=[...document.querySelectorAll('.fl-part')].map(e=>e.dataset.p);
    return {missing:cards.filter(c=>!s.some(x=>String(x[0])===c)),segs:s.map(x=>x[0]+' '+x[1]+'-'+x[2]+': '+li.filter(l=>l[0]>=x[1]&&l[0]<x[2]&&l[2]===String(x[0])).map(l=>l[1]).join(' | '))};});
  console.log('=== Lesson',L+1,'cards without narration:',rep.missing.join(',')||'none');rep.segs.forEach(x=>console.log('  ',x));
  const segs=await pg.evaluate(()=>__fx.TM.s);
  for(const [p,t0,t1] of segs){await pg.evaluate(t=>{const a=document.querySelector('#flPlay');window.__stop&&0;__fx.show(t);},t0+(t1-t0)*0.6);await pg.waitForTimeout(450);
    await pg.screenshot({path:`${shots}/L${L+1}_c${p}.png`});}
 }
 console.log('errors',errs);await b.close();
})();
