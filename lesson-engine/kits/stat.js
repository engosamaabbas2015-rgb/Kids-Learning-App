// kits/stat.js: statistics kit (frequency tables with intervals: centers, mean, median, mode). Needs kits/core.js.
// A table = {s: first lower limit, w: interval length, f:[frequencies]}. Interval k = [s + k·w, s + (k+1)·w[ ("from s to less than s + w").
const fx1=v=>String(Math.round(v*10)/10);
const ivL=(T,k)=>T.s+k*T.w,ivC=(T,k)=>T.s+k*T.w+T.w/2,sumF=T=>T.f.reduce((a,b)=>a+b,0);
const tMean=T=>T.f.reduce((a,f,k)=>a+f*ivC(T,k),0)/sumF(T);
const tCum=T=>{let c=0;return T.f.map(f=>c+=f);};
const tMedian=T=>{const n=sumF(T),o=n/2,C=tCum(T);const k=C.findIndex(c=>c>=o),F=k?C[k-1]:0;return {k,o,F,v:ivL(T,k)+(o-F)/T.f[k]*T.w};};
const tMode=T=>{const m=Math.max(...T.f),k=T.f.indexOf(m),f0=k?T.f[k-1]:0,f2=k<T.f.length-1?T.f[k+1]:0,d1=m-f0,d2=m-f2;return {k,v:ivL(T,k)+T.w*d1/(d1+d2)};};
const ivName=(T,k)=>ivL(T,k)+'–'+(ivL(T,k)+T.w);
// the table as HTML (book style: the interval row, then the frequency row)
const TD='style="border:1px solid #94a3b8;padding:3px 4px;text-align:center"';
const tHTML=(T,head,fl)=>`<div style="overflow-x:auto;max-width:100%"><table class="ftab" style="border-collapse:collapse;margin:8px auto;font-size:13px"><tr><th ${TD}>${head||'Interval'}</th>${T.f.map((_,k)=>`<td ${TD}>${ivL(T,k)}–</td>`).join('')}<th ${TD}>Total</th></tr><tr><th ${TD}>${fl||'Frequency'}</th>${T.f.map(f=>`<td ${TD}>${f}</td>`).join('')}<td ${TD}>${sumF(T)}</td></tr></table></div>`;
const CTX=[['Marks','Students'],['Speed (km/h)','Cars'],['Height (cm)','Plants'],['Minutes on the phone','Students'],['Weight (g)','Oranges'],['Age (years)','Visitors']];
const randT=(nI,ok)=>{for(let t=0;t<400;t++){const w=pick([2,4,5,10,10,20]),s=pick([0,w,2*w,10,20,40]).valueOf(),T={s:s-s%w,w,f:[...Array(nI)].map(()=>ri(2,14))};if(!ok||ok(T))return T;}return null;};
const tenth=v=>Math.abs(v*10-Math.round(v*10))<1e-9;

// ---------- question generators ----------
const gCenter=n=>{const w=pick([4,6,10,20]),a=pick([10,20,30,40,60,80]),b=a+w;return mk('The <b>center</b> of the interval <b>'+a+'–'+b+'</b> (from '+a+' to less than '+b+') is…',String((a+b)/2),
  [[String(w),'That is the interval LENGTH (upper − lower).'],[String(a+b),'Add the limits, then divide by 2.'],[String(a),'That is the lower limit.'],[String(b),'That is the upper limit.']],['Center = (lower limit + upper limit) ÷ 2'],n);};
const gMean=n=>{const T=randT(pick([4,5]),T=>tenth(tMean(T))),[h,fl]=pick(CTX),m=tMean(T),N=sumF(T),k=T.f.length;
  const lowM=T.f.reduce((a,f,i)=>a+f*ivL(T,i),0)/N,cAvg=T.f.reduce((a,_,i)=>a+ivC(T,i),0)/k,byK=T.f.reduce((a,f,i)=>a+f*ivC(T,i),0)/k;
  return mk('Estimate the <b>arithmetic mean</b>:'+tHTML(T,h,fl),fx1(m),
   [[fx1(lowM),'Use the CENTER of each interval, not its lower limit.'],[fx1(cAvg),'Each center must be multiplied by its frequency first.'],[fx1(byK),'Divide Σ(f × center) by Σf = '+N+', not by the number of intervals.'],[fx1(m+T.w/2),'Use the centers: the first center is '+ivC(T,0)+'.']],
   ['Mean = Σ(f × center) ÷ Σf','Centers: '+T.f.map((_,i)=>ivC(T,i)).join(', ')],n);};
