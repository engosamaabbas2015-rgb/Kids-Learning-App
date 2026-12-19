// kits/geo.js: geometry kit (polygons: interior/exterior angles, regular polygons, diagonals). Needs kits/core.js (+ math.js helpers).
const DEG='°';
const REGN=[5,6,8,9,10,12,15,18,20,24,30,36];   // regular polygons whose angles are whole degrees
const PNAME={3:'triangle',4:'quadrilateral',5:'pentagon',6:'hexagon',7:'heptagon',8:'octagon',9:'nonagon',10:'decagon',12:'dodecagon'};
const pName=n=>PNAME[n]||n+'-sided polygon';
const polySum=n=>(n-2)*180,regInt=n=>(n-2)*180/n,diagN=n=>n*(n-3)/2;
const pPts=(n,cx,cy,r,rot)=>[...Array(n)].map((_,k)=>{const t=(rot==null?-Math.PI/2:rot)+2*Math.PI*k/n;return [+(cx+r*Math.cos(t)).toFixed(1),+(cy+r*Math.sin(t)).toFixed(1)];});
const dg=v=>v+DEG;

// ---------- question generators ----------
const gPolySum=n=>{const s=ri(5,12);return mk('The sum of the measures of the <b>interior angles</b> of a convex <b>'+pName(s)+'</b> ('+s+' sides) is…',dg(polySum(s)),
  [[dg(s*180),'n × 180° is too much: the diagonals from one vertex make only (n − 2) triangles.'],[dg((s-1)*180),'Use (n − 2), not (n − 1): '+s+' − 2 = '+(s-2)+' triangles.'],[dg(360),'360° is the sum of the EXTERIOR angles.'],[dg((s-2)*90),'Each triangle has 180°, not 90°.']],
  ['Interior sum = (n − 2) × 180°','('+s+' − 2) × 180°'],n);};
const gPolyN=n=>{const s=ri(5,14),S=polySum(s);return mk('A convex polygon has interior angles that add up to <b>'+dg(S)+'</b>. How many sides does it have?',String(s),
  [[String(s-2),'That is the number of triangles (n − 2). Add 2 to get n.'],[String(S/180),'S ÷ 180° = n − 2, so you still have to add 2.'],[String(s+1),'Check: ('+(s+1)+' − 2) × 180° = '+dg(polySum(s+1))+', not '+dg(S)+'.'],[String(s-1),'Check: ('+(s-1)+' − 2) × 180° = '+dg(polySum(s-1))+'.']],
  ['(n − 2) × 180° = '+dg(S),'n − 2 = '+S+' ÷ 180 = '+(s-2)],n);};
const gPolyMiss=n=>{for(;;){const s=pick([4,5,6]),T=polySum(s),A=[...Array(s-1)].map(()=>ri(8,17)*10),x=T-A.reduce((p,q)=>p+q,0);
  if(x<50||x>175||x===180-x)continue;
  return mk('A convex <b>'+pName(s)+'</b> has angles '+A.map(dg).join(', ')+' and <b>x</b>. Find <b>x</b>.',dg(x),
   [[dg(x+180),'Use (n − 2) × 180°, not n × 180°... check the interior sum: '+dg(T)+'.'],[dg(180-x),'That is the exterior angle at that vertex, not the interior one.'],[dg(x+10),'Add the given angles again: they sum to '+dg(T-x)+'.'],[dg(x-10),'Add the given angles again: they sum to '+dg(T-x)+'.']].filter(w=>parseInt(w[0])>0),
   ['Interior sum of a '+pName(s)+' = ('+s+' − 2) × 180° = '+dg(T),'x = '+T+'° − (sum of the other angles)'],n);}};
