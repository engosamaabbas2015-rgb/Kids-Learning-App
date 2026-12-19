// kits/math.js: Math kit (generators, interval engine, labs). Needs kits/core.js first.
// mathkit.js: shared helpers, question generators and interactive labs for the spec-driven math units.
// Used by mathunit.js (the interpreter) via mkunit.py. A spec names generators from GEN, or writes template questions (see tplGen).
// Runs after core.js/labs.js. Nothing here is lesson content: lesson content lives in math8/*.json.
const RT=n=>'√'+n,CT=n=>'∛'+n,NEG='−';
const sg=n=>n<0?NEG+(-n):String(n);
const SQ=[...Array(13)].map((_,k)=>k*k),CB=[...Array(6)].map((_,k)=>k*k*k);
const isSq=n=>n>=0&&Number.isInteger(Math.sqrt(n))&&Math.round(Math.sqrt(n))**2===n;
const isCb=n=>{const r=Math.round(Math.cbrt(n));return r*r*r===n;};
const others=(arr,x,k)=>shuffle(arr.filter(y=>y!==x)).slice(0,k);

// ---------- E: rational, irrational or not real ----------
const KIND=['Rational (ℚ)','Irrational (ℚ′)','Not a real number'];
const NUMS=[
 ['0.6',0,'0.6 = 6/10, a fraction of two integers.'],[NEG+'7',0,NEG+'7 = '+NEG+'7/1.'],[RT(49),0,RT(49)+' = 7, and 49 is a perfect square.'],[CT('('+NEG+'27)'),0,CT('('+NEG+'27)')+' = '+NEG+'3: '+NEG+'27 is a perfect cube.'],
 ['5/8',0,'It is already a/b with b ≠ 0.'],['0.4̅',0,'A repeating decimal: 0.4̅ = 4/9.'],[RT('(9/16)'),0,RT('(9/16)')+' = 3/4.'],[CT(64),0,CT(64)+' = 4.'],['12%',0,'12% = 12/100.'],
 [NEG+RT(81),0,NEG+RT(81)+' = '+NEG+'9.'],['2 1/3',0,'2 1/3 = 7/3.'],['0',0,'0 = 0/1.'],
 [RT(11),1,'11 is not a perfect square.'],[CT(9),1,'9 is not a perfect cube.'],['π',1,'π ≈ 3.14159… never ends and never repeats.'],['φ',1,'The golden ratio φ ≈ 1.618… is irrational.'],
 [RT(5)+' + 2',1,RT(5)+' is irrational, and adding 2 keeps it irrational.'],['3'+RT(2),1,RT(2)+' is irrational, and 3 × an irrational number is irrational.'],[CT(20),1,'20 is not a perfect cube.'],
 [NEG+RT(7),1,'7 is not a perfect square.'],['1 + π',1,'π is irrational.'],[RT(50),1,'50 is not a perfect square (49 is, 64 is).'],[RT(16)+' + '+CT(4),1,RT(16)+' = 4 is rational, but '+CT(4)+' is irrational.'],
 [RT('('+NEG+'9)'),2,'No real number times itself gives a negative number.'],[RT('('+NEG+'2)'),2,'A square root of a negative number is not real.']];
const gClass=n=>{const x=pick(NUMS);
 return mk('Mission check: what is <b>'+x[0]+'</b>?',KIND[x[1]],KIND.filter((_,k)=>k!==x[1]).map(k=>[k,x[2]]),
  ['Can you write it as a/b with integers a, b and b ≠ 0?','√ of a perfect square (4, 9, 16 …) or ∛ of a perfect cube (8, 27 …) is rational.',x[2]],n);};

// ---------- between which two consecutive integers? ----------
const pickBetween=(cube)=>{if(cube){const k=ri(1,4);return {k,n:ri(k**3+1,(k+1)**3-1)};}const k=ri(2,11);return {k,n:ri(k*k+1,(k+1)*(k+1)-1)};};
const gBetween=n=>{const cube=Math.random()<.35,neg=!cube&&Math.random()<.25,p=pickBetween(cube),k=p.k,v=(neg?NEG:'')+(cube?CT(p.n):RT(p.n));
 const pr=(a,b)=>neg?NEG+(b)+' and '+NEG+(a):a+' and '+b,sq=cube?(x=>x**3):(x=>x*x);
 const ans=pr(k,k+1),half=Math.floor(p.n/(cube?3:2));
 const wr=[[pr(k-1,k),sq(k)+' < '+p.n+' < '+sq(k+1)+', so look at '+k+' and '+(k+1)+'.'],[pr(k+1,k+2),sq(k+1)+' is already bigger than '+p.n+'.'],
  [pr(half,half+1),'Careful: '+(cube?'∛':'√')+' is not dividing by '+(cube?3:2)+'.']];
 return mk('Between which two consecutive integers is <b>'+v+'</b>?',ans,wr,
  ['List the perfect '+(cube?'cubes: 1, 8, 27, 64, 125':'squares: 4, 9, 16, 25, 36, 49 …')+'. Which two is '+p.n+' between?',sq(k)+' < '+p.n+' < '+sq(k+1)+' → '+k+' < '+(cube?CT(p.n):RT(p.n))+' < '+(k+1)+(neg?' → flip for the minus sign.':'')],n);};

// ---------- closer to which integer? ----------
const gCloser=n=>{let k,m;do{k=ri(2,10);m=ri(k*k+1,(k+1)*(k+1)-1);}while(m-k*k===(k+1)*(k+1)-m);
 const near=(m-k*k)<((k+1)*(k+1)-m)?k:k+1,far=near===k?k+1:k;
 return mk('<b>'+RT(m)+'</b> is closest to which integer?',String(near),[[String(far),m+' is closer to '+near*near+' than to '+far*far+'.'],[String(Math.round(m/2)),'√ is not half of the number.'],String(near===k?k-1:k+2),String(near===k?k+2:k-1)],
  [k*k+' < '+m+' < '+(k+1)*(k+1)+' → '+k+' < '+RT(m)+' < '+(k+1),'Is '+m+' nearer to '+k*k+' or to '+(k+1)*(k+1)+'?'],n);};

// ---------- estimate ----------
const near=m=>{const k=Math.floor(Math.sqrt(m));return (m-k*k)<((k+1)*(k+1)-m)?k:k+1;};
const gEst=n=>{let m;do{m=ri(5,120);}while(isSq(m)||(m-Math.floor(Math.sqrt(m))**2)===((Math.floor(Math.sqrt(m))+1)**2-m));
 const r=near(m),o=r===Math.floor(Math.sqrt(m))?r+1:r-1,t=ri(0,2);
 if(t===0){const a=ri(2,4);return mk('Estimate <b>'+a+RT(m)+'</b>',String(a*r),[[String(a*o),RT(m)+' is closer to '+r+' than to '+o+'.'],[String(r),'Do not forget to multiply by '+a+'.'],String(a*r+a),String(a*r-a),String(a*m)],
  ['First: '+RT(m)+' ≈ '+r,'Then '+a+' × '+r+' = '+a*r],n);}
 const a=ri(r+1,r+9),plus=t===1,v=plus?a+r:a-r;
 return mk('Estimate <b>'+(plus?RT(m)+' + '+a:a+' '+NEG+' '+RT(m))+'</b>',sg(v),[[sg(plus?a+o:a-o),RT(m)+' is closer to '+r+' than to '+o+'.'],[sg(plus?a-r:a+r),'Check the sign: it is '+(plus?'+':NEG)+'.'],sg(plus?a+m:a-m),sg(v+1)],
  ['First: '+RT(m)+' ≈ '+r,(plus?r+' + '+a:a+' '+NEG+' '+r)+' = '+sg(v)],n);};

// ---------- ∈ ∉ ⊂ ⊄ ----------
const SYM=[['√7','ℝ','∈'],['√7','ℚ','∉'],[NEG+'4','ℕ','∉'],['∛8','ℤ','∈'],['ℕ','ℤ','⊂'],['ℚ′','ℚ','⊄'],['{2, √3}','ℚ','⊄'],['{0, √16}','ℤ','⊂'],
 ['√('+NEG+'1)','ℝ','∉'],['ℤ','ℚ′','⊄'],['π','ℚ′','∈'],['{'+NEG+'1, 5}','ℕ','⊄'],['ℚ','ℝ','⊂'],['0.3̅','ℚ′','∉'],['ℚ′','ℝ','⊂']];