const gMeanK=n=>{for(;;){const T=randT(4),j=ri(0,3),kv=T.f[j],m=tMean(T);if(!Number.isInteger(m))continue;const [h,fl]=pick(CTX);
  const S=T.f.map((f,i)=>i===j?'k':f);const html=`<div style="overflow-x:auto;max-width:100%"><table class="ftab" style="border-collapse:collapse;margin:8px auto;font-size:13px"><tr><th ${TD}>${h}</th>${S.map((_,i)=>`<td ${TD}>${ivL(T,i)}–</td>`).join('')}</tr><tr><th ${TD}>${fl}</th>${S.map(f=>`<td ${TD}>${f}</td>`).join('')}</tr></table></div>`;
  return mk('The mean of this table is <b>'+m+'</b>. Find <b>k</b>.'+html,String(kv),[[String(kv+1),'Check: put k back in Σ(f × center) ÷ Σf.'],[String(kv+2),'Check: put k back in Σ(f × center) ÷ Σf.'],[String(Math.max(1,kv-1)),'Remember that k is also inside Σf.'],[String(kv*2),'Write mean × Σf = Σ(f × center), then solve for k.']].filter(w=>w[0]!==String(kv)),
   ['mean × (Σf with k) = Σ(f × center) with k','Then collect the k terms on one side'],n);}};
const gMedOrder=n=>{const N=2*ri(10,60);return mk('A frequency table has a total frequency of <b>'+N+'</b>. The <b>order of the median</b> is…',String(N/2),
  [[String(N/2+0.5),'For a frequency table we use n ÷ 2, where n = Σf.'],[String(N),'That is the total. The median is in the middle: n ÷ 2.'],[String(N/4),'n ÷ 4 is a quarter, not the middle.']],['Order of the median = Σf ÷ 2'],n);};
const gMedInt=n=>{const T=randT(5,T=>sumF(T)%2===0),md=tMedian(T),C=tCum(T);return mk('In which interval does the <b>median</b> lie?'+tHTML(T),ivName(T,md.k),
  T.f.map((_,i)=>i).filter(i=>i!==md.k).map(i=>[ivName(T,i),'Order of the median = '+sumF(T)+' ÷ 2 = '+md.o+'. Running totals: '+C.join(', ')+'.']),['Order of the median = Σf ÷ 2','Find where the running total first reaches it'],n);};
const gMedian=n=>{const T=randT(5,T=>sumF(T)%2===0&&tenth(tMedian(T).v)&&tMedian(T).o>tMedian(T).F),md=tMedian(T),L=ivL(T,md.k);
  return mk('Use the ascending cumulative frequencies to estimate the <b>median</b>.'+tHTML(T),fx1(md.v),
   [[String(L),'That is only the lower limit of the median interval: add (order − cumulative before) ÷ f × length.'],[String(L+T.w),'That is the upper limit of the median interval.'],[fx1(ivC(T,md.k)),'Not simply the center: the median is placed by its order.'],[fx1(L+(md.o-md.F)/T.f[md.k]),'Multiply by the interval length '+T.w+'.']].filter(w=>w[0]!==fx1(md.v)),
   ['Order = '+sumF(T)+' ÷ 2 = '+md.o+', cumulative before the interval = '+md.F,'Median = lower limit + (order − cumulative before) ÷ f × length'],n);};
const gModeInt=n=>{const T=randT(5,T=>T.f.filter(f=>f===Math.max(...T.f)).length===1),k=tMode(T).k;return mk('Which is the <b>modal interval</b>?'+tHTML(T),ivName(T,k),
  T.f.map((_,i)=>i).filter(i=>i!==k).map(i=>[ivName(T,i),'The modal interval has the GREATEST frequency: '+T.f[k]+'.']),['Look for the biggest frequency'],n);};