const gExtAlg=n=>{for(;;){const s=pick([3,4,5,6]),C=[...Array(s)].map(()=>ri(1,5)),k=C.reduce((p,q)=>p+q,0);if(360%k)continue;const a=360/k;
  if(C.some(c=>c*a>=180))continue;const wr=[[String((s-2)*180/k),'(n − 2) × 180° is the INTERIOR sum. Exterior angles add up to 360°.'],[String(180/k),'The exterior angles add up to 360°, not 180°.'],[String(360/s),'360 ÷ n works only when all exterior angles are equal.'],[String(a*2),'Add the coefficients again: '+C.join(' + ')+' = '+k+'.'],[String(a+5),'Check: '+k+' × '+(a+5)+' = '+k*(a+5)+', not 360.'],[String(a-5),'Check: '+k+' × '+(a-5)+' = '+k*(a-5)+', not 360.']].filter(w=>w[0]!==String(a)&&!/\./.test(w[0]));
  if(wr.length<3)continue;
  return mk('The <b>exterior angles</b> (one at each vertex) of a convex '+pName(s)+' measure '+C.map(c=>(c>1?c:'')+'a°').join(', ')+'. Find <b>a</b>.',String(a),wr,
   ['Exterior angles of any convex polygon add up to 360°',k+'a = 360'],n);}};
const gRegInt=n=>{const s=pick(REGN),I=regInt(s),E=360/s;return mk('The measure of each <b>interior angle</b> of a <b>regular</b> polygon with <b>'+s+'</b> sides is…',dg(I),
  [[dg(E),'That is the EXTERIOR angle (360° ÷ n). Interior = 180° − exterior.'],[dg(polySum(s)),'That is the SUM of all interior angles. Divide by n.'],[dg(180-2*E>0&&180-2*E!==I?180-2*E:I+10),'Interior = (n − 2) × 180° ÷ n = '+polySum(s)+'° ÷ '+s+'.']],
  ['Interior angle = (n − 2) × 180° ÷ n','Or: 180° − (360° ÷ n)'],n);};
const gRegExt=n=>{const s=pick(REGN),I=regInt(s),E=360/s;return mk('The measure of each <b>exterior angle</b> of a <b>regular</b> polygon with <b>'+s+'</b> sides is…',dg(E),
  [[dg(I),'That is the INTERIOR angle.'],[dg(180/s),'The exterior angles add up to 360°, not 180°.'],[dg(360),'360° is the SUM of all exterior angles. Divide by n.']].filter(w=>w[0]!==dg(E)),
  ['Exterior angle = 360° ÷ n'],n);};
const gRegN=n=>{const s=pick(REGN.filter(x=>x<=24)),I=regInt(s),E=360/s,ext=Math.random()<.5;
  const W=[[String(s-2),'Check: a polygon with '+(s-2)+' sides has exterior angle '+dg(+(360/(s-2)).toFixed(1))+'.'],[String(s+2),'Check: 360° ÷ '+(s+2)+' ≠ '+dg(E)+'.']];
  if(!ext&&360%I===0&&360/I!==s)W.push([String(360/I),'You divided 360° by the INTERIOR angle. First find the exterior angle: 180° − '+dg(I)+' = '+dg(E)+'.']);
  if(ext&&180%E===0&&180/E!==s)W.push([String(180/E),'The exterior angles add up to 360°, not 180°.']);
  W.push([String(s*2),'Check: 360° ÷ '+(2*s)+' = '+dg(+(360/(2*s)).toFixed(1))+'.']);
  return mk('A <b>regular</b> polygon has '+(ext?'an exterior':'an interior')+' angle of <b>'+dg(ext?E:I)+'</b>. How many sides does it have?',String(s),W,
   ext?['n = 360° ÷ (exterior angle)']:['Exterior angle = 180° − '+dg(I)+' = '+dg(E),'n = 360° ÷ '+dg(E)],n);};
const gDiag=n=>{const s=ri(5,15),D=diagN(s);return mk('How many <b>diagonals</b> does a convex polygon with <b>'+s+'</b> sides have?',String(D),
  [[String(s*(s-3)),'Each diagonal is counted twice (once from each end): divide by 2.'],[String(s*(s-1)/2),'n(n − 1) ÷ 2 counts the sides too. Use n(n − 3) ÷ 2.'],[String(s-3),'That is the number of diagonals from ONE vertex only.'],[String(diagN(s+1)),'Use n = '+s+': '+s+' × '+(s-3)+' ÷ 2.']],
  ['Diagonals = n(n − 3) ÷ 2','From each vertex: n − 3 diagonals'],n);};
