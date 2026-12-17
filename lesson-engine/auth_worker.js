// Course login (phone number + personal code). deploy_worker.py --auth prepends: const F={html files}, CONF={course,title,wa}.
// KV binding DB (namespace in auth.json), shared by every course worker and the admin worker (admin_worker.js):
//   st:<course>:<phone> = {h: sha256(code:phone), n: name, on, v: code version, dev: [device ids], t, last}
//   asset:<sha256 32 hex> = an audio clip (put there by deploy_worker.py --auth, served at /a/<hash>.mp3 to logged-in students)
//   adm:<phone> = admin (admin_worker.js): its 8-digit admin code also opens every course, without the device limit
//   prog:<course>:<phone> = {<unit key>: {u,n,d,pct,txt,items,t}} student progress (POST /api/progress from unit.js), shown on the admin page
//   fail:<course>:<phone> = failed tries (15 min TTL) · cfg:secret = HMAC key for session cookies (made on first use)
const MAXDEV=2,DAYS=200,MAXFAIL=5;
const enc=new TextEncoder();
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const b64u=s=>btoa(unescape(encodeURIComponent(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const ub64u=s=>decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/'))));
const sha=async s=>hex(await crypto.subtle.digest('SHA-256',enc.encode(s)));
let KEY=null;
async function key(env){
  if(KEY)return KEY;
  let s=await env.DB.get('cfg:secret');
  if(!s){s=hex(crypto.getRandomValues(new Uint8Array(32)));await env.DB.put('cfg:secret',s);}
  KEY=await crypto.subtle.importKey('raw',enc.encode(s),{name:'HMAC',hash:'SHA-256'},false,['sign','verify']);return KEY;}
const sign=async(env,s)=>hex(await crypto.subtle.sign('HMAC',await key(env),enc.encode(s)));
function normPhone(x){
  let d=String(x||'').replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/\D/g,'');
  if(d.startsWith('0020'))d=d.slice(4);else if(d.startsWith('20')&&d.length===12)d=d.slice(2);
  if(d.length===10&&d[0]==='1')d='0'+d;
  return /^01[0125]\d{8}$/.test(d)?d:null;}
const cookies=req=>Object.fromEntries((req.headers.get('cookie')||'').split(/;\s*/).filter(Boolean).map(c=>{const i=c.indexOf('=');return[c.slice(0,i),c.slice(i+1)];}));
const SEC='; Path=/; HttpOnly; Secure; SameSite=Lax';
async function session(req,env){
  const c=cookies(req).fs;if(!c)return null;
  const [p,sig]=c.split('.');if(!p||!sig||sig!==await sign(env,p))return null;
  let s;try{s=JSON.parse(ub64u(p));}catch(e){return null;}
  if(s.c!==CONF.course||s.e<Date.now())return null;
  if(s.a){const a=await env.DB.get('adm:'+s.p,'json');return a&&a.v===s.v?s:null;}   // admin preview (no device limit)
  const st=await env.DB.get('st:'+s.c+':'+s.p,'json');
  if(!st||!st.on||st.v!==s.v||!(st.dev||[]).includes(s.d))return null;
  return s;}
const H={'content-type':'text/html; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff','referrer-policy':'no-referrer','x-frame-options':'DENY'};
const J=(o,st=200,h={})=>new Response(JSON.stringify(o),{status:st,headers:Object.assign({'content-type':'application/json; charset=utf-8','cache-control':'no-store'},h)});
async function login(req,env){
  let b;try{b=await req.json();}catch(e){return J({err:'bad'},400);}
  const p=normPhone(b.phone),code=String(b.code||'').replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/\D/g,'');
  if(!p)return J({err:'phone'});
  const fk='fail:'+CONF.course+':'+p,fails=+(await env.DB.get(fk)||0);
  if(fails>=MAXFAIL)return J({err:'wait'});
  if(code.length>=8){   // admin phones open every course with their admin code (admin_users.py / admin page)
    const a=await env.DB.get('adm:'+p,'json');
    if(a&&a.h===await sha(code+':'+p+':adm')){
      if(fails)await env.DB.delete(fk);
      const pl=b64u(JSON.stringify({c:CONF.course,p,a:1,v:a.v,e:Date.now()+30*864e5}));
      return new Response('{"ok":1}',{headers:{'content-type':'application/json','cache-control':'no-store','set-cookie':'fs='+pl+'.'+(await sign(env,pl))+SEC+'; Max-Age='+30*86400}});}}
  const st=await env.DB.get('st:'+CONF.course+':'+p,'json');
  if(!st||!st.on||st.h!==await sha(code+':'+p)){await env.DB.put(fk,String(fails+1),{expirationTtl:900});return J({err:st&&!st.on?'off':'wrong',left:MAXFAIL-fails-1});}
  let did=cookies(req).fd;if(!/^[a-f0-9]{24}$/.test(did||''))did=hex(crypto.getRandomValues(new Uint8Array(12)));
  st.dev=st.dev||[];
  if(!st.dev.includes(did)){if(st.dev.length>=MAXDEV)return J({err:'devices'});st.dev.push(did);}
  st.last=Date.now();await env.DB.put('st:'+CONF.course+':'+p,JSON.stringify(st),{metadata:{n:st.n||'',on:!!st.on,t:st.t||0,dc:st.dev.length,last:st.last}});
  if(fails)await env.DB.delete(fk);
  const pl=b64u(JSON.stringify({c:CONF.course,p,d:did,v:st.v,e:Date.now()+DAYS*864e5}));
  const h=new Headers({'content-type':'application/json','cache-control':'no-store'});
  h.append('set-cookie','fs='+pl+'.'+(await sign(env,pl))+SEC+'; Max-Age='+DAYS*86400);
  h.append('set-cookie','fd='+did+SEC+'; Max-Age='+5*365*86400);
  return new Response('{"ok":1}',{headers:h});}
async function saveProg(req,env,s,u){
  if(s.a)return J({ok:1});   // admin preview: not a student
  if(req.headers.get('origin')!==u.origin)return J({err:'origin'},403);
  const t=await req.text();if(t.length>8000)return J({err:'big'},413);
  let b;try{b=JSON.parse(t);}catch(e){return J({err:'bad'},400);}
  const uk=String(b.c||'u').replace(/[^\w-]/g,'').slice(0,40)||'u',num=x=>Number.isFinite(+x)?Math.max(0,Math.min(1000,Math.round(+x))):null;
  const rec={u:String(b.u||'').slice(0,120),n:num(b.n),d:num(b.d),pct:b.pct==null?null:num(b.pct),txt:String(b.txt||'').slice(0,3000),
    items:Array.isArray(b.items)?b.items.slice(0,80).map(x=>[String(x[0]).slice(0,12),x[1]?1:0,x[2]==null?null:num(x[2])]):[],t:Date.now()};
  const k='prog:'+CONF.course+':'+s.p,all=await env.DB.get(k,'json')||{};all[uk]=rec;
  const U=Object.values(all),n=U.reduce((a,x)=>a+(x.n||0),0),d=U.reduce((a,x)=>a+(x.d||0),0),P=U.filter(x=>x.pct!=null),pct=P.length?Math.round(P.reduce((a,x)=>a+x.pct,0)/P.length):null;
  await env.DB.put(k,JSON.stringify(all),{metadata:{n,d,pct,t:rec.t}});
  return J({ok:1});}
const LOGIN=()=>`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>تسجيل الدخول · ${CONF.title}</title>
<style>:root{--bg:#f1f5f9;--card:#fff;--tx:#0f172a;--mut:#64748b;--ac:#16a34a;--bd:#cbd5e1;--err:#dc2626}
@media (prefers-color-scheme:dark){:root{--bg:#0f172a;--card:#1e293b;--tx:#f1f5f9;--mut:#94a3b8;--bd:#334155;--err:#f87171}}
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:var(--bg);color:var(--tx);font-family:system-ui,"Segoe UI",Tahoma,sans-serif;padding:16px}
.c{width:100%;max-width:400px;background:var(--card);border-radius:22px;padding:24px 20px;box-shadow:0 10px 30px rgba(0,0,0,.12);text-align:center}
h1{font-size:21px;margin:6px 0 4px}p{color:var(--mut);margin:0 0 16px;line-height:1.6}label{display:block;text-align:right;font-weight:700;margin:10px 0 5px}
input{width:100%;font:inherit;font-size:20px;padding:12px;border:2px solid var(--bd);border-radius:14px;background:transparent;color:var(--tx);text-align:center;letter-spacing:2px}
input:focus{outline:none;border-color:var(--ac)}button{width:100%;margin-top:16px;padding:13px;border:0;border-radius:999px;background:var(--ac);color:#fff;font:inherit;font-size:18px;font-weight:800;cursor:pointer}
button:disabled{opacity:.6}#e{color:var(--err);font-weight:700;min-height:24px;margin-top:10px}.h{font-size:14px;margin-top:14px}.h a{color:var(--ac);font-weight:700}</style></head>
<body><form class="c" id="f"><div style="font-size:44px">🔐</div><h1>${CONF.title}</h1><p>ادخل برقم الموبايل اللي اشتركت بيه والكود اللي وصلك على واتساب.</p>
<label for="ph">رقم الموبايل</label><input id="ph" inputmode="tel" autocomplete="tel" placeholder="01xxxxxxxxx" dir="ltr" required>
<label for="cd">الكود</label><input id="cd" inputmode="numeric" autocomplete="one-time-code" placeholder="••••••" maxlength="16" dir="ltr" required>
<button id="b">دخول</button><div id="e" role="alert"></div>
<div class="h">مش معاك كود؟ <a href="https://wa.me/2${CONF.wa}" target="_blank" rel="noopener">كلمنا واتساب ${CONF.wa}</a></div></form>
<script>const M={phone:'رقم الموبايل مش مظبوط. اكتبه كده: 01xxxxxxxxx',wrong:'الرقم أو الكود غلط.',off:'الاشتراك ده متوقف. كلمنا على واتساب.',wait:'محاولات كتير غلط. استنى ربع ساعة وجرب تاني.',devices:'الحساب ده مفتوح على جهازين قبل كده. كلمنا على واتساب لو غيّرت جهازك.',bad:'حصلت مشكلة، جرب تاني.'};
f.onsubmit=async ev=>{ev.preventDefault();b.disabled=true;e.textContent='';
 try{const r=await fetch('/api/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({phone:ph.value,code:cd.value})});const d=await r.json();
  if(d.ok){let n=new URLSearchParams(location.search).get('next')||'/';if(!n.startsWith('/')||n.startsWith('//')||n.charCodeAt(1)===92)n='/';location.replace(n);return;}
  e.textContent=(M[d.err]||M.bad)+(d.err==='wrong'&&d.left>0?' (باقي '+d.left+' محاولات)':'');}catch(x){e.textContent=M.bad;}
 b.disabled=false;};</script></body></html>`;
export default{async fetch(req,env){
  const u=new URL(req.url),path=u.pathname;
  if(path==='/login')return new Response(LOGIN(),{headers:H});
  if(path==='/api/login'&&req.method==='POST')return login(req,env);
  if(path==='/logout'){const h=new Headers({location:'/login'});h.append('set-cookie','fs=; Max-Age=0'+SEC);return new Response(null,{status:302,headers:h});}
  const s=await session(req,env);
  if(path==='/api/me')return s?J({email:s.p}):J({},401);
  if(path==='/api/progress'&&req.method==='POST')return s?saveProg(req,env,s,u):J({},401);
  if(!s)return new Response(null,{status:302,headers:{location:'/login?next='+encodeURIComponent(path),'cache-control':'no-store'}});
  const am=path.match(/^\/a\/([a-f0-9]{32})\.mp3$/);
  if(am){const b=await env.DB.get('asset:'+am[1],'arrayBuffer');return b?new Response(b,{headers:{'content-type':'audio/mpeg','cache-control':'private, max-age=31536000, immutable'}}):new Response('Not found',{status:404});}
  let p=decodeURIComponent(path.slice(1))||'index.html';
  if(!(p in F)&&(p+'.html') in F)p+='.html';
  if(!(p in F))return new Response('Not found',{status:404});
  return new Response(F[p],{headers:H});}};
