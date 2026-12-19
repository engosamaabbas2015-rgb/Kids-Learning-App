// unit.js: the course factory's interpreter. Turns the global SPEC (courses/<course>/<unit>.spec.js) into the objects flow.js/engine.js expect.
// Subject-independent: subject kits (kits/*.js) only add generators (GEN), labs (LAB) and helpers. SPEC.ui = 'en' (LTR, English) or 'ar' (RTL, MSA on screen, {{girl|boy}} markers, built with --course).
// SPEC={key,unit,title,mapT,ui,pre,pool,practice?,stk?,lessons:[{name,e,pi?,locked?,topics:[{e,t,sub,key,story,cards,tip,chain,flash,sort,lab?,board?,narr,q:{E,H,X}}]}],later:[{unit,pal,list}]}
const UAR=/^ar/.test(SPEC.ui);   // build.py --course turns ui 'ar' into 'ar_f' / 'ar_m'
const FTX={en:{right:'✅ Correct!',lessons:(d,n)=>d+' of '+n+' stops done',follow:'👀 Follow: each card lights up while it is explained',listen:'🔊 Listen',steps:['📖 Learn','🃏 Cards','📦 Sort + Lab','❓ Quiz'],recallP:'Read the question, answer it in your head, then tap the card to check.',final:'🏁 Big Challenge',allP:'Now the 🏁 Big Challenge!',finalLock:'Finish the lessons first, then the 🏁 Big Challenge opens'},
 ar:{guessT:'🔮 {{خمّني|خمّن}} أولاً!',guessP:'بلا قلوب وبلا ضغط: التخمين حتى لو كان خطأ يجهّز عقلك لتلتقط الإجابة.',toMap:'🗺️ {{افتحي|افتح}} الخريطة',
  mapT:'🗺️ خريطة الفصل',lessons:(d,t)=>`${ar(d)} من ${ar(t)} دروس`,start:'▶ البداية هنا',go:'▶ {{ابدئي|ابدأ}}',cont:'▶ {{تابعي|تابع}}:',again:'🔁 مرة أخرى',locked:'🔒 {{أنهي|أنهِ}} الدرس الذي قبله أولاً',
  steps:['📖 الشرح','🃏 بطاقات','📦 صناديق','❓ أسئلة'],back:'🗺️ الخريطة',listen:'🔊 {{استمعي|استمع}}',pause:'⏸ إيقاف',replay:'🔁 من البداية',
  follow:'👀 {{تابعي|تابع}}: الصوت يضيء البطاقة التي يشرحها',next:'التالي ⬅',lv:['🟢 سهل','🟡 متوسط','🔴 صعب'],
  skip:'⏭ {{انتقلي|انتقل}} إلى الدرس التالي',skipLast:'⏭ إنهاء الفصل',q:(i,t)=>`سؤال ${ar(i)} من ${ar(t)}`,right:'✅ إجابة صحيحة!',tryIt:'🤔 ليست هذه. {{حاولي|حاول}} مرة أخرى!',
  lvDone:(s,t)=>`${ar(s)} من ${ar(t)} صحيحة من أول محاولة!`,nextLv:'المستوى التالي ⬅',sortP:'{{اضغطي|اضغط}} على بطاقة، ثم على الصندوق الذي تنتمي إليه.',
  left:n=>`بطاقات متبقية: ${ar(n)}`,now:'الآن {{اضغطي|اضغط}} على الصندوق الصحيح 👇',first:'{{اضغطي|اضغط}} على بطاقة أولاً 👆',sortDone:'📦 كل البطاقات في صناديقها!',
  lDone:t=>`🎉 {{أنهيتِ|أنهيت}} درس «${t}»`,nextL:t=>`والآن: ${t}`,allDone:'🏆 {{أنهيتِ|أنهيت}} دروس الفصل كلها!',allP:'{{جرّبي|جرّب}} الآن التحدي الكبير: ٨ أسئلة من الفصل كله، {{واربحي|واربح}} التاج 👑',
  final:'🏆 التحدي الكبير',finalLock:'🔒 التحدي الكبير بعد آخر درس',guessDone:'✅ انتهى التخمين!',recallP:'🃏 {{حاولي|حاول}} أن {{تتذكري|تتذكر}} الإجابة قبل أن {{تقلبي|تقلب}} البطاقة.',fcWhat:'ما معناه؟',fcGap:'ما الكلمات الناقصة؟',fcRest:'{{أكملي|أكمل}} الفكرة',fcTap:'🔄 {{اضغطي|اضغط}} لقلب البطاقة',fcKnow:'✅ عرفتُها',fcAgainB:'🔁 مرة أخرى',fcN:(i,t)=>`بطاقة ${ar(i)} من ${ar(t)}`,fcDone:(f,t)=>`🎉 ${ar(f)} من ${ar(t)} من أول مرة!`,chainT:'🔗 الدرس في سطر واحد',cmpT:'⚖️ {{انتبهي|انتبه}}: لا {{تخلطي|تخلط}} بين المتشابهات',
  pre:{n:(i,t)=>`تخمين ${ar(i)} من ${ar(t)}`,good:'🎯 إحساسك صحيح!',guess:'🤔 تخمين جميل، وهذه هي الإجابة:'}}};
