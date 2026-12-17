// mathunit.js: turns the global SPEC (math8/<unit>.spec.js) into the lesson objects flow.js/engine.js expect. Used with mathkit.js by mkunit.py.
// SPEC={key,title,mapT,pre,pool,lessons:[{name,pal,locked?,e,t,sub,topics:[{num?,e,t,sub,key,story,cards,tip,chain,flash,sort,lab,q:{E,H,X},narr}]}],later:[{unit,pal,list}]}
// q lists: names from GEN | {tpl..} template | {q,a,w,h} fixed | {facts:[..]} | functions.   lab: {type:'numLine'|'intervalLab'|'intervalOpsLab',...}
const PAL=[['#0d9488','#115e59','#ccfbf1'],['#7c3aed','#5b21b6','#ede9fe'],['#2563eb','#1e40af','#dbeafe'],['#d97706','#92400e','#fef3c7'],['#dc2626','#991b1b','#fee2e2'],['#16a34a','#166534','#dcfce7']];
// the game compares button.innerHTML with q.ans, and innerHTML turns < and > into &lt; &gt;: escape them in answers and options (not in the question text)
const escLt=t=>String(t).replace(/<(?![a-zA-Z\/])/g,'&lt;').replace(/(?<=[\s\d])>/g,'&gt;');
const safeQ=g=>n=>{const q=g(n),tr={};Object.keys(q.trap||{}).forEach(k=>tr[escLt(k)]=q.trap[k]);return Object.assign(q,{ans:escLt(q.ans),opts:q.opts.map(escLt),trap:tr});};
const toGen=q=>safeQ(toGen0(q)),toGen0=q=>typeof q==='function'?q:typeof q==='string'?(GEN[q]||(()=>{throw new Error('unknown generator '+q);})()):q.facts?factsGen(q.facts):q.tpl?tplGen(q):staticGen(q);
const LOCKED=t=>`<div class="fb hint" style="text-align:center">🔜 <b>${t}</b> is coming next.</div>`;
const TOPICS=[],FL=[];
SPEC.lessons.forEach((Ls,li)=>{const p=PAL[(Ls.pi!==undefined?Ls.pi:li)%PAL.length],grp='Lesson '+(li+1)+' · '+Ls.name;
 if(Ls.locked){FL.push({unit:SPEC.unit,grp,e:Ls.e,t:Ls.name,sub:Ls.sub||'',c:p[0],d:p[1],l:p[2],num:String(li+1),locked:LOCKED(Ls.name)});return;}
 Ls.topics.forEach((T,ti)=>{const lab=T.lab,idx=TOPICS.length;
  const o=Object.assign({unit:SPEC.unit,grp,num:(li+1)+'.'+(ti+1),c:p[0],d:p[1],l:p[2]},T,{say:{key:T.key}});
  o.q={E:T.q.E.map(toGen),H:T.q.H.map(toGen),X:T.q.X.map(toGen)};
  if(lab){const f=LAB[lab.type];if(!f)throw new Error('unknown lab '+lab.type);o.extra=box=>f(box,lab);}
  delete o.lab;delete o.narr;TOPICS.push({T,idx,li});FL.push(o);});});
(SPEC.later||[]).forEach(U=>U.list.forEach((x,k)=>FL.push({unit:U.unit,grp:'Lesson '+(k+1)+' · '+x[1],e:x[0],t:x[1],sub:x[2]||'',c:U.pal[0],d:U.pal[1],l:U.pal[2],num:String(k+1),locked:LOCKED(x[1])})));
const BUILT=TOPICS.length,G=Math.ceil(BUILT/3),GR=[0,1,2].map(g=>TOPICS.slice(g*G,g*G+G).map(x=>x.idx)).filter(a=>a.length);