const SYMW={'∈':'belongs to (one element)','∉':'does not belong to (one element)','⊂':'is a subset of (a set)','⊄':'is not a subset of (a set)'};
const gSym=n=>{const s=pick(SYM),isSet=/^[{ℕℤℚℝ]/.test(s[0]);
 return mk('Choose the symbol: <b>'+s[0]+' … '+s[1]+'</b>',s[2],['∈','∉','⊂','⊄'].filter(x=>x!==s[2]).map(x=>[x,x+' means “'+SYMW[x]+'”. '+(isSet?'Here the left side is a SET.':'Here the left side is one NUMBER.')]),
  [isSet?'The left side is a set → use ⊂ or ⊄.':'The left side is one number → use ∈ or ∉.','ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ and ℚ′ ⊂ ℝ. ℚ and ℚ′ share nothing.'],n);};

// ---------- solve ax² + b = c  /  ax³ + b = c ----------
const SETS=['ℚ','ℚ′','ℝ'];
const lhs=(a,p,b)=>(a===1?'':a)+'x'+p+(b?(b>0?' + '+b:' '+NEG+' '+(-b)):'');
const gSolve2=n=>{const a=ri(1,5),b=pick([-9,-6,-5,-3,-2,-1,1,2,3,4,7,8]),kind=ri(0,2),S=pick(SETS);
 const m=kind===0?pick([4,9,16,25,36]):kind===1?pick([2,3,5,6,7,10,11]):-pick([1,4,9]),c=a*m+b,r=Math.sqrt(Math.abs(m));
 const both=kind===1?'{'+NEG+RT(m)+', '+RT(m)+'}':'{'+NEG+r+', '+r+'}',ok=kind===2?false:kind===0?S!=='ℚ′':S!=='ℚ',ans=ok?both:'∅';
 const why=kind===2?'x² = '+sg(m)+': no real number squared is negative.':kind===0?'x = ±'+r+' is rational'+(S==='ℚ′'?', but x must be in ℚ′.':'.'):'x = ±'+RT(m)+' is irrational'+(S==='ℚ'?', but x must be in ℚ.':'.');
 const w=[[kind===1?'{'+RT(m)+'}':'{'+r+'}','x² = '+sg(m)+' has TWO roots: + and '+NEG+'.'],[ok?'∅':both,why],['{'+sg(m)+'}','x² = '+sg(m)+' → take the square root.'],['{'+NEG+Math.abs(m)+', '+Math.abs(m)+'}','Do not forget the square root: x² = '+sg(m)+'.']];
 return mk('Find the solution set: <b>'+lhs(a,'²',b)+' = '+sg(c)+'</b>, x ∈ '+S,ans,w,
  ['Move '+sg(b)+' to the other side, then divide by '+a+': x² = '+sg(m)+'.',why],n);};
const gSolve3=n=>{const a=ri(1,4),b=pick([-7,-4,-2,-1,1,3,5,6]),perf=Math.random()<.6,S=pick(SETS);
 const k=perf?pick([-4,-3,-2,-1,1,2,3,4]):0,m=perf?k**3:pick([2,3,5,6,7,9,10,-4,-5,-9]),c=a*m+b;
 const root=perf?sg(k):CT(m<0?'('+NEG+(-m)+')':m),ok=perf?S!=='ℚ′':S!=='ℚ',ans=ok?'{'+root+'}':'∅';
 const why='x³ = '+sg(m)+' → x = '+root+(perf?' (rational)':' (irrational)')+(ok?'.':', but x must be in '+S+'.');
 return mk('Find the solution set: <b>'+lhs(a,'³',b)+' = '+sg(c)+'</b>, x ∈ '+S,ans,
  [['{'+(perf?NEG+Math.abs(k)+', '+Math.abs(k):NEG+root+', '+root)+'}','A cube has only ONE real root (unlike x²).'],[ok?'∅':'{'+root+'}',why],['{'+sg(Math.round(m/3))+'}','∛ is not dividing by 3.'],['{'+sg(m)+'}','x³ = '+sg(m)+' → take the cube root.']],
  ['Move '+sg(b)+' to the other side, then divide by '+a+': x³ = '+sg(m)+'.',why],n);};

// ---------- odd one out ----------
const gOdd=n=>{const want=Math.random()<.5?1:0,one=pick(NUMS.filter(x=>x[1]===want)),three=others(NUMS.filter(x=>x[1]===1-want),null,3);
 return mk('Which number is <b>'+(want?'irrational':'rational')+'</b>?',one[0],three.map(x=>[x[0],x[0]+' is '+(want?'rational':'irrational')+': '+x[2]]),
  ['Simplify each one: √ of a perfect square is a whole number.',one[2]],n);};
const factWhy=factQ([
 ['Why is <b>√12</b> irrational?','12 is not a perfect square',['12 is an even number','√12 is bigger than 3','12 is not a perfect cube'],['Perfect squares: 9, 16 … Is 12 one of them?']],
 ['Why is <b>∛(−64)</b> rational?','−64 is a perfect cube: ∛(−64) = −4',['It has a minus sign','64 is even','Every cube root is rational'],['(−4) × (−4) × (−4) = ?']],
 ['Why does <b>x² = −16</b> have no solution in ℝ?','No real number squared is negative',['16 is not a perfect square','The answer is −4','x must be in ℚ′'],['(−4)² = 16, not −16.']],
]);
const factSet=factQ([
 ['ℚ ∩ ℚ′ = ?','∅ (the empty set)',['ℝ','ℚ','{0}'],['Can one number be rational AND irrational?']],
 ['ℚ ∪ ℚ′ = ?','ℝ',['∅','ℤ','ℕ'],['Rational + irrational together = all the real numbers.']],
 ['Which statement is true?','ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ',['ℝ ⊂ ℚ','ℚ′ ⊂ ℚ','ℤ ⊂ ℕ'],['Natural numbers are inside the integers, inside the rationals, inside the reals.']],
 ['Which number is NOT a real number?','√(−16)',['−√16','∛(−16)','−16'],['A square root of a negative number is not real. A cube root of a negative number is fine.']],
 ['Which symbol is used between a SET and a set?','⊂ or ⊄',['∈ or ∉','= only','∩ only'],['∈ ∉ → one element · ⊂ ⊄ → a set']]]);



// ================= more helpers =================
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const sup=e=>String(e).replace(/[0-9-]/g,c=>c==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]);
const pw=(b,e)=>(/^[0-9a-zA-Z√∛]+$/.test(String(b))?b:'('+b+')')+sup(e);          // base^exponent with unicode superscript
const rad=(a,n,idx)=>{const r=(idx===3?'∛':'√')+n;return a===1?r:a===-1?NEG+r:sg(a)+r;};   // coefficient + radical: 3√5, −√2
const fr=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;if(d<0){n=-n;d=-d;}return d===1?sg(n):sg(n)+'/'+d;};   // simplified fraction text
const sqF=n=>{let k=1;for(let i=2;i*i<=n;i++)while(n%(i*i)===0){n/=i*i;k*=i;}return [k,n];};     // n = k² × m  (m square-free)
const cbF=n=>{let k=1;for(let i=2;i**3<=n;i++)while(n%(i**3)===0){n/=i**3;k*=i;}return [k,n];};   // n = k³ × m
const lin=(a,b)=>(a===1?'':a===-1?NEG:sg(a))+'x'+(b?(b>0?' + '+b:' '+NEG+' '+(-b)):'');

// ================= intervals =================
// a set = array of [lo,hi,lc,hc] (lc/hc: 1 = end included; lo/hi may be ±Infinity, never included)
const IV={
 norm(a){a=a.filter(x=>x[0]<x[1]||(x[0]===x[1]&&x[2]&&x[3])).sort((p,q)=>p[0]-q[0]||q[2]-p[2]);const o=[];
  for(const x of a){const l=o[o.length-1];if(l&&(x[0]<l[1]||(x[0]===l[1]&&(x[2]||l[3])))){if(x[1]>l[1]||(x[1]===l[1]&&x[3]>l[3])){l[1]=x[1];l[3]=x[3];}}else o.push(x.slice());}return o;},
 union:(a,b)=>IV.norm(a.concat(b)),
 inter(a,b){const o=[];for(const p of a)for(const q of b){let lo,lc,hi,hc;
   if(p[0]>q[0]){lo=p[0];lc=p[2];}else if(p[0]<q[0]){lo=q[0];lc=q[2];}else{lo=p[0];lc=p[2]&&q[2]?1:0;}
   if(p[1]<q[1]){hi=p[1];hc=p[3];}else if(p[1]>q[1]){hi=q[1];hc=q[3];}else{hi=p[1];hc=p[3]&&q[3]?1:0;}o.push([lo,hi,lc,hc]);}return IV.norm(o);},
 comp(a){a=IV.norm(a);if(!a.length)return [[-Infinity,Infinity,0,0]];const o=[];let pl=-Infinity,pc=1;     // pc: previous end is "included in the gap"
  for(const x of a){o.push([pl,x[0],pl===-Infinity?0:pc,x[2]?0:1]);pl=x[1];pc=x[3]?0:1;}o.push([pl,Infinity,pc,0]);return IV.norm(o);},
 diff:(a,b)=>IV.inter(a,IV.comp(b)),
 num:x=>x===Infinity?'∞':x===-Infinity?'−∞':sg(x),
 fmt(a){return a.length?a.map(x=>x[0]===x[1]?'{'+IV.num(x[0])+'}':(x[2]?'[':']')+IV.num(x[0])+', '+IV.num(x[1])+(x[3]?']':'[')).join(' ∪ '):'∅';},
 setb(x){const[l,h,lc,hc]=x;return l===-Infinity?'x '+(hc?'≤':'<')+' '+IV.num(h):h===Infinity?'x '+(lc?'≥':'>')+' '+IV.num(l):IV.num(l)+' '+(lc?'≤':'<')+' x '+(hc?'≤':'<')+' '+IV.num(h);},
 rnd(){const lo=ri(-6,2),hi=lo+ri(3,7);return [lo,hi,ri(0,1),ri(0,1)];},
 pair(){const a=ri(-6,0),c=a+ri(2,4),b=c+ri(2,4),d=b+ri(2,4);return [[[a,b,ri(0,1),ri(0,1)]],[[c,d,ri(0,1),ri(0,1)]]];}   // a<c<b<d: overlapping
};
const gIvNot=(n,mode)=>{const k=mode==='b'?ri(0,1):mode==='u'?ri(2,3):ri(0,3),a=ri(-6,3),b=a+ri(2,7),lc=ri(0,1),hc=ri(0,1);let x,ans,w;
 if(k<2){x=[a,b,lc,hc];ans=IV.fmt([x]);w=[[IV.fmt([[a,b,1-lc,1-hc]]),'Both ends are the opposite of what the inequality says.'],[IV.fmt([[a,b,1-lc,hc]]),'Check the left end: '+(lc?'≤ means the end IS included → [':'< means the end is NOT included → ]')+'.'],[IV.fmt([[a,b,lc,1-hc]]),'Check the right end: '+(hc?'≤ means included → ]':'< means not included → [')+'.'],[IV.fmt([[b,a,hc,lc]]),'The smaller number goes first.']];}
 else{const right=k===2,v=ri(-5,5),c=ri(0,1);x=right?[v,Infinity,c,0]:[-Infinity,v,0,c];ans=IV.fmt([x]);
  w=[[IV.fmt([right?[-Infinity,v,0,c]:[v,Infinity,c,0]]),'Look at the direction: which way does the set go?'],[IV.fmt([right?[v,Infinity,1-c,0]:[-Infinity,v,0,1-c]]),'The end '+IV.num(v)+' is '+(c?'included (≤ / ≥)':'not included (< / >)')+'.'],[(right?(c?'[':']')+sg(v)+', ∞]':']−∞, '+sg(v)+(c?']':'[')),'∞ is never included: its bracket always faces outwards.']];}
 return mk('Write as an interval: <b>{x : x ∈ ℝ, '+IV.setb(x)+'}</b>',ans,w,['≤ or ≥ → the end is included (closed bracket [ ]). < or > → not included (open bracket ] [ ).','Answer: '+ans],n);};
