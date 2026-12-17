// Students admin. deploy_worker.py --admin prepends CONF={courses:{id:{title,url}}}.
// Login: an admin phone + its personal admin code (8+ digits). Admins are added only by Claude with admin_users.py (KV adm:<phone>);
// each admin can change their own code on the page. Same KV (DB) and student record format as auth_worker.js.
//   adm:<phone> = {h: sha256(code:phone:adm), v: code version, n: name} · afail:<phone> (15 min) · afail:all (1 h) · cfg:secret
const enc=new TextEncoder();
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const sha=async s=>hex(await crypto.subtle.digest('SHA-256',enc.encode(s)));
const b64u=s=>btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const ub64u=s=>atob(s.replace(/-/g,'+').replace(/_/g,'/'));
const MAXFAIL=5,MAXALL=30,DAYS=30;
let KEY=null;
async function key(env){
  if(KEY)return KEY;
  let s=await env.DB.get('cfg:secret');
  if(!s){s=hex(crypto.getRandomValues(new Uint8Array(32)));await env.DB.put('cfg:secret',s);}
  KEY=await crypto.subtle.importKey('raw',enc.encode(s),{name:'HMAC',hash:'SHA-256'},false,['sign']);return KEY;}
const sign=async(env,s)=>hex(await crypto.subtle.sign('HMAC',await key(env),enc.encode('adm|'+s)));
const ahash=(code,p)=>sha(code+':'+p+':adm');
const cookies=req=>Object.fromEntries((req.headers.get('cookie')||'').split(/;\s*/).filter(Boolean).map(c=>{const i=c.indexOf('=');return[c.slice(0,i),c.slice(i+1)];}));
const SEC='; Path=/; HttpOnly; Secure; SameSite=Strict';
async function adminSession(req,env){
  const c=cookies(req).fa;if(!c)return null;
  const [pl,sig]=c.split('.');if(!pl||!sig||sig!==await sign(env,pl))return null;
  let s;try{s=JSON.parse(ub64u(pl));}catch(e){return null;}
  if(!(s.e>Date.now()))return null;
  const a=await env.DB.get('adm:'+s.p,'json');
  return a&&a.v===s.v?s:null;}
const digits=x=>String(x||'').replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/\D/g,'');
async function adminLogin(req,env){
  if(req.headers.get('origin')!==new URL(req.url).origin)return J({err:'bad'},403);
  const b=await req.json().catch(()=>({})),p=normPhone(b.phone),code=digits(b.code);
  const all=+(await env.DB.get('afail:all')||0);if(all>=MAXALL)return J({err:'wait'});
  if(!p)return J({err:'wrong'});
  const fk='afail:'+p,fails=+(await env.DB.get(fk)||0);if(fails>=MAXFAIL)return J({err:'wait'});
  const a=await env.DB.get('adm:'+p,'json');
  if(!a||code.length<8||a.h!==await ahash(code,p)){
    await env.DB.put(fk,String(fails+1),{expirationTtl:900});await env.DB.put('afail:all',String(all+1),{expirationTtl:3600});
    return J({err:'wrong'});}
  if(fails)await env.DB.delete(fk);
  const pl=b64u(JSON.stringify({p,v:a.v,e:Date.now()+DAYS*864e5}));
  return new Response('{"ok":1}',{headers:{'content-type':'application/json','cache-control':'no-store','set-cookie':'fa='+pl+'.'+(await sign(env,pl))+SEC+'; Max-Age='+DAYS*86400}});}
async function changeCode(req,env,s){
  const b=await req.json().catch(()=>({})),old=digits(b.old),nw=digits(b.code);
  const a=await env.DB.get('adm:'+s.p,'json');
  if(!a||a.h!==await ahash(old,s.p))return J({err:'old'});
  if(nw.length<8||/^(\d)\1+$/.test(nw)||'0123456789012345'.includes(nw)||'9876543210987654'.includes(nw))return J({err:'weak'});
  a.h=await ahash(nw,s.p);a.v=(a.v||1)+1;await env.DB.put('adm:'+s.p,JSON.stringify(a));
  const pl=b64u(JSON.stringify({p:s.p,v:a.v,e:Date.now()+DAYS*864e5}));   // keep this device in, log every other device out
  return new Response('{"ok":1}',{headers:{'content-type':'application/json','cache-control':'no-store','set-cookie':'fa='+pl+'.'+(await sign(env,pl))+SEC+'; Max-Age='+DAYS*86400}});}