const gDiagN=n=>{const s=ri(5,14),D=diagN(s);return mk('A convex polygon has <b>'+D+'</b> diagonals. How many sides does it have?',String(s),
  [[String(D+3),'D + 3 would be right only for diagonals from ONE vertex.'],[String(s+1),'Check: '+(s+1)+' × '+(s-2)+' ÷ 2 = '+diagN(s+1)+'.'],[String(s-1),'Check: '+(s-1)+' × '+(s-4)+' ÷ 2 = '+diagN(s-1)+'.'],[String(2*D),'Solve n(n − 3) ÷ 2 = '+D+', i.e. n(n − 3) = '+2*D+'.']],
  ['n(n − 3) ÷ 2 = '+D+' → n(n − 3) = '+2*D,'Try numbers: which n times (n − 3) gives '+2*D+'?'],n);};
const gPolyFacts=factQ([
 ['The sum of the measures of the exterior angles (one at each vertex) of a convex hexagon is…','360°',[['720°','That is the INTERIOR sum of a hexagon.'],['1080°','Exterior angles of ANY convex polygon add up to 360°.'],['180°','That is the angle sum of a triangle.']],['Exterior sum = 360° for every convex polygon']],
 ['An interior angle and the exterior angle at the same vertex add up to…','180°',[['90°','They form a straight line.'],['360°','Only the exterior angles of the whole polygon add up to 360°.'],['(n − 2) × 180°','That is the sum of all the interior angles.']],['They are adjacent and form a straight angle']],
 ['A <b>regular</b> polygon has…','all sides equal and all angles equal',[['all sides equal only','A rhombus has equal sides but is not regular (angles differ).'],['all angles equal only','A rectangle has equal angles but is not regular (sides differ).'],['exactly one line of symmetry','A regular polygon has n lines of symmetry.']],['Regular = equal sides AND equal angles']],
 ['The diagonals drawn from ONE vertex of a convex polygon with n sides divide it into…','(n − 2) triangles',[['n triangles','Two sides next to the vertex do not make new triangles.'],['(n − 3) triangles','n − 3 is the number of diagonals from that vertex.'],['2n triangles','Count them on a pentagon: 3 triangles.']],['Try it on a pentagon: 2 diagonals, 3 triangles']],
 ['Which statement is true for every convex polygon?','the exterior angle sum is 360°',[['the interior angle sum is 360°','Only for quadrilaterals.'],['each interior angle is 120°','Only in a regular hexagon.'],['it has n diagonals','It has n(n − 3) ÷ 2 diagonals.']],['Exterior sum never changes']]]);
Object.assign(GEN,{polySum:gPolySum,polyN:gPolyN,polyMiss:gPolyMiss,extAlg:gExtAlg,regInt:gRegInt,regExt:gRegExt,regN:gRegN,diag:gDiag,diagN:gDiagN,polyFacts:gPolyFacts});

// ---------- whiteboard pieces ----------
Object.assign(BD,{
 // a polygon drawn side by side (first 55% of a..b), then the diagonals from vertex 0 (rest), cfg.all: every diagonal
 poly(n,cx,cy,r,c,a,b,all){const P=pPts(n,cx,cy,r),d=b-a,sd=d*.5/n;let s='';
  P.forEach((p,k)=>{const q=P[(k+1)%n];s+=BD.line(p[0],p[1],q[0],q[1],a+k*sd,a+(k+1)*sd,c,3);});
  const D=[];for(let i=0;i<(all?n:1);i++)for(let j=i+2;j<n;j++){if(i===0&&j===n-1)continue;if(j===i+n-1)continue;D.push([P[i],P[j]]);}
  const t0=a+d*.55,td=d*.4/Math.max(1,D.length);D.forEach((e,k)=>{s+=BD.line(e[0][0],e[0][1],e[1][0],e[1][1],t0+k*td,t0+(k+1)*td,'#f59e0b',2);});
  return s;}
});

