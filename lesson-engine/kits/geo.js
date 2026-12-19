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

// ================= triangles: isosceles, equilateral, axis of symmetry, 30°-60°-90° (Unit 3 Lesson 5) =================
const lin1=(a,b)=>(a===1?'':a)+'x'+(b?' + '+b:'');               // ax + b
const uniqW=(ans,W)=>{const s=new Set([ans]);return W.filter(w=>{if(s.has(w[0])||/NaN|-|\./.test(w[0]))return false;s.add(w[0]);return true;});};
const gIsoBase=n=>{const v=pick([2,3,4,5,7,8,9,10,11,12,13,14])*10,b=(180-v)/2;return mk('In an <b>isosceles</b> triangle the <b>vertex angle</b> measures <b>'+dg(v)+'</b>. Each <b>base angle</b> measures…',dg(b),
  uniqW(dg(b),[[dg(180-v),'Share 180° − '+dg(v)+' between the TWO base angles: divide by 2.'],[dg(v),'The base angles are equal to EACH OTHER, not to the vertex angle.'],[dg(90-v/2+10),'Check: '+dg(v)+' + 2 × base angle must be 180°.'],[dg(180-2*v>0?180-2*v:b+5),'That rule finds the vertex from the base angle. Here: (180° − '+dg(v)+') ÷ 2.']]),
  ['The two base angles are congruent','base angle = (180° − vertex) ÷ 2'],n);};
const gIsoVert=n=>{const b=pick([25,30,35,40,45,50,55,65,70,75,80,85]),v=180-2*b;return mk('In an <b>isosceles</b> triangle each <b>base angle</b> measures <b>'+dg(b)+'</b>. The <b>vertex angle</b> measures…',dg(v),
  uniqW(dg(v),[[dg(180-b),'There are TWO base angles of '+dg(b)+': subtract both.'],[dg(b),'Only the two base angles are equal.'],[dg((180-b)/2),'That would be the rule for base angles. Here: 180° − 2 × '+dg(b)+'.'],[dg(2*b),'That is the sum of the base angles. Subtract it from 180°.']]),
  ['The two base angles are equal','vertex = 180° − 2 × '+dg(b)],n);};
const gIsoAlg=n=>{const x=ri(2,9),a=ri(2,5),c=ri(1,a-1),b=ri(1,6),d=(a-c)*x+b,S=a*x+b;
  return mk('In △ABC, <b>m(∠B) = m(∠C)</b>. AB = ('+lin1(a,b)+') cm and AC = ('+lin1(c,d)+') cm. Find <b>x</b>.',String(x),
   uniqW(String(x),[[String(d-b),'Collect the x terms too: '+(a-c)+'x = '+(d-b)+'.'],[String(x+1),'Check: AB would be '+(a*(x+1)+b)+' and AC '+(c*(x+1)+d)+'.'],[String(S),'That is the length of each side, not x.'],[String(x+2),'Solve '+lin1(a,b)+' = '+lin1(c,d)+' again.']]),
   ['Two congruent angles → the sides opposite them are congruent: AB = AC',lin1(a,b)+' = '+lin1(c,d)],n);};
const gEquiP=n=>{const x=ri(2,8),a=ri(2,4),c=ri(1,a-1),b=ri(1,5),d=(a-c)*x+b,S=a*x+b;
  return mk('△ABC is <b>equilateral</b>. AB = ('+lin1(a,b)+') cm and BC = ('+lin1(c,d)+') cm. Its <b>perimeter</b> is…',S*3+' cm',
   uniqW(S*3+' cm',[[S+' cm','That is ONE side. An equilateral triangle has 3 equal sides.'],[x+' cm','That is x. Find the side, then × 3.'],[S*2+' cm','There are 3 sides, not 2.'],[(S+1)*3+' cm','Check the side: '+lin1(a,b)+' with x = '+x+' is '+S+'.']]),
   ['Equilateral: AB = BC','Solve for x, then perimeter = 3 × side'],n);};