const gMode=n=>{const T=randT(5,T=>{const m=Math.max(...T.f),k=T.f.indexOf(m);return T.f.filter(f=>f===m).length===1&&k>0&&k<4&&tenth(tMode(T).v)&&tMode(T).v!==ivC(T,k);}),md=tMode(T),L=ivL(T,md.k);
  return mk('Estimate the <b>mode</b> (crossing lines on the histogram of the modal interval).'+tHTML(T),fx1(md.v),
   [[fx1(ivC(T,md.k)),'The crossing point moves toward the taller neighbour bar; it is not always the center.'],[String(L),'That is only the lower limit of the modal interval.'],[String(L+T.w),'That is the upper limit of the modal interval.'],[String(T.f[md.k]),'That is the greatest FREQUENCY, not the mode value.']].filter(w=>w[0]!==fx1(md.v)),
   ['Mode = L + length × d₁ ÷ (d₁ + d₂)','d₁ = f − (bar before), d₂ = f − (bar after)'],n);};
const gStatFacts=factQ([
 ['The <b>median</b> is estimated from the…','ascending cumulative frequency curve',[['histogram','The histogram is used for the mode.'],['interval centers only','The centers are used for the mean.'],['first interval','The median is in the middle of the data.']],['Median: cumulative curve. Mode: histogram.']],
 ['The <b>mode</b> of a frequency table with intervals is estimated using the…','histogram',[['ascending cumulative curve','That curve is used for the median.'],['sum of frequencies','Σf is used for the mean and the median order.'],['first and last intervals','The mode is in the modal interval.']],['Mode = the crossing point in the tallest bar']],
 ['In the mean formula Σ(f × x) ÷ Σf, <b>x</b> is…','the center of each interval',[['the lower limit','Use the center: (lower + upper) ÷ 2.'],['the frequency','f is the frequency; x is the center.'],['the cumulative frequency','Cumulative frequencies are for the median.']],['Center = (lower + upper) ÷ 2']],
 ['The <b>modal interval</b> is the interval with…','the greatest frequency',[['the greatest center','The center does not decide the mode.'],['the smallest frequency','The mode is the most frequent.'],['the median order','That locates the median.']],['Mode = most frequent']],
 ['The <b>median</b> is also called…','the second quartile Q₂',[['the mean','The mean is X̄.'],['the mode','The mode is the most frequent value.'],['the range','The range is max − min.']],['Q₂ splits the data into two equal halves']]]);
Object.assign(GEN,{center:gCenter,mean:gMean,meanK:gMeanK,medOrder:gMedOrder,medInt:gMedInt,median:gMedian,modeInt:gModeInt,mode:gMode,statFacts:gStatFacts});

// ---------- drawings ----------
// histogram (+ optional crossing lines for the mode) and ascending cumulative curve, as plain svg strings
const histSVG=(T,opt)=>{opt=opt||{};const W=320,H=190,x0=34,y0=160,bw=(W-x0-10)/T.f.length,M=Math.max(...T.f),sy=(y0-14)/M;let g='';
  T.f.forEach((f,k)=>{const x=x0+k*bw,y=y0-f*sy,hi=opt.mark===k;g+=`<rect x="${x}" y="${y}" width="${bw}" height="${f*sy}" fill="${hi?'#f59e0b55':'#2563eb33'}" stroke="${hi?'#d97706':'#2563eb'}" stroke-width="2" data-k="${k}" class="hbar" style="cursor:${opt.tap?'pointer':'default'}"/><text x="${x+bw/2}" y="${y-4}" text-anchor="middle" font-size="12" fill="currentColor">${f}</text><text x="${x}" y="${y0+16}" text-anchor="middle" font-size="11" fill="currentColor">${ivL(T,k)}</text>`;});
  g+=`<text x="${x0+T.f.length*bw}" y="${y0+16}" text-anchor="middle" font-size="11" fill="currentColor">${ivL(T,T.f.length)}</text><line x1="${x0}" y1="${y0}" x2="${W-6}" y2="${y0}" stroke="currentColor"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="8" stroke="currentColor"/>`;
  if(opt.cross){const md=tMode(T),k=md.k,x=x0+k*bw,yT=y0-T.f[k]*sy,yP=y0-(k?T.f[k-1]:0)*sy,yN=y0-(k<T.f.length-1?T.f[k+1]:0)*sy,xm=x0+(md.v-T.s)/T.w*bw;
   g+=`<line x1="${x}" y1="${yT}" x2="${x+bw}" y2="${yN}" stroke="#dc2626" stroke-width="2.5"/><line x1="${x+bw}" y1="${yT}" x2="${x}" y2="${yP}" stroke="#dc2626" stroke-width="2.5"/>`
    +`<line x1="${xm}" y1="${y0}" x2="${xm}" y2="${yT}" stroke="#16a34a" stroke-width="2" stroke-dasharray="5 4"/><text x="${xm}" y="${y0+30}" text-anchor="middle" font-size="13" font-weight="800" fill="#16a34a">mode ≈ ${fx1(md.v)}</text>`;}
  return `<svg viewBox="0 0 ${W} ${H+16}" class="nlsvg" role="img" aria-label="histogram">${g}</svg>`;};
