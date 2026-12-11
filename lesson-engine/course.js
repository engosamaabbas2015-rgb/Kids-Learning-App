// course.js: shared student profile, home button, and email watermark (course builds only; runs before engine.js)
(function(){
  let cpOk=true;
  try{const k='__cp_t';localStorage.setItem(k,'1');localStorage.removeItem(k);}catch(e){cpOk=false;}
  const cpRead=()=>{if(!cpOk)return null;try{const r=localStorage.getItem('course_profile');return r?JSON.parse(r):null;}catch(e){return null;}};
  const cpWrite=p=>{if(!cpOk)return false;try{const prev=cpRead()||{};localStorage.setItem('course_profile',JSON.stringify(Object.assign({},prev,p)));return true;}catch(e){return false;}};

  const st=document.createElement('style');
  st.textContent=`
  #homeBtn{text-decoration:none;display:inline-flex;align-items:center;gap:4px;cursor:pointer}
  #cpGate{position:fixed;inset:0;z-index:90;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(15,23,42,.55);direction:rtl}
  .cp-card{background:#fff;color:#1e1b4b;border-radius:24px;padding:20px 18px;max-width:340px;width:100%;box-shadow:0 16px 40px rgba(0,0,0,.28);text-align:center;font-family:'Baloo Bhaijaan 2',system-ui,sans-serif}
  .cp-card h2{margin:0 0 6px;font-size:23px;color:#065f46}
  .cp-card label{display:block;font-weight:800;margin:8px 0 6px;font-size:18px}
  .cp-card input{width:100%;padding:10px 12px;border:3px solid #cbd5e1;border-radius:14px;font:inherit;font-size:18px;font-weight:700;text-align:center;outline:none;background:#fff;color:#111827}
  .cp-card input:focus{border-color:#0d9488}
  .cp-err{color:#dc2626;font-size:14px;font-weight:700;min-height:20px;margin:4px 0}
  .cp-btns{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px}
  .cp-btn{border:0;border-radius:16px;padding:10px 12px;font:inherit;font-size:19px;font-weight:800;cursor:pointer;color:#fff;min-height:48px}
  .cp-f{background:#db2777;box-shadow:0 4px 0 #9d174d}.cp-m{background:#2563eb;box-shadow:0 4px 0 #1e40af}
  .cp-btn:active{transform:translateY(2px)}
  html.dk .cp-card{background:#1f2937;color:#f3f4f6}
  html.dk .cp-card h2{color:#a5b4fc}
  html.dk .cp-card input{background:#111827;color:#f9fafb;border-color:#4b5563}
  #wmOv{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;user-select:none;-webkit-user-select:none;z-index:9999;overflow:hidden;color:#0f172a;opacity:.085}
  html.dk #wmOv{color:#f8fafc;opacity:.09}
  .wm-line{pointer-events:none;user-select:none;-webkit-user-select:none;font-size:12px;opacity:.62;text-align:center;margin-top:10px;padding-top:6px;border-top:1px dashed rgba(128,128,128,.3);overflow-wrap:anywhere}`;
  document.head.appendChild(st);

  // Header home button
  const hudEl=document.querySelector('header .hud');
  if(hudEl&&!document.getElementById('homeBtn')){
    const a=document.createElement('a');a.id='homeBtn';a.className='pill';a.href='index.html';a.textContent=(typeof LESSON==='undefined'||String(LESSON.ui||'ar_f').startsWith('ar'))?'🏠 الصفحة الرئيسية':'🏠 Home';
    hudEl.appendChild(a);
  }

  const fm=location.href.match(/_([fm])((?:\.html)?(?:[?#].*)?)$/);
  const fg=fm?fm[1]:null;
  const redir=g=>{const u=location.href.replace(/_[fm]((?:\.html)?(?:[?#].*)?)$/,'_'+g+'$1');if(u!==location.href){location.replace(u);return true;}return false;};
  const defName=()=>LESSON.ui==='ar_f'?'يا بطلة':(LESSON.ui==='ar_m'?'يا بطل':'Champ');

  let prof=cpRead();
  const wrap=document.querySelector('.wrap');

  if(!cpOk){
    LESSON.child=defName();
  }else if(prof&&prof.name&&(prof.gender==='f'||prof.gender==='m')){
    if(fg&&prof.gender!==fg){if(wrap)wrap.style.display='none';redir(prof.gender);}
    LESSON.child=prof.name;
  }else{
    LESSON.child=defName();
    if(wrap)wrap.style.display='none';
    const gate=document.createElement('div');gate.id='cpGate';
    gate.innerHTML=`<div class="cp-card" role="dialog" aria-modal="true">
      <h2>👋 أهلاً بك في الكورس!</h2>
      <label for="cpName">اسمك إيه؟</label>
      <input id="cpName" type="text" maxlength="40" placeholder="اكتب اسمك الأول..." autocomplete="given-name">
      <div class="cp-err" id="cpErr"></div>
      <div class="cp-btns">
        <button type="button" class="cp-btn cp-f" data-g="f">👧 بنت</button>
        <button type="button" class="cp-btn cp-m" data-g="m">👦 ولد</button>
      </div>
    </div>`;
    document.body.appendChild(gate);
    const inp=gate.querySelector('#cpName'),err=gate.querySelector('#cpErr');
    gate.querySelectorAll('.cp-btn').forEach(b=>b.onclick=()=>{
      const name=inp.value.trim(),g=b.dataset.g;
      if(!name){err.textContent='من فضلك اكتب اسمك أولاً';inp.focus();return;}
      cpWrite({name,gender:g});prof=cpRead()||{name,gender:g};LESSON.child=name;
      if(fg&&g!==fg){redir(g);return;}
      gate.remove();if(wrap)wrap.style.display='';syncWM();
    });
  }

  // ----- Watermark -----
  let wmEmail=(prof&&prof.email)||'';
  let syncing=false,mo=null;
  const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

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

  function ensureLine(box){
    const txt='🔒 نسخة خاصة بـ '+wmEmail;
    let ln=box.querySelector(':scope > .wm-line');
    if(!ln){ln=document.createElement('div');ln.className='wm-line';box.appendChild(ln);}
    else if(ln!==box.lastElementChild){box.appendChild(ln);}
    if(ln.textContent!==txt)ln.textContent=txt;
  }

  function syncWM(){
    if(syncing)return;
    syncing=true;
    try{
      if(!wmEmail){
        const old=document.getElementById('wmOv');if(old)old.remove();
        document.querySelectorAll('.wm-line').forEach(x=>x.remove());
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
      document.querySelectorAll('.qbox').forEach(ensureLine);
      const cb=document.getElementById('chalBox');
      if(cb&&cb.children.length)ensureLine(cb);
    }finally{
      if(mo)mo.takeRecords();
      syncing=false;
    }
  }

  function initWM(){
    if(!mo&&typeof MutationObserver==='function'){
      mo=new MutationObserver(()=>syncWM());
      mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['style','hidden','class']});
    }
    syncWM();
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
  }

  queueMicrotask(initWM);
})();