const gSymSeg=n=>{const x=ri(2,9),a=ri(2,4),b=ri(1,5),L=a*x+b;
  return mk('The straight line ℓ is the <b>axis of symmetry</b> of AB, and the point C lies on ℓ. CA = ('+lin1(a,b)+') cm and CB = '+L+' cm. Find <b>x</b>.',String(x),
   uniqW(String(x),[[String(L-b),'Divide by '+a+' too: '+a+'x = '+(L-b)+'.'],[String(Math.round(L/a)===L/a?L/a:x+3),'Subtract '+b+' first, then divide by '+a+'.'],[String(x+1),'Check: '+a+' × '+(x+1)+' + '+b+' = '+(a*(x+1)+b)+', not '+L+'.'],[String(L),'CA = CB, so '+lin1(a,b)+' = '+L+'; solve for x.']]),
   ['Every point on the axis of symmetry of a segment is equidistant from its ends','CA = CB'],n);};
const gIsoMed=n=>{const k=ri(3,12),t=ri(10,40),ang=Math.random()<.5;
  return ang?mk('In △ABC, AB = AC, <b>AD ⊥ BC</b> and m(∠BAC) = '+dg(2*t)+'. Then m(∠BAD) =',dg(t),
    uniqW(dg(t),[[dg(2*t),'That is the whole vertex angle; AD cuts it into two equal halves.'],[dg(90-t),'That is m(∠B), the base angle.'],[dg(90),'90° is the angle at D, between AD and BC.'],[dg(180-2*t),'Use: the perpendicular from the vertex bisects the vertex angle.']]),
    ['In an isosceles triangle, the perpendicular from the vertex to the base bisects the vertex angle'],n)
   :mk('In △ABC, AB = AC and <b>AD bisects ∠BAC</b>, where D ∈ BC. If BC = '+2*k+' cm, then BD =',k+' cm',
    uniqW(k+' cm',[[2*k+' cm','That is all of BC. D is its midpoint.'],[k/2+' cm','D cuts BC into 2 equal parts, not 4.'],[(k+2)+' cm','The bisector of the vertex angle bisects the base: '+2*k+' ÷ 2.'],[(2*k+2)+' cm','BD is half of BC.']]),
    ['The bisector of the vertex angle of an isosceles triangle bisects the base and is perpendicular to it'],n);};
const gT30=n=>{const s=ri(2,15),back=Math.random()<.5;
  return back?mk('In △ABC, m(∠B) = 90°, m(∠A) = 30° and <b>BC = '+s+' cm</b>. The hypotenuse AC =',2*s+' cm',
    uniqW(2*s+' cm',[[s/2+' cm','BC is HALF of the hypotenuse, so AC = 2 × BC.'],[s+' cm','The hypotenuse is the longest side.'],[3*s+' cm','Double, not triple.'],[(s+30)+' cm','Use the side lengths, not the angle.']]),
    ['BC is opposite the 30° angle','side opposite 30° = ½ hypotenuse'],n)
   :mk('In △ABC, m(∠B) = 90°, m(∠C) = 60° and the hypotenuse <b>AC = '+2*s+' cm</b>. Then <b>BC</b> =',s+' cm',
    uniqW(s+' cm',[[2*s+' cm','That is the hypotenuse itself.'],[4*s+' cm','Half, not double.'],[(s+1)+' cm','Half of '+2*s+' is '+s+'.'],[(2*s-1)+' cm','The side opposite 30° is HALF the hypotenuse.']]),
    ['m(∠A) = 180° − 90° − 60° = 30°, and BC is opposite ∠A','side opposite 30° = ½ hypotenuse'],n);};