const gIvSet=(n,mode)=>{let x=IV.rnd();if(mode==='u'||(mode!=='b'&&Math.random()<.3))x=Math.random()<.5?[-Infinity,x[1],0,x[3]]:[x[0],Infinity,x[2],0];
 const S=y=>'x ∈ ℝ, '+IV.setb(y),ans=S(x),W=new Set(),fl=(y,a,b)=>{y=y.slice();if(a&&y[0]!==-Infinity)y[2]=1-y[2];if(b&&y[1]!==Infinity)y[3]=1-y[3];return y;};
 [[1,0],[0,1],[1,1]].forEach(([p,q])=>W.add(S(fl(x,p,q))));
 if(x[0]===-Infinity||x[1]===Infinity){const v=x[0]===-Infinity?x[1]:x[0],c=x[0]===-Infinity?x[3]:x[2];[c,1-c].forEach(cc=>W.add('x ∈ ℝ, x '+(x[0]===-Infinity?(cc?'≥':'>'):(cc?'≤':'<'))+' '+IV.num(v)));}
 W.delete(ans);
 return mk('Which inequality describes the interval <b>'+IV.fmt([x])+'</b>?',ans,[...W].map(w=>[w,'Check each end: a closed bracket [ ] means ≤ / ≥, an open bracket ] [ means < / >. And watch the direction.']),['[ ] = included (≤ ≥) · ] [ = not included (< >)'],n);};
const gIvMem=n=>{const a=ri(-5,1),b=a+ri(3,6),lc=ri(0,1),hc=ri(0,1),x=[a,b,lc,hc],t=ri(0,3);const mid=a+1,ans=t===0?(hc?b:a+1):t===1?(lc?a:mid):mid;
 const want=t===2?'not':'in';let inn,out;
 if(t<2){const el=t===0?b:a,inc=t===0?hc:lc;const q='Which number belongs to <b>'+IV.fmt([x])+'</b>?';
  if(!inc){return mk('Which number does <b>NOT</b> belong to <b>'+IV.fmt([x])+'</b>?',sg(el),[sg(a+1),sg(b-1),sg(a+2)].filter((v,i,ar)=>ar.indexOf(v)===i).map(v=>[v,v+' is strictly between '+sg(a)+' and '+sg(b)+', so it belongs.']),['An open bracket means the end is NOT in the set.',sg(el)+' is an open end.'],n);}
  return mk(q,sg(el),[sg(a-1),sg(b+1),sg(a-2),sg(b+2)].filter(v=>v!==sg(el)).map(v=>[v,v+' is outside the interval.']),['A closed bracket means the end IS in the set.'],n);}
 return mk('Which number belongs to <b>'+IV.fmt([x])+'</b>?',sg(mid),[sg(a-1),sg(b+1),sg(a-3),sg(b+2)].map(v=>[v,v+' is outside the interval.']),['The number must be between '+sg(a)+' and '+sg(b)+'.'],n);};
const OPS={'∪':[(x,y)=>IV.union(x,y),'union: everything in X or in Y (or both)'],'∩':[(x,y)=>IV.inter(x,y),'intersection: only what is in both X and Y'],'−':[(x,y)=>IV.diff(x,y),'difference X − Y: in X but not in Y'],'Y−X':[(x,y)=>IV.diff(y,x),'difference Y − X: in Y but not in X']};
const gIvOps=(n,mode)=>{const [X,Y]=IV.pair(),k=pick(mode==='ui'?['∪','∩']:mode==='dc'?['−','Y−X']:Object.keys(OPS)),r=a=>IV.fmt(a),res={};Object.keys(OPS).forEach(o=>res[o]=r(OPS[o][0](X,Y)));
 const name=k==='−'?'X − Y':k==='Y−X'?'Y − X':'X '+k+' Y',ans=res[k];
 return mk('X = <b>'+r(X)+'</b> and Y = <b>'+r(Y)+'</b>.<br>Find <b>'+name+'</b>',ans,Object.keys(OPS).filter(o=>o!==k&&res[o]!==ans).map(o=>[res[o],'That is the '+OPS[o][1]+'.']).concat([[r(IV.comp(X)),'That is the complement of X, not '+name+'.']]),
  ['Draw both on one number line. '+OPS[k][1].replace(/^[^:]*: ?/,'').replace(/^./,c=>c.toUpperCase())+'.','Watch each end: open or closed?'],n);};
const gIvComp=n=>{const X=IV.rnd();X[0]=X[0];const ans=IV.fmt(IV.comp([X])),same=IV.fmt([[-Infinity,X[0],0,X[2]],[X[1],Infinity,X[3],0]]),half=IV.fmt([[-Infinity,X[0],0,1-X[2]]]);
 return mk('Universal set U = ℝ. Find <b>X′</b> where X = <b>'+IV.fmt([X])+'</b>',ans,[[same,'The complement flips each end: an included end becomes excluded.'],[half,'The complement has TWO pieces: left of X and right of X.'],[IV.fmt([X]),'X′ is everything NOT in X.']],
  ['X′ = U − X = everything in ℝ that is not in X.','Left piece ]−∞, a· and right piece ·b, ∞[, with the ends flipped.'],n);};

// ================= radicals, laws, exponents (compact generators; spec can also use tpl) =================
const gRadAdd=n=>{const r=pick([2,3,5,6,7]),a=ri(1,8),b=ri(1,8),s=pick([1,-1]),v=a+s*b;if(v===0)return gRadAdd(n);
 const sym=s>0?'+':NEG,co=(x,y)=>x+(y<0?' − '+(-y):' + '+y);
 return mk('Simplify: <b>'+rad(a,r)+' '+sym+' '+rad(b,r)+'</b>',rad(v,r),[[rad(a-s*b,r),'Use the sign in the question: '+a+' '+sym+' '+b+' = '+v+'.'],[rad(v,r*2),'Never add the numbers under the root: the radicand stays '+r+'.'],[rad(v,r*r),'The radicand stays '+r+'. Only the coefficients change.'],[rad(a*b*s,r),'Add or subtract the coefficients: do not multiply them.']].filter(x=>x[0]!==rad(v,r)),
  ['Like radicals: same index and same number under the root.','Treat √'+r+' like x: '+a+'x '+sym+' '+b+'x = '+v+'x'],n);};
const gRatDen=n=>{const r=pick([2,3,5,7]);let k=ri(2,9);while(gcd(k,r)>1)k=ri(2,9);
 return mk('Make the denominator an integer: <b>'+k+'/√'+r+'</b>',k+'√'+r+'/'+r,[[k+'/'+r,'Multiply the top by √'+r+' too, not only the bottom.'],[k+'√'+r,'You multiplied the bottom too, so divide by '+r+'.'],[k+'√'+r+'/'+2*r,'√'+r+' × √'+r+' = '+r+', not '+2*r+'.'],['√'+r+'/'+k,'Do not flip the fraction.']],
  ['Multiply top and bottom by √'+r+'.','√'+r+' × √'+r+' = '+r],n);};
const gConj=n=>{const a=ri(1,6),b=pick([2,3,5,6,7,10,11]),ans=a*a-b;return mk('Simplify: <b>('+a+' + √'+b+')('+a+' '+NEG+' √'+b+')</b>',sg(ans),[[sg(a*a+b),'The middle terms cancel, and (√'+b+')(−√'+b+') = −'+b+', not +'+b+'.'],[sg(a*a),'Do not forget the second part: −('+b+').'],[sg(a-b),'Square the first number: '+a+'² = '+a*a+'.'],[sg(2*a),'The √ terms cancel each other.']],['(a + b)(a − b) = a² − b²','a² = '+a*a+', b² = '+b],n);};
const gInv=n=>{const t=ri(0,2),a=ri(2,7);let b=ri(2,7);while(b===a||gcd(a,b)>1)b=ri(2,9);
 if(t===0)return mk('The <b>additive inverse</b> of <b>'+sg(a)+'/'+b+'</b> is…',sg(-a)+'/'+b,[[b+'/'+sg(a),'That is the multiplicative inverse (flip).'],[a+'/'+b,'The additive inverse changes the SIGN.'],[sg(-b)+'/'+a,'Flip AND sign changed: too much.']],['a + (−a) = 0','Change only the sign.'],n);
 if(t===1)return mk('The <b>multiplicative inverse</b> of <b>'+a+'/'+b+'</b> is…',b+'/'+a,[[sg(-a)+'/'+b,'That is the additive inverse (sign change).'],[a+'/'+b,'The number itself, not its inverse.'],[sg(-b)+'/'+a,'Flip only: do not change the sign.']],['a × (1/a) = 1','Flip the fraction.'],n);
 const r=pick([2,3,5,7]);return mk('The <b>multiplicative inverse</b> of <b>√'+r+'</b> in simplest form is…','√'+r+'/'+r,[['1/√'+r,'Correct but not simplest: make the denominator an integer.'],[NEG+'√'+r,'That is the additive inverse.'],['√'+r,'The number itself, not its inverse.']],['The inverse of a is 1/a.','Then multiply top and bottom by √'+r+'.'],n);};