const LOGIN=()=>`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>دخول الإدارة</title>
<style>:root{--bg:#f1f5f9;--card:#fff;--tx:#0f172a;--mut:#64748b;--ac:#0f766e;--bd:#cbd5e1;--err:#dc2626}
@media (prefers-color-scheme:dark){:root{--bg:#0f172a;--card:#1e293b;--tx:#f1f5f9;--mut:#94a3b8;--bd:#334155;--err:#f87171}}
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:var(--bg);color:var(--tx);font-family:system-ui,"Segoe UI",Tahoma,sans-serif;padding:16px}
.c{width:100%;max-width:400px;background:var(--card);border-radius:22px;padding:24px 20px;box-shadow:0 10px 30px rgba(0,0,0,.12);text-align:center}
h1{font-size:21px;margin:6px 0 14px}label{display:block;text-align:right;font-weight:700;margin:10px 0 5px}
input{width:100%;font:inherit;font-size:20px;padding:12px;border:2px solid var(--bd);border-radius:14px;background:transparent;color:var(--tx);text-align:center;letter-spacing:2px}
input:focus{outline:none;border-color:var(--ac)}button{width:100%;margin-top:16px;padding:13px;border:0;border-radius:999px;background:var(--ac);color:#fff;font:inherit;font-size:18px;font-weight:800;cursor:pointer}
button:disabled{opacity:.6}#e{color:var(--err);font-weight:700;min-height:24px;margin-top:10px}</style></head>
<body><form class="c" id="f"><div style="font-size:44px">🎓</div><h1>دخول الإدارة</h1>
<label for="ph">رقم الموبايل</label><input id="ph" inputmode="tel" autocomplete="tel" placeholder="01xxxxxxxxx" dir="ltr" required>
<label for="cd">كود الأدمن</label><input id="cd" type="password" inputmode="numeric" autocomplete="current-password" placeholder="••••••••" dir="ltr" required>
<button id="b">دخول</button><div id="e" role="alert"></div></form>
<script>f.onsubmit=async ev=>{ev.preventDefault();b.disabled=true;e.textContent='';
 try{const d=await (await fetch('/api/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({phone:ph.value,code:cd.value})})).json();
  if(d.ok){location.replace('/');return;}e.textContent=d.err==='wait'?'محاولات كتير غلط. استنى شوية وجرب تاني.':'الرقم أو الكود غلط.';}catch(x){e.textContent='حصلت مشكلة، جرب تاني.';}
 b.disabled=false;};</script></body></html>`;
function normPhone(x){
  let d=String(x||'').replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/\D/g,'');
  if(d.startsWith('0020'))d=d.slice(4);else if(d.startsWith('20')&&d.length===12)d=d.slice(2);
  if(d.length===10&&d[0]==='1')d='0'+d;
  return /^01[0125]\d{8}$/.test(d)?d:null;}