const gIsoFacts=factQ([
 ['How many axes of symmetry does an <b>equilateral</b> triangle have?','3',[['1','That is an isosceles (not equilateral) triangle.'],['0','That is a scalene triangle.'],['6','A triangle has only 3 vertices; each axis passes through one.']],['One axis from each vertex, perpendicular to the opposite side']],
 ['How many axes of symmetry does a <b>scalene</b> triangle have?','0',[['1','Only isosceles triangles have an axis.'],['3','Only equilateral triangles have 3.'],['2','No triangle has exactly 2 axes.']],['No two sides are equal']],
 ['Each angle of an <b>equilateral</b> triangle measures…','60°',[['90°','The three angles share 180°.'],['45°','That is in a right isosceles triangle.'],['180°','180° is the SUM of the three angles.']],['Equilateral → equiangular: 180° ÷ 3']],
 ['If two angles of a triangle are congruent, then…','the sides opposite them are congruent',[['the triangle is right-angled','Not necessarily: 50°, 50°, 80° is not right-angled.'],['the triangle is equilateral','Only if ALL THREE angles are congruent.'],['the third angle is 90°','80°, 50°, 50° shows that is false.']],['Converse of the isosceles triangle theorem']],
 ['The axis of symmetry of a line segment is the straight line that is…','perpendicular to it through its midpoint',[['parallel to it','A parallel line never meets the segment.'],['through one of its ends','It passes through the MIDPOINT.'],['any line through its midpoint','It must also be perpendicular.']],['⊥ + midpoint']],
 ['In an isosceles triangle, the median from the vertex to the base is also…','the bisector of the vertex angle and ⊥ to the base',[['equal to the base','No: it joins the vertex to the midpoint of the base.'],['parallel to the base','It meets the base at its midpoint.'],['equal to a leg','It is shorter than each leg.']],['It lies on the axis of symmetry']]]);
const gTriAxes=gIsoFacts;
Object.assign(GEN,{isoBase:gIsoBase,isoVert:gIsoVert,isoAlg:gIsoAlg,equiP:gEquiP,symSeg:gSymSeg,isoMed:gIsoMed,t30:gT30,isoFacts:gIsoFacts});

// a triangle SVG: P=[[x,y]x3], opt {lab:['A','B','C'], ang:[t,t,t], tick:[[i,j,k]..] (k ticks on side i-j), axis:[[x1,y1],[x2,y2]], c}
const triSVG=(P,o)=>{o=o||{};const c=o.c||'#16a34a',L=o.lab||['A','B','C'],G=[(P[0][0]+P[1][0]+P[2][0])/3,(P[0][1]+P[1][1]+P[2][1])/3];
 let g=`<polygon points="${P.map(p=>p.join(',')).join(' ')}" fill="${c}22" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`;
 if(o.axis)g+=`<line x1="${o.axis[0][0]}" y1="${o.axis[0][1]}" x2="${o.axis[1][0]}" y2="${o.axis[1][1]}" stroke="#d97706" stroke-width="2.5" stroke-dasharray="7 6"/>`;
 (o.tick||[]).forEach(([i,j,k])=>{const m=[(P[i][0]+P[j][0])/2,(P[i][1]+P[j][1])/2],dx=P[j][0]-P[i][0],dy=P[j][1]-P[i][1],l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l;
  for(let t=0;t<k;t++){const o2=(t-(k-1)/2)*6,cx=m[0]+ux*o2,cy=m[1]+uy*o2;g+=`<line x1="${cx-uy*8}" y1="${cy+ux*8}" x2="${cx+uy*8}" y2="${cy-ux*8}" stroke="#dc2626" stroke-width="2.5"/>`;}});
 P.forEach((p,i)=>{const dx=p[0]-G[0],dy=p[1]-G[1],l=Math.hypot(dx,dy)||1;
  g+=`<text x="${p[0]+dx/l*16}" y="${p[1]+dy/l*16+5}" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor">${L[i]}</text>`;
  if(o.ang&&o.ang[i]!=null)g+=`<text x="${p[0]-dx/l*30}" y="${p[1]-dy/l*30+5}" text-anchor="middle" font-size="14" font-weight="700" fill="#2563eb">${o.ang[i]}</text>`;});
 return `<svg viewBox="0 0 300 ${o.h||230}" class="nlsvg" role="img" aria-label="${o.aria||'triangle'}">${g}</svg>`;};