const FSTOP=UAR?['في','من','على','عن','الى','إلى','ده','دي','دا','يعني','اللي','او','أو','و','ما','لا','هو','هي','هم','كده','عشان','زي','إن','أن','ان','إنه','انه','مع','بين','كل','بعد','بعدين','وبعدين','يبقى','مش','بس','فيه','حاجة','طب','إيه','ايه','بيبقى','بلا','التي','الذي','بها','به','له','لها','هذا','هذه','ثم']:[];
const W8=UAR?{head:'{{خمّني|خمّن}} أولاً، ثم {{اتبعي|اتبع}} الخريطة: درس بعد درس، والتحدي الكبير في النهاية.',lock:t=>`🔜 <b>${t}</b> قريباً.`,back:'🗺️ رجوع إلى الخريطة',mX:'{{أنهي|أنهِ}} التخمين وكل المواضيع وكل المعامل',E:g=>'{{أنهي|أنهِ}} المستوى السهل في المواضيع '+g,H:g=>'{{أنهي|أنهِ}} المستوى المتوسط في المواضيع '+g,cE:'{{أنهي|أنهِ}} المستوى الصعب في كل المواضيع',cH:'مع الوحدة التالية',map:'🗺️ الدروس',pr:i=>'تدريب '+(i+1),prI:g=>'أسئلة أكثر من المواضيع '+g,
  stk:[['🎯','أول خطوة'],['🌱','{{بادئة|بادئ}} قوية'],['🌿','{{صاعدة|صاعد}}'],['📘','{{قارئة|قارئ}} الدروس'],['🧩','{{جامعة|جامع}} الأفكار'],['🔎','{{باحثة|باحث}}'],['💡','شرارة'],['🗺️','{{مستكشفة|مستكشف}} الوحدة'],['🔥','سلسلة ٥'],['⚡','سلسلة ١٠'],['👑','التاج'],['🏆','بطل الوحدة']]}
 :{head:'Guess first, then follow the map: one lesson after the other, and the Big Challenge at the end.',lock:t=>`🔜 <b>${t}</b> is coming next.`,back:'🗺️ Back to the map',mX:'Finish the guessing game, every topic and every lab',E:g=>'Finish Easy in topics '+g,H:g=>'Finish Medium in topics '+g,cE:'Finish Hard in every topic',cH:'Coming with the next unit',map:'🗺️ Lessons',pr:i=>'Practice '+(i+1),prI:g=>'More questions from topics '+g,
  stk:[['🎯','First Signal'],['🌱','Strong Start'],['🌿','Rising'],['📘','Lesson Reader'],['🧩','Idea Builder'],['🔎','Explorer'],['💡','Spark'],['🗺️','Unit Explorer'],['🔥','On Fire'],['⚡','Lightning'],['👑','Crown'],['🏆','Unit Champion']]};