// ---------- lab: build a polygon with a slider ----------
Object.assign(LAB,{
 polygonLab(box,cfg){const mode=cfg.mode||'sum';
  const T=(cfg.tasks||(mode==='sum'?[pick([5,6]),pick([7,8]),pick([9,10,12])]:mode==='reg'?[pick([5,6]),pick([8,9]),pick([10,12])]:[pick([5,6]),pick([7,8]),pick([9,10])])).map(Number);let i=0,cur=4;
  const goal=s=>mode==='sum'?'the interior angles add up to <b>'+dg(polySum(s))+'</b>':mode==='reg'?'each interior angle of the regular polygon is <b>'+dg(+regInt(s).toFixed(1))+'</b>':'the polygon has <b>'+diagN(s)+'</b> diagonals';
  const svg=s=>{const P=pPts(s,150,120,95);let g=`<polygon points="${P.map(p=>p.join(',')).join(' ')}" fill="#16a34a22" stroke="#16a34a" stroke-width="3"/>`;
   if(mode==='diag'){for(let x=0;x<s;x++)for(let y=x+2;y<s;y++){if(x===0&&y===s-1)continue;g+=`<line x1="${P[x][0]}" y1="${P[x][1]}" x2="${P[y][0]}" y2="${P[y][1]}" stroke="#f59e0b" stroke-width="1.5"/>`;}}
   else for(let y=2;y<s-1;y++)g+=`<line x1="${P[0][0]}" y1="${P[0][1]}" x2="${P[y][0]}" y2="${P[y][1]}" stroke="#f59e0b" stroke-width="2.5"/>`;
   P.forEach(p=>g+=`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#16a34a"/>`);
   return `<svg viewBox="0 0 300 240" class="nlsvg" role="img" aria-label="polygon with ${s} sides">${g}</svg>`;};
  const info=s=>mode==='sum'?`n = <b>${s}</b> · triangles = n − 2 = <b>${s-2}</b> · sum = ${s-2} × 180° = <b>${dg(polySum(s))}</b>`
   :mode==='reg'?`n = <b>${s}</b> · exterior = 360° ÷ ${s} = <b>${dg(+(360/s).toFixed(1))}</b> · interior = 180° − exterior = <b>${dg(+regInt(s).toFixed(1))}</b>`
   :`n = <b>${s}</b> · from each vertex: n − 3 = <b>${s-3}</b> · diagonals = ${s} × ${s-3} ÷ 2 = <b>${diagN(s)}</b>`;
  const draw=()=>{const t=T[i];
   box.innerHTML=`<div class="nl"><h3>⬠ Polygon lab ${i+1}/${T.length}</h3><p>Move the slider until ${goal(t)}. Then tap Check.</p>
    <div id="plS"></div><input type="range" id="plR" min="3" max="12" step="1" value="${cur}" aria-label="Number of sides n"><div class="nlv" id="plI"></div>
    <button class="big g" id="plC">✔ Check</button><div class="fb" id="plF"></div></div>`;
   const up=()=>{$('plS').innerHTML=svg(cur);$('plI').innerHTML=info(cur);};
   $('plR').oninput=e=>{cur=+e.target.value;up();};up();
   $('plC').onclick=()=>{const ok=cur===t;$('plF').className='fb '+(ok?'good':'hint');
    $('plF').innerHTML=ok?'✅ Right! A '+pName(t)+' has '+t+' sides.'+(i<T.length-1?' <button class="big g" id="plX">Next ▶</button>':' 🎉 Lab done!'):'🔁 Not yet: with n = '+cur+', '+goal(cur).replace(/<\/?b>/g,'')+'. Try again.';
    if(ok&&i<T.length-1)$('plX').onclick=()=>{i++;draw();};if(ok&&i===T.length-1&&typeof labDone==='function')labDone(cfg.name||'poly');};};
  draw();window.__labSolve=()=>{for(let k=0;k<T.length;k++){const r=$('plR');r.value=String(T[k]);r.oninput({target:r});$('plC').click();if(k<T.length-1)$('plX').click();}};
 }
});
Object.assign(HELP,{polySum,regInt,diagN,pName,dg});
