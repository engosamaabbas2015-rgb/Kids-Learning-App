// unit.js: the course factory's interpreter. Turns the global SPEC (courses/<course>/<unit>.spec.js) into the objects flow.js/engine.js expect.
// Subject-independent: subject kits (kits/*.js) only add generators (GEN), labs (LAB) and helpers. SPEC.ui = 'en' (LTR, English) or 'ar' (RTL, MSA on screen, {{girl|boy}} markers, built with --course).
// SPEC={key,unit,title,mapT,ui,pre,pool,practice?,stk?,lessons:[{name,e,pi?,locked?,topics:[{e,t,sub,key,story,cards,tip,chain,flash,sort,lab?,board?,narr,q:{E,H,X}}]}],later:[{unit,pal,list}]}
const UAR=SPEC.ui==='ar';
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
SPEC.lessons.forEach((Ls,li)=>{const p=PAL[(Ls.pi!==undefined?Ls.pi:li)%PAL.length],grp=(UAR?'الدرس '+ar(li+1):'Lesson '+(li+1))+' · '+Ls.name;
 if(Ls.locked){FL.push({unit:SPEC.unit,grp,e:Ls.e,t:Ls.name,sub:Ls.sub||'',c:p[0],d:p[1],l:p[2],num:String(li+1),locked:LOCKED(Ls.name)});return;}
 Ls.topics.forEach((T,ti)=>{const lab=T.lab,idx=TOPICS.length;
  const o=Object.assign({unit:SPEC.unit,grp,num:UAR?ar(li+1)+'.'+ar(ti+1):(li+1)+'.'+(ti+1),c:p[0],d:p[1],l:p[2]},T,{say:{key:T.key}});
  o.q={E:T.q.E.map(toGen),H:T.q.H.map(toGen),X:T.q.X.map(toGen)};
  if(lab){const f=LAB[lab.type];if(!f)throw new Error('unknown lab '+lab.type);o.extra=box=>f(box,lab);}
  delete o.lab;delete o.narr;TOPICS.push({T,idx,li});FL.push(o);});});
(SPEC.later||[]).forEach(U=>U.list.forEach((x,k)=>FL.push({unit:U.unit,grp:(UAR?'الدرس '+ar(k+1):'Lesson '+(k+1))+' · '+x[1],e:x[0],t:x[1],sub:x[2]||'',c:U.pal[0],d:U.pal[1],l:U.pal[2],num:String(k+1),locked:LOCKED(x[1])})));
const BUILT=TOPICS.length,G=Math.ceil(BUILT/3),GR=[0,1,2].map(g=>TOPICS.slice(g*G,g*G+G).map(x=>x.idx)).filter(a=>a.length);

const LEARN=`<style>
.story{border-radius:12px;padding:8px;margin:4px 0}html.fl-teen #flow .story{background:#f0fdfa;color:#134e4a;border-left:5px solid #0d9488}html.dk.fl-teen #flow .story{background:#134e4a;color:#ccfbf1}
.leaf{display:flex;gap:8px;align-items:flex-start;border-radius:12px;padding:8px 10px;margin:6px 0;border-left:5px solid var(--bc)}.leaf .ic{font-size:22px;line-height:1.2}
.tip{font-size:15px;margin-top:6px;font-weight:700}
.nl{margin-top:14px;border-top:2px dashed #99f6e4;padding-top:10px}.nlsvg{width:100%;max-width:420px;display:block;margin:6px auto;color:#1e293b}html.dk .nlsvg{color:#e2e8f0}
.nl input[type=range]{width:100%;height:44px;accent-color:#0d9488}.nlv{margin:4px 0 8px}.ilb{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.ilb .big{min-height:44px}.ilr{display:block;margin:6px 0}
</style>
<h2>${SPEC.title}</h2>
<div id="flHead"><p>${W8.head}</p></div>
<div id="flow"></div>`;
function learnInit(){
  lessonFlow({root:'flow',theme:'teen',grpFold:true,freeOrder:true,pre:SPEC.pre,lessons:FL,steps:['explain','recall','boxes','quiz'],head:['flHead'],final:()=>showSec('chal'),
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