const gSqSimp=n=>{const k=ri(2,7),m=pick([2,3,5,6,7,10]),N=k*k*m,s=ri(0,1);return mk('Simplify: <b>√'+N+'</b>',rad(k,m),[[rad(m,k),'Only the perfect square comes out: √'+(k*k)+' = '+k+', and √'+m+' stays inside.'],[rad(k*k,m),'√'+(k*k)+' = '+k+', not '+(k*k)+'.'],[sg(k*m),'The √'+m+' cannot disappear: √'+N+' = √'+(k*k)+' × √'+m+' = '+k+'√'+m+'.'],['√'+N,'It can be simplified: '+N+' = '+(k*k)+' × '+m+'.']].filter(x=>x[0]!==rad(k,m)),['Find the largest perfect square factor of '+N+': '+(k*k)+'.',N+' = '+(k*k)+' × '+m+' → √'+(k*k)+' × √'+m],n);};
const gCbSimp=n=>{const k=ri(2,4),m=pick([2,3,5,6,7]),N=k**3*m;return mk('Simplify: <b>∛'+N+'</b>',rad(k,m,3),[[rad(k*k,m,3),'∛'+(k**3)+' = '+k+', not '+(k*k)+'.'],[rad(k**3,m,3),'The cube root of '+(k**3)+' is '+k+'.'],[rad(m,k,3),'Only the perfect cube comes out: ∛'+(k**3)+' = '+k+', and ∛'+m+' stays inside.'],['∛'+N,'It can be simplified: '+N+' = '+(k**3)+' × '+m+'.']].filter(x=>x[0]!==rad(k,m,3)),['Find the largest perfect CUBE factor of '+N+': '+(k**3)+'.',N+' = '+(k**3)+' × '+m],n);};
const gRootMul=n=>{const a=pick([2,3,5,6,7]),b=pick([2,3,5,6,7,8,10,12,18,20,27,32]),cube=Math.random()<.3,ix=cube?3:2,P=a*b,[k,m]=cube?cbF(P):sqF(P),ans=k===1?(cube?'∛':'√')+m:rad(k,m,ix);
 return mk('Simplify: <b>'+(cube?'∛':'√')+a+' × '+(cube?'∛':'√')+b+'</b>',ans,[[(cube?'∛':'√')+(a+b),'Roots multiply: the numbers under the root are MULTIPLIED, not added.'],[(cube?'∛':'√')+P+' (not simplified)',''],[sg(a*b),'The root sign stays after multiplying.']].filter(x=>x[0]!==ans&&x[1]).concat([[(cube?'∛':'√')+(P*2),'Multiply once: '+a+' × '+b+' = '+P+'.']]),['√a × √b = √(ab)','Then simplify '+(cube?'∛':'√')+P+'.'],n);};
const gPowMul=n=>{const b=pick([2,3,5,'x','a']),m=ri(2,6);let k=ri(2,6);while(k===m)k=ri(2,6);const t=ri(0,3);
 if(t===0)return mk('Simplify: <b>'+pw(b,m)+' × '+pw(b,k)+'</b>',pw(b,m+k),[[pw(b,m*k),'Same base, multiplying: ADD the exponents, not multiply.'],[pw(b,m+k+1),'Add the exponents exactly: '+m+' + '+k+' = '+(m+k)+'.'],[pw(b,m+k-1),'Add: '+m+' + '+k+' = '+(m+k)+'.']],['Same base: keep the base, add the exponents.'],n);
 if(t===1){const a=Math.max(m,k)+1,c=Math.min(m,k);return mk('Simplify: <b>'+pw(b,a)+' ÷ '+pw(b,c)+'</b>',pw(b,a-c),[[pw(b,a+c),'Dividing: SUBTRACT the exponents.'],[pw(b,a/c>1?Math.round(a/c):1),'Do not divide the exponents.'],[pw(b,c-a),'Top exponent minus bottom exponent: '+a+' − '+c+'.']],['Same base: keep the base, subtract the exponents.'],n);}
 if(t===2)return mk('Simplify: <b>('+pw(b,m)+')'+sup(k)+'</b>',pw(b,m*k),[[pw(b,m+k),'Power of a power: MULTIPLY the exponents.'],[pw(b,m**k),'Multiply the exponents: '+m+' × '+k+'.'],[pw(b,k)+'',m+' × '+k+' = '+m*k+'.']].filter(x=>x[0]!==pw(b,m*k)),['(aᵐ)ⁿ = aᵐⁿ'],n);
 return mk('Simplify: <b>'+pw(b,m)+' × '+pw(b,-k)+'</b>',pw(b,m-k),[[pw(b,m+k),'A negative exponent is subtracted when you add: m + (−k) = m − k.'],[pw(b,k-m),'Add the exponents in order: '+m+' + ('+sg(-k)+').'],[pw(b,m*-k),'Add, do not multiply.']].filter(x=>x[0]!==pw(b,m-k)),['Same base: add the exponents, even when one is negative.'],n);};
const gNegExp=n=>{const b=pick([2,3,4,5,10]),e=ri(1,4),t=ri(0,2);
 if(t===0)return mk('Evaluate: <b>'+pw(b,-e)+'</b>','1/'+b**e,[[sg(-(b**e)),'A negative exponent does NOT make the number negative.'],[String(b**e),'A negative exponent means the INVERSE: 1 over the power.'],['1/'+b*e,'First find the power: '+b+sup(e)+' = '+b**e+'.']],['a⁻ⁿ = 1/aⁿ'],n);
 if(t===1)return mk('Evaluate: <b>'+pw(b,0)+'</b>','1',[['0','Any non-zero number to the power 0 is 1.'],[String(b),'Power 0 gives 1, not the base.'],['Undefined','a⁰ = 1 for every a ≠ 0.']],['a⁰ = 1 (a ≠ 0)'],n);
 return mk('Write with a positive exponent: <b>1/'+pw(b,e)+'</b>',pw(b,-e),[[pw(b,e),'1 over a power is the NEGATIVE exponent.'],[sg(-(b**e)),'Use the exponent rule, not a minus sign.'],[pw(b,-e*2),'1/aⁿ = a⁻ⁿ exactly.']],['1/aⁿ = a⁻ⁿ'],n);};
const gRootPow=n=>{const r=pick([2,3,5,7]),e=ri(3,7),v=e%2===0?r**(e/2):null,ans=e%2===0?String(v):(r**((e-1)/2))+'√'+r;
 return mk('Evaluate: <b>(√'+r+')'+sup(e)+'</b>',ans,[[String(r*e),'(√'+r+')² = '+r+'. Pairs of roots become the number.'],[String(r**e),'Each pair of √'+r+' gives '+r+', not every root.'],[e%2?String(r**((e+1)/2)):String(r**(e/2+1)),'Count the pairs: '+e+' roots → '+Math.floor(e/2)+' pairs.']].filter(x=>x[0]!==ans),['(√a)² = a','Group the roots in pairs.'],n);};


// ---------- lesson 3-5 generators ----------
const sq1=(k,m)=>m===1?String(k):rad(k,m);                                   // k√m, or just k when m = 1
const gRadMix=n=>{const m=pick([2,3,5,6,7]);let k=ri(1,5),j=ri(1,5);while(j===k)j=ri(1,5);const s=pick([1,-1]),N1=k*k*m,N2=j*j*m,v=k+s*j,sym=s>0?'+':NEG;
 if(v===0)return gRadMix(n);
 return mk('Simplify: <b>√'+N1+' '+sym+' √'+N2+'</b>',rad(v,m),[['√'+(N1+s*N2),'Never add the numbers under the root. First simplify each root.'],[rad(k-s*j,m),'√'+N1+' = '+rad(k,m)+' and √'+N2+' = '+rad(j,m)+'. Keep the sign '+sym+'.'],[rad(v,m*m),'The radicand stays '+m+'.'],[rad(k*j,m),'Like radicals: add or subtract the coefficients, do not multiply.']].filter(x=>x[0]!==rad(v,m)),
  ['Unlike radicals: simplify each root first, then add or subtract the like radicals.','√'+N1+' = '+rad(k,m)+' · √'+N2+' = '+rad(j,m)],n);};
const gRootDiv=n=>{const cube=Math.random()<.35,c=cube?ri(2,4):ri(2,9),B=pick(cube?[2,3,4,5]:[2,3,5,6,7]),A=B*(cube?c**3:c*c),r=cube?'∛':'√';
 return mk('Simplify: <b>'+r+A+' ÷ '+r+B+'</b>',String(c),[[String(cube?c**3:c*c),'Take the '+(cube?'cube':'square')+' root at the end: '+r+(cube?c**3:c*c)+' = '+c+'.'],[r+(A-B),'Never subtract under the root. The law is '+r+'a ÷ '+r+'b = '+r+'(a ÷ b).'],[String(A/B),'a ÷ b is '+(A/B)+', but the root sign is still there: '+r+(A/B)+' = '+c+'.'],[String(c+B),'Divide the numbers under the root first: '+A+' ÷ '+B+' = '+(A/B)+'.']].filter(x=>x[0]!==String(c)),
  [r+'a ÷ '+r+'b = '+r+'(a ÷ b)',A+' ÷ '+B+' = '+(A/B)],n);};
