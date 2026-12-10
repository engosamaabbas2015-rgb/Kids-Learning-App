// flow.js: one continuous lesson flow for the Learn tab (first used by the German Grade 4 course).
// Guess → journey map → per lesson: explain (narration with read-along highlight) → listen → boxes → questions Easy/Medium/Hard → next lesson.
// Medium and Hard have "Skip to the next lesson". Progress is saved in S.flow. Lessons call nothing else: lessonFlow(cfg) does it all.
// cfg={root:'id', pre:[[q,ans,[wrongs],reveal]], intro:'AUDIO key', lessons:[L...], txt:{...optional}}
// L={e,t,sub,c(colour),l(light),d(dark), say:{key:'b0',text:'exact narration text'}, story, cards:[[icon,html]], tip,
//    hear:[[phrase,'AUDIO key']], sort:{bins:[...],items:[[text,bin,why]]}, q:{E:[gen],H:[gen],X:[gen]}, locked:'html (demo)'}
function lessonFlow(cfg){
  const root=$(cfg.root),LS=cfg.lessons,NQ=cfg.n||5;
  if(!$('flCss')){const st=document.createElement('style');st.id='flCss';st.textContent=FLOW_CSS;document.head.appendChild(st);}
  const T=Object.assign({guessT:'🔮 Guess first!',guessP:'No hearts, no stress. Just guess!',toMap:'🗺️ Open the map',mapT:'🗺️ Your lesson map',
    lessons:(d,t)=>`${d} of ${t} lessons done`,start:'▶ Start',cont:'▶ Continue',again:'🔁 Play again',locked:'🔒 Finish the lesson before',
    steps:['📖 Learn','🎧 Listen','📦 Boxes','❓ Questions'],back:'🗺️ Map',listen:'🔊 Listen',pause:'⏸ Pause',replay:'🔁 From the start',
    follow:'👀 Watch: Ollie lights up what he explains',cards:'📋 Remember',next:'Next ➡',lv:['🟢 Easy','🟡 Medium','🔴 Hard'],
    skip:'⏭ Skip to the next lesson',skipLast:'⏭ Finish',q:(i,t)=>`Question ${i} of ${t}`,right:'✅ Richtig!',tryIt:'🤔 Not yet. Try again!',
    lvDone:(s,t)=>`You got ${s} of ${t} right the first time!`,nextLv:'Next level ➡',hearP:'Press 🔊, listen, then tap what you heard.',
    hearN:(i,t)=>`🎧 ${i} of ${t}`,hearDone:(o,t)=>`🎧 ${o} of ${t} right!`,sortP:'Tap a card, then tap its box.',
    left:n=>`Cards left: ${n}`,now:'Now tap the right box 👇',first:'Tap a card first 👆',sortDone:'📦 All sorted!',
    lDone:(t)=>`🎉 ${t} geschafft! (done)`,nextL:(t)=>`Now: ${t}`,allDone:'🏆 All lessons done! Super!',allP:'Play the Challenge tab and collect your stickers.',
    final:'🏆 Finish',guessDone:'✅ Guessing done!'},cfg.txt||{});
  S.flow=Object.assign({pre:false,done:{},stars:{},at:null},S.flow||{});
  const F=S.flow,isDone=i=>!!F.done[i],open=i=>!LS[i].locked&&(i===0||isDone(i-1)||isDone(i));
  let aud=null,raf=0;
  function stopAud(){if(aud){aud.pause();aud=null;}cancelAnimationFrame(raf);}
  function top(){root.scrollIntoView({behavior:'smooth',block:'start'});}
  const stars=i=>{const s=F.stars[i];return s==null?'':'⭐'.repeat(s)+'☆'.repeat(3-s);};

  // ---------- 1) guess ----------
  function guess(){
    stopAud();root.innerHTML=`<div class="fl-card"><h3>${T.guessT}</h3><p style="margin:2px 0">${T.guessP}</p><div id="flPre"></div></div>`;
    preTest('flPre',cfg.pre,{n:(i,t)=>`Guess ${i} of ${t}`,good:'🎯 Wow, good guess!',guess:'🤔 Nice try! Here is the answer:',done:T.guessDone});
    const obs=new MutationObserver(()=>{if($('flPre')&&$('flPre').querySelector('.done')){obs.disconnect();F.pre=true;save();
      $('flPre').insertAdjacentHTML('beforeend',`<div style="margin-top:10px"><button class="big g" id="flToMap">${T.toMap}</button></div>`);$('flToMap').onclick=()=>{map();top();};}});
    obs.observe($('flPre'),{childList:true,subtree:true});
  }

  // ---------- 2) the journey map ----------
  function map(){
    stopAud();const nd=LS.filter((_,i)=>isDone(i)).length,cur=LS.findIndex((_,i)=>!isDone(i)&&open(i));
    root.innerHTML=`<div class="fl-map"><div class="fl-mhead"><b>${T.mapT}</b><span>${T.lessons(nd,LS.length)}</span></div>
     <div class="fl-bar"><i style="width:${Math.round(100*nd/LS.length)}%"></i></div>
     <div class="fl-st start ${F.pre?'ok':''}"><button class="fl-node" id="flGuess" style="--c:#a855f7;--l:#f3e8ff">🔮</button><div class="fl-lab"><b>${T.guessT.replace(/^\S+\s/,'')}</b><small>${F.pre?'✅':''}</small></div></div>
     ${LS.map((L,i)=>{const st=isDone(i)?'ok':open(i)?(i===cur?'cur':'open'):'lock';
       return `<div class="fl-path ${i%2?'r':'l'}"></div><div class="fl-st ${st} ${i%2?'r':'l'}"><button class="fl-node" data-i="${i}" style="--c:${L.c};--l:${L.l}" aria-label="${L.t}">
        <span class="fl-num">${i+1}</span>${st==='lock'?'🔒':L.e}${i===cur?'<span class="fl-owl">🦉</span>':''}</button>
        <div class="fl-lab"><b style="color:${L.d}">${L.t}</b><small>${L.sub||''}</small><span class="fl-stars">${isDone(i)?stars(i)||'✅':st==='cur'?'<em>'+T.start+'</em>':''}</span></div></div>`;}).join('')}
     <div class="fl-path ${LS.length%2?'r':'l'}"></div><div class="fl-st end ${nd===LS.length?'ok':''}"><div class="fl-node" style="--c:#f59e0b;--l:#fef3c7">🏆</div><div class="fl-lab"><b>${T.final}</b></div></div></div>
     <div id="flMsg"></div>`;
    $('flGuess').onclick=guess;
    root.querySelectorAll('.fl-node[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;
      if(LS[i].locked){$('flMsg').innerHTML=LS[i].locked;return;}
      if(!open(i)){$('flMsg').innerHTML=`<div class="fb hint" style="text-align:center">${T.locked} 🙂</div>`;return;}
      lesson(i,0);top();});
  }

  // ---------- 3) one lesson ----------
  let LI=0,STEP=0;
  function lesson(i,step,banner){
    stopAud();LI=i;STEP=step;F.at=[i,step];save();const L=LS[i];
    const reach=isDone(i)?3:Math.max(step,(F.reach&&F.reach[i])||0);F.reach=F.reach||{};F.reach[i]=reach;save();
    root.innerHTML=(banner?`<div class="fl-banner">${banner}</div>`:'')+`<div class="fl-lhead" style="--c:${L.c};--l:${L.l}"><button class="fl-back" id="flBack">${T.back}</button><b>${L.e} ${i+1}) ${L.t}</b></div>
      <div class="fl-steps">${T.steps.map((s,k)=>`<button data-k="${k}" class="${k===step?'on':k<reach||isDone(i)?'ok':''}" ${k<=reach?'':'disabled'}>${k<reach||isDone(i)?'✅ ':''}${s}</button>`).join('')}</div>
      <div id="flBody" class="fl-card" style="border-color:${L.c}"></div>`;
    $('flBack').onclick=()=>{map();top();};
    root.querySelectorAll('.fl-steps button').forEach(b=>b.onclick=()=>{if(!b.disabled)lesson(i,+b.dataset.k);});
    [explain,hear,boxes,quiz][step](L);
  }
  const go=k=>{lesson(LI,k);top();};

  // 3a) explanation: Ollie's voice lights up the written explanation itself (no extra text). The card being explained glows
  //     and its words light up when they are said. Timings are REAL (align_flow.py: whisper word timestamps):
  //     FLT[key]={s:[[card (-1 = story),t0,t1]...], w:[[script word,t,seg]...]}. L.say={key}.
  function explain(L){
    const TM=(typeof FLT!=='undefined'&&FLT[L.say.key]&&FLT[L.say.key].s)?FLT[L.say.key]:{s:[],w:[]};
    const nz=t=>t.toLowerCase().replace(/[^a-zäöüß0-9]/g,'');
    const STOP=new Set(['the','a','an','and','or','to','of','that','means','mean','say','with','for','this','it','is','are','now','here','use','your','you','in','on','then','also','one','thing','things','words','word','lets','let','so','if','be','at','we','its','his','her','my','sign']);
    $('flBody').innerHTML=`<div class="fl-say-bar"><span class="fl-hint">${T.follow}</span><span><button class="play" id="flPlay">${T.listen}</button> <button class="play" id="flRe">${T.replay}</button></span></div>`
     +(L.story?`<div class="story fl-part" data-p="-1">🎬 ${L.story}</div>`:'')
     +(L.cards||[]).map((c,i)=>`<div class="leaf fl-part" data-p="${i}" style="--bc:${L.c}"><span class="ic">${c[0]}</span><span class="tx">${c[1]}</span></div>`).join('')
     +`${L.tip?`<div class="tip">💡 ${L.tip}</div>`:''}<div class="fl-next"><button class="big g" id="flNext">${T.next}</button></div>`;
    const parts={};
    $('flBody').querySelectorAll('.fl-part').forEach(el=>{parts[el.dataset.p]=el;const units=[];
      el.querySelectorAll('.w').forEach(c=>{c.classList.add('fl-k');c._t=c.textContent.split(/\s+/).map(nz).filter(Boolean).slice(-1);});   // coloured word chips = one unit (match the noun)
      const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[];while(tw.nextNode())if(!tw.currentNode.parentNode.closest('.w'))nodes.push(tw.currentNode);
      nodes.forEach(n=>{if(!n.textContent.trim())return;const f=document.createDocumentFragment();
        n.textContent.split(/(\s+|·|\/)/).forEach(t=>{if(!t)return;if(!nz(t)){f.appendChild(document.createTextNode(t));return;}const sp=document.createElement('span');sp.className='fl-k';sp.textContent=t;sp._t=[nz(t)];f.appendChild(sp);});
        n.parentNode.replaceChild(f,n);});
      // a word split by markup (spiel<b>e</b>) is one unit: merge pieces with nothing between them
      const ks=[...el.querySelectorAll('.fl-k')],U=[];
      ks.forEach((k,i)=>{const prev=U[U.length-1];let glued=false;
        if(prev&&!k.classList.contains('w')&&!prev.el.classList.contains('w')){const r=document.createRange();r.setStartAfter(ks[i-1]);r.setEndBefore(k);glued=r.toString()==='';}
        if(glued){prev.g.push(k);prev._t=[nz(prev.g.map(x=>x.textContent).join(''))];}else U.push({el:k,g:[k],_t:k._t});});
      el._k=U;});
    // which written word lights up when: script words of a segment, in order, matched to the words of that card
    const lights=[];
    TM.s.forEach(([p,t0],si)=>{const el=parts[p];if(!el)return;
      const sw=TM.w.filter(x=>x[2]===si).map(([wd,t])=>[nz(wd),t]).filter(x=>x[0]&&!STOP.has(x[0])),U=el._k,n=sw.length,m=U.length;
      const eq=(a,u)=>u._t.includes(a);
      const D=Array.from({length:n+1},()=>new Array(m+1).fill(0));   // longest common subsequence: script words ↔ written words
      for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)D[i][j]=eq(sw[i][0],U[j])?D[i+1][j+1]+1:Math.max(D[i+1][j],D[i][j+1]);
      const used=new Set(),miss=[];let i=0,j=0;
      while(i<n&&j<m){if(eq(sw[i][0],U[j])){lights.push([sw[i][1],U[j]]);used.add(j);i++;j++;}else if(D[i+1][j]>=D[i][j+1]){miss.push(i);i++;}else j++;}
      for(;i<n;i++)miss.push(i);
      miss.forEach(k=>{const j2=U.findIndex((u,ix)=>!used.has(ix)&&eq(sw[k][0],u));if(j2>=0){used.add(j2);lights.push([sw[k][1],U[j2]]);}});   // said in another order
    });
    let curP=null,curK=null;
    const cls=(u,c,on)=>u.g.forEach(x=>x.classList.toggle(c,on));
    function reset(){curP=null;curK=null;Object.values(parts).forEach(el=>{el.classList.remove('live');el._k.forEach(u=>{cls(u,'lit',false);cls(u,'now',false);});});}
    function show(now){
      const sg=TM.s.find(x=>now>=x[1]&&now<x[2]),el=sg?parts[sg[0]]:null;
      if(el!==curP){if(curP)curP.classList.remove('live');curP=el;
        if(el){el.classList.add('live');const r=el.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-20)el.scrollIntoView({behavior:'smooth',block:'center'});}}
      let k=null,kt=-1;lights.forEach(([t,u])=>{const on=t<=now+.05;cls(u,'lit',on);if(on&&t>=kt){k=u;kt=t;}});
      if(k!==curK){if(curK)cls(curK,'now',false);curK=k;if(k&&el&&el.contains(k.el))cls(k,'now',true);}
    }
    function tick(){if(!aud)return;show(aud.currentTime);raf=requestAnimationFrame(tick);}
    const btn=()=>$('flPlay');
    function play(at){
      if(!AUDIO[L.say.key]){btn().disabled=true;return;}
      if(!aud){aud=new Audio(AUDIO[L.say.key]);aud.onended=()=>{cancelAnimationFrame(raf);if(curP)curP.classList.remove('live');if(curK)cls(curK,'now',false);curP=curK=null;if(btn()){btn().textContent=T.listen;btn().classList.remove('on');}aud=null;};}
      if(at!=null){const seek=()=>{aud.currentTime=at;};aud.readyState>0?seek():aud.addEventListener('loadedmetadata',seek,{once:true});}
      aud.play().catch(()=>{});btn().textContent=T.pause;btn().classList.add('on');cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);
    }
    btn().onclick=()=>{if(aud&&!aud.paused){aud.pause();cancelAnimationFrame(raf);btn().textContent=T.listen;btn().classList.remove('on');}else play();};
    $('flRe').onclick=()=>{stopAud();reset();play();};
    Object.entries(parts).forEach(([p,el])=>el.onclick=()=>{const sg=TM.s.find(x=>String(x[0])===p);if(!sg)return;   // tap a card: Ollie explains that card
      stopAud();reset();play(sg[1]);});
    window.__fx={TM,lights:()=>lights.slice().sort((a,b)=>a[0]-b[0]).map(([t,u])=>[t,u.g.map(x=>x.textContent).join(''),u.el.closest('.fl-part').dataset.p]),show};   // test hook
    $('flNext').onclick=()=>go(1);
    play();
  }

  // 3b) listening: only this lesson's phrases
  function hear(L){
    const box=$('flBody'),items=(L.hear||[]).filter(h=>AUDIO[h[1]]);
    if(!items.length){box.innerHTML=`<div class="fb hint">🔇</div><div class="fl-next"><button class="big g" id="flNext">${T.next}</button></div>`;$('flNext').onclick=()=>go(2);return;}
    const R=Math.min(5,items.length);let i=0,ok=0,order=shuffle(items).slice(0,R);
    function draw(){
      if(i>=R){box.innerHTML=`<div class="done" style="text-align:center;font-size:20px">${T.hearDone(ok,R)}</div><div class="fl-next"><button class="big gr" id="flAgain">${T.again}</button> <button class="big g" id="flNext">${T.next}</button></div>`;
        $('flAgain').onclick=()=>{i=0;ok=0;order=shuffle(items).slice(0,R);draw();};$('flNext').onclick=()=>go(2);return;}
      const it=order[i];window.__fh=it;const opts=shuffle([it[0]].concat(shuffle(items.map(x=>x[0]).filter(x=>x!==it[0])).slice(0,3)));
      box.innerHTML=`<p style="margin:2px 0">${T.hearP}</p><div class="prog">${T.hearN(i+1,R)}</div><div class="row" style="justify-content:center"><button class="big g fl-ear" id="flEar">🔊</button></div><div class="opts">${opts.map(o=>`<button>${o}</button>`).join('')}</div><div class="fb"></div>`;
      const play=()=>{stopAud();aud=new Audio(AUDIO[it[1]]);aud.play().catch(()=>{});};$('flEar').onclick=play;play();let done=false;
      box.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{if(done)return;done=true;const r=b.textContent===it[0];if(r){ok++;onCorrect();}
        b.classList.add(r?'right':'wrong');box.querySelectorAll('.opts button').forEach(x=>{if(x.textContent===it[0])x.classList.add('right');});
        const f=box.querySelector('.fb');f.className='fb '+(r?'good':'bad');f.innerHTML=(r?T.right+' ':'🤔 <b>'+it[0]+'</b> ')+`<button class="big g" style="margin-top:6px">${T.next}</button>`;
        f.querySelector('button').onclick=()=>{i++;draw();};});
    }
    draw();
  }

  // 3c) boxes: sort this lesson's cards
  function boxes(L){
    if(!L.sort){go(3);return;}
    $('flBody').innerHTML=`<p style="margin:2px 0">${T.sortP}</p><div id="flSort"></div><div class="fl-next"><button class="big g" id="flNext">${T.next}</button></div>`;
    sortLab('flSort',L.sort,{left:T.left,now:T.now,first:T.first,done:T.sortDone});
    $('flNext').onclick=()=>go(3);
  }

  // 3d) questions Easy → Medium → Hard (no hearts lost; first-try answers give stars)
  function quiz(L){
    let lv=(F.lv&&F.lv[LI])||0;
    function level(){
      F.lv=F.lv||{};F.lv[LI]=lv;save();
      const gens=L.q['EHX'[lv]],nOpt=lv?4:3,qs=[],seen=new Set();
      for(let t=0;qs.length<NQ&&t<80;t++){const q=pick(gens)(nOpt);if(!seen.has(q.q+q.ans)){seen.add(q.q+q.ans);qs.push(q);}}
      let i=0,first=0;
      function draw(){
        const box=$('flBody');if(!box)return;
        if(i>=qs.length){const s=first;F.score=F.score||{};F.score[LI+'_'+lv]=s;save();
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
          else{tries++;S.streak=0;save();hud();b.classList.add('wrong');f.className='fb bad';
            f.innerHTML=T.tryIt+'<br><span style="color:#7c3aed">💡 '+(q.trap[b.innerHTML]||q.hints[Math.min(hi++,q.hints.length-1)]||'')+'</span>';}});
      }
      draw();
    }
    level();
  }

  // ---------- lesson done → straight into the next lesson ----------
  function finish(){
    const i=LI,sc=F.score||{},tot=[0,1,2].reduce((a,l)=>a+(sc[i+'_'+l]||0),0);
    F.done[i]=true;F.stars[i]=Math.max(F.stars[i]||0,tot>=13?3:tot>=8?2:1);F.lv[i]=0;F.reach[i]=3;save();
    labDone('L'+i);if(typeof confetti==='function')confetti();
    const n=i+1;
    if(n<LS.length&&!LS[n].locked){lesson(n,0,`${T.lDone(LS[i].t)}<br>${T.nextL(LS[n].e+' '+LS[n].t)}`);top();return;}
    stopAud();root.innerHTML=`<div class="fl-card" style="text-align:center"><h2>${n<LS.length?T.lDone(LS[i].t):T.allDone}</h2><p>${n<LS.length?LS[n].locked:T.allP}</p><button class="big g" id="flMap">${T.back}</button></div>`;
    $('flMap').onclick=()=>{map();top();};
  }

  window.__flow={guess,map,lesson,finish,F,LS};   // test hook
  if(!F.pre)guess();else map();
}
const FLOW_CSS=`
.fl-card{background:#fff;border:3px solid #fbcfe8;border-radius:22px;padding:12px;margin:10px 0}
.fl-map{background:linear-gradient(180deg,#ecfeff,#fef3c7 60%,#fde68a);border:3px solid #fcd34d;border-radius:26px;padding:12px 10px 16px;margin:10px 0;position:relative;overflow:hidden}
.fl-mhead{display:flex;justify-content:space-between;align-items:center;font-size:18px;color:#92400e;flex-wrap:wrap;gap:6px}.fl-mhead span{font-weight:800;font-size:14px;background:#fff;border-radius:999px;padding:3px 10px}
.fl-bar{height:12px;background:#fff;border-radius:999px;margin:8px 0 6px;border:2px solid #fcd34d;overflow:hidden}.fl-bar i{display:block;height:100%;background:linear-gradient(90deg,#22c55e,#16a34a);border-radius:999px;transition:width .6s}
.fl-st{display:flex;align-items:center;gap:12px;position:relative;z-index:1}.fl-st.r{flex-direction:row-reverse;text-align:right}.fl-st.start,.fl-st.end{justify-content:center}
.fl-node{width:86px;height:86px;flex:none;border-radius:50%;border:5px solid var(--c);background:radial-gradient(circle at 35% 30%,#fff,var(--l));font-size:40px;display:flex;align-items:center;justify-content:center;position:relative;cursor:pointer;box-shadow:0 6px 0 var(--c);padding:0}
.fl-st.start .fl-node,.fl-st.end .fl-node{width:64px;height:64px;font-size:30px}
.fl-st.cur .fl-node{animation:flb 1.6s ease-in-out infinite}@keyframes flb{50%{transform:translateY(-6px) scale(1.05)}}
.fl-st.lock .fl-node{filter:grayscale(1);opacity:.55;box-shadow:0 6px 0 #94a3b8;border-color:#94a3b8}
.fl-st.ok .fl-node:after{content:'✅';position:absolute;right:-6px;bottom:-4px;font-size:22px}
.fl-num{position:absolute;top:-8px;left:-8px;width:30px;height:30px;border-radius:50%;background:var(--c);color:#fff;font-size:16px;font-weight:800;display:flex;align-items:center;justify-content:center;border:3px solid #fff}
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
`;