const cumSVG=(T,line)=>{const W=320,H=200,x0=34,y0=170,N=sumF(T),C=[0,...tCum(T)],sx=(W-x0-14)/T.f.length,sy=(y0-12)/N;
  const P=C.map((c,k)=>[x0+k*sx,y0-c*sy]);let g=`<polyline points="${P.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#7c3aed" stroke-width="3"/>`+P.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#7c3aed"/>`).join('');
  C.forEach((c,k)=>{g+=`<text x="${x0+k*sx}" y="${y0+16}" text-anchor="middle" font-size="11" fill="currentColor">${ivL(T,k)}</text>`;});
  [0,N/2,N].forEach(v=>{g+=`<text x="${x0-4}" y="${y0-v*sy+4}" text-anchor="end" font-size="11" fill="currentColor">${v}</text>`;});
  g+=`<line x1="${x0}" y1="${y0}" x2="${W-6}" y2="${y0}" stroke="currentColor"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="6" stroke="currentColor"/>`;
  if(line!=null){const y=y0-line*sy;let xv=null;for(let k=1;k<C.length;k++)if(C[k]>=line){const t=C[k]===C[k-1]?0:(line-C[k-1])/(C[k]-C[k-1]);xv=P[k-1][0]+t*sx;break;}
   g+=`<line x1="${x0}" y1="${y}" x2="${xv||x0}" y2="${y}" stroke="#16a34a" stroke-width="2" stroke-dasharray="5 4"/>`;
   if(xv!=null)g+=`<line x1="${xv}" y1="${y}" x2="${xv}" y2="${y0}" stroke="#16a34a" stroke-width="2" stroke-dasharray="5 4"/><text x="${xv}" y="${y0+30}" text-anchor="middle" font-size="13" font-weight="800" fill="#16a34a">${fx1(T.s+(xv-x0)/sx*T.w)}</text>`;}
  return `<svg viewBox="0 0 ${W} ${H+16}" class="nlsvg" role="img" aria-label="ascending cumulative frequency curve">${g}</svg>`;};

