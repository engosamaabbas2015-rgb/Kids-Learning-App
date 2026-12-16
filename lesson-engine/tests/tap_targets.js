// Tap-target audit for kids: every visible button/link/clickable on each flow screen must be at least MIN px (default 44; use 48 for primary G1-G3).
// node tests/tap_targets.js FILE.html [MIN]
const {chromium}=require('playwright');
(async()=>{const [file,min]=process.argv.slice(2);const M=+min||44;const b=await chromium.launch();const pg=await b.newPage({viewport:{width:360,height:740}});
 await pg.goto('file://'+file);await pg.waitForTimeout(800);
 if(await pg.locator('#cpGate').isVisible().catch(()=>false)){await pg.fill('#cpName','T');await pg.click('#cpGate button[data-g="f"]');await pg.waitForTimeout(400);}
 const audit=async name=>{const r=await pg.evaluate(M=>{const out=[];
   document.querySelectorAll('button,a,[onclick],[role=button],input,select,.fl-fc,.leaf').forEach(e=>{
     const rc=e.getBoundingClientRect();if(!rc.width||!rc.height)return;const s=getComputedStyle(e);
     if(s.visibility==='hidden'||s.display==='none'||+s.opacity<.2)return;if(e.closest('section:not(.on)'))return;
     if(rc.width<M||rc.height<M)out.push(Math.round(rc.width)+'x'+Math.round(rc.height)+' '+e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+'.'+[...e.classList].join('.')+' «'+(e.textContent||e.value||'').trim().slice(0,30)+'»');});return out;},M);
   console.log('== '+name+(r.length?'':' ok'));[...new Set(r)].forEach(x=>console.log('  '+x));};
 await audit('start');
 const has=await pg.evaluate(()=>typeof __flow!=='undefined');
 if(has){await pg.evaluate(()=>__flow.map());await pg.waitForTimeout(200);await audit('map');
   await pg.evaluate(()=>__flow.lesson(0,0));await pg.waitForTimeout(500);await audit('explain');}
 await b.close();})();