const gMulRad=n=>{const a=ri(2,5),b=ri(2,5),r=pick([2,3,5,6]),s=pick([2,3,5,6,7,8]),[k,m]=sqF(r*s),co=a*b*k;if(m===1)return gMulRad(n);
 return mk('Simplify: <b>'+a+'√'+r+' × '+b+'√'+s+'</b>',sq1(co,m),[[rad(a*b,r*s),'Correct start, but √'+(r*s)+' can be simplified further.'],[sq1(a+b,r*s),'Multiply the coefficients: '+a+' × '+b+' = '+a*b+'.'],[rad(a*b*r*s,1).replace('√1',''),'The roots multiply to √'+(r*s)+', they do not disappear.'],[rad(co*k,m),'Take out only √'+(k*k)+' = '+k+' once.'],[rad(co,r+s),'Multiply the numbers under the roots ('+r+' × '+s+'), do not add them.']].filter(x=>x[0]!==sq1(co,m)),
  ['(a√r)(b√s) = ab√(rs)',r+' × '+s+' = '+r*s+' → simplify √'+(r*s)],n);};
const PROPS=[['Commutative','changing the ORDER does not change the result',['√2 + √3 = √3 + √2','5 × √7 = √7 × 5','2 + √5 = √5 + 2']],
 ['Associative','changing the GROUPING does not change the result',['(2 + 3) + √5 = 2 + (3 + √5)','(√2 × 3) × 5 = √2 × (3 × 5)','(√3 + 1) + 4 = √3 + (1 + 4)']],
 ['Additive identity','adding 0 changes nothing',['√7 + 0 = √7','0 + 4 = 4','π + 0 = π']],
 ['Multiplicative identity','multiplying by 1 changes nothing',['√7 × 1 = √7','1 × 4 = 4','π × 1 = π']],
 ['Additive inverse','a number plus its opposite is 0',['√3 + (−√3) = 0','5 + (−5) = 0','π + (−π) = 0']],
 ['Multiplicative inverse','a number times its reciprocal is 1',['3 × 1/3 = 1','√2 × 1/√2 = 1','5/7 × 7/5 = 1']],
 ['Closure','the result of the operation is always a real number',['√2 + √3 is a real number','√5 × 3 is a real number','(−2) + π is a real number']]];
const gProp=n=>{const i=ri(0,PROPS.length-1),p=PROPS[i];return mk('Which property is shown?<br><b>'+pick(p[2])+'</b>',p[0],PROPS.filter((_,k)=>k!==i).map(q=>[q[0],q[0]+' means: '+q[1]+'.']),[p[0]+' means: '+p[1]+'.'],n);};
const gPowEval=n=>{const t=ri(0,3);let b,e,q,ans,w;
 if(t===0){b=ri(3,6);e=ri(2,4);q=b+sup(e);ans=String(b**e);w=[[String(b*e),'The exponent counts how many times '+b+' is multiplied: '+Array(e).fill(b).join(' × ')+'.'],[String(b**(e-1)),'Multiply '+e+' copies of '+b+', not '+(e-1)+'.'],[String(b+e),'Exponent means repeated multiplication, not addition.']];}
 else if(t===1){b=ri(2,4);e=pick([3,4]);q='('+NEG+b+')'+sup(e);ans=sg((-b)**e);w=[[sg(-((-b)**e)),'Count the minus signs: '+e+' of them → '+(e%2?'negative':'positive')+'.'],[sg(-b*e),'Repeated multiplication, not '+b+' × '+e+'.'],[sg(b*e),'Repeated multiplication, not '+b+' × '+e+'.'],[sg(b**e*(e%2?1:-1)).replace(/^−?/,m=>m),'The sign depends on the exponent being '+(e%2?'odd → negative':'even → positive')+'.']];}
 else if(t===2){const d=pick([2,3,4]),nn=pick([1,3,5].filter(x=>gcd(x,d)===1));e=ri(2,3);q='('+nn+'/'+d+')'+sup(e);ans=nn**e+'/'+d**e;w=[[nn+'/'+d**e,'The exponent applies to the numerator AND the denominator.'],[nn**e+'/'+d,'The exponent applies to the denominator too.'],[nn*e+'/'+d*e,'Repeated multiplication of the whole fraction, not multiplication of the parts by '+e+'.']];}
 else{b=ri(2,5);q=b+'⁰ + '+b+'¹';ans=String(1+b);w=[[String(b),'Any non-zero number to the power 0 is 1, not 0.'],[String(b+b),'b⁰ = 1, not b.'],['1','b¹ = b, so add it: 1 + '+b+'.']];}
 return mk('Evaluate: <b>'+q+'</b>',ans,w.filter(x=>x[0]!==ans),['Repeated multiplication: aⁿ = a × a × … (n times)'],n);};
const gPowAlg=n=>{const t=ri(0,2),x=pick(['x','a','y']),a=ri(2,6),b=ri(2,5),c=ri(1,4);let q,ans,w,h;
 if(t===0){const k=ri(2,4),e=ri(2,3);q='('+k+x+')'+sup(e);ans=k**e+x+sup(e);w=[[k+x+sup(e),'The exponent applies to the number too: '+k+sup(e)+' = '+k**e+'.'],[k*e+x+sup(e),'Not '+k+' × '+e+': repeated multiplication gives '+k+sup(e)+'.'],[k**e+x,'The exponent applies to '+x+' too.']];h=['(ab)ⁿ = aⁿ bⁿ'];}
 else if(t===1){const tot=a+b-c;if(tot<1)return gPowAlg(n);q=pw(x,a)+' × '+pw(x,b)+' ÷ '+pw(x,c);ans=pw(x,tot);w=[[pw(x,a+b+c),'Divide → subtract the exponent: '+a+' + '+b+' − '+c+'.'],[pw(x,a*b-c),'Multiply → ADD the exponents, not multiply.'],[pw(x,a+b),'Do not forget ÷ '+pw(x,c)+': subtract '+c+'.']];h=['Multiply: add exponents. Divide: subtract.','Exponent = '+a+' + '+b+' − '+c];}
 else{if(a*b===a+b)return gPowAlg(n);q='('+pw(x,a)+')'+sup(b)+' × '+pw(x,c);ans=pw(x,a*b+c);w=[[pw(x,a+b+c),'Power of a power: MULTIPLY the exponents ('+a+' × '+b+').'],[pw(x,a*b*c),'Multiply first, then ADD for the product: '+a*b+' + '+c+'.'],[pw(x,a**b+c),'(xᵃ)ᵇ = xᵃᵇ, not a to the power b.']];h=['(xᵃ)ᵇ = xᵃᵇ then x^m × x^n = x^(m+n)'];}
 return mk('Simplify: <b>'+q+'</b>',ans,w.filter(x=>x[0]!==ans),h,n);};


// ================= generator registry =================
Object.assign(GEN,{classify:gClass,between:gBetween,closer:gCloser,estimate:gEst,symbol:gSym,solve2:gSolve2,solve3:gSolve3,odd:gOdd,whyNum:factWhy,whySet:factSet,
 ivNotation:gIvNot,ivNotB:n=>gIvNot(n,'b'),ivNotU:n=>gIvNot(n,'u'),ivSet:gIvSet,ivSetB:n=>gIvSet(n,'b'),ivSetU:n=>gIvSet(n,'u'),ivOpsUI:n=>gIvOps(n,'ui'),ivOpsDC:n=>gIvOps(n,'dc'),ivMember:gIvMem,ivOps:gIvOps,ivComp:gIvComp,
 radAdd:gRadAdd,radMix:gRadMix,rootDiv:gRootDiv,mulRad:gMulRad,prop:gProp,powEval:gPowEval,powAlg:gPowAlg,ratDen:gRatDen,conj:gConj,inverse:gInv,sqSimp:gSqSimp,cbSimp:gCbSimp,rootMul:gRootMul,powMul:gPowMul,negExp:gNegExp,rootPow:gRootPow});

