// flow.js: one continuous lesson flow for the Learn tab (first used by the German Grade 4 course).
// Guess → journey map → per lesson: explain (narration with read-along highlight) → listen → boxes → questions Easy/Medium/Hard → next lesson.
// Medium and Hard have "Skip to the next lesson". Progress is saved in S.flow. Lessons call nothing else: lessonFlow(cfg) does it all.
// cfg={root:'id', pre:[[q,ans,[wrongs],reveal]], intro:'AUDIO key', lessons:[L...], txt:{...optional}}
// cfg.theme='teen': calm secondary-school look (flat buttons, thin borders, navy header, IBM Plex Sans Arabic, no bouncing).
// Options: cfg.final = fn opening the final challenge (trophy node + end screen), cfg.stk = [[lesson indexes],'stickerId',level] awarded when that level is done in all of them, cfg.head = ids of intro blocks shown only on guess/map; L.compare = html shown under the recall cards ('don't mix them up'), cfg.steps (default ['explain','hear','boxes','quiz']; 'recall' = blurred cards + chain to remember), cfg.mind={center:{e,l1,l2,c1,c2},legend:[a,b]}
//   draws the map as a mind map (L.x,L.y = node position) instead of the journey path; cfg.stop = extra words never lit; cfg.txt.pre = guess texts.
// L={e,t,sub,unit (optional: stops with the same unit string sit under one tappable unit bar; only the open unit shows its stops), grp (optional group header shown on the journey map above its first stop, e.g. 'Lesson 1 · Real numbers'), num (optional stop label, e.g. '1.2'),c(colour),l(light),d(dark), say:{key:'b0'}, story, cards:[[icon,html]], tip, chain:[[icon,label]], x,y (mind map), extra:box=>{} (after boxes),
//    hear:[[phrase,'AUDIO key']], sort:{bins:[...],items:[[text,bin,why]]}, q:{E:[gen],H:[gen],X:[gen]}, locked:'html (demo)'}
// word normaliser for read-along matching (Latin + Arabic). align_flow.py has the same rules.
// data: mp3 -> blob: URL once (some embedded viewers play blob: audio more reliably than long data: URIs)
const flBlob={};
function flSrc(u){if(typeof u!=='string'||!u.startsWith('data:'))return u;if(flBlob[u])return flBlob[u];
  try{const i=u.indexOf(','),b=atob(u.slice(i+1)),a=new Uint8Array(b.length);for(let k=0;k<b.length;k++)a[k]=b.charCodeAt(k);
    return flBlob[u]=URL.createObjectURL(new Blob([a],{type:u.slice(5,u.indexOf(';'))||'audio/mpeg'}));}catch(e){return u;}}
