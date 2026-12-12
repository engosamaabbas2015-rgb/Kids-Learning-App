#!/usr/bin/env python3 -I
"""python3 -I build_course.py course.json OUT_DIR
builds OUT_DIR/index.html: Arabic RTL course hub with student profile, unit/lesson cards, progress bars, and email watermark."""
import sys,os,json,html

if len(sys.argv)<3:
    sys.exit('usage: build_course.py course.json OUT_DIR')

course_path,out_dir=sys.argv[1],sys.argv[2]
course=json.load(open(course_path,encoding='utf8'))
os.makedirs(out_dir,exist_ok=True)

title=html.escape(course.get('title','الكورس'))
course_json=json.dumps(course,ensure_ascii=False).replace('</','<\\/')

TEMPLATE=r'''<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>__TITLE__</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+Bhaijaan+2:wght@500;700;800&display=swap">
<style>
*{box-sizing:border-box}
body{margin:0;font-family:'Baloo Bhaijaan 2',system-ui,sans-serif;background:linear-gradient(180deg,#fef3c7,#d1fae5);min-height:100vh;color:#1f2937;font-size:18px;line-height:1.55}
.wrap{max-width:760px;margin:0 auto;padding:10px 10px 36px}
header{background:linear-gradient(135deg,#047857,#0f766e);color:#fff;border-radius:22px;padding:14px;box-shadow:0 6px 0 #064e3b}
h1{margin:0;font-size:24px;line-height:1.3}
.greet-row{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-top:10px}
.greet-pills{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.pill{background:#fff;color:#1f2937;border-radius:999px;padding:2px 12px;font-weight:800;font-size:16px}
.edit-btn{background:rgba(255,255,255,.2);color:#fff;border:1px solid rgba(255,255,255,.45);border-radius:999px;padding:3px 12px;font:inherit;font-size:14px;font-weight:800;cursor:pointer}
.unit{background:#fff;border-radius:22px;padding:14px;margin-top:14px;box-shadow:0 6px 18px rgba(6,78,59,.12)}
.unit h2{margin:0 0 10px;font-size:21px;color:#065f46}
.lessons{display:grid;grid-template-columns:1fr;gap:10px}
.lcard{display:flex;align-items:center;gap:12px;text-decoration:none;color:inherit;background:#f0fdf4;border:2px solid #a7f3d0;border-radius:18px;padding:12px;transition:transform .12s,box-shadow .12s}
.lcard:active{transform:translateY(2px)}
.lcard .emo{flex:0 0 52px;width:52px;height:52px;border-radius:16px;background:#fff;border:2px solid #6ee7b7;display:flex;align-items:center;justify-content:center;font-size:28px}
.lcard .meta{flex:1;min-width:0}
.lcard .lt{font-weight:800;font-size:18px;line-height:1.3;margin-bottom:6px;overflow-wrap:anywhere}
.pbar-row{display:flex;align-items:center;gap:8px}
.pbar{flex:1;height:10px;background:#d1fae5;border-radius:999px;overflow:hidden}
.pbar i{display:block;height:100%;background:linear-gradient(90deg,#10b981,#0d9488);border-radius:999px;transition:width .25s}
.pbar-txt{font-size:14px;font-weight:800;color:#065f46;white-space:nowrap}
.lcard .go{font-size:20px;font-weight:800;color:#0d9488;flex:0 0 auto}
#cpGate{position:fixed;inset:0;z-index:90;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(15,23,42,.55)}
#cpGate.on{display:flex}
.cp-card{background:#fff;color:#1f2937;border-radius:24px;padding:20px 18px;max-width:340px;width:100%;box-shadow:0 16px 40px rgba(0,0,0,.28);text-align:center}
.cp-card h2{margin:0 0 6px;font-size:23px;color:#065f46}
.cp-card label{display:block;font-weight:800;margin:8px 0 6px;font-size:18px}
.cp-card input{width:100%;padding:10px 12px;border:3px solid #cbd5e1;border-radius:14px;font:inherit;font-size:18px;font-weight:700;text-align:center;outline:none;background:#fff;color:#111827}
.cp-card input:focus{border-color:#0d9488}
.cp-err{color:#dc2626;font-size:14px;font-weight:700;min-height:20px;margin:4px 0}
.cp-btns{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px}
.cp-btn{border:0;border-radius:16px;padding:10px 12px;font:inherit;font-size:19px;font-weight:800;cursor:pointer;color:#fff;min-height:48px}
.cp-f{background:#db2777;box-shadow:0 4px 0 #9d174d}.cp-m{background:#2563eb;box-shadow:0 4px 0 #1e40af}
.cp-btn:active{transform:translateY(2px)}
#wmOv{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;user-select:none;-webkit-user-select:none;z-index:9999;overflow:hidden;color:#0f172a;opacity:.085}
.wm-line{pointer-events:none;user-select:none;-webkit-user-select:none;font-size:12px;opacity:.65;text-align:center;margin-top:16px;padding-top:8px;border-top:1px dashed rgba(128,128,128,.3);overflow-wrap:anywhere}
@media (prefers-color-scheme:dark){
  body{background:linear-gradient(180deg,#0b1020,#111827);color:#e5e7eb}
  header{background:linear-gradient(135deg,#065f46,#115e59);box-shadow:0 6px 0 #022c22}
  .pill{background:#1f2937;color:#e5e7eb}
  .unit{background:#111827;border:1px solid #1f2937;box-shadow:none}
  .unit h2{color:#6ee7b7}
  .lcard{background:#1f2937;border-color:#374151}
  .lcard .emo{background:#111827;border-color:#0d9488}
  .pbar{background:#374151}
  .pbar-txt{color:#6ee7b7}
  .lcard .go{color:#5eead4}
  .cp-card{background:#1f2937;color:#f3f4f6}
  .cp-card h2{color:#6ee7b7}
  .cp-card input{background:#111827;color:#f9fafb;border-color:#4b5563}
  #wmOv{color:#f8fafc;opacity:.09}
}
</style>
</head>
<body>
<div class="wrap" id="wrap">
  <header>
    <h1 id="cTitle">__TITLE__</h1>
    <div class="greet-row">
      <div class="greet-pills">
        <span class="pill" id="greet"></span>
        <span class="pill" id="totProg"></span>
      </div>
      <button type="button" class="edit-btn" id="editBtn">✏️ تغيير الاسم</button>
    </div>
  </header>
  <main id="units"></main>
  <div id="hubFoot"></div>
</div>
<div id="cpGate" role="dialog" aria-modal="true">
  <div class="cp-card">
    <h2>👋 أهلاً بك في الكورس!</h2>
    <label for="cpName">اسمك إيه؟</label>
    <input id="cpName" type="text" maxlength="40" placeholder="اكتب اسمك الأول..." autocomplete="given-name">
    <div class="cp-err" id="cpErr"></div>
    <div class="cp-btns">
      <button type="button" class="cp-btn cp-f" data-g="f">👧 بنت</button>
      <button type="button" class="cp-btn cp-m" data-g="m">👦 ولد</button>
    </div>
  </div>
</div>
<script>
const COURSE=__COURSE_JSON__;
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

let cpOk=true;
try{const k='__cp_t';localStorage.setItem(k,'1');localStorage.removeItem(k);}catch(e){cpOk=false;}
const lsGet=k=>{if(!cpOk)return null;try{return localStorage.getItem(k);}catch(e){return null;}};
const cpRead=()=>{try{const r=lsGet('course_profile');return r?JSON.parse(r):null;}catch(e){return null;}};
const cpWrite=p=>{if(!cpOk)return false;try{const prev=cpRead()||{};localStorage.setItem('course_profile',JSON.stringify(Object.assign({},prev,p)));return true;}catch(e){return false;}};

function lessonEarned(key){
  try{
    const r=lsGet(key);if(!r)return 0;
    const d=JSON.parse(r);
    return (d&&Array.isArray(d.earned))?Math.min(12,d.earned.length):0;
  }catch(e){return 0;}
}

let prof=cpRead();
let wmEmail=(prof&&prof.email)||'';
let syncing=false,mo=null;

function render(){
  prof=cpRead();
  const hasProf=!!(prof&&prof.name&&(prof.gender==='f'||prof.gender==='m'));
  const g=hasProf?prof.gender:'f';
  const name=hasProf?prof.name:(g==='f'?'يا بطلة':'يا بطل');
  document.getElementById('cTitle').textContent=COURSE.title||'الكورس';
  document.getElementById('greet').textContent=(g==='f'?'أهلاً يا ':'أهلاً يا ')+name+' 👋';
  document.getElementById('editBtn').style.display=cpOk?'':'none';

  let sum=0,total=0;
  const unitsEl=document.getElementById('units');
  unitsEl.innerHTML=(COURSE.units||[]).map(u=>{
    const cards=(u.lessons||[]).map(ls=>{
      const earned=lessonEarned(ls.key);
      sum+=earned;total+=12;
      const pct=Math.round((earned/12)*100);
      const href=(ls.ui==='en')?(ls.id+'.html'):(ls.id+'_'+g+'.html');
      return `<a class="lcard" href="${esc(href)}">
        <div class="emo">${esc(ls.emoji||'📘')}</div>
        <div class="meta">
          <div class="lt">${esc(ls.title||ls.id)}</div>
          <div class="pbar-row">
            <div class="pbar"><i style="width:${pct}%"></i></div>
            <span class="pbar-txt">⭐ ${ar(earned)} / ${ar(12)}</span>
          </div>
        </div>
        <span class="go">⬅</span>
      </a>`;
    }).join('');
    return `<section class="unit"><h2>${esc(u.title||'')}</h2><div class="lessons">${cards}</div></section>`;
  }).join('');
  document.getElementById('totProg').textContent=`⭐ ${ar(sum)} / ${ar(total)}`;
  syncWM();
}

const gate=document.getElementById('cpGate'),inp=document.getElementById('cpName'),err=document.getElementById('cpErr');
function openGate(prefill){
  inp.value=prefill||'';err.textContent='';gate.classList.add('on');
  setTimeout(()=>inp.focus(),20);
}
gate.querySelectorAll('.cp-btn').forEach(b=>b.onclick=()=>{
  const name=inp.value.trim(),gd=b.dataset.g;
  if(!name){err.textContent='من فضلك اكتب اسمك أولاً';inp.focus();return;}
  cpWrite({name,gender:gd});
  gate.classList.remove('on');
  render();
});
document.getElementById('editBtn').onclick=()=>{const p=cpRead();openGate(p&&p.name?p.name:'');};

function makeOv(){
  const name=(prof&&prof.name)||'';
  const lbl=(name?name+' · ':'')+wmEmail;
  const cw=Math.max(260,lbl.length*10+70),ch=150;
  const d=document.createElement('div');d.id='wmOv';d.setAttribute('aria-hidden','true');
  const t=`font-size="14" font-weight="700" font-family="system-ui,sans-serif" fill="currentColor" text-anchor="middle"`;
  const eLbl=esc(lbl);
  d.innerHTML=`<svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="wmPat" width="${cw}" height="${ch}" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)"><text x="${cw/2}" y="48" ${t} dir="ltr">${eLbl}</text><text x="0" y="123" ${t} dir="ltr">${eLbl}</text><text x="${cw}" y="123" ${t} dir="ltr">${eLbl}</text></pattern></defs><rect width="100%" height="100%" fill="url(#wmPat)"/></svg>`;
  d.dataset.lbl=lbl;
  return d;
}

function syncWM(){
  if(syncing)return;
  syncing=true;
  try{
    const foot=document.getElementById('hubFoot');
    if(!wmEmail){
      const old=document.getElementById('wmOv');if(old)old.remove();
      if(foot)foot.innerHTML='';
      return;
    }
    const name=(prof&&prof.name)||'';
    const lbl=(name?name+' · ':'')+wmEmail;
    let ov=document.getElementById('wmOv');
    if(!ov||ov.parentNode!==document.body||ov.dataset.lbl!==lbl||!ov.querySelector('svg')){
      if(ov)ov.remove();
      document.body.appendChild(makeOv());
    }else{
      if(ov.getAttribute('style'))ov.removeAttribute('style');
      if(ov.hasAttribute('hidden'))ov.removeAttribute('hidden');
      if(ov.className)ov.className='';
    }
    const txt='🔒 نسخة خاصة بـ '+wmEmail;
    let ln=foot.querySelector(':scope > .wm-line');
    if(!ln){ln=document.createElement('div');ln.className='wm-line';foot.appendChild(ln);}
    if(ln.textContent!==txt)ln.textContent=txt;
  }finally{
    if(mo)mo.takeRecords();
    syncing=false;
  }
}

if(typeof MutationObserver==='function'){
  mo=new MutationObserver(()=>syncWM());
  mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['style','hidden','class']});
}

render();
if(cpOk&&!(prof&&prof.name&&(prof.gender==='f'||prof.gender==='m')))openGate('');
window.addEventListener('pageshow',render);

(async()=>{
  try{
    const ac=typeof AbortController==='function'?new AbortController():null;
    const tid=ac?setTimeout(()=>ac.abort(),3000):0;
    const o={credentials:'include',signal:ac?ac.signal:undefined};let res=await fetch('/api/me',o);   // our phone login (auth_worker.js), else Cloudflare Access
    if(!res.ok)res=await fetch('/cdn-cgi/access/get-identity',o);
    if(tid)clearTimeout(tid);
    if(!res.ok)return;
    const d=await res.json();
    if(d&&typeof d.email==='string'&&d.email.trim()){
      wmEmail=d.email.trim();
      cpWrite({email:wmEmail});
      syncWM();
    }
  }catch(e){}
})();
</script>
</body>
</html>
'''

out_html=TEMPLATE.replace('__TITLE__',title).replace('__COURSE_JSON__',course_json)
if course.get('theme')=='teen':   # hub_teen.css = same font and colours as the lessons' teen theme
    css=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'hub_teen.css'),encoding='utf8').read()
    out_html=out_html.replace('</head>','<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap">\n<style>\n'+css+'</style>\n</head>',1)
out_file=os.path.join(out_dir,'index.html')
open(out_file,'w',encoding='utf8').write(out_html)
print('built',out_file,len(out_html),'bytes')