const J=(o,st=200)=>new Response(JSON.stringify(o),{status:st,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});
const md=st=>({n:st.n||'',on:!!st.on,t:st.t||0,dc:(st.dev||[]).length,last:st.last||0});
const put=(env,k,st)=>env.DB.put(k,JSON.stringify(st),{metadata:md(st)});
const newCode=()=>String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000);
async function api(req,env,path){
  if(path==='/api/list'){
    const c=new URL(req.url).searchParams.get('c');if(!CONF.courses[c])return J({err:'course'},400);
    let out=[],cur;do{const r=await env.DB.list({prefix:'st:'+c+':',cursor:cur});out=out.concat(r.keys.map(k=>Object.assign({p:k.name.split(':')[2]},k.metadata||{})));cur=r.list_complete?null:r.cursor;}while(cur);
    const pg={};cur=undefined;do{const r=await env.DB.list({prefix:'prog:'+c+':',cursor:cur});r.keys.forEach(k=>pg[k.name.split(':')[2]]=k.metadata||{});cur=r.list_complete?null:r.cursor;}while(cur);
    out.forEach(x=>{if(pg[x.p])x.pg=pg[x.p];});
    return J({list:out.sort((a,b)=>b.t-a.t)});}
  if(path==='/api/prog'){   // one student's progress report texts (one per unit), for the WhatsApp button
    const q=new URL(req.url).searchParams,c=q.get('c'),p=normPhone(q.get('p'));if(!CONF.courses[c]||!p)return J({err:'bad'},400);
    return J({prog:await env.DB.get('prog:'+c+':'+p,'json')||{}});}
  if(req.method!=='POST')return J({err:'method'},405);
  if(req.headers.get('origin')!==new URL(req.url).origin)return J({err:'origin'},403);
  const b=await req.json().catch(()=>({})),c=b.c,p=normPhone(b.phone);
  if(!CONF.courses[c])return J({err:'course'},400);if(!p)return J({err:'phone'},400);
  const k='st:'+c+':'+p,st=await env.DB.get(k,'json');
  if(path==='/api/add'){
    if(st)return J({err:'exists'});
    const code=newCode();await put(env,k,{h:await sha(code+':'+p),n:String(b.name||'').slice(0,60),on:true,v:1,dev:[],t:Date.now()});
    return J({ok:1,phone:p,code});}
  if(path==='/api/act'){
    if(!st)return J({err:'missing'},404);
    if(b.a==='del'){await env.DB.delete(k);return J({ok:1});}
    if(b.a==='code'){const code=newCode();st.h=await sha(code+':'+p);st.v=(st.v||1)+1;st.dev=[];await put(env,k,st);return J({ok:1,phone:p,code});}
    if(b.a==='reset'){st.dev=[];st.v=(st.v||1)+1;await put(env,k,st);return J({ok:1});}
    if(b.a==='toggle'){st.on=!st.on;await put(env,k,st);return J({ok:1,on:st.on});}}
  return J({err:'action'},400);}