// PD: small live drawings for calcPlay (svg strings, currentColor for the axis so dark mode works)
const PD={
 n:(x,d=2)=>{const r=Math.round(x*10**d)/10**d;return sg(r);},
 // number line lo..hi, pts=[[x,label,color]]
 nl(lo,hi,pts,step=1){const W=340,M=22,px=v=>M+(Math.max(lo,Math.min(hi,v))-lo)/(hi-lo)*(W-2*M);const ev=Math.max(1,Math.round((hi-lo)/10/step))*step;
  return `<svg viewBox="0 0 ${W} 86" class="nlsvg" role="img" aria-label="number line"><line x1="6" y1="50" x2="${W-6}" y2="50" stroke="currentColor" stroke-width="2"/>`
   +[...Array(Math.round((hi-lo)/step)+1)].map((_,k)=>{const v=lo+k*step,lab=Math.abs(Math.round(v/ev)*ev-v)<1e-9;return `<line x1="${px(v)}" y1="${50-(lab?6:3)}" x2="${px(v)}" y2="${50+(lab?6:3)}" stroke="currentColor"/>`+(lab?`<text x="${px(v)}" y="72" text-anchor="middle" font-size="12" fill="currentColor">${sg(v)}</text>`:'');}).join('')
   +pts.map((p,i)=>`<circle cx="${px(p[0])}" cy="50" r="8" fill="${p[2]||'#d97706'}"/><text x="${px(p[0])}" y="${i%2?28:24}" text-anchor="middle" font-size="14" font-weight="700" fill="${p[2]||'#d97706'}">${p[1]}</text>`).join('')+'</svg>';},
 // rectangles side by side: rs=[[w,h,label,color]] in the same scale
 rects(rs,lab){const W=340,H=150,tot=rs.reduce((a,r)=>a+r[0],0)+(rs.length-1)*.15*Math.max(...rs.map(r=>r[0])),mh=Math.max(...rs.map(r=>r[1])),k=Math.min((W-20)/tot,(H-34)/mh);let x=10;
  return `<svg viewBox="0 0 ${W} ${H}" class="nlsvg" role="img" aria-label="${lab||'shapes'}">`+rs.map(r=>{const w=r[0]*k,h=r[1]*k,s=`<rect x="${x}" y="${H-24-h}" width="${w}" height="${h}" fill="${r[3]}" fill-opacity=".25" stroke="${r[3]}" stroke-width="3"/><text x="${Math.max(60,Math.min(W-60,x+w/2))}" y="${H-6}" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor">${r[2]}</text>`;x+=w+.15*Math.max(...rs.map(q=>q[0]))*k;return s;}).join('')+'</svg>';},
 // horizontal bars: rows=[[label,value,color,text?]] scaled to max
 bars(rows,max){const m=max||Math.max(...rows.map(r=>Math.abs(r[1])),1e-9);
  return rows.map(r=>`<div style="display:flex;align-items:center;gap:8px;margin:3px 0"><span style="min-width:4.5em;font-weight:700">${r[0]}</span><span style="flex:1;min-width:0"><span style="display:block;height:18px;border-radius:4px;background:${r[2]};width:${Math.max(1.5,Math.abs(r[1])/m*100)}%"></span></span><span style="min-width:3.5em;text-align:end">${r[3]!==undefined?r[3]:PD.n(r[1])}</span></div>`).join('');},
 // simplest radical form text of √n (idx 2) or ∛n (idx 3)
 simp(n,idx){const [k,m]=idx===3?cbF(n):sqF(n);return m===1?sg(k):rad(k,m,idx);},
 frac:fr,sup,
};
// ================= labs (interactive drawings) =================
const SVGNS='http://www.w3.org/2000/svg';
function ivLine(sets,colors,lo,hi){      // number lines drawn from interval sets: sets=[[segments...],...]
  const W=330,px=v=>20+(v-lo)/(hi-lo)*(W-40),row=62;
  return `<svg viewBox="0 0 ${W} ${sets.length*row+14}" class="nlsvg" role="img" aria-label="number lines">`+sets.map((s,r)=>{const y=r*row+34;
   return `<line x1="8" y1="${y}" x2="${W-8}" y2="${y}" stroke="currentColor" stroke-width="2"/>`
   +[...Array(hi-lo+1)].map((_,k)=>{const v=lo+k;return `<line x1="${px(v)}" y1="${y-5}" x2="${px(v)}" y2="${y+5}" stroke="currentColor"/>`+(v%2===0?`<text x="${px(v)}" y="${y+22}" text-anchor="middle" font-size="12" fill="currentColor">${sg(v)}</text>`:'');}).join('')
   +s.map(x=>{const a=x[0]===-Infinity?4:px(Math.max(x[0],lo)),b=x[1]===Infinity?W-4:px(Math.min(x[1],hi));
     return `<line x1="${a}" y1="${y}" x2="${b}" y2="${y}" stroke="${colors[r]}" stroke-width="7" stroke-linecap="butt"/>`
      +(x[0]===-Infinity?`<path d="M12 ${y} l9 -7 v14z" fill="${colors[r]}"/>`:`<circle cx="${a}" cy="${y}" r="7" fill="${x[2]?colors[r]:'#fff'}" stroke="${colors[r]}" stroke-width="3"/>`)
      +(x[1]===Infinity?`<path d="M${W-12} ${y} l-9 -7 v14z" fill="${colors[r]}"/>`:`<circle cx="${b}" cy="${y}" r="7" fill="${x[3]?colors[r]:'#fff'}" stroke="${colors[r]}" stroke-width="3"/>`);}).join('');}).join('')+'</svg>';
}
Object.assign(LAB,{
 numLine(box,cfg){
  const T=(cfg.t||[{v:'√29',x:'Math.sqrt(29)',lo:3,hi:8,sq:'25 < 29 < 36'},{v:'∛30',x:'Math.cbrt(30)',lo:1,hi:6,sq:'27 < 30 < 64'},{v:'−√40',x:'-Math.sqrt(40)',lo:-9,hi:-4,sq:'36 < 40 < 49'}]).map(t=>Object.assign({},t,{x:typeof t.x==='string'?eval(t.x):t.x}));
  let i=0;
  const draw=()=>{const t=T[i],W=320,px=v=>20+(v-t.lo)/(t.hi-t.lo)*(W-40);
   box.innerHTML=`<div class="nl"><h3>📏 Number-line lab ${i+1}/${T.length}</h3><p>Drag the point to where <b>${t.v}</b> lives, then tap Check.</p>
    <svg viewBox="0 0 ${W} 70" class="nlsvg" aria-hidden="true"><line x1="10" y1="35" x2="${W-10}" y2="35" stroke="currentColor" stroke-width="2"/>
     ${[...Array(t.hi-t.lo+1)].map((_,k)=>{const v=t.lo+k;return `<line x1="${px(v)}" y1="28" x2="${px(v)}" y2="42" stroke="currentColor" stroke-width="2"/><text x="${px(v)}" y="62" text-anchor="middle" font-size="14" fill="currentColor">${sg(v)}</text>`;}).join('')}
     <circle id="nlDot" cx="${px((t.lo+t.hi)/2)}" cy="35" r="9" fill="#0d9488"/><circle id="nlTrue" cx="${px(t.x)}" cy="35" r="6" fill="#f59e0b" style="display:none"/></svg>
    <input type="range" id="nlR" min="${t.lo}" max="${t.hi}" step="0.05" value="${(t.lo+t.hi)/2}" aria-label="Position of ${t.v}">
    <div class="nlv">Your point: <b id="nlV">${((t.lo+t.hi)/2).toFixed(2)}</b></div>
    <button class="big g" id="nlC">✔ Check</button><div class="fb" id="nlF"></div></div>`;
   const r=$('nlR');r.oninput=()=>{$('nlDot').setAttribute('cx',px(+r.value));$('nlV').textContent=(+r.value).toFixed(2);};
   $('nlC').onclick=()=>{const g=+r.value,a=Math.floor(t.x),ok=g>a&&g<a+1&&(Math.round(g)===Math.round(t.x));
    $('nlTrue').style.display='';
    $('nlF').className='fb '+(ok?'ok':'hint');
    $('nlF').innerHTML=(ok?'✅ Right zone! ':'🔁 Not yet. ')+`${t.sq} → <b>${sg(a)} < ${t.v} < ${sg(a+1)}</b>, closer to <b>${sg(Math.round(t.x))}</b>. Calculator: ${t.v} ≈ ${t.x.toFixed(2).replace('-',NEG)}`
     +(ok?(i<T.length-1?' <button class="big g" id="nlN">Next ▶</button>':' 🎉 Lab done!'):'');
    if(ok&&i<T.length-1)$('nlN').onclick=()=>{i++;draw();};if(ok&&i===T.length-1&&typeof labDone==='function')labDone('line');};};
  draw();window.__labSolve=()=>{for(let k=0;k<T.length;k++){const r=$('nlR');r.value=String(Math.round(T[k].x*20)/20);r.oninput();$('nlC').click();if(k<T.length-1)$('nlN').click();}};
 },
 intervalLab(box,cfg){
  const N=cfg.n||3,T=[...Array(N)].map((_,k)=>{const x=IV.rnd();if(cfg.unb||(k===N-1&&N>2&&!cfg.bounded))return Math.random()<.5?[-Infinity,x[1],0,x[3]]:[x[0],Infinity,x[2],0];return x;});
  let i=0,S;
  const cur=()=>{const l=S.il?-Infinity:S.lo,h=S.ih?Infinity:S.hi;return [l,h,l===-Infinity?0:S.lc,h===Infinity?0:S.hc];};
  const same=(a,b)=>a[0]===b[0]&&a[1]===b[1]&&a[2]===b[2]&&a[3]===b[3];
  const draw=()=>{const t=T[i];S={lo:-3,hi:3,lc:1,hc:1,il:0,ih:0};
   box.innerHTML=`<div class="nl"><h3>🎚️ Interval lab ${i+1}/${T.length}</h3><p>Build the interval <b>{x ∈ ℝ : ${IV.setb(t)}}</b>. Set both ends, then tap Check.</p>
    <div id="ilSvg"></div>
    <label class="ilr">Left end: <input type="range" id="ilLo" min="-8" max="8" step="1" value="-3" aria-label="Left end"></label>
    <label class="ilr">Right end: <input type="range" id="ilHi" min="-8" max="8" step="1" value="3" aria-label="Right end"></label>
    <div class="ilb"><button class="big" id="ilLc">Left: [ closed</button><button class="big" id="ilHc">Right: closed ]</button><button class="big" id="ilIl">Left: −∞ off</button><button class="big" id="ilIh">Right: ∞ off</button></div>
    <div class="nlv">Your interval: <b id="ilN"></b></div><button class="big g" id="ilC">✔ Check</button><div class="fb" id="ilF"></div></div>`;
   const up=()=>{const c=cur();$('ilSvg').innerHTML=ivLine([[c]],['#0d9488'],-8,8);$('ilN').textContent=IV.fmt([c]);
    $('ilLc').textContent='Left: '+(S.lc?'[ closed':'] open');$('ilHc').textContent='Right: '+(S.hc?'closed ]':'open [');$('ilIl').textContent='Left: −∞ '+(S.il?'ON':'off');$('ilIh').textContent='Right: ∞ '+(S.ih?'ON':'off');};
   $('ilLo').oninput=e=>{S.lo=+e.target.value;up();};$('ilHi').oninput=e=>{S.hi=+e.target.value;up();};
   $('ilLc').onclick=()=>{S.lc=1-S.lc;up();};$('ilHc').onclick=()=>{S.hc=1-S.hc;up();};$('ilIl').onclick=()=>{S.il=1-S.il;up();};$('ilIh').onclick=()=>{S.ih=1-S.ih;up();};
   $('ilC').onclick=()=>{const c=cur(),ok=same(c,t);$('ilF').className='fb '+(ok?'ok':'hint');
    $('ilF').innerHTML=ok?'✅ Right! '+IV.fmt([t])+(i<T.length-1?' <button class="big g" id="ilNx">Next ▶</button>':' 🎉 Lab done!'):'🔁 Not yet. Check each end: ≤ or ≥ → closed [ ] · < or > → open ] [ · and ∞ is never included.';
    if(ok&&i<T.length-1)$('ilNx').onclick=()=>{i++;draw();};if(ok&&i===T.length-1&&typeof labDone==='function')labDone(cfg.name||'iv');};
   up();};
  draw();window.__labSolve=()=>{for(let k=0;k<T.length;k++){const t=T[k];S.lo=t[0]===-Infinity?0:t[0];S.hi=t[1]===Infinity?0:t[1];S.lc=t[2];S.hc=t[3];S.il=t[0]===-Infinity?1:0;S.ih=t[1]===Infinity?1:0;$('ilC').click();if(k<T.length-1)$('ilNx').click();}};
 },
 // calcPlay: generic explorable for the explanation step (L.play). Sliders (cfg.s=[[id,label,min,max,step,value]]) and choice buttons
 // (cfg.b=[[id,label,[[value,text],...],value]]); cfg.out(V,PD) returns html (text + an optional PD drawing) and is redrawn live. No right or wrong.
 calcPlay(box,cfg){
  const V={};(cfg.s||[]).forEach(s=>V[s[0]]=s[5]);(cfg.b||[]).forEach(b=>V[b[0]]=b[3]);
  box.innerHTML=`<h3>${cfg.title||'🎮 Play with it'}</h3><p style="margin:0">${cfg.how||'Move the sliders and watch what changes.'}</p>`
   +(cfg.b||[]).map(b=>`<div class="ilb" role="group" aria-label="${b[1]}"><span style="align-self:center;font-weight:700">${b[1]}</span>${b[2].map(o=>`<button class="big" data-g="${b[0]}" data-v="${o[0]}">${o[1]}</button>`).join('')}</div>`).join('')
   +(cfg.s||[]).map(s=>`<label class="ilr" style="display:block;margin:6px 0"><span>${s[1]}: <b data-o="${s[0]}"></b></span><input type="range" data-s="${s[0]}" min="${s[2]}" max="${s[3]}" step="${s[4]}" value="${s[5]}" aria-label="${s[1].replace(/<[^>]+>/g,'')}" style="width:100%;height:44px;accent-color:#0d9488"></label>`).join('')
   +`<div class="pv" aria-live="polite"></div>`;
  const out=box.querySelector('.pv');
  const draw=()=>{box.querySelectorAll('[data-o]').forEach(e=>e.textContent=sg(V[e.dataset.o]));
   box.querySelectorAll('[data-g]').forEach(e=>e.classList.toggle('on',String(V[e.dataset.g])===e.dataset.v));
   out.innerHTML=cfg.out(V,PD);};
  box.querySelectorAll('[data-s]').forEach(r=>r.oninput=()=>{V[r.dataset.s]=+r.value;draw();});
  box.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const o=cfg.b.find(x=>x[0]===b.dataset.g)[2].find(x=>String(x[0])===b.dataset.v);V[b.dataset.g]=o[0];draw();});
  draw();box.__set=(k,v)=>{V[k]=v;const r=box.querySelector(`[data-s="${k}"]`);if(r)r.value=v;draw();return out.textContent;};
 },
 // ivPlay: explorable number line for the explanation step (L.play). No right or wrong: drag the dots, tap a dot to fill or empty it,
 // and the notation, the set and a real-life sentence update live. cfg={type:'ivPlay',mode:'one'|'ray'|'ops'|'diff',lo,hi,step,lab,unit,X:[lo,hi,lc,hc],Y?,t? (test point),title,say(S)->html}
 ivPlay(box,cfg){
  const lo=cfg.lo,hi=cfg.hi,st=cfg.step||1,lab=cfg.lab||st*2,W=340,M=26,px=v=>M+(Math.max(lo,Math.min(hi,v))-lo)/(hi-lo)*(W-2*M);
  const snap=x=>Math.min(hi,Math.max(lo,Math.round((lo+(x-M)/(W-2*M)*(hi-lo))/st)*st)),nf=v=>IV.num(Math.round(v*1000)/1000);
  const S={X:cfg.X.slice(),Y:cfg.Y?cfg.Y.slice():null,t:cfg.t,op:cfg.mode==='diff'?'d':cfg.mode==='ops'?'n':null};
  const two=!!S.Y,OPN={n:'X ∩ Y',u:'X ∪ Y',d:'X − Y',e:'Y − X',c:'X′'},OPS=cfg.mode==='diff'?['d','e','c']:['n','u'];
  const res=()=>S.op==='n'?IV.inter([S.X],[S.Y]):S.op==='u'?IV.union([S.X],[S.Y]):S.op==='d'?IV.diff([S.X],[S.Y]):S.op==='e'?IV.diff([S.Y],[S.X]):S.op==='c'?IV.comp([S.X]):[S.X];
  const rowY=r=>40+r*62,C=['#0d9488','#7c3aed','#d97706'],H=two?rowY(2)+40:rowY(0)+(S.t!==undefined?70:40);
  const axis=y=>`<line x1="6" y1="${y}" x2="${W-6}" y2="${y}" stroke="currentColor" stroke-width="2"/>`+[...Array(Math.round((hi-lo)/st)+1)].map((_,k)=>{const v=lo+k*st,x=px(v),big=Math.abs(Math.round(v/lab)*lab-v)<1e-9;
    return `<line x1="${x}" y1="${y-(big?6:3)}" x2="${x}" y2="${y+(big?6:3)}" stroke="currentColor"/>`+(big?`<text x="${x}" y="${y+22}" text-anchor="middle" font-size="12" fill="currentColor">${nf(v)}</text>`:'');}).join('');
  const seg=(y,x,c,h,r)=>{const a=x[0]===-Infinity?6:px(x[0]),b=x[1]===Infinity?W-6:px(x[1]);
    return `<line x1="${a}" y1="${y}" x2="${b}" y2="${y}" stroke="${c}" stroke-width="8"/>`
     +(x[0]===-Infinity?`<path d="M10 ${y} l11 -8 v16z" fill="${c}"/>`:`<circle ${h?`class="hd" data-r="${r}" data-e="0"`:''} cx="${a}" cy="${y}" r="${h?10:8}" fill="${x[2]?c:'#fff'}" stroke="${c}" stroke-width="3"/>`)
     +(x[1]===Infinity?`<path d="M${W-10} ${y} l-11 -8 v16z" fill="${c}"/>`:`<circle ${h?`class="hd" data-r="${r}" data-e="1"`:''} cx="${b}" cy="${y}" r="${h?10:8}" fill="${x[3]?c:'#fff'}" stroke="${c}" stroke-width="3"/>`);};
  const ends=x=>[x[0],x[1]];
  box.innerHTML=`<h3>${cfg.title||'🎮 Play with it'}</h3><p style="margin:0">${cfg.how||'Drag a dot along the line. Tap a dot to fill it (included) or empty it (not included).'}</p>
   <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="interactive number line"></svg><div class="ilb" id="pvB"></div><div class="pv" id="pvV" aria-live="polite"></div>`;
  const svg=box.querySelector('svg'),B=box.querySelector('#pvB'),V=box.querySelector('#pvV');
  function draw(){let h='';
   if(two){h+=axis(rowY(0))+seg(rowY(0),S.X,C[0],1,0)+`<text x="6" y="${rowY(0)-16}" font-size="14" font-weight="700" fill="${C[0]}">${cfg.xn||'X'}</text>`;
    h+=axis(rowY(1))+seg(rowY(1),S.Y,C[1],1,1)+`<text x="6" y="${rowY(1)-16}" font-size="14" font-weight="700" fill="${C[1]}">${cfg.yn||'Y'}</text>`;
    h+=axis(rowY(2))+res().map(x=>seg(rowY(2),x,C[2],0)).join('')+`<text x="6" y="${rowY(2)-16}" font-size="14" font-weight="700" fill="${C[2]}">${OPN[S.op]}</text>`;}
   else{h+=axis(rowY(0))+seg(rowY(0),S.X,C[0],1,0);
    if(S.t!==undefined){const x=px(S.t),y=rowY(0)+34,inn=IV.inter([S.X],[[S.t,S.t,1,1]]).length>0;
     h+=`<g class="hd" data-r="t"><rect x="${x-22}" y="${y-4}" width="44" height="30" fill="transparent"/><path d="M${x} ${y-12} l-9 14 h18z" fill="${inn?'#16a34a':'#dc2626'}"/><text x="${x}" y="${y+20}" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">${nf(S.t)}</text></g>`;}}
   svg.innerHTML=h;
   V.innerHTML=cfg.say?cfg.say(S,res(),{op:OPN[S.op],fmt:IV.fmt,setb:IV.setb,num:nf,has:(a,v)=>IV.inter(a,[[v,v,1,1]]).length>0}):'';
   B.innerHTML=(cfg.mode==='ray'?`<button class="big" data-b="dir">${S.X[1]===Infinity?'➡️ goes right to ∞':'⬅️ goes left to −∞'} (tap to flip)</button>`:'')
    +(two?OPS.map(k=>`<button class="big${S.op===k?' on':''}" data-b="op" data-o="${k}">${OPN[k]}</button>`).join(''):'');
   B.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{if(b.dataset.b==='dir'){const a=S.X[1]===Infinity?S.X[0]:S.X[1],c=S.X[1]===Infinity?S.X[2]:S.X[3];S.X=S.X[1]===Infinity?[-Infinity,a,0,c]:[a,Infinity,c,0];}else S.op=b.dataset.o;draw();});}
  // dragging: the nearest handle (dot or test triangle) to the finger, so small dots are easy to grab on a phone
  let drag=null,moved=false;
  const pt=e=>{const r=svg.getBoundingClientRect();return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height};};
  svg.addEventListener('pointerdown',e=>{const p=pt(e);let best=null,bd=1e9;
   svg.querySelectorAll('.hd').forEach(h=>{const r=h.dataset.r,cx=r==='t'?px(S.t):+h.getAttribute('cx'),cy=r==='t'?rowY(0)+34:+h.getAttribute('cy'),d=Math.hypot(cx-p.x,(cy-p.y)*1.4);if(d<bd){bd=d;best={r,e:+h.dataset.e};}});
   if(!best||bd>44)return;drag=best;moved=false;svg.setPointerCapture(e.pointerId);e.preventDefault();});
  svg.addEventListener('pointermove',e=>{if(!drag)return;const v=snap(pt(e).x);
   if(drag.r==='t'){if(v!==S.t){S.t=v;moved=true;draw();}return;}
   const I=drag.r==='0'?S.X:S.Y,o=I[1-drag.e];let v2=v;if(o!==Infinity&&o!==-Infinity)v2=drag.e===0?Math.min(v,o-st):Math.max(v,o+st);
   if(I[drag.e]!==v2){I[drag.e]=v2;moved=true;draw();}});
  const up=()=>{if(drag&&!moved&&drag.r!=='t'){const I=drag.r==='0'?S.X:S.Y;I[2+drag.e]=1-I[2+drag.e];draw();}drag=null;};
  svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',()=>{drag=null;});
  draw();
  box.__set=(k,v)=>{Object.assign(S,{[k]:v});draw();return V.textContent;};   // tests: set state directly and read the sentence
 },
 intervalOpsLab(box,cfg){
  let X,Y,seen;const names={u:'X ∪ Y',n:'X ∩ Y',d:'X − Y',e:'Y − X',c:'X′'};
  const f={u:()=>IV.union(X,Y),n:()=>IV.inter(X,Y),d:()=>IV.diff(X,Y),e:()=>IV.diff(Y,X),c:()=>IV.comp(X)};
  const draw=()=>{[X,Y]=IV.pair();seen={};
   box.innerHTML=`<div class="nl"><h3>🧪 Operations lab</h3><p>X = <b>${IV.fmt(X)}</b> (teal) · Y = <b>${IV.fmt(Y)}</b> (purple). Tap each operation to see the result drawn in orange.</p>
    <div id="ioSvg"></div><div class="ilb">${Object.keys(names).map(k=>`<button class="big" data-op="${k}">${names[k]}</button>`).join('')}<button class="big" id="ioNew">🎲 New sets</button></div><div class="fb" id="ioF"></div></div>`;
   $('ioSvg').innerHTML=ivLine([X,Y],['#0d9488','#7c3aed'],-10,12);
   box.querySelectorAll('[data-op]').forEach(b=>b.onclick=()=>{const k=b.dataset.op,r=f[k]();seen[k]=1;
    $('ioSvg').innerHTML=ivLine([X,Y,r],['#0d9488','#7c3aed','#f59e0b'],-10,12);
    const n=Object.keys(seen).length;$('ioF').className='fb ok';$('ioF').innerHTML=names[k]+' = <b>'+IV.fmt(r)+'</b> ('+n+'/5 tried)'+(n===5?' 🎉 Lab done!':'');
    if(n===5&&typeof labDone==='function')labDone(cfg.name||'ops');});
   $('ioNew').onclick=draw;};
  draw();window.__labSolve=()=>{box.querySelectorAll('[data-op]').forEach(b=>b.click());};
 },
 simplifyLab(box,cfg){
  const cube=!!cfg.cube,ix=cube?3:2,sym=cube?'∛':'√',F=cube?[8,27,64,125]:[4,9,16,25,36,49,64,81,100],pw_=x=>cube?Math.round(Math.cbrt(x)):Math.round(Math.sqrt(x));
  const T=[...Array(cfg.n||3)].map(()=>{const k=ri(2,cube?4:6),m=pick(cube?[2,3,4,5,6]:[2,3,5,6,7]);return cube?k**3*m:k*k*m;});
  let i=0;
  const draw=()=>{const N=T[i],ok=F.filter(f=>N%f===0),dis=shuffle(F.filter(f=>N%f!==0)).slice(0,2),opts=shuffle(ok.concat(dis)),big=Math.max(...ok);
   box.innerHTML=`<div class="nl"><h3>🧮 Simplify lab ${i+1}/${T.length}</h3><p>Simplify <b>${sym}${N}</b>. Tap a perfect ${cube?'cube':'square'} that divides ${N}.</p>
    <div class="ilb">${opts.map(f=>`<button class="big" data-f="${f}">${f}</button>`).join('')}</div><div class="fb" id="slF"></div></div>`;
   box.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{const f=+b.dataset.f,F_=$('slF');
    if(N%f){F_.className='fb hint';F_.innerHTML='🔁 '+f+' does not divide '+N+'. Try another.';return;}
    const r=N/f,[k2,m2]=cube?cbF(r):sqF(r),c=pw_(f);
    const more=k2>1;F_.className='fb '+(more?'hint':'ok');
    F_.innerHTML=`${sym}${N} = ${sym}${f} × ${sym}${r} = <b>${c===1?'':c}${sym}${r}</b>`+(more?`<br>🔁 Not finished: ${r} still has a perfect ${cube?'cube':'square'} factor (${k2**ix}). Use the <b>largest</b> factor: ${big}.`:' ✅ Simplest form!'+(i<T.length-1?' <button class="big g" id="slN">Next ▶</button>':' 🎉 Lab done!'));
    if(!more){if(i<T.length-1)$('slN').onclick=()=>{i++;draw();};else if(typeof labDone==='function')labDone(cfg.name||'simp');}});};
  draw();window.__labSolve=()=>{for(let k=0;k<T.length;k++){const N=T[k],big=Math.max(...F.filter(f=>N%f===0));box.querySelector('[data-f="'+big+'"]').click();if(k<T.length-1)$('slN').click();}};
 },
 expLab(box,cfg){
  const T=[...Array(cfg.n||3)].map(()=>{const b=pick([2,3,5,10]),n=pick([-2,-1,0,1,3,4]);return {b,n};});let i=0,cur=1;
  const val=(b,n)=>n>=0?String(b**n):'1/'+b**(-n),expand=(b,n)=>n===0?'= 1':n>0?'= '+Array(n).fill(b).join(' × '):'= 1 ÷ ('+Array(-n).fill(b).join(' × ')+')';
  const draw=()=>{const t=T[i];cur=1;
   box.innerHTML=`<div class="nl"><h3>⚡ Exponent lab ${i+1}/${T.length}</h3><p>Move the slider so that <b>${t.b}<sup>n</sup> = ${val(t.b,t.n)}</b>. Then tap Check.</p>
    <div style="font-size:22px;margin:6px 0">${t.b}<sup id="elN">1</sup> <span id="elE"></span> = <b id="elV"></b></div>
    <input type="range" id="elR" min="-3" max="5" step="1" value="1" aria-label="Exponent n"><div class="nlv">n = <b id="elNn">1</b></div>
    <button class="big g" id="elC">✔ Check</button><div class="fb" id="elF"></div></div>`;
   const up=()=>{$('elN').textContent=cur;$('elNn').textContent=cur;$('elE').textContent=expand(t.b,cur);$('elV').textContent=val(t.b,cur);};
   $('elR').oninput=e=>{cur=+e.target.value;up();};up();
   $('elC').onclick=()=>{const ok=cur===t.n;$('elF').className='fb '+(ok?'ok':'hint');
    $('elF').innerHTML=ok?'✅ Right! '+t.b+sup(t.n)+' = '+val(t.b,t.n)+(t.n<0?' (a negative exponent means 1 over the power)':t.n===0?' (power 0 is always 1)':'')+(i<T.length-1?' <button class="big g" id="elX">Next ▶</button>':' 🎉 Lab done!'):'🔁 Not yet: n = '+cur+' gives '+val(t.b,cur)+'. Try again.';
    if(ok&&i<T.length-1)$('elX').onclick=()=>{i++;draw();};if(ok&&i===T.length-1&&typeof labDone==='function')labDone(cfg.name||'exp');};};
  draw();window.__labSolve=()=>{for(let k=0;k<T.length;k++){const r=$('elR');r.value=String(T[k].n);r.oninput({target:r});$('elC').click();if(k<T.length-1)$('elX').click();}};
 }
});