const PAL=[['#0d9488','#115e59','#ccfbf1'],['#7c3aed','#5b21b6','#ede9fe'],['#2563eb','#1e40af','#dbeafe'],['#d97706','#92400e','#fef3c7'],['#dc2626','#991b1b','#fee2e2'],['#16a34a','#166534','#dcfce7']];
// the game compares button.innerHTML with q.ans, and innerHTML turns < and > into &lt; &gt;: escape them in answers and options (not in the question text)
const escLt=t=>String(t).replace(/<(?![a-zA-Z\/])/g,'&lt;').replace(/(?<=[\s\d])>/g,'&gt;');
const safeQ=g=>n=>{const q=g(n),tr={};Object.keys(q.trap||{}).forEach(k=>tr[escLt(k)]=q.trap[k]);return Object.assign(q,{ans:escLt(q.ans),opts:q.opts.map(escLt),trap:tr});};
const toGen=q=>safeQ(toGen0(q)),toGen0=q=>typeof q==='function'?q:typeof q==='string'?(GEN[q]||(()=>{throw new Error('unknown generator '+q);})()):q.facts?factsGen(q.facts):q.tpl?tplGen(q):staticGen(q);
const LOCKED=t=>`<div class="fb hint" style="text-align:center">${W8.lock(t)}</div>`;
const TOPICS=[],FL=[];
const pushU=L=>(L||[]).forEach(U=>U.list.forEach((x,k)=>FL.push({unit:U.unit,grp:(UAR?'الدرس '+ar(k+1):'Lesson '+(k+1))+' · '+x[1],e:x[0],t:x[1],sub:x[2]||'',c:U.pal[0],d:U.pal[1],l:U.pal[2],num:String(k+1),href:x[3],locked:x[3]?undefined:LOCKED(x[1])})));   // x[3] = page of a built lesson in another unit: the stop opens it
pushU(SPEC.before);   // units shown BEFORE this one on the map (same shape as later)
SPEC.lessons.forEach((Ls,li)=>{const p=PAL[(Ls.pi!==undefined?Ls.pi:li)%PAL.length],grp=(UAR?'الدرس '+ar(li+1):'Lesson '+(li+1))+' · '+Ls.name;
 if(Ls.locked){FL.push({unit:SPEC.unit,grp,e:Ls.e,t:Ls.name,sub:Ls.sub||'',c:p[0],d:p[1],l:p[2],num:String(li+1),locked:LOCKED(Ls.name)});return;}
 Ls.topics.forEach((T,ti)=>{const lab=T.lab,idx=FL.length;   // index in FL (the flow stops), also when locked lessons come first
  const o=Object.assign({unit:SPEC.unit,grp,num:UAR?ar(li+1)+'.'+ar(ti+1):(li+1)+'.'+(ti+1),c:p[0],d:p[1],l:p[2]},T,{say:{key:T.key}});
  o.q={E:T.q.E.map(toGen),H:T.q.H.map(toGen),X:T.q.X.map(toGen)};
  if(T.life)o.cards=[...T.cards,[T.life[0],`<span class="lifeT">${UAR?'🌍 في حياتك':'🌍 In your life'}</span> `+T.life[1]]];   // real-life example card, narrated as card index cards.length
  if(T.play){const f=LAB[T.play.type];if(!f)throw new Error('unknown play '+T.play.type);o.play=box=>f(box,T.play);}
  if(lab){const f=LAB[lab.type];if(!f)throw new Error('unknown lab '+lab.type);o.extra=box=>f(box,lab);}
  delete o.lab;delete o.narr;delete o.life;TOPICS.push({T,idx,li});FL.push(o);});});
pushU(SPEC.later);
const BUILT=TOPICS.length,G=Math.ceil(BUILT/3),GR=(BUILT<9?[0,1,2].map(g=>TOPICS.slice(Math.round(g*BUILT/3),Math.round((g+1)*BUILT/3))):[0,1,2].map(g=>TOPICS.slice(g*G,g*G+G))).map(t=>t.map(x=>x.idx)).filter(a=>a.length);   // small units (one lesson): 3 even groups for the 3 practice sections