const LEARN=`<style>
.story{border-radius:12px;padding:8px;margin:4px 0}html.fl-teen #flow .story{background:#f0fdfa;color:#134e4a;border-left:5px solid #0d9488}html.dk.fl-teen #flow .story{background:#134e4a;color:#ccfbf1}
.leaf{display:flex;gap:8px;align-items:flex-start;border-radius:12px;padding:8px 10px;margin:6px 0;border-left:5px solid var(--bc)}.leaf .ic{font-size:22px;line-height:1.2}
.tip{font-size:15px;margin-top:6px;font-weight:700}
.nl{margin-top:14px;border-top:2px dashed #99f6e4;padding-top:10px}.nlsvg{width:100%;max-width:420px;display:block;margin:6px auto;color:#1e293b}html.dk .nlsvg{color:#e2e8f0}
.nl input[type=range]{width:100%;height:44px;accent-color:#0d9488}.nlv{margin:4px 0 8px}.ilb{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.ilb .big{min-height:44px}.ilr{display:block;margin:6px 0}
</style>
<h2>${SPEC.title}</h2>
<div id="flHead"><p>Guess first, then follow the map: one lesson after the other, and the Big Challenge at the end.</p></div>
<div id="flow"></div>`;
function learnInit(){
  lessonFlow({root:'flow',theme:'teen',grpFold:true,freeOrder:true,pre:SPEC.pre,lessons:FL,steps:['explain','recall','boxes','quiz'],head:['flHead'],final:()=>showSec('chal'),
    txt:{right:'✅ Correct!',mapT:SPEC.mapT,lessons:(d,n)=>d+' of '+n+' stops done',follow:'👀 Follow: each card lights up while it is explained',listen:'🔊 Listen',steps:['📖 Learn','🃏 Cards','📦 Sort + Lab','❓ Quiz'],recallP:'Read the question, answer it in your head, then tap the card to check.',final:'🏁 Big Challenge',allP:'Now the 🏁 Big Challenge!',finalLock:'Finish the lessons first, then the 🏁 Big Challenge opens'},
    stk:[...GR.flatMap((g,i)=>[[g,'abc'[i]+'E',0],[g,'abc'[i]+'H',1]]),[TOPICS.map(x=>x.idx),'cE',2]]});
}
const NM=g=>g.map(i=>FL[i].num).join(', '),SRT=[...GR];
const LESSON={ui:'en',child:'Champ',key:SPEC.key,flowNav:true,backT:'🗺️ Back to the map',title:SPEC.title,
 mX:'Finish the guessing game, every topic and every lab',labs:['pre',...TOPICS.map(x=>'L'+x.idx),...[...new Set(TOPICS.filter(x=>x.T.lab).map(x=>x.T.lab.name||({numLine:'line',intervalLab:'iv',intervalOpsLab:'ops',simplifyLab:'simp',expLab:'exp'})[x.T.lab.type]))]],
 stkHint:Object.assign({},...GR.map((g,i)=>({['abc'[i]+'E']:'Finish Easy in topics '+NM(g),['abc'[i]+'H']:'Finish Medium in topics '+NM(g)})),{cE:'Finish Hard in every topic',cH:'Coming with the next unit'}),
 tabs:['🗺️ Lessons',...[0,1,2].map(i=>(SPEC.practice||[])[i]?SPEC.practice[i].short:'Practice '+(i+1))],
 secs:[0,1,2].map(i=>(SPEC.practice||[])[i]||{h:'Practice '+(i+1),short:'Practice '+(i+1),intro:'More questions from topics '+(GR[i]?NM(GR[i]):'')}),
 stk:SPEC.stk||[['🎯','First Signal'],['🟢','Rational Ranger'],['🟣','Irrational Agent'],['📏','Line Pilot'],['⚖️','Equation Ace'],['🧩','Set Master'],['🔢','Root Hunter'],['🛰️','Mission Explorer'],['🔥','On Fire'],['⚡','Lightning'],['👑','Real Crown'],['🏆','Unit Champion']],
 learnHTML:LEARN,pool:SPEC.pool,
 banks:[0,1,2].map(i=>{const g=GR[i]||GR[GR.length-1];return {E:g.flatMap(k=>FL[k].q.E),H:g.flatMap(k=>FL[k].q.H),X:g.flatMap(k=>FL[k].q.X)};})};