// ---------- labs ----------
Object.assign(LAB,{
 // median lab: move the horizontal line to the order of the median (Σf ÷ 2); the projection gives Q₂
 medianLab(box,cfg){const T=[...Array(cfg.n||2)].map(()=>randT(5,T=>sumF(T)%2===0));let i=0,cur=0;
  const draw=()=>{const t=T[i],N=sumF(t);cur=0;
   box.innerHTML=`<div class="nl"><h3>📈 Median lab ${i+1}/${T.length}</h3>${tHTML(t)}<p>Σf = <b>${N}</b>. Move the slider to the <b>order of the median</b>, then tap Check.</p>
    <div id="mlS"></div><input type="range" id="mlR" min="0" max="${N}" step="1" value="0" aria-label="Order on the vertical axis"><div class="nlv">order = <b id="mlV">0</b></div>
    <button class="big g" id="mlC">✔ Check</button><div class="fb" id="mlF"></div></div>`;
   const up=()=>{$('mlS').innerHTML=cumSVG(t,cur);$('mlV').textContent=cur;};$('mlR').oninput=e=>{cur=+e.target.value;up();};up();
   $('mlC').onclick=()=>{const ok=cur===N/2,md=tMedian(t);$('mlF').className='fb '+(ok?'good':'hint');
    $('mlF').innerHTML=ok?'✅ Right! Order = '+N+' ÷ 2 = '+N/2+', so the median Q₂ ≈ <b>'+fx1(md.v)+'</b>.'+(i<T.length-1?' <button class="big g" id="mlX">Next ▶</button>':' 🎉 Lab done!'):'🔁 Not yet: the order of the median is Σf ÷ 2 = '+N+' ÷ 2.';
    if(ok&&i<T.length-1)$('mlX').onclick=()=>{i++;draw();};if(ok&&i===T.length-1&&typeof labDone==='function')labDone(cfg.name||'med');};};
  draw();window.__labSolve=()=>{for(let k=0;k<T.length;k++){const r=$('mlR');r.value=String(sumF(T[k])/2);r.oninput({target:r});$('mlC').click();if(k<T.length-1)$('mlX').click();}};
 },
 // mode lab: tap the modal bar, then the crossing lines show the mode
 modeLab(box,cfg){const T=[...Array(cfg.n||2)].map(()=>randT(5,T=>{const m=Math.max(...T.f),k=T.f.indexOf(m);return T.f.filter(f=>f===m).length===1&&k>0&&k<4;}));let i=0;
  const draw=()=>{const t=T[i],md=tMode(t);
   box.innerHTML=`<div class="nl"><h3>📊 Mode lab ${i+1}/${T.length}</h3><p>Tap the bar of the <b>modal interval</b>.</p><div id="mdS">${histSVG(t,{tap:true})}</div><div class="ilb" id="mdB">${t.f.map((_,k)=>`<button class="big gr" data-k="${k}">${ivName(t,k)}</button>`).join('')}</div><div class="fb" id="mdF"></div></div>`;
   const pickK=k=>{const ok=k===md.k;$('mdF').className='fb '+(ok?'good':'hint');
    if(!ok){$('mdF').innerHTML='🔁 Not yet: '+ivName(t,k)+' has frequency '+t.f[k]+'. Find the tallest bar.';return;}
    $('mdS').innerHTML=histSVG(t,{mark:k,cross:true});
    $('mdF').innerHTML='✅ Right! The red lines cross above <b>'+fx1(md.v)+'</b>: that is the mode.'+(i<T.length-1?' <button class="big g" id="mdX">Next ▶</button>':' 🎉 Lab done!');
    if(i<T.length-1)$('mdX').onclick=()=>{i++;draw();};else if(typeof labDone==='function')labDone(cfg.name||'mode');};
   box.querySelectorAll('#mdB button').forEach(b=>b.onclick=()=>pickK(+b.dataset.k));box.querySelectorAll('.hbar').forEach(r=>r.onclick=()=>pickK(+r.dataset.k));};
  draw();window.__labSolve=()=>{for(let k=0;k<T.length;k++){box.querySelector('#mdB button[data-k="'+tMode(T[k]).k+'"]').click();if(k<T.length-1)$('mdX').click();}};
 },
 // play (no right or wrong): change the frequencies with sliders; histogram, mean, median and mode follow live
 freqPlay(box,cfg){const T={s:cfg.s||40,w:cfg.w||10,f:(cfg.f||[3,6,9,5,2]).slice()},show=cfg.show||['mean','median','mode'],lab=cfg.labels||['Interval','Frequency'];
  box.innerHTML=`<div><h3>🎮 Play: change the frequencies</h3><p style="margin:0">${cfg.say||'Move a slider. Watch the bars and the results change.'}</p><div id="fpS"></div>
   <div id="fpR">${T.f.map((f,k)=>`<label class="ilr">${ivName(T,k)}: <b id="fpV${k}">${f}</b><input type="range" min="0" max="15" value="${f}" data-k="${k}" aria-label="Frequency of ${ivName(T,k)}" style="width:100%;height:44px;accent-color:#2563eb"></label>`).join('')}</div><div class="pv" id="fpO"></div></div>`;
  const up=()=>{const N=sumF(T),one=T.f.filter(f=>f===Math.max(...T.f)).length===1;$('fpS').innerHTML=show.includes('median')&&!show.includes('mode')?cumSVG(T,N/2):histSVG(T,{mark:one?tMode(T).k:null,cross:show.includes('mode')&&one});
   const o=[];if(show.includes('mean'))o.push('Mean = Σ(f × center) ÷ Σf = <b>'+(N?fx1(tMean(T)):'–')+'</b>');
   if(show.includes('median'))o.push('Median: order '+N/2+' → Q₂ ≈ <b>'+(N?fx1(tMedian(T).v):'–')+'</b>');
   if(show.includes('mode'))o.push(one?'Modal interval '+ivName(T,tMode(T).k)+' → mode ≈ <b>'+fx1(tMode(T).v)+'</b>':'Two bars are the tallest: no single modal interval.');
   $('fpO').innerHTML='Σf = '+N+'<br>'+o.join('<br>');};
  box.querySelectorAll('#fpR input').forEach(r=>r.oninput=()=>{const k=+r.dataset.k;T.f[k]=+r.value;$('fpV'+k).textContent=r.value;up();});up();
 },
 // play: a polygon you can change (n, regular or not); all the angle facts follow live
 polyPlay(box,cfg){let n=cfg.n||5;const show=cfg.show||['sum','ext','reg','diag'];
  box.innerHTML=`<div><h3>🎮 Play: change the polygon</h3><p style="margin:0">${cfg.say||'Move the slider to add sides.'}</p><div id="ppS"></div>
   <input type="range" id="ppR" min="3" max="12" value="${n}" aria-label="Number of sides" style="width:100%;height:44px;accent-color:#16a34a"><div class="pv" id="ppO"></div></div>`;
  const up=()=>{const P=pPts(n,150,115,92);let g=`<polygon points="${P.map(p=>p.join(',')).join(' ')}" fill="#16a34a22" stroke="#16a34a" stroke-width="3"/>`;
   if(show.includes('diag')&&!show.includes('sum')){for(let x=0;x<n;x++)for(let y=x+2;y<n;y++){if(x===0&&y===n-1)continue;g+=`<line x1="${P[x][0]}" y1="${P[x][1]}" x2="${P[y][0]}" y2="${P[y][1]}" stroke="#f59e0b" stroke-width="1.5"/>`;}}
   else for(let y=2;y<n-1;y++)g+=`<line x1="${P[0][0]}" y1="${P[0][1]}" x2="${P[y][0]}" y2="${P[y][1]}" stroke="#f59e0b" stroke-width="2.5"/>`;
   $('ppS').innerHTML=`<svg viewBox="0 0 300 230" class="nlsvg" role="img" aria-label="polygon with ${n} sides">${g}</svg>`;
   const o=['<b>'+pName(n)+'</b>: n = '+n];
   if(show.includes('sum'))o.push('Triangles from one vertex: n − 2 = '+(n-2)+' → interior sum = <b>'+dg(polySum(n))+'</b>');
   if(show.includes('ext'))o.push('Exterior angles (one at each vertex) = <b>360°</b>, always');
   if(show.includes('reg'))o.push('If regular: interior = <b>'+dg(+regInt(n).toFixed(1))+'</b>, exterior = <b>'+dg(+(360/n).toFixed(1))+'</b>');
   if(show.includes('diag'))o.push('Diagonals = n(n − 3) ÷ 2 = <b>'+diagN(n)+'</b>');
   $('ppO').innerHTML=o.join('<br>');};
  $('ppR').oninput=e=>{n=+e.target.value;up();};up();
 }
});
Object.assign(HELP,{tMean,tMedian,tMode,ivC,ivL,sumF,fx1,tHTML,histSVG,cumSVG});