const LEARN=`<style>
.story{border-radius:12px;padding:8px;margin:4px 0}html.fl-teen #flow .story{background:#f0fdfa;color:#134e4a;border-left:5px solid #0d9488}html.dk.fl-teen #flow .story{background:#134e4a;color:#ccfbf1}
.leaf{display:flex;gap:8px;align-items:flex-start;border-radius:12px;padding:8px 10px;margin:6px 0;border-left:5px solid var(--bc)}.leaf .ic{font-size:22px;line-height:1.2}
.tip{font-size:15px;margin-top:6px;font-weight:700}
html.fl-teen #flow .leaf:has(.lifeT){background:#fffbeb;border-left-color:#d97706}html.dk.fl-teen #flow .leaf:has(.lifeT){background:#3b2a0a}
.lifeT{display:inline-block;font-weight:800;font-size:13px;letter-spacing:.02em;color:#92400e;background:#fde68a;border-radius:999px;padding:1px 10px;margin-bottom:4px}html.dk .lifeT{color:#fde68a;background:#78350f}
.fl-play{margin:12px 0;border:2px solid #99f6e4;border-radius:14px;padding:10px}.fl-play h3{margin:0 0 4px}.fl-play .pv{font-size:17px;line-height:1.6;margin:6px 0}
.fl-play svg{width:100%;max-width:460px;display:block;margin:4px auto;touch-action:pan-y;user-select:none;color:#1e293b;cursor:grab}html.dk .fl-play svg{color:#e2e8f0}
.fl-play .hd{cursor:grab}.fl-play .ilb{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.fl-play .ilb .big{min-height:44px}.fl-play .ilb .big.on{outline:3px solid #f59e0b}
.nl{margin-top:14px;border-top:2px dashed #99f6e4;padding-top:10px}.nlsvg{width:100%;max-width:420px;display:block;margin:6px auto;color:#1e293b}html.dk .nlsvg{color:#e2e8f0}
.nl input[type=range]{width:100%;height:44px;accent-color:#0d9488}.nlv{margin:4px 0 8px}.ilb{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.ilb .big{min-height:44px}.ilr{display:block;margin:6px 0}
</style>
<h2>${SPEC.title}</h2>
<div id="flHead"><p>${W8.head}</p></div>
<div id="flow"></div>`;
// ---------- progress: sync to the server (paid --auth sites) + the parent's WhatsApp report (Osama, Dec 17) ----------
// levels: >=85 excellent, 60-84 good, <60 needs practice (first-try answers in the finished quiz levels)
const RPT=UAR?{btn:'📩 تقرير التقدّم لولي الأمر',title:'📊 تقرير التقدّم',done:(d,n)=>`✅ المواضيع المنتهية: ${d} من ${n}`,score:p=>`🎯 الإجابات الصحيحة من أول مرة: ${p}%`,lv:'المستوى',
  ex:'ممتاز 🌟',good:'جيد 👍',weak:'ضعيف، يحتاج تدريباً 💪',none:'لم يبدأ الأسئلة بعد',strong:'💪 قوي في',need:'📌 يحتاج مراجعة',todo:'⏳ لم يبدأ بعد',ph:'رقم واتساب ولي الأمر',send:'💬 افتح واتساب وأرسل',close:'إغلاق',note:'سيفتح واتساب والرسالة جاهزة، اضغط إرسال.'}
 :{btn:'📩 Progress report for parents',title:'📊 Progress report',done:(d,n)=>`✅ Topics finished: ${d} of ${n}`,score:p=>`🎯 Right on the first try: ${p}%`,lv:'Level',
  ex:'Excellent 🌟',good:'Good 👍',weak:'Needs more practice 💪',none:'No quiz answers yet',strong:'💪 Strong in',need:'📌 Needs review',todo:'⏳ Not started yet',ph:"Parent's WhatsApp number",send:'💬 Open WhatsApp and send',close:'Close',note:'WhatsApp opens with the message ready. Tap send.'};
const LVL=p=>p==null?RPT.none:p>=85?RPT.ex:p>=60?RPT.good:RPT.weak;
function progSum(){const F=S.flow||{},sc=F.score||{},qn=F.qn||{},dn=F.done||{};let R=0,N=0;
  const items=TOPICS.map(x=>{const i=x.idx;let r=0,n=0;[0,1,2].forEach(l=>{if(qn[i+'_'+l]){r+=sc[i+'_'+l]||0;n+=qn[i+'_'+l];}});R+=r;N+=n;
    return{num:FL[i].num,t:FL[i].t,d:!!dn[i],p:n?Math.round(100*r/n):null};});
  return{c:SPEC.key,u:SPEC.unit,n:items.length,d:items.filter(x=>x.d).length,pct:N?Math.round(100*R/N):null,items};}
function progText(s){const st=s.items.filter(x=>x.p!=null&&x.p>=85),nd=s.items.filter(x=>x.p!=null&&x.p<60),td=s.items.filter(x=>!x.d&&x.p==null);
  const L=[RPT.title+' · '+SPEC.title.replace(/^\S+\s/,''),s.u,'',RPT.done(s.d,s.n)];
  if(s.pct!=null)L.push(RPT.score(s.pct));L.push('⭐ '+RPT.lv+': '+LVL(s.pct));
  if(st.length)L.push('',RPT.strong+': '+st.map(x=>x.num).join(UAR?'، ':', '));
  if(nd.length)L.push('',RPT.need+':',...nd.map(x=>'• '+x.num+' '+x.t+' ('+x.p+'%)'));
  if(td.length)L.push('',RPT.todo+': '+td.map(x=>x.num).join(UAR?'، ':', '));
  return L.join('\n');}
let SYNC=null,SYT=0,SYQ=0;   // SYNC: null = not checked, false = open site (no login), true = logged in
async function progSync(){if(SYNC===false||!/^https:/.test(location.protocol))return;
  if(SYNC===null){try{const r=await fetch('/api/me',{credentials:'include'});SYNC=r.ok&&!!(await r.json()).email;}catch(e){SYNC=false;}if(!SYNC)return;}
  const now=Date.now();if(now-SYT<120000){if(!SYQ)SYQ=setTimeout(()=>{SYQ=0;progSync();},120000-(now-SYT));return;}   // KV free plan: few writes, at most one every 2 minutes
  SYT=now;const s=progSum();s.txt=progText(s);s.items=s.items.map(x=>[x.num,x.d?1:0,x.p]);
  try{await fetch('/api/progress',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify(s)});}catch(e){}}