function flNz(t){
  t=String(t).toLowerCase().replace(/اً|ًا/g,'').replace(/[\u064B-\u065F\u0670\u0640]/g,'')
   .replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ئ/g,'ي').replace(/ؤ/g,'و').replace(/ء/g,'')
   .replace(/[^a-zäöüß0-9\u0621-\u064A\u0660-\u0669]/g,'');
  const m=t.match(/^[وف]?[بلك]?ال(...+)$/);if(m)return m[1];
  return t;
}
const flEq=(a,b)=>a===b||(a.length>2&&b.length>2&&(a==='و'+b||b==='و'+a||a==='ف'+b||b==='ف'+a));   // و/ف = 'and'/'so' glued to a word
function lessonFlow(cfg){
  const root=$(cfg.root),LS=cfg.lessons,NQ=cfg.n||5,STEPS=cfg.steps||['explain','hear','boxes','quiz'],LAST=STEPS.length-1;
  if(!$('flCss')){const st=document.createElement('style');st.id='flCss';st.textContent=FLOW_CSS;document.head.appendChild(st);}
  if(cfg.theme==='teen'&&!$('flTeen')){const st=document.createElement('style');st.id='flTeen';st.textContent=FLOW_TEEN;document.head.appendChild(st);document.documentElement.classList.add('fl-teen');
    document.documentElement.style.setProperty('--font',"'IBM Plex Sans Arabic'");const fl=$('fontlink');if(fl)fl.href='https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap';}
  const T=Object.assign({guessT:'🔮 Guess first!',guessP:'No hearts, no stress. Just guess!',toMap:'🗺️ Open the map',mapT:'🗺️ Your lesson map',
    lessons:(d,t)=>`${d} of ${t} lessons done`,start:'▶ Start',cont:'▶ Continue',again:'🔁 Play again',locked:'🔒 Finish the lesson before',
    steps:['📖 Learn','🎧 Listen','📦 Boxes','❓ Questions'],back:'🗺️ Map',listen:'🔊 Listen',pause:'⏸ Pause',replay:'🔁 From the start',
    follow:'👀 Watch: Ollie lights up what he explains',cards:'📋 Remember',next:'Next ➡',lv:['🟢 Easy','🟡 Medium','🔴 Hard'],
    skip:'⏭ Skip to the next lesson',skipLast:'⏭ Finish',q:(i,t)=>`Question ${i} of ${t}`,right:'✅ Richtig!',tryIt:'🤔 Not yet. Try again!',
    lvDone:(s,t)=>`You got ${s} of ${t} right the first time!`,nextLv:'Next level ➡',hearP:'Press 🔊, listen, then tap what you heard.',
    hearN:(i,t)=>`🎧 ${i} of ${t}`,hearDone:(o,t)=>`🎧 ${o} of ${t} right!`,sortP:'Tap a card, then tap its box.',
    left:n=>`Cards left: ${n}`,now:'Now tap the right box 👇',first:'Tap a card first 👆',sortDone:'📦 All sorted!',
    lDone:(t)=>`🎉 ${t} geschafft! (done)`,nextL:(t)=>`Now: ${t}`,allDone:'🏆 All lessons done! Super!',allP:'Play the Challenge tab and collect your stickers.',
    final:'🏆 Finish',guessDone:'✅ Guessing done!',recallP:'Try to remember each card, then tap it to check.',chainT:'🔗 The lesson in one line',
    next2:'Continue',fcWhat:'What does it mean?',fcGap:'What goes in the blanks?',fcRest:'How does it go on?',fcTap:'🔄 Tap to flip',fcKnow:'✅ I knew it',fcAgainB:'🔁 Again',fcN:(i,t)=>`Card ${i} of ${t}`,fcRep:U.dir=='rtl'?'🔁 بطاقة للمراجعة':'🔁 Try this one again',fcLater:U.dir=='rtl'?'🔁 ستعود البطاقة السابقة في آخر المجموعة.':'🔁 No problem! That card comes back at the end.',fcDone:(f,t)=>`🎉 ${f} of ${t} right on the first try!`,pre:{n:(i,t)=>`Guess ${i} of ${t}`,good:'🎯 Wow, good guess!',guess:'🤔 Nice try! Here is the answer:'}},cfg.txt||{});
  S.flow=Object.assign({pre:false,done:{},stars:{},at:null},S.flow||{});
  const NOPEN=()=>LS.filter(l=>!l.locked&&!l.href).length;   // L.href: a stop that opens another page (e.g. another unit)
  const F=S.flow,isDone=i=>!!F.done[i],open=i=>!LS[i].locked&&(cfg.freeOrder!==false||i===0||isDone(i-1)||isDone(i));   // every unlocked stop is open, any order (Osama, Dec 19); freeOrder:false = one after the other
  let aud=null,raf=0;
  const head=(cfg.head||[]).map(id=>$(id)).filter(Boolean),showHead=on=>head.forEach(h=>h.style.display=on?'':'none');   // intro shown on guess + map only
  function stopAud(){if(aud){aud.pause();aud=null;}cancelAnimationFrame(raf);}
  function top(){root.scrollIntoView({behavior:'smooth',block:'start'});}
  const stars=i=>{const s=F.stars[i];return s==null?'':'⭐'.repeat(s)+'☆'.repeat(3-s);};

  // ---------- 1) guess ----------
  function guess(){
    stopAud();showHead(true);root.innerHTML=`<div class="fl-card"><h3>${T.guessT}</h3><p style="margin:2px 0">${T.guessP}</p><div id="flPre"></div></div>`;
    preTest('flPre',cfg.pre,Object.assign({},T.pre,{done:T.guessDone}));
    // the map button whenever the guess is finished: also when it was finished before (preTest then shows 'done' at once) and after 'play again'
    const toMap=()=>{const p=$('flPre');if(!p||!p.querySelector('.done')||$('flToMap'))return;F.pre=true;save();
      p.insertAdjacentHTML('beforeend',`<div style="margin-top:10px"><button class="big g" id="flToMap">${T.toMap}</button></div>`);$('flToMap').onclick=()=>{obs.disconnect();map();top();};};
    const obs=new MutationObserver(toMap);toMap();
    obs.observe($('flPre'),{childList:true,subtree:true});
  }

  // ---------- 2) the journey map ----------
  function map(){F.at=null;save();
    showHead(true);if(cfg.mind)return mind();
    stopAud();const nd=LS.filter((_,i)=>isDone(i)).length,cur=LS.findIndex((_,i)=>!isDone(i)&&open(i)&&!LS[i].href);
    const OU=F.ou!==undefined?F.ou:(LS[cur>=0?cur:0]||{}).unit;
    const OG=F.og!==undefined?F.og:(LS[cur>=0?cur:0]||{}).grp;   // cfg.grpFold: lesson headers (L.grp) are buttons too; only the open lesson shows its topic stops   // units (L.unit): only the open unit shows its stops; tap a unit bar to open or close it
    root.innerHTML=`<div class="fl-map"><div class="fl-mhead"><b>${T.mapT}</b><span>${T.lessons(nd,LS.length)}</span></div>
     <div class="fl-bar"><i style="width:${Math.round(100*nd/LS.length)}%"></i></div>
     <div class="fl-st start ${F.pre?'ok':''}"><button class="fl-node" id="flGuess" style="--c:#a855f7;--l:#f3e8ff">🔮</button><div class="fl-lab"><b>${T.guessT.replace(/^\S+\s/,'')}</b><small>${F.pre?'✅':''}</small></div></div>
     ${LS.map((L,i)=>{const st=isDone(i)?'ok':open(i)?(i===cur?'cur':'open'):'lock';
       const uHead=L.unit&&(i===0||LS[i-1].unit!==L.unit),uOn=L.unit===OU,uL=LS.filter(x=>x.unit===L.unit),uD=LS.filter((x,k)=>x.unit===L.unit&&isDone(k)).length;
       const gHead=L.grp&&(i===0||LS[i-1].grp!==L.grp),gOn=!cfg.grpFold||L.grp===OG,gL=LS.filter(x=>x.grp===L.grp),gD=LS.filter((x,k)=>x.grp===L.grp&&isDone(k)).length;
       const body=(gHead?(cfg.grpFold?`<button class="fl-grp fl-gbtn${gOn?' on':''}" data-g="${L.grp}" style="--c:${L.c}" aria-expanded="${gOn}"><span>${L.grp}</span><small>${gL.every(x=>x.locked)?'🔒 ':gD+' / '+gL.length+' '}${gOn?'▾':'▸'}</small></button>`:`<div class="fl-grp" style="--c:${L.c}">${L.grp}</div>`):'')+(L.grp&&!gOn?'':`<div class="fl-path ${i%2?'r':'l'}"></div><div class="fl-st ${st} ${i%2?'r':'l'}"><button class="fl-node" data-i="${i}" style="--c:${L.c};--l:${L.l}" aria-label="${L.t}">
        <span class="fl-num">${L.num||i+1}</span>${st==='lock'?'🔒':L.e}${i===cur?'<span class="fl-owl">🦉</span>':''}</button>
        <div class="fl-lab"><b style="color:${L.d}">${L.t}</b><small>${L.sub||''}</small><span class="fl-stars">${L.href?'<em>'+(T.openPg||'↗ Open')+'</em>':isDone(i)?stars(i)||'✅':st==='cur'?'<em>'+T.start+'</em>':''}</span></div></div>`);
       return (uHead?`<button class="fl-unit${uOn?' on':''}" data-u="${L.unit}" style="--c:${L.d}" aria-expanded="${uOn}"><b>${L.unit}</b><span>${uL.every(x=>x.locked)?'🔒 ':uD+' / '+uL.length+' '}${uOn?'▾':'▸'}</span></button>`:'')+(L.unit&&!uOn?'':body);}).join('')}
     <div class="fl-path ${LS.length%2?'r':'l'}"></div><div class="fl-st end ${nd>=NOPEN()?'ok cur':''}"><button class="fl-node" id="flFinal" style="--c:#f59e0b;--l:#fef3c7" aria-label="${T.final}">🏆</button><div class="fl-lab"><b>${T.final}</b>${nd>=NOPEN()&&cfg.final?'<span class="fl-stars"><em>'+T.start+'</em></span>':''}</div></div></div>
     <div id="flMsg"></div>`;
    $('flGuess').onclick=guess;
    root.querySelectorAll('.fl-gbtn').forEach(b=>b.onclick=()=>{F.og=b.dataset.g===OG?'':b.dataset.g;save();map();});
    root.querySelectorAll('.fl-unit').forEach(b=>b.onclick=()=>{F.ou=b.dataset.u===OU?'':b.dataset.u;save();map();});
    $('flFinal').onclick=()=>{if(nd<NOPEN()){$('flMsg').innerHTML=`<div class="fb hint" style="text-align:center">${T.finalLock||T.locked} 🙂</div>`;return;}if(cfg.final)cfg.final();};
    root.querySelectorAll('.fl-node[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;
      if(LS[i].href){location.href=LS[i].href;return;}
      if(LS[i].locked){$('flMsg').innerHTML=LS[i].locked;return;}
      if(!open(i)){$('flMsg').innerHTML=`<div class="fb hint" style="text-align:center">${T.locked} 🙂</div>`;return;}
      lesson(i,0);top();});
    root.querySelectorAll('.fl-st').forEach(st=>{const n=st.querySelector('.fl-node'),lab=st.querySelector('.fl-lab');   // the whole station is tappable (label + Start), not only the circle
      if(n&&lab&&n.onclick){lab.style.cursor='pointer';lab.setAttribute('role','button');lab.tabIndex=0;lab.onclick=()=>n.onclick();lab.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();n.onclick();}};}});
    if(cfg.onMap)cfg.onMap(root);   // e.g. the parent report button (unit.js)
  }

  // ---------- 2b) the mind map (keeps the chapter's map, made clearer: numbers, order, status, progress) ----------
  function mind(){
    stopAud();const M=cfg.mind,nd=LS.filter((_,i)=>isDone(i)).length,cur=LS.findIndex((_,i)=>!isDone(i)&&open(i)&&!LS[i].href),CX=180,CY=212;
    const wrap=t=>{const w=t.split(' '),a=[];w.forEach(x=>{const l=a[a.length-1];if(l&&(l+' '+x).length<=14)a[a.length-1]=l+' '+x;else a.push(x);});return a.slice(0,2);};
    const st=i=>isDone(i)?'ok':open(i)?(i===cur?'cur':'open'):'lock';
    root.innerHTML=`<div class="fl-mind"><div class="fl-mhead"><b>${T.mapT}</b><span>${T.lessons(nd,LS.length)}</span></div>
     <div class="fl-bar"><i style="width:${Math.round(100*nd/LS.length)}%"></i></div>
     ${M.legend?`<div class="fl-leg"><span>${M.legend[0]}</span><span>${M.legend[1]}</span></div>`:''}
     <svg viewBox="0 0 360 440" role="img" aria-label="${T.mapT}">
      <defs><radialGradient id="flcg" cx="35%" cy="30%"><stop offset="0" stop-color="${M.center.c1}"/><stop offset="1" stop-color="${M.center.c2}"/></radialGradient></defs>
      ${LS.map((L,i)=>{const s=st(i),mx=(CX+L.x)/2+(L.x>CX?14:-14),my=(CY+L.y)/2;
        return `<path class="fl-ln ${s}" d="M${CX},${CY} Q${mx},${my} ${L.x},${L.y}" stroke="${s==='lock'?'#cbd5e1':L.c}"/>`;}).join('')}
      <path class="fl-ln ${F.pre?'ok':'cur'}" d="M${CX},${CY} L${CX},44" stroke="#a855f7"/><path class="fl-ln ${nd===LS.length?'ok':'lock'}" d="M${CX},${CY} L${CX},400" stroke="${nd===LS.length?'#f59e0b':'#cbd5e1'}"/>
      <g class="fl-ctr"><circle cx="${CX}" cy="${CY}" r="46" fill="url(#flcg)" stroke="#fff" stroke-width="4"/><text x="${CX}" y="${CY-8}" text-anchor="middle" font-size="24">${M.center.e}</text>
       <text x="${CX}" y="${CY+12}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#fff">${M.center.l1}</text><text x="${CX}" y="${CY+27}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#fff">${M.center.l2}</text></g>
      <g class="fl-mn ${F.pre?'ok':'cur'}" id="flGuess" tabindex="0" role="button" aria-label="${T.guessT}"><circle cx="${CX}" cy="32" r="26" fill="#f3e8ff" stroke="#a855f7" stroke-width="4"/><text x="${CX}" y="41" text-anchor="middle" font-size="24">${F.pre?'✅':'🔮'}</text></g>
      <g class="fl-mn ${nd===LS.length?'ok cur':'lock'}" id="flFinal" tabindex="0" role="button" aria-label="${T.final}"><circle cx="${CX}" cy="410" r="24" fill="#fef3c7" stroke="${nd===LS.length?'#f59e0b':'#cbd5e1'}" stroke-width="4"/><text x="${CX}" y="419" text-anchor="middle" font-size="22">🏆</text></g>
      ${LS.map((L,i)=>{const s=st(i),tl=wrap(L.t),bx=L.x-64,by=L.y-40;
        const bxc=L.x>CX?bx+112:bx+16,badge=`<circle cx="${bxc}" cy="${by+16}" r="12" fill="${s==='lock'?'#94a3b8':L.c}" stroke="#fff" stroke-width="2.5"/><text x="${bxc}" y="${by+21}" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">${ar(i+1)}</text>`;
        const sub=s==='ok'?(stars(i)||'✅'):s==='cur'?T.start:s==='lock'?'🔒':'';
        return `<g class="fl-mn ${s}" data-i="${i}" tabindex="0" role="button" aria-label="${ar(i+1)}) ${L.t}">
         <rect x="${bx}" y="${by}" width="128" height="80" rx="18" fill="${s==='lock'?'#f1f5f9':L.l}" stroke="${s==='lock'?'#cbd5e1':L.c}" stroke-width="${s==='cur'?7:4}"/>
         <text x="${L.x}" y="${by+25}" text-anchor="middle" font-size="21">${L.e}</text>
         ${tl.map((t,k)=>`<text x="${L.x}" y="${by+44+k*15}" text-anchor="middle" font-size="13.5" font-weight="800" fill="${s==='lock'?'#64748b':L.d}">${t}</text>`).join('')}
         <text x="${L.x}" y="${by+(tl.length>1?76:62)}" text-anchor="middle" font-size="${s==='cur'?11.5:11}" font-weight="800" fill="${s==='cur'?'#16a34a':'#475569'}">${sub}</text>${badge}</g>`;}).join('')}
     </svg>
     ${cur>=0?`<div class="fl-next"><button class="big g" id="flGo">${(F.reach&&F.reach[cur]?T.cont:(T.go||T.start))} ${ar(cur+1)}) ${LS[cur].t}</button></div>`:''}</div><div id="flMsg"></div>`;
    const tap=(g,f)=>{g.onclick=f;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f();}};};
    tap($('flGuess'),guess);
    tap($('flFinal'),()=>{if(nd<NOPEN()){$('flMsg').innerHTML=`<div class="fb hint" style="text-align:center">${T.finalLock||T.locked} 🙂</div>`;return;}if(cfg.final)cfg.final();});
    if($('flGo'))$('flGo').onclick=()=>{lesson(cur,0);top();};
    root.querySelectorAll('.fl-mn[data-i]').forEach(g=>tap(g,()=>{const i=+g.dataset.i;
      if(LS[i].href){location.href=LS[i].href;return;}
      if(LS[i].locked){$('flMsg').innerHTML=LS[i].locked;return;}
      if(!open(i)){$('flMsg').innerHTML=`<div class="fb hint" style="text-align:center">${T.locked} 🙂</div>`;return;}
      lesson(i,0);top();}));
  }

  // ---------- 3) one lesson ----------
  let LI=0,STEP=0;
  function lesson(i,step,banner){
    stopAud();showHead(false);LI=i;STEP=step;F.at=[i,step];save();const L=LS[i];
    const reach=isDone(i)?LAST:Math.max(step,(F.reach&&F.reach[i])||0);F.reach=F.reach||{};F.reach[i]=reach;save();
    root.innerHTML=(banner?`<div class="fl-banner">${banner}</div>`:'')+`<div class="fl-lhead" style="--c:${L.c};--l:${L.l}"><button class="fl-back" id="flBack">${T.back}</button><b>${L.e} ${L.num||(U.lang=='ar'?ar(i+1):i+1)}) ${L.t}</b></div>
      <div class="fl-steps">${T.steps.map((s,k)=>`<button data-k="${k}" class="${k===step?'on':k<reach||isDone(i)?'ok':''}" ${k<=reach?'':'disabled'}>${k<reach||isDone(i)?'✅ ':''}${s}</button>`).join('')}</div>
      <div id="flBody" class="fl-card" style="border-color:${L.c}"></div>`;
    $('flBack').onclick=()=>{map();top();};
    root.querySelectorAll('.fl-steps button').forEach(b=>b.onclick=()=>{if(!b.disabled)lesson(i,+b.dataset.k);});
    ({explain,hear,recall,boxes,quiz})[STEPS[step]](L);
  }
  const go=k=>{lesson(LI,k);top();};
  const nextOf=f=>STEPS.indexOf(f)+1;   // step after this one

  // 3a) explanation: Ollie's voice lights up the written explanation itself (no extra text). The card being explained glows
  //     and its words light up when they are said. Timings are REAL (align_flow.py: whisper word timestamps):
  //     FLT[key]={s:[[card (-1 = story),t0,t1]...], w:[[script word,t,seg]...]}. L.say={key}.
  function explain(L){
    const TM=(typeof FLT!=='undefined'&&FLT[L.say.key]&&FLT[L.say.key].s)?FLT[L.say.key]:{s:[],w:[]};
    const nz=flNz;
    const STOP=new Set((cfg.stop||[]).map(flNz).concat(['the','a','an','and','or','to','of','that','means','mean','say','with','for','this','it','is','are','now','here','use','your','you','in','on','then','also','one','thing','things','words','word','lets','let','so','if','be','at','we','its','his','her','my','sign']));
    $('flBody').innerHTML=`<div class="fl-say-bar"><span class="fl-hint">${T.follow}</span><span><button class="play" id="flPlay">${T.listen}</button> <button class="play" id="flRe">${T.replay}</button></span></div>`
     +(L.story?`<div class="story fl-part" data-p="-1">🎬 ${L.story}</div>`:'')
     +(L.cards||[]).map((c,i)=>`<div class="leaf fl-part" data-p="${i}" style="--bc:${L.c}"><span class="ic">${c[0]}</span><span class="tx">${c[1]}</span></div>`).join('')
     +`${L.tip?`<div class="tip${TM.s.some(x=>x[0]==='t')?' fl-part" data-p="t':''}">💡 ${L.tip}</div>`:''}<div class="fl-next"><button class="big g" id="flNext">${T.next}</button></div>`;
    const parts={};
    $('flBody').querySelectorAll('.fl-part').forEach(el=>{parts[el.dataset.p]=el;const units=[];
      el.querySelectorAll('.w').forEach(c=>{c.classList.add('fl-k');c._t=c.textContent.split(/\s+/).map(nz).filter(Boolean).slice(-1);});   // coloured word chips = one unit (match the noun)
      const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[];while(tw.nextNode())if(!tw.currentNode.parentNode.closest('.w,svg'))nodes.push(tw.currentNode);
      nodes.forEach(n=>{if(!n.textContent.trim())return;const f=document.createDocumentFragment();
        n.textContent.split(/(\s+|·|\/|←)/).forEach(t=>{if(!t)return;if(!nz(t)){f.appendChild(document.createTextNode(t));return;}const sp=document.createElement('span');sp.className='fl-k';sp.textContent=t;sp._t=[nz(t)];f.appendChild(sp);});
        n.parentNode.replaceChild(f,n);});
      // a word split by markup (spiel<b>e</b>) is one unit: merge pieces with nothing between them
      const ks=[...el.querySelectorAll('.fl-k')],U=[];
      ks.forEach((k,i)=>{const prev=U[U.length-1];let glued=false;
        if(prev&&!k.classList.contains('w')&&!prev.el.classList.contains('w')){const r=document.createRange();r.setStartAfter(ks[i-1]);r.setEndBefore(k);glued=r.toString()==='';}
        if(glued){prev.g.push(k);prev._t=[nz(prev.g.map(x=>x.textContent).join(''))];}else U.push({el:k,g:[k],_t:k._t});});
      el._k=U;el._bd=[...el.querySelectorAll('.bd')];});
    // L.play (opt-in): an explorable drawing (drag / tap, no right or wrong) placed after the last explanation card; added after the read-along split so its text is untouched
    if(L.play){const d=document.createElement('div');d.className='fl-play';const ls=$('flBody').querySelectorAll('.leaf');(ls[ls.length-1]||$('flBody').querySelector('.fl-next')).after(d);L.play(d);}
    // which written word lights up when: script words of a segment, in order, matched to the words of that card
    const lights=[];
    TM.s.forEach(([p,t0],si)=>{const el=parts[p];if(!el)return;
      const sw=TM.w.filter(x=>x[2]===si).map(([wd,t])=>[nz(wd),t]).filter(x=>x[0]&&!STOP.has(x[0])),U=el._k,n=sw.length,m=U.length;
      const eq=(a,u)=>u._t.some(t=>flEq(a,t));
      const D=Array.from({length:n+1},()=>new Array(m+1).fill(0));   // longest common subsequence: script words ↔ written words
      for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)D[i][j]=eq(sw[i][0],U[j])?D[i+1][j+1]+1:Math.max(D[i+1][j],D[i][j+1]);
      const used=new Set(),miss=[];let i=0,j=0;
      while(i<n&&j<m){if(eq(sw[i][0],U[j])){lights.push([sw[i][1],U[j]]);used.add(j);i++;j++;}else if(D[i+1][j]>=D[i][j+1]){miss.push(i);i++;}else j++;}
      for(;i<n;i++)miss.push(i);
      miss.forEach(k=>{const j2=U.findIndex((u,ix)=>!used.has(ix)&&eq(sw[k][0],u));if(j2>=0){used.add(j2);lights.push([sw[k][1],U[j2]]);}});   // said in another order
    });
    let curP=null,curK=null;
    const cls=(u,c,on)=>u.g.forEach(x=>x.classList.toggle(c,on));
    function reset(){board(1e9);curP=null;curK=null;Object.values(parts).forEach(el=>{el.classList.remove('live');el._k.forEach(u=>{cls(u,'lit',false);cls(u,'now',false);});});}
    function show(now){
      const sg=TM.s.find(x=>now>=x[1]&&now<x[2]),el=sg?parts[sg[0]]:null;
      if(el!==curP){if(curP)curP.classList.remove('live');curP=el;
        if(el){el.classList.add('live');const r=el.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-20)el.scrollIntoView({behavior:'smooth',block:'center'});}}
      board(now);
      let k=null,kt=-1;lights.forEach(([t,u])=>{const on=t<=now+.05;cls(u,'lit',on);if(on&&t>=kt){k=u;kt=t;}});
      if(k!==curK){if(curK)cls(curK,'now',false);curK=k;if(k&&el&&el.contains(k.el))cls(k,'now',true);}
    }
    // whiteboard (opt-in): svg elements with class "bd" data-a/data-b (fractions 0..1 of this card's narration segment) are drawn by a pen while the card is spoken
    function board(now){Object.entries(parts).forEach(([p,el])=>{const bs=el._bd;if(!bs||!bs.length)return;const sg=TM.s.find(x=>String(x[0])===p);if(!sg)return;
      const f=now<sg[1]?0:now>=sg[2]?1:(now-sg[1])/(sg[2]-sg[1]);let pen=null;
      bs.forEach(b=>{const a=+b.dataset.a,e=+b.dataset.b,pr=Math.max(0,Math.min(1,(f-a)/((e-a)||1e-6)));
        if(b.tagName==='path'){b.style.strokeDashoffset=1-pr;if(pr>0&&pr<1){const L=b.getTotalLength(),pt=b.getPointAtLength(L*pr);pen=pt;}}
        else{b.style.opacity=pr>0?1:0;if(b.classList.contains('bdt')){b.style.clipPath='inset(-4px '+((1-pr)*100)+'% -4px 0)';if(pr>0&&pr<1){const bb=b.getBBox();pen={x:bb.x+bb.width*pr,y:bb.y+bb.height*.8};}}}});
      const pe=el.querySelector('.bdpen');if(pe){if(pen){pe.setAttribute('x',pen.x);pe.setAttribute('y',pen.y);pe.style.opacity=1;}else pe.style.opacity=0;}});}
    function tick(){if(!aud)return;show(aud.currentTime);raf=requestAnimationFrame(tick);}
    const btn=()=>$('flPlay');
    function play(at){
      if(!AUDIO[L.say.key]){btn().disabled=true;return;}
      if(!aud){aud=new Audio(flSrc(AUDIO[L.say.key]));aud.onended=()=>{cancelAnimationFrame(raf);board(1e9);if(curP)curP.classList.remove('live');if(curK)cls(curK,'now',false);curP=curK=null;if(btn()){btn().textContent=T.listen;btn().classList.remove('on');}aud=null;};}
      if(at!=null){const seek=()=>{aud.currentTime=at;};aud.readyState>0?seek():aud.addEventListener('loadedmetadata',seek,{once:true});}
      aud.play().catch(()=>{cancelAnimationFrame(raf);board(1e9);if(btn()){btn().textContent=T.listen;btn().classList.remove('on');}});btn().textContent=T.pause;btn().classList.add('on');cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);
    }
    btn().onclick=()=>{if(aud&&!aud.paused){aud.pause();cancelAnimationFrame(raf);btn().textContent=T.listen;btn().classList.remove('on');}else play();};
    $('flRe').onclick=()=>{stopAud();reset();play();};
    Object.entries(parts).forEach(([p,el])=>el.onclick=()=>{const sg=TM.s.find(x=>String(x[0])===p);if(!sg)return;   // tap a card: Ollie explains that card
      stopAud();reset();play(sg[1]);});
    window.__fx={TM,lights:()=>lights.slice().sort((a,b)=>a[0]-b[0]).map(([t,u])=>[t,u.g.map(x=>x.textContent).join(''),u.el.closest('.fl-part').dataset.p]),show};   // test hook
    $('flNext').onclick=()=>go(nextOf('explain'));
    play();
  }

  // 3b) listening: only this lesson's phrases
  function hear(L){
    const box=$('flBody'),items=(L.hear||[]).filter(h=>AUDIO[h[1]]);
    if(!items.length){box.innerHTML=`<div class="fb hint">🔇</div><div class="fl-next"><button class="big g" id="flNext">${T.next}</button></div>`;$('flNext').onclick=()=>go(nextOf('hear'));return;}
    const R=Math.min(5,items.length);let i=0,ok=0,order=shuffle(items).slice(0,R);
    function draw(){
      if(i>=R){box.innerHTML=`<div class="done" style="text-align:center;font-size:20px">${T.hearDone(ok,R)}</div><div class="fl-next"><button class="big gr" id="flAgain">${T.again}</button> <button class="big g" id="flNext">${T.next}</button></div>`;
        $('flAgain').onclick=()=>{i=0;ok=0;order=shuffle(items).slice(0,R);draw();};$('flNext').onclick=()=>go(nextOf('hear'));return;}
      const it=order[i];window.__fh=it;const opts=shuffle([it[0]].concat(shuffle(items.map(x=>x[0]).filter(x=>x!==it[0])).slice(0,3)));
      box.innerHTML=`<p style="margin:2px 0">${T.hearP}</p><div class="prog">${T.hearN(i+1,R)}</div><div class="row" style="justify-content:center"><button class="big g fl-ear" id="flEar">🔊</button></div><div class="opts">${opts.map(o=>`<button>${o}</button>`).join('')}</div><div class="fb"></div>`;
      const play=()=>{stopAud();aud=new Audio(AUDIO[it[1]]);aud.play().catch(()=>{});};$('flEar').onclick=play;play();let done=false;
      box.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{if(done)return;done=true;const r=b.textContent===it[0];if(r){ok++;onCorrect();}else if(typeof onWrong==='function')onWrong();
        b.classList.add(r?'right':'wrong');box.querySelectorAll('.opts button').forEach(x=>{if(x.textContent===it[0])x.classList.add('right');});
        const f=box.querySelector('.fb');f.className='fb '+(r?'good':'bad');f.innerHTML=(r?T.right+' ':'🤔 <b>'+it[0]+'</b> ')+`<button class="big g" style="margin-top:6px">${T.next}</button>`;
        f.querySelector('button').onclick=()=>{i++;draw();};});
    }
    draw();
  }

  // 3b') recall = flashcards: the lesson's chain, then a deck of its cards one at a time. Front = the term (card starts with <b>term</b>)
  //   or the card with its bold words blanked (cloze); L.flash=[[frontHtml,backHtml,icon?],...] replaces the cards as the deck; tap flips to the full card. «I knew it» removes it, «Again» puts it back at the end.
  function fcFront(t){const m=t.match(/^\s*<b>(.*?)<\/b>/);
    if(m)return `<div class="fl-fct">${m[1].replace(/[:：]\s*$/,'')}</div><div class="fl-fcq">${T.fcWhat}</div>`;
    if(/<b>/.test(t))return `<div class="fl-fcz">${t.replace(/<b>.*?<\/b>/g,'<u class="fl-gap">؟؟؟</u>')}</div><div class="fl-fcq">${T.fcGap}</div>`;
    const w=t.replace(/<[^>]+>/g,'').split(/\s+/);return `<div class="fl-fcz">${w.slice(0,6).join(' ')} …</div><div class="fl-fcq">${T.fcRest}</div>`;}
  function recall(L){
    const C=L.flash?L.flash.map(f=>({ic:f[2]||'',f:`<div class="fl-fct">${f[0]}</div>`,b:f[1]})):(L.cards||[]).map(c=>({ic:c[0],f:fcFront(c[1]),b:c[1]}));let deck=C.map((_,i)=>i),known=0,first=0;
    $('flBody').innerHTML=`<p style="margin:2px 0;font-weight:700">${T.recallP}</p>`
     +(L.chain?`<div class="chain fl-chain"><b>${T.chainT}</b><div>${L.chain.map((c,k)=>(k?`<i>${U.dir=='rtl'?'◀':'▶'}</i>`:'')+`<div>${c[0]}<small>${c[1]}</small></div>`).join('')}</div></div>`:'')
     +`<div id="flFc"></div>`
     +(L.compare?`<div class="fl-cmp"><b>${T.cmpT||'⚖️'}</b>${L.compare}</div>`:'')
     +`<div class="fl-next"><button class="big g" id="flNext">${T.next}</button></div>`;
    const box=$('flFc');
    function draw(){
      if(!deck.length){box.innerHTML=`<div class="fl-fcdone">${T.fcDone(first,C.length)}</div><div class="fl-next"><button class="big gr" id="flFcRe">${T.again}</button></div>`;
        $('flFcRe').onclick=()=>{deck=C.map((_,i)=>i);known=0;first=0;seen.clear();shown.clear();note='';draw();};return;}
      const i=deck[0],c=C[i],rep=seen.has(i);shown.add(i);   // the counter counts different cards; a card sent back with "Again" is marked as a repeat
      box.innerHTML=`<div class="fl-fcn">${rep?T.fcRep:T.fcN(shown.size,C.length)}</div>${note?`<div class="fl-fcnote">${note}</div>`:''}
       <div class="fl-fc fl-in" style="--bc:${L.c}" tabindex="0" role="button" aria-label="${T.fcTap}"><div class="fl-fcin">
        <div class="fl-face fl-ff"><span class="ic">${c.ic}</span>${c.f}<small>${T.fcTap}</small></div>
        <div class="fl-face fl-fb"><span class="ic">${c.ic}</span><div class="tx">${c.b}</div></div></div></div>
       <div class="fl-fcbtn" style="visibility:hidden"><button class="big gr" id="flFcNo">${T.fcAgainB}</button> <button class="big g" id="flFcOk">${T.fcKnow}</button></div>`;
      const fc=box.querySelector('.fl-fc'),flip=()=>{fc.classList.toggle('flip');box.querySelector('.fl-fcbtn').style.visibility='visible';};
      fc.onclick=flip;fc.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip();}};
      note='';
      $('flFcOk').onclick=()=>{if(!seen.has(i))first++;deck.shift();known++;draw();};
      $('flFcNo').onclick=()=>{seen.add(i);deck.push(deck.shift());note=deck.length>1?T.fcLater:'';draw();};
    }
    const seen=new Set(),shown=new Set();let note='';draw();
    $('flNext').onclick=()=>go(nextOf('recall'));
  }

  // 3c) boxes: sort this lesson's cards
  function boxes(L){
    if(!L.sort){go(nextOf('boxes'));return;}
    $('flBody').innerHTML=`<p style="margin:2px 0">${T.sortP}</p><div id="flSort"></div><div class="fl-next"><button class="big g" id="flNext">${T.next}</button></div>`;
    sortLab('flSort',L.sort,{left:T.left,now:T.now,first:T.first,done:T.sortDone});
    if(L.extra){const d=document.createElement('div');$('flSort').after(d);L.extra(d);}
    $('flNext').onclick=()=>go(nextOf('boxes'));
  }

  // 3d) questions Easy → Medium → Hard (every wrong answer loses a heart: Osama 2026-12-19; first-try answers give stars)
  function quiz(L){
    let lv=(F.lv&&F.lv[LI])||0;
    function level(){
      F.lv=F.lv||{};F.lv[LI]=lv;save();
      const gens=L.q['EHX'[lv]],nOpt=lv?4:3,qs=[],seen=new Set();
      for(let t=0;qs.length<NQ&&t<80;t++){const q=pick(gens)(nOpt);if(!seen.has(q.q+q.ans)){seen.add(q.q+q.ans);qs.push(q);}}
      let i=0,first=0;
      function draw(){
        const box=$('flBody');if(!box)return;
        if(i>=qs.length){const s=first;F.score=F.score||{};F.score[LI+'_'+lv]=s;F.lvd=F.lvd||{};F.lvd[LI+'_'+lv]=1;F.qn=F.qn||{};F.qn[LI+'_'+lv]=qs.length;save();if(cfg.onProg)cfg.onProg();
          (cfg.stk||[]).forEach(([ids,key,l])=>{if(l===lv&&ids.every(k=>F.lvd[k+'_'+l]))award(key);});   // section stickers: level done in every lesson of the group
          box.innerHTML=`<div class="fl-lv">${T.lv[lv]}</div><div class="done" style="text-align:center;font-size:20px">${s>=qs.length-1?'🌟':'👍'} ${T.lvDone(s,qs.length)}</div>
           <div class="fl-next">${lv<2?`<button class="big g" id="flNext">${T.nextLv}</button>`:''}</div>`;
          if(lv<2)$('flNext').onclick=()=>{lv++;level();top();};else finish();return;}
        const q=qs[i];window.__fq=q;let tries=0,hi=0,done=false;
        box.innerHTML=`<div class="fl-lvbar">${T.lv.map((x,k)=>`<span class="${k===lv?'on':k<lv?'ok':''}">${x}</span>`).join('')}</div>
          <div class="fl-dots">${qs.map((_,k)=>`<i class="${k<i?'d':k===i?'c':''}"></i>`).join('')}</div><div class="prog">${T.q(i+1,qs.length)}</div>
          <div class="qtext">${q.q}</div><div class="opts">${q.opts.map(o=>`<button>${o}</button>`).join('')}</div><div class="fb"></div>
          ${lv>0?`<div class="fl-skip"><button class="big gr" id="flSkip">${LI<LS.length-1?T.skip:T.skipLast}</button></div>`:''}`;
        if(lv>0)$('flSkip').onclick=()=>finish();
        box.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{if(done||b.classList.contains('wrong'))return;const f=box.querySelector('.fb');
          if(b.innerHTML===q.ans){done=true;b.classList.add('right');if(!tries){first++;onCorrect();}
            f.className='fb good';f.innerHTML=T.right+`<div style="margin-top:8px"><button class="big g">${T.next}</button></div>`;f.querySelector('button').onclick=()=>{i++;draw();};}
          else{tries++;if(typeof onWrong==='function'){onWrong();save();hud();}else{S.streak=0;save();hud();}b.classList.add('wrong');f.className='fb bad';
            f.innerHTML=T.tryIt+'<br><span style="color:#7c3aed">💡 '+(q.trap[b.innerHTML]||q.hints[Math.min(hi++,q.hints.length-1)]||'')+'</span>';}});
      }
      draw();
    }
    level();
  }

  // ---------- lesson done → straight into the next lesson ----------
  function finish(){
    const i=LI,sc=F.score||{},tot=[0,1,2].reduce((a,l)=>a+(sc[i+'_'+l]||0),0);
    F.done[i]=true;F.stars[i]=Math.max(F.stars[i]||0,tot>=13?3:tot>=8?2:1);F.lv[i]=0;F.reach[i]=LAST;save();if(cfg.onProg)cfg.onProg();   // cfg.onProg: progress sync / parent report (unit.js)
    labDone('L'+i);if(typeof confetti==='function')confetti();
    const n=i+1;
    if(n<LS.length&&!LS[n].locked){lesson(n,0,`${T.lDone(LS[i].t)}<br>${T.nextL(LS[n].e+' '+LS[n].t)}`);top();return;}
    F.at=null;save();stopAud();root.innerHTML=`<div class="fl-card" style="text-align:center"><h2>${n<LS.length?T.lDone(LS[i].t):T.allDone}</h2><p>${n<LS.length?LS[n].locked:T.allP}</p>${(n>=LS.length||LS[n].locked)&&cfg.final?`<button class="big o" id="flFin">${T.final}</button> `:''}<button class="big g" id="flMap">${T.back}</button></div>`;
    if($('flFin'))$('flFin').onclick=()=>cfg.final();
    $('flMap').onclick=()=>{map();top();};
  }

  // cfg.stickyNav (single-page courses, unit.js): a 🏠 Home pill in the header (no course hub: it goes to the map), header + lesson bar stay on screen, a clearer Map button
  if(cfg.stickyNav){document.documentElement.classList.add('fl-sticky');
    const hd=document.querySelector('header .hud');
    if(hd&&!$('homeBtn')){const a=document.createElement('a');a.id='homeBtn';a.className='pill';a.href='#';a.dataset.single='1';a.textContent=U.dir=='rtl'?'🏠 الرئيسية':'🏠 Home';hd.appendChild(a);}
    const hdr=document.querySelector('header'),setH=()=>document.documentElement.style.setProperty('--flHdr',(hdr?hdr.offsetHeight:0)+'px');setH();addEventListener('resize',setH);if(hdr&&window.ResizeObserver)new ResizeObserver(setH).observe(hdr);}
  // header 🏠 Home: inside a lesson step, the sticker book or the challenge it goes back to this lesson's map first;
  // only from the map itself does it leave for the course page (index.html); from the opening guess it opens the map
  document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('#homeBtn');if(!a)return;
    const sec=$(cfg.root).closest('section'),onMap=(!sec||sec.classList.contains('on'))&&root.querySelector('.fl-map,.fl-mind');   // from the guess too, Home opens the map (Osama, Dec 19)
    if(onMap){if(a.dataset.single){e.preventDefault();window.scrollTo({top:0,behavior:'smooth'});}return;}e.preventDefault();if(sec&&typeof showSec==='function')showSec(sec.id);map();top();},true);
  window.__flow={guess,map,lesson,finish,F,LS};   // test hook
  // a reload (page refreshed, app reopened, preview updated) goes back to the lesson step the student was on, not to the map
  const at=F.at;
  if(!F.pre)guess();else if(at&&LS[at[0]]&&!LS[at[0]].locked&&open(at[0])&&at[1]>=0&&at[1]<STEPS.length)lesson(at[0],at[1]);else map();
}
const FLOW_CSS=`
.fl-card{background:#fff;border:3px solid #fbcfe8;border-radius:22px;padding:12px;margin:10px 0}
.fl-map{background:linear-gradient(180deg,#ecfeff,#fef3c7 60%,#fde68a);border:3px solid #fcd34d;border-radius:26px;padding:12px 10px 16px;margin:10px 0;position:relative;overflow:hidden}
.fl-mhead{display:flex;justify-content:space-between;align-items:center;font-size:18px;color:#92400e;flex-wrap:wrap;gap:6px}.fl-mhead span{font-weight:800;font-size:14px;background:#fff;border-radius:999px;padding:3px 10px}
.fl-bar{height:12px;background:#fff;border-radius:999px;margin:8px 0 6px;border:2px solid #fcd34d;overflow:hidden}.fl-bar i{display:block;height:100%;background:linear-gradient(90deg,#22c55e,#16a34a);border-radius:999px;transition:width .6s}
.fl-unit{display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;min-height:52px;margin:12px 0 4px;padding:10px 16px;border-radius:16px;border:0;background:var(--c);color:#fff;font:inherit;font-size:17px;font-weight:800;text-align:start;cursor:pointer;box-shadow:0 3px 0 #0003}.fl-unit span{font-size:14px;white-space:nowrap}.fl-unit:not(.on){filter:saturate(.55)}
.fl-gbtn{text-align:start!important;display:flex;justify-content:space-between;align-items:center;gap:8px;width:calc(100% - 16px)!important;min-height:48px;font:inherit;font-weight:800;cursor:pointer;color:#1e293b}.fl-gbtn small{font-size:13px;white-space:nowrap}#flow .fl-gbtn{color:#1e293b;background:#fff}#flow .fl-gbtn.on{border-width:3px;box-shadow:0 3px 0 var(--c)}html.dk #flow .fl-gbtn{color:#e2e8f0;background:#1e293b}
.fl-grp{margin:14px auto 2px;width:fit-content;max-width:100%;text-align:center;font-weight:800;font-size:15px;padding:6px 14px;border-radius:999px;background:#fff;color:#1e293b;border:2px solid var(--c)}html.dk .fl-grp{background:#1e293b;color:#e2e8f0}
.fl-st{display:flex;align-items:center;gap:12px;position:relative;z-index:1}.fl-st.r{flex-direction:row-reverse;text-align:right}.fl-st.start,.fl-st.end{justify-content:center}
.fl-node{width:86px;height:86px;flex:none;border-radius:50%;border:5px solid var(--c);background:radial-gradient(circle at 35% 30%,#fff,var(--l));font-size:40px;display:flex;align-items:center;justify-content:center;position:relative;cursor:pointer;box-shadow:0 6px 0 var(--c);padding:0}
.fl-st.start .fl-node,.fl-st.end .fl-node{width:64px;height:64px;font-size:30px}
.fl-st.cur .fl-node{animation:flb 1.6s ease-in-out infinite}@keyframes flb{50%{transform:translateY(-6px) scale(1.05)}}
.fl-st.lock .fl-node{filter:grayscale(1);opacity:.55;box-shadow:0 6px 0 #94a3b8;border-color:#94a3b8}
.fl-st.ok .fl-node:after{content:'✅';position:absolute;right:-6px;bottom:-4px;font-size:22px}
.fl-num{position:absolute;top:-8px;left:-8px;width:30px;height:30px;border-radius:50%;background:var(--c);background:color-mix(in srgb,var(--c) 62%,#000);color:#fff;font-size:16px;font-weight:800;display:flex;align-items:center;justify-content:center;border:3px solid #fff}
.fl-owl{position:absolute;top:-30px;right:-18px;font-size:30px;animation:flb 1.2s ease-in-out infinite}
.fl-lab{display:flex;flex-direction:column;background:#ffffffd9;border-radius:16px;padding:6px 12px;min-width:0;flex:1;max-width:220px}.fl-lab b{font-size:18px}.fl-lab small{font-size:13px;color:#475569;font-weight:600}
.fl-stars{font-size:16px}.fl-stars em{font-style:normal;font-weight:800;color:#fff;background:#16a34a;border-radius:999px;padding:2px 10px;display:inline-block;margin-top:3px}
.fl-path{height:44px;margin:0 auto;width:55%;border-top:none;position:relative}
.fl-path.l{border-right:5px dashed #f59e0b;border-bottom:5px dashed #f59e0b;border-radius:0 0 40px 0;width:40%;margin-left:12%}
.fl-path.r{border-left:5px dashed #f59e0b;border-bottom:5px dashed #f59e0b;border-radius:0 0 0 40px;width:40%;margin-left:48%}
.fl-lhead{display:flex;align-items:center;gap:10px;background:var(--l);border:3px solid var(--c);border-radius:18px;padding:8px 10px;margin-top:8px;font-size:19px}
.fl-back{border:3px solid var(--c);background:#fff;border-radius:12px;padding:5px 10px;font:inherit;font-weight:800;font-size:14px;cursor:pointer}
.fl-steps{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin:8px 0}.fl-steps button{border:3px solid #e5e7eb;background:#fff;border-radius:12px;padding:6px 2px;font:inherit;font-weight:800;font-size:13px;cursor:pointer;min-height:44px}
.fl-steps button.on{border-color:#f59e0b;background:#fef3c7;color:#92400e}.fl-steps button.ok{border-color:#86efac;background:#f0fdf4}.fl-steps button:disabled{opacity:.45;cursor:default}

.fl-say-bar{display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin:0 0 6px;position:sticky;top:0;z-index:3;background:#fff;padding:4px 0}
.fl-part{transition:transform .25s,box-shadow .25s,background .25s;cursor:pointer;border-radius:12px}
.fl-part.live{transform:scale(1.02);box-shadow:0 0 0 4px #fde047,0 6px 16px #0002;background:#fffbeb}
.fl-k{border-radius:6px;transition:background .15s,box-shadow .15s,transform .15s}.fl-k:not(.w).lit{background:#fef9c3}.fl-k:not(.w).now{background:#fde047;box-shadow:0 0 0 2px #fde047}
.w.fl-k.lit{box-shadow:0 0 0 3px #fef08a}.w.fl-k.now{box-shadow:0 0 0 4px #facc15;transform:scale(1.12)}
.fl-say{font-size:21px;line-height:1.9;background:#fffbeb;border:3px dashed #fcd34d;border-radius:16px;padding:10px 12px;max-height:300px;overflow:auto;position:relative}
.fl-say span{border-radius:8px;padding:1px 2px;transition:background .12s,color .12s;cursor:pointer}.fl-say span.said{color:#64748b}
.fl-say span.now{background:#fde047;color:#111;box-shadow:0 0 0 3px #fde047;font-weight:800}
.fl-hint{font-weight:700;color:#7c3aed;font-size:14px}
.fl-next{text-align:center;margin-top:12px}.fl-skip{text-align:center;margin-top:14px}
.fl-banner{background:linear-gradient(135deg,#22c55e,#16a34a);color:#fff;font-weight:800;font-size:18px;text-align:center;border-radius:18px;padding:10px;margin-top:8px;animation:flb 1.4s ease-in-out 2}
.fl-lvbar{display:flex;gap:5px;justify-content:center;margin-bottom:6px}.fl-lvbar span{border:2px solid #e5e7eb;border-radius:999px;padding:3px 10px;font-weight:800;font-size:14px;background:#fff}
.fl-lvbar span.on{border-color:#f59e0b;background:#fef3c7}.fl-lvbar span.ok{border-color:#86efac;background:#f0fdf4}
.fl-lv{text-align:center;font-weight:800;font-size:18px}
.fl-dots{display:flex;gap:5px;justify-content:center;margin:4px 0}.fl-dots i{width:14px;height:14px;border-radius:50%;background:#e5e7eb;border:2px solid #c4b5fd}.fl-dots i.d{background:#22c55e;border-color:#15803d}.fl-dots i.c{border-color:#f59e0b;background:#fde68a}
.fl-ear{font-size:30px;min-width:90px}
.fl-cmp{margin-top:12px}.fl-cmp>b{display:block;color:#4338ca;margin-bottom:4px}
.fl-mind{background:linear-gradient(180deg,#fff7ed,#eef2ff);border:3px solid #c7d2fe;border-radius:24px;padding:10px 8px 14px;margin:10px 0}
.fl-mind .fl-mhead{color:#3730a3}.fl-mind .fl-bar{border-color:#c7d2fe}
.fl-leg{display:flex;justify-content:space-between;font-weight:800;font-size:14px;margin:2px 6px;color:#4338ca}
.fl-mind svg{width:100%;display:block;touch-action:manipulation}
.fl-ln{fill:none;stroke-width:5;stroke-linecap:round;opacity:.8}.fl-ln.lock{stroke-dasharray:3 8;opacity:.9}.fl-ln.cur{stroke-dasharray:8 7;animation:flw 1.2s linear infinite}@keyframes flw{to{stroke-dashoffset:-30}}
.fl-mn{cursor:pointer;outline:none}.fl-mn.lock{cursor:not-allowed}.fl-mn:focus-visible rect,.fl-mn:focus-visible circle{stroke-width:8}
.fl-mn.cur{animation:flp 1.6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes flp{50%{transform:scale(1.06)}}
.fl-ctr{transform-box:fill-box;transform-origin:center}
.leaf.hid .tx{filter:blur(7px);user-select:none}.fl-rc{cursor:pointer}
.fl-chain b{display:block;width:100%;text-align:center;font-size:14px;margin-bottom:4px}.fl-chain>div{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center}
.fl-fcn{text-align:center;font-weight:700;font-size:14px;color:#475569;margin:10px 0 4px}
.fl-fc{perspective:1000px;cursor:pointer;outline:none;margin:4px 0}
.fl-fcin{display:grid;transition:transform .5s;transform-style:preserve-3d}
.fl-fc.flip .fl-fcin{transform:rotateY(180deg)}
.fl-face{grid-area:1/1;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:#fff;border:2px solid var(--bc);border-radius:16px;padding:16px 14px;min-height:170px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;box-shadow:0 2px 8px #0001}
.fl-fb{transform:rotateY(180deg);text-align:start;align-items:stretch;font-size:16.5px;line-height:1.7}.fl-fb .ic{align-self:center}
.fl-face .ic{font-size:30px;line-height:1}.fl-fct{font-size:22px;font-weight:800}.fl-fcz{font-size:17px;line-height:1.8}.fl-fcq{font-weight:700;color:#64748b;font-size:15px}
.fl-face small{color:#64748b;font-weight:600;font-size:13px}
.fl-gap{text-decoration:none;background:#e0e7ff;color:#4338ca;border-radius:6px;padding:0 8px;font-weight:800}
.fl-fcnote{text-align:center;font-size:13.5px;font-weight:700;color:#b45309;margin:0 0 4px}.fl-fc.fl-in{animation:flIn .35s ease-out}@keyframes flIn{from{opacity:0;transform:translateX(24px)}to{opacity:1;transform:none}}.fl-fcbtn{text-align:center;margin-top:10px}.fl-fcdone{text-align:center;font-size:19px;font-weight:800;margin:14px 0 4px}
html.dk .fl-cmp>b{color:#a5b4fc}html.dk .fl-face small{color:#94a3b8}html.dk .fl-face{background:#111827;border-color:var(--bc);color:#e5e7eb}html.dk .fl-fcq,html.dk .fl-fcn{color:#94a3b8}html.dk .fl-gap{background:#312e81;color:#c7d2fe}
@media (prefers-reduced-motion:reduce){.fl-fcin{transition:none}.fl-fc.fl-in{animation:none}}
@media (prefers-reduced-motion:reduce){.fl-mn.cur,.fl-ln.cur,.fl-st.cur .fl-node,.fl-owl,.fl-banner{animation:none}}
`;

const FLOW_TEEN=`
html.fl-teen body{background:#f3f5f9;color:#1e293b;font-size:17px;line-height:1.7}
html.fl-teen header{background:#1c2541;box-shadow:none;border-radius:14px}
html.fl-teen h1{font-size:19px;font-weight:700}
html.fl-teen .pill{background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.25);font-weight:600;font-size:15px}
html.fl-teen .pill.pbtn{background:#fbbf24;color:#1c2541;box-shadow:none;border-color:#fbbf24}
html.fl-teen section{border-radius:14px;box-shadow:0 1px 3px rgba(15,23,42,.08);border:1px solid #e2e8f0}
html.fl-teen h2{color:#1c2541;font-size:21px}html.fl-teen h3{color:#1e3a8a;font-size:18px}
html.fl-teen .big{border-radius:10px;box-shadow:none;font-weight:700;font-size:16px;background:#1e3a8a}
html.fl-teen .big:active{transform:none;box-shadow:none;filter:brightness(.92)}
html.fl-teen .big.g{background:#0f766e;box-shadow:none}html.fl-teen .big.o{background:#b45309;box-shadow:none}html.fl-teen .big.gr{background:#64748b;box-shadow:none}
html.fl-teen .bubble{border-width:1px;border-radius:12px}
html.fl-teen .opts button,html.fl-teen .lv button{border-width:1px;border-radius:10px;font-weight:600}
html.fl-teen .qbox{border-radius:12px}
html.fl-teen .leaf{border-radius:8px;font-size:16px}
html.fl-teen .story{background:#1c2541;border-radius:10px}
html.fl-teen .fl-card{border:1px solid #e2e8f0;border-radius:14px}
html.fl-teen .fl-mind{background:#fff;border:1px solid #e2e8f0;border-radius:16px}
html.fl-teen .fl-mind .fl-mhead{color:#1c2541;font-size:17px}
html.fl-teen .fl-mhead span{background:#f1f5f9;font-weight:600}
html.fl-teen .fl-bar{height:8px;border:0;background:#e2e8f0}html.fl-teen .fl-bar i{background:#0f766e}
html.fl-teen .fl-leg{color:#475569;font-weight:600}
html.fl-teen .fl-mn rect{stroke-width:2.5px;rx:12px}html.fl-teen .fl-mn.cur rect{stroke-width:4px}
html:not(.dk).fl-teen .fl-mn:not(.lock) rect{fill:#fff}
html.fl-teen .fl-mn circle{stroke-width:2.5px}
html.fl-teen .fl-ln{stroke-width:3px;opacity:.65}
html.fl-teen .fl-mn.cur,html.fl-teen .fl-ln.cur,html.fl-teen .fl-banner,html.fl-teen .fl-st.cur .fl-node{animation:none}
html.fl-teen .fl-lhead{background:#fff;border:1px solid #e2e8f0;border-right:5px solid var(--c);border-radius:12px;font-size:17px}
html.fl-teen .fl-back{border:1px solid #cbd5e1;border-radius:8px;font-weight:600}
html.fl-teen .fl-steps button{border-width:1px;border-radius:8px;font-weight:600}
html.fl-teen .fl-steps button.on{border-color:#1e3a8a;background:#eff6ff;color:#1e3a8a}
html.fl-teen .fl-banner{background:#0f766e;border-radius:12px;font-size:16px}
html.fl-teen .fl-part.live{transform:none;box-shadow:0 0 0 2px #f59e0b}
html.fl-teen .fl-lvbar span{border-width:1px;font-weight:600}
html.fl-teen .fl-hint{color:#1e3a8a}
html.fl-teen .play{background:#1e3a8a;box-shadow:none;border-radius:10px;font-weight:600}html.fl-teen .play.on{background:#b45309;box-shadow:none}
html.dk.fl-teen body{background:#0b1220;color:#e5e7eb}
html.dk.fl-teen header{background:#0f172a;border:1px solid #1f2937}
html.dk.fl-teen section,html.dk.fl-teen .fl-mind,html.dk.fl-teen .fl-card{background:#111827;border-color:#1f2937}
html.dk.fl-teen .fl-lhead{background:#111827;border-color:#1f2937;border-right-color:var(--c)}
html.fl-sticky header{position:sticky;top:0;z-index:30}@media (max-width:560px){html.fl-sticky header{padding:8px 10px}html.fl-sticky header h1{font-size:16px}html.fl-sticky header .hud{gap:5px}html.fl-sticky header .pill{font-size:13px;padding:2px 9px}}html.fl-sticky #homeBtn{text-decoration:none;cursor:pointer}html.fl-sticky header h1{padding-inline-end:96px}html.fl-sticky #homeBtn[data-single]{position:absolute;top:6px;inset-inline-end:8px;min-height:44px;display:inline-flex;align-items:center;padding:0 14px}
html.fl-sticky .fl-lhead{position:sticky;top:calc(var(--flHdr,0px) + 4px);z-index:20;box-shadow:0 4px 10px rgba(0,0,0,.08)}
html.fl-sticky .fl-back{background:var(--c);color:#fff;border:0;border-radius:10px;min-height:44px;padding:8px 14px;font-size:15px;font-weight:800;white-space:nowrap}
html.dk.fl-teen h2,html.dk.fl-teen .fl-mind .fl-mhead{color:#e2e8f0}html.dk.fl-teen h3,html.dk.fl-teen .fl-hint{color:#93c5fd}
html.dk.fl-teen .fl-steps button.on{background:#1e3a8a;color:#fff;border-color:#3b82f6}
html.dk.fl-teen .fl-leg{color:#94a3b8}
html.dk.fl-teen .fl-mhead span{background:#1f2937;color:#e5e7eb}
`;
