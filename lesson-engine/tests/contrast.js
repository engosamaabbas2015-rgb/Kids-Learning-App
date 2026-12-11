// Dark/light contrast audit: every visible text element on each flow screen; prints those under 4.5:1 (3:1 for big text).
// node tests/contrast.js FILE.html dk|lt
const {chromium}=require('playwright');
(async()=>{const [file,mode]=process.argv.slice(2);const b=await chromium.launch();const pg=await b.newPage({viewport:{width:360,height:740}});
 await pg.addInitScript(m=>{try{localStorage.setItem('course_theme',m);}catch(e){}},mode||'dk');
 await pg.goto('file://'+file);await pg.waitForTimeout(800);
 if(await pg.locator('#cpGate').isVisible().catch(()=>false)){await pg.fill('#cpName','T');await pg.click('#cpGate button[data-g="f"]');await pg.waitForTimeout(400);}
 const audit=async name=>{const r=await pg.evaluate(()=>{
   const P=c=>{const m=c.match(/[\d.]+/g);return m?m.map(Number):[0,0,0,0];};
   const L=([r,g,b])=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4);};return .2126*f(r)+.7152*f(g)+.0722*f(b);};
   const bg=el=>{const a=[];for(let e=el;e;e=e.parentElement){const s=getComputedStyle(e),c=P(s.backgroundColor);const al=c.length>3?c[3]:1;
       if(s.backgroundImage&&s.backgroundImage!=='none'){const m=s.backgroundImage.match(/rgba?\([^)]+\)|#[0-9a-f]{3,6}/i);if(m&&m[0][0]!=='#'){a.push([...P(m[0]).slice(0,3),1]);break;}}
       if(al>0){a.push([c[0],c[1],c[2],al]);if(al>=1)break;}}
     let o=[255,255,255];for(let i=a.length-1;i>=0;i--){const [r,g,b,al]=a[i];o=[r*al+o[0]*(1-al),g*al+o[1]*(1-al),b*al+o[2]*(1-al)];}return o;};
   const out=[];document.querySelectorAll('body *').forEach(e=>{
     const t=[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim();if(!t||!/[\p{L}\d]/u.test(t))return;
     const rc=e.getBoundingClientRect();if(!rc.width||!rc.height)return;
     const s=getComputedStyle(e);if(s.visibility==='hidden'||+s.opacity<.2)return;
     if(e.closest('.fl-fb')&&!e.closest('.flip'))return;if(e.closest('.fl-ff')&&e.closest('.flip'))return;if(e.closest('section:not(.on)'))return;
     const fg=P(s.color),B=bg(e),l1=L(fg.slice(0,3)),l2=L(B),cr=(Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05);
     const fs=parseFloat(s.fontSize),big=fs>=18.6||(fs>=14&&+s.fontWeight>=700);
     if(cr<(big?3:4.5))out.push(cr.toFixed(2)+' '+e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+'.'+[...e.classList].join('.')+' «'+t.slice(0,40)+'»');});return out;});
   console.log('== '+name+(r.length?'':' ok'));[...new Set(r)].forEach(x=>console.log('  '+x));};
 const pop=async()=>{await pg.evaluate(()=>{let n=0;const o=document.getElementById('ov');while(o&&o.classList.contains('on')&&n++<20){const b=document.getElementById('popOk')||o.querySelector('button');if(!b)break;b.click();}});};
 await audit('guess');const o=await pg.$('#flPre .opts button');if(o){await o.click();await audit('guess feedback');}
 await pg.evaluate(()=>__flow.map());await pg.waitForTimeout(200);await audit('map');
 await pg.evaluate(()=>__flow.lesson(0,0));await pg.waitForTimeout(500);await audit('explain');
 const sb=await pg.$$('.fl-steps button');
 if(sb[1]){await pg.evaluate(()=>document.querySelectorAll('.fl-steps button').forEach(b=>b.disabled=false));await sb[1].click();await pg.waitForTimeout(300);await audit('cards front');const c=await pg.$('.fl-fc');if(c){await c.click();await pg.waitForTimeout(600);await audit('cards back');}}
 const sb2=await pg.$$('.fl-steps button');
 if(sb2[2]){await pg.evaluate(()=>document.querySelectorAll('.fl-steps button').forEach(b=>b.disabled=false));await sb2[2].click();await pg.waitForTimeout(300);await audit('boxes');const it=await pg.$('#flSort .chips button');if(it){await it.click();await audit('boxes selected');}}
 const sb3=await pg.$$('.fl-steps button');
 if(sb3[3]){await pg.evaluate(()=>document.querySelectorAll('.fl-steps button').forEach(b=>b.disabled=false));await sb3[3].click();await pg.waitForTimeout(300);await audit('quiz');const op=await pg.$$('#flBody .opts button');if(op[0]){await op[0].click();await pg.waitForTimeout(200);await audit('quiz feedback');}}
 await pop();await pg.evaluate(()=>showSec('stk'));await pg.waitForTimeout(200);await audit('stickers');await pg.evaluate(()=>showSec('chal'));await pg.waitForTimeout(200);await audit('challenge');
 await b.close();})();
