// Review read-along: per lesson, which written words light up in each narrated card + screenshots mid-card.
// node tests/flow_review_phil.js FILE.html SHOTS_DIR [lesson numbers 1-based...]
const {chromium}=require('playwright');
const [file,shots,...only]=process.argv.slice(2);
(async()=>{
 const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
 const pg=await b.newPage({viewport:{width:400,height:820}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('file://'+file);await pg.waitForTimeout(600);
 if(await pg.locator('#cpGate').isVisible().catch(()=>false)){await pg.fill('#cpName','Test');await pg.click('#cpGate button[data-g="f"]');}
 await pg.evaluate(()=>{S.flow={pre:true,done:{0:1,1:1,2:1,3:1,4:1,5:1,6:1},stars:{},reach:{}};});
 const n=await pg.evaluate(()=>__flow.LS.length);
 for(let L=0;L<n;L++){
  if(only.length&&!only.includes(String(L+1)))continue;
  await pg.evaluate(L=>{__flow.lesson(L,0);},L);await pg.waitForTimeout(500);
  await pg.evaluate(()=>{document.querySelectorAll('audio').forEach(a=>a.pause());});await pg.waitForTimeout(150);await pg.click('#flPlay');   // explain autoplays: pause it, then drive show(t) by hand
  const rep=await pg.evaluate(()=>{const s=__fx.TM.s,li=__fx.lights(),cards=[...document.querySelectorAll('.fl-part')].map(e=>e.dataset.p);
    return {missing:cards.filter(c=>!s.some(x=>String(x[0])===c)),order:s.map(x=>String(x[0])).join(',')+' vs cards '+cards.join(','),
      segs:s.map(x=>{const el=document.querySelector(`.fl-part[data-p="${x[0]}"]`),tot=el?el._k.length:0,lit=li.filter(l=>l[0]>=x[1]-.01&&l[0]<x[2]&&l[2]===String(x[0]));
        return `[${x[0]}] ${x[1]}-${x[2]}s lit ${lit.length}/${tot}: `+lit.map(l=>l[1]).join(' ');})};});
  console.log('=== Lesson',L+1,'cards without narration:',rep.missing.join(',')||'none','| order',rep.order);rep.segs.forEach(x=>console.log('  ',x));
  const segs=await pg.evaluate(()=>__fx.TM.s);
  for(const [p,t0,t1] of segs){await pg.evaluate(t=>__fx.show(t),t0+(t1-t0)*0.55);await pg.waitForTimeout(400);
    if(shots)await pg.screenshot({path:`${shots}/L${L+1}_c${p}.png`});}
 }
 console.log('errors',errs);await b.close();
})();
