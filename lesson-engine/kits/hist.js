// kits/hist.js: history kit (Arabic, RTL). The "river of time": the eras of Pharaonic Egypt as one wave of strength and weakness.
// HELP.eraSVG(hi,opt) = the wave drawing (oldest era on the RIGHT, as Arabic reads); LAB.eraPlay = tap an era (no right or wrong);
// LAB.orderLab = put events in time order (oldest first), cfg.sets = [[[label,year BC],...],...]
const ERAS=[
 {n:'العصر العتيق',d:'الأسرتان ١ و٢',f:3200,t:2800,s:2,nick:'عصر بداية الأسرات',hero:'نعرمر (مينا)',did:'وحّد القطرين وبنى «منف»',e:'👑'},
 {n:'الدولة القديمة',d:'الأسرات ٣ إلى ٦',f:2800,t:2200,s:3,nick:'عصر بناة الأهرام',hero:'ملوك الأهرامات',did:'حكومة قوية وأهرامات ضخمة',e:'🔺'},
 {n:'عصر الانتقال الأول',d:'الأسرات ٧ إلى ١٠',f:2200,t:2065,s:1,nick:'عصر ضعف واضمحلال',hero:'حكام الأقاليم',did:'فوضى بعد أول ثورة اجتماعية',e:'🌪️'},
 {n:'الدولة الوسطى',d:'الأسرتان ١١ و١٢',f:2065,t:1775,s:3,nick:'عصر الرخاء الاقتصادي',hero:'منتوحتب الثاني',did:'أعاد توحيد البلاد وعاصمتها طيبة',e:'🌾'},
 {n:'عصر الانتقال الثاني',d:'الأسرات ١٣ إلى ١٧',f:1775,t:1570,s:1,nick:'عصر ضعف واحتلال الهكسوس',hero:'أحمس',did:'طرد الهكسوس',e:'⚔️'},
 {n:'الدولة الحديثة',d:'الأسرات ١٨ إلى ٢٠',f:1570,t:1098,s:4,nick:'عصر المجد الحربي',hero:'تحتمس الثالث ورمسيس الثاني',did:'إمبراطورية واسعة',e:'🏹'},
 {n:'العصر المتأخر',d:'الأسرات ٢١ إلى ٣٠',f:1098,t:331,s:1,nick:'عصر ضعف واحتلال أجنبي',hero:'إبسماتيك الأول',did:'عصر نهضة قصير (الأسرة ٢٦)',e:'🏚️'}];
const ERC=['#0d9488','#2563eb','#94a3b8','#16a34a','#94a3b8','#d97706','#94a3b8'];
const bc=y=>ar(y)+' ق.م';
// the wave: 7 columns, right to left; height = strength; hi = index (or list) to highlight; opt.cls adds whiteboard timing (a,b) per column
function eraSVG(hi,opt){opt=opt||{};const H=[].concat(hi===undefined?[]:hi),W=330,h=170,cw=W/7;let g='';
 const pts=ERAS.map((E,i)=>[W-cw*(i+.5),h-34-E.s*26]);
 g+=`<path d="M${pts.map(p=>p.join(' ')).join(' L')}" fill="none" stroke="#60a5fa" stroke-width="3" stroke-dasharray="6 5"/>`;
 ERAS.forEach((E,i)=>{const x=W-cw*(i+1)+3,y=pts[i][1],on=!H.length||H.includes(i),c=ERC[i];
  g+=`<g class="eraB" data-k="${i}" style="cursor:pointer;opacity:${on?1:.28}"><rect x="${x}" y="${y}" width="${cw-6}" height="${h-34-y}" rx="7" fill="${c}"/><text x="${x+(cw-6)/2}" y="${y-6}" text-anchor="middle" font-size="17">${E.e}</text>
   <text x="${x+(cw-6)/2}" y="${h-18}" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">${E.n.replace(/^(عصر |العصر |الدولة )/,'')}</text><text x="${x+(cw-6)/2}" y="${h-4}" text-anchor="middle" font-size="9.5" fill="currentColor">${ar(E.f)}</text></g>`;});
 return `<svg viewBox="0 0 ${W} ${h}" class="nlsvg" role="img" aria-label="موجة العصور الفرعونية: قوة وضعف" style="max-width:100%">${g}</svg>`;}