const PAGE=()=>`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>إدارة الطلاب</title>
<style>:root{--bg:#f1f5f9;--card:#fff;--tx:#0f172a;--mut:#64748b;--ac:#16a34a;--bd:#e2e8f0;--red:#dc2626;--chip:#e2e8f0}
@media (prefers-color-scheme:dark){:root{--bg:#0f172a;--card:#1e293b;--tx:#f1f5f9;--mut:#94a3b8;--bd:#334155;--red:#f87171;--chip:#334155}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--tx);font-family:system-ui,"Segoe UI",Tahoma,sans-serif;padding:16px}
.w{max-width:720px;margin:auto}h1{font-size:22px;margin:4px 0 12px}.card{background:var(--card);border-radius:18px;padding:16px;margin-bottom:14px;box-shadow:0 4px 14px rgba(0,0,0,.06)}
.tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}.tabs button{border:2px solid var(--bd);background:var(--card);color:var(--tx);border-radius:999px;padding:8px 14px;font:inherit;font-weight:700;cursor:pointer}
.tabs button.on{background:var(--ac);border-color:var(--ac);color:#fff}
input{width:100%;font:inherit;font-size:17px;padding:10px;border:2px solid var(--bd);border-radius:12px;background:transparent;color:var(--tx);margin:4px 0 10px}
.row{display:flex;gap:10px;flex-wrap:wrap}.row>div{flex:1 1 200px}label{font-weight:700;font-size:14px}
.btn{border:0;border-radius:999px;padding:10px 18px;background:var(--ac);color:#fff;font:inherit;font-weight:800;cursor:pointer}
.msg{white-space:pre-wrap;background:var(--bg);border-radius:12px;padding:12px;line-height:1.7;margin:10px 0}
.st{border-top:1px solid var(--bd);padding:10px 0;display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between}
.st b{font-size:16px}.mut{color:var(--mut);font-size:13px}.chip{background:var(--chip);border-radius:999px;padding:2px 9px;font-size:13px;font-weight:700}
.st .a{display:flex;gap:6px;flex-wrap:wrap}.st .a button{border:1px solid var(--bd);background:transparent;color:var(--tx);border-radius:10px;padding:6px 9px;font:inherit;font-size:13px;cursor:pointer}
.st .a button.r{color:var(--red)}.off{opacity:.55}#err{color:var(--red);font-weight:700}</style></head><body><div class="w">
<div style="display:flex;justify-content:space-between;align-items:center"><h1>🎓 إدارة الطلاب</h1><a href="/logout" style="color:var(--mut);font-weight:700">خروج</a></div><div class="tabs" id="tabs"></div>
<div class="card"><h2 style="margin:0 0 8px;font-size:18px">➕ تفعيل طالب جديد</h2>
<div class="row"><div><label for="ph">رقم موبايل الطالب</label><input id="ph" inputmode="tel" dir="ltr" placeholder="01xxxxxxxxx"></div>
<div><label for="nm">الاسم (اختياري)</label><input id="nm"></div></div>
<button class="btn" id="add">تفعيل وطلّع الكود</button> <span id="err"></span><div id="out"></div></div>
<div class="card"><h2 style="margin:0;font-size:18px">👥 الطلاب <span class="chip" id="cnt">…</span></h2><input id="q" placeholder="🔎 دوّر برقم أو اسم" style="margin-top:10px"><div id="list"></div></div>
<details class="card"><summary style="font-weight:800;cursor:pointer">🔑 غيّر كود دخولك</summary>
<label for="oc">الكود الحالي</label><input id="oc" type="password" inputmode="numeric" dir="ltr" autocomplete="current-password">
<label for="nc">الكود الجديد (8 أرقام أو أكتر)</label><input id="nc" type="password" inputmode="numeric" dir="ltr" autocomplete="new-password">
<button class="btn" id="chg">غيّر الكود</button> <span id="cm" style="font-weight:700"></span></details>
</div><script>
const C=${JSON.stringify(CONF.courses)};let cur=localStorage.getItem('adm_c');if(!C[cur])cur=Object.keys(C)[0];let L=[];
const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const post=(u,o)=>fetch(u,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(Object.assign({c:cur},o))}).then(r=>r.json());
const ERR={phone:'رقم الموبايل مش مظبوط',exists:'الرقم ده متفعّل قبل كده في الكورس ده. استخدم "كود جديد" من القايمة.'};
function tabs(){$('tabs').innerHTML=Object.keys(C).map(k=>'<button data-k="'+k+'" class="'+(k===cur?'on':'')+'">'+esc(C[k].title)+'</button>').join('');
 $('tabs').querySelectorAll('button').forEach(b=>b.onclick=()=>{cur=b.dataset.k;try{localStorage.setItem('adm_c',cur)}catch(e){};$('out').innerHTML='';tabs();load();});}
function show(p,code){const m='✅ تم تفعيل اشتراكك في '+C[cur].title+' 🎉\\n\\nافتح اللينك ده:\\n'+C[cur].url+'\\n\\nرقم الموبايل: '+p+'\\nالكود: '+code+'\\n\\nالكود ده ليك انت بس، وينفع تفتح بيه على جهازين بالكتير. احتفظ بيه 🔐\\nبالتوفيق! 🦉';
 $('out').innerHTML='<div class="msg" id="m">'+esc(m)+'</div><div class="row"><a class="btn" style="text-decoration:none;text-align:center" target="_blank" rel="noopener" href="https://wa.me/2'+p+'?text='+encodeURIComponent(m)+'">💬 ابعتها واتساب للطالب</a><button class="btn" id="cp" style="background:#475569">📋 نسخ</button></div>';
 $('cp').onclick=()=>{navigator.clipboard.writeText(m).then(()=>$('cp').textContent='✔ اتنسخت');};$('out').scrollIntoView({behavior:'smooth'});}
$('add').onclick=async()=>{$('err').textContent='';const d=await post('/api/add',{phone:$('ph').value,name:$('nm').value});
 if(d.ok){show(d.phone,d.code);$('ph').value='';$('nm').value='';load();}else $('err').textContent=ERR[d.err]||'حصلت مشكلة';};
async function act(p,a,ask){if(ask&&!confirm(ask))return;const d=await post('/api/act',{phone:p,a});if(d.code)show(d.phone,d.code);load();}
function draw(){const q=$('q').value.trim(),f=L.filter(s=>!q||s.p.includes(q)||(s.n||'').includes(q));
 $('cnt').textContent=L.length;
 $('list').innerHTML=f.map(s=>'<div class="st'+(s.on?'':' off')+'"><div><b dir="ltr">'+s.p+'</b> '+esc(s.n||'')+'<div class="mut">اتفعّل '+new Date(s.t).toLocaleDateString('ar-EG')+' · أجهزة '+(s.dc||0)+'/2'+(s.last?' · آخر دخول '+new Date(s.last).toLocaleDateString('ar-EG'):' · لسه ما دخلش')+(s.on?'':' · ⛔ متوقف')+'</div>'+(s.pg?'<div class="mut">📊 خلّص '+s.pg.d+' من '+s.pg.n+' موضوع'+(s.pg.pct!=null?' · '+s.pg.pct+'% · '+LV(s.pg.pct):'')+' · '+new Date(s.pg.t).toLocaleDateString('ar-EG')+'</div>':'<div class="mut">📊 لسه مفيش تقدّم متسجّل</div>')+'</div><div class="a" data-p="'+s.p+'">'
  +(s.pg?'<button data-a="rep">📩 تقرير لولي الأمر</button>':'')+'<button data-a="code">🔑 كود جديد</button><button data-a="reset">📱 مسح الأجهزة</button><button data-a="toggle">'+(s.on?'⛔ إيقاف':'✅ تشغيل')+'</button><button data-a="del" class="r">🗑️ حذف</button></div></div>').join('')||'<p class="mut">مفيش طلاب لسه.</p>';
 $('list').querySelectorAll('.a button').forEach(b=>b.onclick=()=>{const p=b.parentNode.dataset.p,a=b.dataset.a;
  if(a==='rep')return rep(p);
  act(p,a,{code:'الكود القديم هيبطل ويخرج من كل الأجهزة. متأكد؟',reset:'هيخرج من كل الأجهزة ويقدر يدخل من جهازين جداد. متأكد؟',del:'هيتمسح الطالب ده خالص. متأكد؟'}[a]);});}
const LV=p=>p>=85?'ممتاز':p>=60?'جيد':'ضعيف';
async function rep(p){const d=await fetch('/api/prog?c='+cur+'&p='+p).then(r=>r.json());const t=Object.values(d.prog||{}).sort((a,b)=>a.u<b.u?-1:1).map(x=>x.txt).join('\\n\\n───────\\n\\n');if(!t)return;
 $('out').innerHTML='<div class="msg">'+esc(t)+'</div><div class="row"><a class="btn" style="text-decoration:none;text-align:center" target="_blank" rel="noopener" href="https://wa.me/2'+p+'?text='+encodeURIComponent(t)+'">💬 ابعته واتساب للرقم المسجّل</a></div>';$('out').scrollIntoView({behavior:'smooth'});}
async function load(){const r=await fetch('/api/list?c='+cur);if(r.status===401){location.replace('/login');return;}const d=await r.json();L=d.list||[];draw();}
$('chg').onclick=async()=>{const r=await fetch('/api/mycode',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({old:$('oc').value,code:$('nc').value})}).then(r=>r.json());
 $('cm').textContent=r.ok?'✔ اتغيّر. الأجهزة التانية خرجت.':r.err==='old'?'الكود الحالي غلط':'الكود الجديد لازم 8 أرقام أو أكتر ومش سهل (زي 12345678)';if(r.ok){$('oc').value='';$('nc').value='';}};
$('q').oninput=draw;tabs();load();
</script></body></html>`;
export default{async fetch(req,env){
  const path=new URL(req.url).pathname;
  const H={'content-type':'text/html; charset=utf-8','cache-control':'no-store','x-frame-options':'DENY','referrer-policy':'no-referrer','x-content-type-options':'nosniff'};
  if(path==='/login')return new Response(LOGIN(),{headers:H});
  if(path==='/api/login'&&req.method==='POST')return adminLogin(req,env);
  if(path==='/logout')return new Response(null,{status:302,headers:{location:'/login','set-cookie':'fa=; Max-Age=0'+SEC}});
  const s=await adminSession(req,env);
  if(!s)return path.startsWith('/api/')?J({err:'login'},401):new Response(null,{status:302,headers:{location:'/login','cache-control':'no-store'}});
  if(path==='/api/mycode'&&req.method==='POST'){if(req.headers.get('origin')!==new URL(req.url).origin)return J({err:'origin'},403);return changeCode(req,env,s);}
  if(path.startsWith('/api/'))return api(req,env,path);
  if(path!=='/')return new Response('Not found',{status:404});
  return new Response(PAGE(),{headers:H});}};