function waNum(x){let d=String(x||'').replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/\D/g,'');if(d.startsWith('00'))d=d.slice(2);if(/^01\d{9}$/.test(d))d='2'+d;return d;}
function repBtn(root){const m=root.querySelector('.fl-map');if(!m||root.querySelector('#flRep'))return;
  m.insertAdjacentHTML('afterend',`<div style="text-align:center;margin:10px 0"><button class="big gr" id="flRep">${RPT.btn}</button></div><div id="flRepBox"></div>`);
  $('flRep').onclick=async()=>{const t=progText(progSum()),b=$('flRepBox');let ph='';
    try{const r=await fetch('/api/me',{credentials:'include'});if(r.ok)ph=(await r.json()).email||'';}catch(e){}
    b.innerHTML=`<div class="fl-card" style="text-align:start"><div style="white-space:pre-wrap;line-height:1.7" id="flRepT"></div>
      <label for="flRepP" style="display:block;font-weight:700;margin-top:10px">${RPT.ph}</label><input id="flRepP" inputmode="tel" dir="ltr" placeholder="01xxxxxxxxx" style="width:100%;font:inherit;font-size:18px;padding:10px;border:2px solid #cbd5e1;border-radius:12px;background:transparent;color:inherit;min-height:44px">
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><a class="big g" id="flRepGo" target="_blank" rel="noopener" style="text-decoration:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px">${RPT.send}</a><button class="big gr" id="flRepX">${RPT.close}</button></div><small>${RPT.note}</small></div>`;
    $('flRepT').textContent=t;$('flRepP').value=ph;
    const go=()=>{$('flRepGo').href='https://wa.me/'+waNum($('flRepP').value)+'?text='+encodeURIComponent(t);};go();$('flRepP').oninput=go;
    $('flRepX').onclick=()=>{b.innerHTML='';};progSync();b.scrollIntoView({behavior:'smooth',block:'nearest'});};}
function learnInit(){
  lessonFlow({root:'flow',theme:'teen',grpFold:true,freeOrder:true,pre:SPEC.pre,lessons:FL,steps:['explain','recall','boxes','quiz'],head:['flHead'],final:()=>showSec('chal'),onProg:progSync,onMap:repBtn,stickyNav:true,
    txt:Object.assign({},FTX[UAR?'ar':'en'],{mapT:SPEC.mapT},SPEC.txt||{}),stop:FSTOP,
    stk:[...GR.flatMap((g,i)=>[[g,'abc'[i]+'E',0],[g,'abc'[i]+'H',1]]),[TOPICS.map(x=>x.idx),'cE',2]]});
}
const LABNAME={numLine:'line',intervalLab:'iv',intervalOpsLab:'ops',simplifyLab:'simp',expLab:'exp'};
const NM=g=>g.map(i=>FL[i].num).join(UAR?'، ':', '),SRT=[...GR];
const LESSON={ui:UAR?'ar_f':'en',child:UAR?'{{بطلة|بطل}}':'Champ',conf:UAR||undefined,key:SPEC.key,flowNav:true,backT:W8.back,title:SPEC.title,
 mX:W8.mX,labs:['pre',...TOPICS.map(x=>'L'+x.idx),...[...new Set(TOPICS.filter(x=>x.T.lab).map(x=>x.T.lab.name||LABNAME[x.T.lab.type]||x.T.lab.type))]],
 stkHint:Object.assign({},...GR.map((g,i)=>({['abc'[i]+'E']:W8.E(NM(g)),['abc'[i]+'H']:W8.H(NM(g))})),{cE:W8.cE,cH:W8.cH}),
 tabs:[W8.map,...[0,1,2].map(i=>(SPEC.practice||[])[i]?SPEC.practice[i].short:W8.pr(i))],
 secs:[0,1,2].map(i=>(SPEC.practice||[])[i]||{h:W8.pr(i),short:W8.pr(i),intro:W8.prI(GR[i]?NM(GR[i]):'')}),
 stk:SPEC.stk||W8.stk,
 learnHTML:LEARN,pool:SPEC.pool,
 banks:[0,1,2].map(i=>{const g=GR[i]||GR[GR.length-1];return {E:g.flatMap(k=>FL[k].q.E),H:g.flatMap(k=>FL[k].q.H),X:g.flatMap(k=>FL[k].q.X)};})};