const isoPts=v=>{const r=v*Math.PI/360,L=Math.min(190,135/Math.sin(r),180/Math.cos(r)),h=L*Math.cos(r),w=L*Math.sin(r);return [[150,205-h],[150-w,205],[150+w,205]];};
const fx1t=v=>+(+v).toFixed(1);

// whiteboard: isosceles triangle (legs first, then base, then the dashed axis if axis)
Object.assign(BD,{
 iso(cx,top,bot,half,c,a,b,axis){const d=b-a,A=[cx,top],B=[cx-half,bot],C=[cx+half,bot];
  let s=BD.line(A[0],A[1],B[0],B[1],a,a+d*.25,c,3)+BD.line(A[0],A[1],C[0],C[1],a+d*.25,a+d*.5,c,3)+BD.line(B[0],B[1],C[0],C[1],a+d*.5,a+d*.7,c,3);
  if(axis)s+=BD.line(cx,top-8,cx,bot+12,a+d*.75,b,'#d97706',2);return s;}
});

// play widget (explore, no right/wrong) + lab for triangles
Object.assign(LAB,{
 triPlay(box,cfg){const mode=cfg.mode||'iso';
  const R={iso:[20,160,5,cfg.v||40,'Vertex angle'],equi:[2,18,1,cfg.b||6,'Base length (cm)'],sym:[60,240,5,cfg.x||110,'Move the top vertex'],h30:[2,20,1,cfg.h||8,'Hypotenuse (cm)']}[mode];let v=R[3];
  box.innerHTML=`<div><h3>🎮 Play: change the triangle</h3><p style="margin:0">${cfg.say||'Move the slider.'}</p><div id="tpS"></div>
   <input type="range" id="tpR" min="${R[0]}" max="${R[1]}" step="${R[2]}" value="${v}" aria-label="${R[4]}" style="width:100%;height:44px;accent-color:#16a34a"><div class="pv" id="tpO"></div></div>`;
  const up=()=>{let svg,o=[];
   if(mode==='iso'){const b=(180-v)/2;svg=triSVG(isoPts(v),{ang:[dg(v),dg(b),dg(b)],tick:[[0,1,1],[0,2,1]],axis:cfg.axis?[[150,20],[150,215]]:null});
    o.push('Vertex angle = <b>'+dg(v)+'</b>','Each base angle = (180° − '+v+'°) ÷ 2 = <b>'+dg(fx1t(b))+'</b>');if(v===60)o.push('🎉 All three angles are 60°: the triangle is <b>equilateral</b>!');}
   else if(mode==='equi'){const L=10,t=Math.asin(v/2/L)*360/Math.PI,b=(180-t)/2,P=isoPts(t);svg=triSVG(P,{ang:[dg(Math.round(t)),dg(Math.round(b)),dg(Math.round(b))],tick:v===L?[[0,1,1],[0,2,1],[1,2,1]]:[[0,1,1],[0,2,1]]});
    o.push('AB = AC = <b>10 cm</b>, BC = <b>'+v+' cm</b>','Angles ≈ '+[t,b,b].map(z=>dg(Math.round(z))).join(', '));
    o.push(v===L?'🎉 Three equal sides → three equal angles of <b>60°</b>: equilateral = equiangular!':'Only two sides equal → only the two base angles are equal.');}
   else if(mode==='sym'){const P=[[v,44],[60,200],[240,200]],ab=Math.hypot(v-60,156)/18,ac=Math.hypot(v-240,156)/18,eq=Math.abs(ab-ac)<.05;
    svg=triSVG(P,{tick:eq?[[0,1,1],[0,2,1],[1,2,1]]:[],axis:eq?[[150,30],[150,212]]:null,h:225});
    o.push('AB = <b>'+fx1t(ab)+' cm</b>, AC = <b>'+fx1t(ac)+' cm</b>, BC = <b>10 cm</b>');
    o.push(eq?'🎉 AB = AC = BC: equilateral, <b>3 axes</b> of symmetry (the dashed one is through A).':'AB ≠ AC: no axis through A. Find the spot where A is equidistant from B and C.');}
   else{const s=v/2,sc=Math.min(30,230/v),H=v*sc,B=[50,215],C=[50+H*Math.sqrt(3)/2,215],A=[50,215-H/2];
    svg=triSVG([A,B,C],{lab:['A','B','C'],ang:[dg(60),'90°',dg(30)],aria:'30-60-90 triangle'});
    o.push('Hypotenuse AC = <b>'+v+' cm</b>','Side AB, opposite the 30° angle = '+v+' ÷ 2 = <b>'+fx1t(s)+' cm</b>');}
   $('tpS').innerHTML=svg;$('tpO').innerHTML=o.join('<br>');};
  $('tpR').oninput=e=>{v=+e.target.value;up();};up();},
 triLab(box,cfg){const mode=cfg.mode||'iso',T=(cfg.tasks||(mode==='iso'?[pick([70,65]),pick([50,40]),pick([30,25])]:[pick([3,4]),pick([6,7]),pick([9,10])])).map(Number);let i=0,cur=mode==='iso'?90:10;
  const goal=t=>mode==='iso'?'each <b>base angle</b> is <b>'+dg(t)+'</b>':'the side opposite the 30° angle is <b>'+t+' cm</b>';
  const want=t=>mode==='iso'?180-2*t:2*t;
  const draw=()=>{const t=T[i];
   box.innerHTML=`<div class="nl"><h3>🔺 Triangle lab ${i+1}/${T.length}</h3><p>Move the slider until ${goal(t)}. Then tap Check.</p>
    <div id="tlS"></div><input type="range" id="tlR" min="${mode==='iso'?10:2}" max="${mode==='iso'?170:20}" step="${mode==='iso'?5:1}" value="${cur}" aria-label="${mode==='iso'?'Vertex angle':'Hypotenuse'}"><div class="nlv" id="tlI"></div>
    <button class="big g" id="tlC">✔ Check</button><div class="fb" id="tlF"></div></div>`;
   const up=()=>{if(mode==='iso'){const b=(180-cur)/2;$('tlS').innerHTML=triSVG(isoPts(cur),{ang:[dg(cur),dg(b),dg(b)],tick:[[0,1,1],[0,2,1]]});$('tlI').innerHTML='vertex = <b>'+dg(cur)+'</b> · each base angle = (180° − '+cur+'°) ÷ 2 = <b>'+dg(fx1t(b))+'</b>';}
    else{const sc=Math.min(30,230/cur),H=cur*sc;$('tlS').innerHTML=triSVG([[50,215-H/2],[50,215],[50+H*Math.sqrt(3)/2,215]],{ang:[dg(60),'90°',dg(30)]});$('tlI').innerHTML='hypotenuse = <b>'+cur+' cm</b> · side opposite 30° = '+cur+' ÷ 2 = <b>'+fx1t(cur/2)+' cm</b>';}};
   $('tlR').oninput=e=>{cur=+e.target.value;up();};up();
   $('tlC').onclick=()=>{const ok=cur===want(t);$('tlF').className='fb '+(ok?'good':'hint');
    $('tlF').innerHTML=ok?'✅ Right!'+(i<T.length-1?' <button class="big g" id="tlX">Next ▶</button>':' 🎉 Lab done!'):'🔁 Not yet: '+(mode==='iso'?'the base angle is now '+dg(fx1t((180-cur)/2))+'. Try again.':'half of '+cur+' is '+fx1t(cur/2)+' cm. Try again.');
    if(ok&&i<T.length-1)$('tlX').onclick=()=>{i++;draw();};if(ok&&i===T.length-1&&typeof labDone==='function')labDone(cfg.name||'tri');};};
  draw();window.__labSolve=()=>{for(let k=0;k<T.length;k++){const r=$('tlR');r.value=String(want(T[k]));r.oninput({target:r});$('tlC').click();if(k<T.length-1)$('tlX').click();}};
 }
});
Object.assign(HELP,{triSVG,isoPts,lin1});