Object.assign(HELP,{sg,rad,fr,gcd,sqF,cbF,pw,sup,lin,RT,CT,NEG,isSq,isCb});
Object.assign(BD,{
 // one interval row: ticks, axis, thick segment, end dots, label. seg=[lo,hi,lc,hc]; lo..hi mapped to x=20..W-20
 iv(y,seg,c,a,b,lo,hi,W,label){const px=v=>20+(v-lo)/(hi-lo)*(W-40),d=b-a;
  const ticks=[...Array(hi-lo+1)].map((_,k)=>`<line x1="${px(lo+k)}" y1="${y-4}" x2="${px(lo+k)}" y2="${y+4}" stroke="currentColor" opacity=".5"/>`+((lo+k)%2===0?`<text x="${px(lo+k)}" y="${y+20}" text-anchor="middle" font-size="11" fill="currentColor" opacity=".7">${sg(lo+k)}</text>`:'')).join('');
  const x0=px(Math.max(seg[0],lo)),x1=px(Math.min(seg[1],hi));
  return ticks+BD.line(10,y,W-10,y,a,a+d*.25,'currentColor',2)+BD.line(x0,y,x1,y,a+d*.25,a+d*.7,c,7)
   +BD.dot(x0,y,seg[2],a+d*.7,a+d*.8,c)+BD.dot(x1,y,seg[3],a+d*.8,a+d*.9,c)+(label?BD.text(10,y-14,label,a+d*.85,b,c,15):'');}
});
