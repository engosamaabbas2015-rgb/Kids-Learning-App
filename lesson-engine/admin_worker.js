// Students admin (Osama only). deploy_worker.py --admin prepends CONF={team, aud, courses:{id:{title,url}}}.
// Behind Cloudflare Access app "fahem-admin" (1 seat); every request is also checked here against the Access JWT.
// Same KV (DB) and record format as auth_worker.js.
const enc=new TextEncoder();
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const sha=async s=>hex(await crypto.subtle.digest('SHA-256',enc.encode(s)));
const ub64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
let CERTS=null,CERTS_T=0;
async function accessOk(req){
  const t=req.headers.get('cf-access-jwt-assertion');if(!t)return false;
  const [h,p,s]=t.split('.');if(!s)return false;
  let hd,pl;try{hd=JSON.parse(new TextDecoder().decode(ub64(h)));pl=JSON.parse(new TextDecoder().decode(ub64(p)));}catch(e){return false;}
  if(hd.alg!=='RS256'||pl.iss!=='https://'+CONF.team||!(Array.isArray(pl.aud)?pl.aud:[pl.aud]).includes(CONF.aud)||!(pl.exp*1000>Date.now()))return false;
  if(!CERTS||Date.now()-CERTS_T>36e5){CERTS=(await (await fetch('https://'+CONF.team+'/cdn-cgi/access/certs')).json()).keys;CERTS_T=Date.now();}
  const jwk=CERTS.find(k=>k.kid===hd.kid);if(!jwk)return false;
  const k=await crypto.subtle.importKey('jwk',jwk,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
  return crypto.subtle.verify('RSASSA-PKCS1-v1_5',k,ub64(s),enc.encode(h+'.'+p));}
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
    return J({list:out.sort((a,b)=>b.t-a.t)});}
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
<h1>🎓 إدارة الطلاب</h1><div class="tabs" id="tabs"></div>
<div class="card"><h2 style="margin:0 0 8px;font-size:18px">➕ تفعيل طالب جديد</h2>
<div class="row"><div><label for="ph">رقم موبايل الطالب</label><input id="ph" inputmode="tel" dir="ltr" placeholder="01xxxxxxxxx"></div>
<div><label for="nm">الاسم (اختياري)</label><input id="nm"></div></div>
<button class="btn" id="add">تفعيل وطلّع الكود</button> <span id="err"></span><div id="out"></div></div>
<div class="card"><h2 style="margin:0;font-size:18px">👥 الطلاب <span class="chip" id="cnt">…</span></h2><input id="q" placeholder="🔎 دوّر برقم أو اسم" style="margin-top:10px"><div id="list"></div></div>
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
 $('list').innerHTML=f.map(s=>'<div class="st'+(s.on?'':' off')+'"><div><b dir="ltr">'+s.p+'</b> '+esc(s.n||'')+'<div class="mut">اتفعّل '+new Date(s.t).toLocaleDateString('ar-EG')+' · أجهزة '+(s.dc||0)+'/2'+(s.last?' · آخر دخول '+new Date(s.last).toLocaleDateString('ar-EG'):' · لسه ما دخلش')+(s.on?'':' · ⛔ متوقف')+'</div></div><div class="a" data-p="'+s.p+'">'
  +'<button data-a="code">🔑 كود جديد</button><button data-a="reset">📱 مسح الأجهزة</button><button data-a="toggle">'+(s.on?'⛔ إيقاف':'✅ تشغيل')+'</button><button data-a="del" class="r">🗑️ حذف</button></div></div>').join('')||'<p class="mut">مفيش طلاب لسه.</p>';
 $('list').querySelectorAll('.a button').forEach(b=>b.onclick=()=>{const p=b.parentNode.dataset.p,a=b.dataset.a;
  act(p,a,{code:'الكود القديم هيبطل ويخرج من كل الأجهزة. متأكد؟',reset:'هيخرج من كل الأجهزة ويقدر يدخل من جهازين جداد. متأكد؟',del:'هيتمسح الطالب ده خالص. متأكد؟'}[a]);});}
async function load(){const d=await fetch('/api/list?c='+cur).then(r=>r.json());L=d.list||[];draw();}
$('q').oninput=draw;tabs();load();
</script></body></html>`;
export default{async fetch(req,env){
  if(!(await accessOk(req)))return new Response('Forbidden',{status:403});
  const path=new URL(req.url).pathname;
  if(path.startsWith('/api/'))return api(req,env,path);
  if(path!=='/')return new Response('Not found',{status:404});
  return new Response(PAGE(),{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store','x-frame-options':'DENY','referrer-policy':'no-referrer'}});}};