Object.assign(HELP,{ERAS,eraSVG,bc});
Object.assign(LAB,{
 // play: tap any era of the wave, read its card (name, dynasties, years, nickname, hero)
 eraPlay(box,cfg){let k=cfg.start||0;
  box.innerHTML=`<div><h3>🎮 {{العبي|العب}}: نهر الزمن</h3><p style="margin:0">${cfg.say||'{{اضغطي|اضغط}} على أي عصر في الموجة: العمود العالي قوة، والواطي ضعف.'}</p><div id="epS"></div><div class="pv" id="epO" aria-live="polite"></div></div>`;
  const up=()=>{const E=ERAS[k];$('epS').innerHTML=eraSVG(k);
   $('epO').innerHTML=`${E.e} <b>${E.n}</b> (${E.d})<br>من ${bc(E.f)} إلى ${bc(E.t)} · مدته نحو ${ar(E.f-E.t)} سنة<br>لقبه: <b>${E.nick}</b><br>بطله: ${E.hero}: ${E.did}`;
   box.querySelectorAll('.eraB').forEach(b=>{b.setAttribute('role','button');b.setAttribute('tabindex','0');b.setAttribute('aria-label',ERAS[+b.dataset.k].n);b.onclick=()=>{k=+b.dataset.k;up();};b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();k=+b.dataset.k;up();}};});};
  up();},
 // lab: tap the events from the OLDEST to the newest
 orderLab(box,cfg){const S=cfg.sets;let i=0;
  const draw=()=>{const ev=S[i].slice().sort((a,b)=>b[1]-a[1]),sh=shuffle(ev.slice());let got=0;
   box.innerHTML=`<div class="nl"><h3>⏳ معمل الترتيب ${ar(i+1)} من ${ar(S.length)}</h3><p>{{اضغطي|اضغط}} على الأحداث من <b>الأقدم</b> إلى الأحدث.</p><ol id="olL" style="margin:4px 0;padding-inline-start:22px"></ol><div class="ilb" id="olB">${sh.map(x=>`<button class="big gr" data-y="${x[1]}">${x[0]}</button>`).join('')}</div><div class="fb" id="olF" aria-live="polite"></div></div>`;
   box.querySelectorAll('#olB button').forEach(b=>b.onclick=()=>{const want=ev[got];
    if(b.textContent!==want[0]){$('olF').className='fb hint';$('olF').innerHTML='🔁 ليس بعد: يوجد حدث أقدم من «'+b.textContent+'». {{فكّري|فكّر}}: أي عصر جاء أولاً؟';return;}
    got++;b.disabled=true;b.style.opacity=.35;$('olL').insertAdjacentHTML('beforeend',`<li>${want[0]} <small>(${bc(want[1])})</small></li>`);$('olF').className='fb';$('olF').innerHTML='';
    if(got===ev.length){$('olF').className='fb good';$('olF').innerHTML='✅ الترتيب صحيح!'+(i<S.length-1?' <button class="big g" id="olX">التالي ⬅</button>':' 🎉 انتهى المعمل!');
     if(i<S.length-1)$('olX').onclick=()=>{i++;draw();};else if(typeof labDone==='function')labDone(cfg.name||'order');}});};
  draw();window.__labSolve=()=>{for(let k=i;k<S.length;k++){S[k].slice().sort((a,b)=>b[1]-a[1]).forEach(x=>[...box.querySelectorAll('#olB button')].find(b=>b.textContent===x[0]).click());if(k<S.length-1)$('olX').click();}};
 }
});
