// SELLABLE COURSE: Math, Grade 8 (prep 2), term 1, English book. Unit 1: Numbers and their operations. Any student: no child's name.
// Age tier: Prep (G7-9) -> theme:'teen' light, 4 options from Medium up, 44px targets, "mission" frame, text-first.
// English UI. Narration of Lesson 1: ENGLISH (Osama, Dec 16 2026, to compare; Egyptian version kept in script_math8_u1_flow_eg.json + voice/math8_u1_eg). Gemini only.
// Source: the ministry book (terms + definitions only). Every example, question and exercise here is ORIGINAL.
// PILOT: Lesson 1 (Real numbers) is built; Lessons 2-5 are on the map as "coming next" until their book text arrives.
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

const A={E:[gClass,gBetween],H:[gCloser,gEst,gSym],X:[gSolve2,gSolve3,gOdd,factWhy,factSet]};
const B=A,C=A;

// ---------- the Big Challenge pool (original questions) ----------
const POOL=[
 ['Which number is irrational?','√20',['√25','0.5̅','∛27']],
 ['√53 is between…','7 and 8',['26 and 27','6 and 7','8 and 9']],
 ['∛70 is closest to…','4',['3','5','23']],
 ['−√30 is between…','−6 and −5',['−5 and −4','5 and 6','−15 and −14']],
 ['Estimate 2√26','10',['12','5','52']],
 ['ℤ … ℚ′','⊄',['⊂','∈','∉']],
 ['−√36 … ℤ','∈',['∉','⊂','⊄']],
 ['Solve x² = 49, x ∈ ℝ','{−7, 7}',['{7}','∅','{24.5}']],
 ['Solve x² = 3, x ∈ ℚ','∅',['{−√3, √3}','{√3}','{1.5}']],
 ['Solve 2x³ = −54, x ∈ ℝ','{−3}',['{−3, 3}','{3}','∅']],
 ['Solve x² + 9 = 0, x ∈ ℝ','∅',['{−3, 3}','{3}','{−9}']],
 ['0.7̅ is…','rational: 0.7̅ = 7/9',['irrational: it never ends','not real','an integer']],
 ['π is…','irrational',['rational: 22/7','an integer','not real']],
 ['ℚ ∩ ℚ′ = ?','∅',['ℝ','ℚ','ℕ']]];

// ---------- the lesson flow ----------
const PRE=[
 ['Guess! Can <b>√2</b> be written as a fraction a/b of two integers?','No, never',['Yes: 7/5','Yes: 1.41','Yes, with a calculator'],'7/5 = 1.4 and 1.4² = 1.96: close, but not 2. No fraction squares to exactly 2, so √2 is irrational.'],
 ['Guess! <b>√40</b> is between…','6 and 7',['20 and 21','4 and 5','39 and 41'],'6² = 36 and 7² = 49. 40 sits between them, so √40 is between 6 and 7.'],
 ['Guess! How many numbers solve <b>x² = 9</b>?','Two: 3 and −3',['One: 3','One: 4.5','None'],'3 × 3 = 9 and (−3) × (−3) = 9. Two solutions!']];
const FLT={};   // real timings, written by align_flow.py
FLT.t1={"s":[[-1,0.0,10.28],[0,10.28,26.56],[1,26.56,39.44],[2,39.44,54.38]],"w":[["Your",0.0,0],["mission",0.22,0],["today:",0.64,0],["every",1.34,0],["number",1.94,0],["in",2.18,0],["the",2.38,0],["universe",2.48,0],["belongs",2.84,0],["to",3.22,0],["a",3.44,0],["family.",3.56,0],["Some",4.2,0],["numbers",4.62,0],["can",4.88,0],["be",5.02,0],["written",5.14,0],["as",5.32,0],["a",5.52,0],["fraction,",5.62,0],["and",5.96,0],["some",6.38,0],["never",6.66,0],["can.",7.04,0],["Let's",7.72,0],["find",8.32,0],["out",8.64,0],["who",8.9,0],["is",9.24,0],["who.",9.54,0],["The",10.28,1],["first",10.88,1],["family",11.14,1],["is",11.48,1],["the",11.7,1],["rational",11.82,1],["numbers,",12.18,1],["with",12.6,1],["the",12.94,1],["symbol",13.06,1],["Q.",13.28,1],["A",13.92,1],["rational",14.52,1],["number",14.86,1],["can",15.16,1],["be",15.36,1],["written",15.5,1],["as",15.7,1],["a",16.0,1],["over",16.3,1],["b,",16.62,1],["where",17.06,1],["a",17.44,1],["and",17.68,1],["b",17.82,1],["are",18.04,1],["integers",18.28,1],["and",18.7,1],["b",19.14,1],["is",19.38,1],["not",19.66,1],["zero.",19.94,1],["Fractions,",20.78,1],["integers,",21.68,1],["repeating",22.54,1],["decimals,",22.94,1],["and",23.66,1],["even",24.0,1],["the",24.18,1],["square",24.34,1],["root",24.56,1],["of",24.74,1],["49,",24.86,1],["because",25.24,1],["it",25.6,1],["equals",25.78,1],["7.",26.16,1],["The",26.56,2],["second",27.5,2],["family",27.82,2],["is",28.22,2],["the",28.46,2],["irrational",28.6,2],["numbers,",29.2,2],["with",29.86,2],["the",30.26,2],["symbol",30.4,2],["Q",30.64,2],["dash.",30.86,2],["These",31.08,2],["numbers",32.12,2],["cannot",32.4,2],["be",32.74,2],["written",33.02,2],["as",33.24,2],["a",33.54,2],["over",33.74,2],["b.",33.92,2],["The",34.44,2],["two",34.94,2],["families",35.06,2],["are",35.36,2],["separate:",35.52,2],["Q",36.56,2],["intersection",36.82,2],["Q",37.32,2],["dash",37.62,2],["is",37.92,2],["the",38.32,2],["empty",38.44,2],["set.",38.74,2],["How",39.44,3],["do",40.0,3],["we",40.12,3],["spot",40.26,3],["them?",40.58,3],["The",41.0,3],["square",41.5,3],["root",41.84,3],["of",42.04,3],["a",42.16,3],["number",42.26,3],["that",42.5,3],["is",42.74,3],["not",42.88,3],["a",43.1,3],["perfect",43.26,3],["square,",43.54,3],["like",44.24,3],["root",44.52,3],["3.",44.92,3],["The",45.6,3],["cube",46.16,3],["root",46.4,3],["of",46.56,3],["a",46.68,3],["number",46.76,3],["that",46.94,3],["is",47.12,3],["not",47.26,3],["a",47.4,3],["perfect",47.52,3],["cube,",47.82,3],["like",48.5,3],["the",48.86,3],["cube",49.16,3],["root",49.4,3],["of",49.54,3],["5.",49.7,3],["And",50.32,3],["constants",50.74,3],["like",51.56,3],["pi,",51.82,3],["and",52.22,3],["the",52.64,3],["golden",52.74,3],["ratio,",52.98,3],["phi.",53.78,3]]};
FLT.t2={"s":[[0,0.0,17.6],[1,17.6,33.07]],"w":[["Where",0.0,0],["does",0.28,0],["the",0.48,0],["square",0.64,0],["root",0.96,0],["of",1.2,0],["29",1.38,0],["live?",1.78,0],["Find",2.44,0],["the",2.94,0],["two",3.08,0],["perfect",3.24,0],["squares",3.54,0],["around",3.86,0],["29:",4.14,0],["25",4.88,0],["and",5.32,0],["36.",5.8,0],["So",6.64,0],["root",7.04,0],["29",7.28,0],["is",7.66,0],["between",8.06,0],["5",8.36,0],["and",8.76,0],["6.",9.0,0],["And",9.64,0],["29",10.1,0],["is",10.42,0],["closer",10.66,0],["to",10.98,0],["25,",11.16,0],["so",11.68,0],["root",12.38,0],["29",12.72,0],["is",13.06,0],["closer",13.26,0],["to",13.44,0],["5.",13.6,0],["The",14.08,0],["calculator",14.64,0],["says",15.08,0],["about",15.4,0],["5.39.",16.5,0],["Cube",17.6,1],["roots",17.78,1],["work",17.96,1],["the",18.14,1],["same",18.26,1],["way.",18.44,1],["30",19.0,1],["is",19.46,1],["between",19.78,1],["27",20.06,1],["and",20.58,1],["64,",20.88,1],["so",21.76,1],["the",22.0,1],["cube",22.14,1],["root",22.42,1],["of",22.58,1],["30",22.72,1],["is",23.0,1],["between",23.24,1],["3",23.5,1],["and",23.8,1],["4,",24.02,1],["closer",24.46,1],["to",24.74,1],["3.",24.9,1],["With",25.38,1],["a",25.86,1],["minus",25.96,1],["sign:",26.16,1],["40",26.66,1],["is",27.18,1],["between",27.48,1],["36",27.72,1],["and",28.16,1],["49,",28.46,1],["so",28.88,1],["minus",29.42,1],["root",30.06,1],["40",30.3,1],["is",30.64,1],["between",30.86,1],["minus",31.14,1],["7",31.42,1],["and",31.74,1],["minus",32.0,1],["6.",32.24,1]]};
FLT.t3={"s":[[0,0.0,13.92],[1,13.92,27.74]],"w":[["Put",0.0,0],["the",0.18,0],["two",0.32,0],["families",0.42,0],["together",0.82,0],["and",1.22,0],["you",1.84,0],["get",2.06,0],["the",2.26,0],["real",2.44,0],["numbers,",2.7,0],["with",3.18,0],["the",3.64,0],["symbol",3.82,0],["R.",4.06,0],["The",4.66,0],["natural",5.18,0],["numbers",5.48,0],["are",5.84,0],["inside",6.1,0],["the",6.54,0],["integers,",6.84,0],["the",7.58,0],["integers",7.98,0],["are",8.36,0],["inside",8.68,0],["the",8.92,0],["rational",9.1,0],["numbers,",9.42,0],["and",10.0,0],["rational",10.36,0],["and",10.72,0],["irrational",11.02,0],["numbers",11.42,0],["are",11.8,0],["both",12.0,0],["inside",12.22,0],["the",12.62,0],["real",12.94,0],["numbers.",13.18,0],["Which",13.92,1],["symbol",14.44,1],["do",14.66,1],["we",14.78,1],["use?",14.92,1],["For",15.4,1],["one",15.92,1],["number,",16.1,1],["we",16.46,1],["use",16.5,1],["belongs",16.8,1],["to,",17.32,1],["or",17.62,1],["does",18.06,1],["not",18.32,1],["belong",18.48,1],["to.",18.74,1],["For",19.22,1],["a",19.66,1],["set,",19.82,1],["we",20.22,1],["use",20.28,1],["is",20.58,1],["a",21.0,1],["subset",21.16,1],["of,",21.48,1],["or",21.84,1],["is",22.16,1],["not",22.46,1],["a",22.64,1],["subset",22.8,1],["of.",23.06,1],["And",23.58,1],["remember:",23.96,1],["the",24.5,1],["square",24.78,1],["root",25.04,1],["of",25.24,1],["a",25.4,1],["negative",25.5,1],["number",25.74,1],["is",26.04,1],["not",26.36,1],["a",26.6,1],["real",26.84,1],["number.",27.06,1]]};
FLT.t4={"s":[[0,0.0,17.36],[1,17.36,30.82]],"w":[["To",0.0,0],["solve",0.16,0],["2",0.45,0],["x",0.73,0],["squared",1.02,0],["plus",1.32,0],["1",1.66,0],["equals",2.02,0],["19,",2.44,0],["move",3.3,0],["the",3.7,0],["1",3.86,0],["and",4.12,0],["divide",4.36,0],["by",4.64,0],["2:",4.82,0],["x",5.4,0],["squared",5.86,0],["equals",6.16,0],["9.",6.58,0],["So",7.08,0],["x",7.5,0],["equals",7.84,0],["3",8.14,0],["or",8.5,0],["minus",8.94,0],["3.",9.26,0],["In",9.76,0],["R,",10.2,0],["the",10.76,0],["solution",11.02,0],["set",11.38,0],["is",11.74,0],["minus",11.98,0],["3",12.32,0],["and",12.66,0],["3.",12.86,0],["In",13.3,0],["Q",13.74,0],["dash,",13.93,0],["it",14.12,0],["is",14.78,0],["the",14.9,0],["empty",15.02,0],["set,",15.24,0],["because",15.68,0],["3",16.08,0],["is",16.32,0],["rational.",16.5,0],["A",17.36,1],["cube",17.8,1],["has",18.12,1],["only",18.38,1],["one",18.68,1],["root:",18.94,1],["3",19.34,1],["x",19.74,1],["cubed",20.14,1],["equals",20.46,1],["minus",20.94,1],["24,",21.2,1],["so",22.08,1],["x",22.36,1],["cubed",22.64,1],["equals",22.98,1],["minus",23.44,1],["8,",23.68,1],["and",24.1,1],["x",24.44,1],["equals",24.72,1],["minus",25.1,1],["2.",25.38,1],["And",25.66,1],["if",26.76,1],["x",27.06,1],["squared",27.36,1],["equals",27.62,1],["minus",27.98,1],["4,",28.28,1],["there",28.92,1],["is",29.16,1],["no",29.32,1],["solution",29.54,1],["in",29.98,1],["R.",30.18,1]]};
const VENN=`<svg viewBox="0 0 300 150" style="width:100%;max-width:340px;display:block;margin:6px auto" role="img" aria-label="Venn diagram: R contains Q and Q-dash; Q contains Z, Z contains N">
 <rect x="4" y="4" width="292" height="142" rx="16" fill="none" stroke="#0d9488" stroke-width="3"/><text x="20" y="28" font-size="18" font-weight="800" fill="#0d9488">ℝ</text>
 <ellipse cx="112" cy="80" rx="92" ry="58" fill="#0d948822" stroke="#0d9488" stroke-width="2"/><text x="40" y="60" font-size="16" font-weight="800" fill="currentColor">ℚ</text>
 <ellipse cx="128" cy="92" rx="56" ry="38" fill="#2563eb22" stroke="#2563eb" stroke-width="2"/><text x="90" y="92" font-size="15" font-weight="800" fill="currentColor">ℤ</text>
 <ellipse cx="146" cy="98" rx="24" ry="18" fill="#2563eb33" stroke="#2563eb" stroke-width="2"/><text x="139" y="104" font-size="14" font-weight="800" fill="currentColor">ℕ</text>
 <ellipse cx="250" cy="80" rx="38" ry="52" fill="#7c3aed22" stroke="#7c3aed" stroke-width="2"/><text x="238" y="86" font-size="16" font-weight="800" fill="currentColor">ℚ′</text></svg>`;
const T1C=[
 ['🟢','<b>Rational numbers ℚ</b>: a number that can be written as <b>a/b</b>, where a and b are integers and b ≠ 0. Examples: 3/5 · −2 · 0.4 · 0.3̅ · √49 = 7 · ∛(−27) = −3'],
 ['🟣','<b>Irrational numbers ℚ′</b>: a number that <b>cannot</b> be written as a/b. ℚ and ℚ′ are separate: <b>ℚ ∩ ℚ′ = ∅</b>'],
 ['🔎','<b>How to spot them</b>: √ of a number that is <b>not a perfect square</b> (√3) · ∛ of a number that is <b>not a perfect cube</b> (∛5) · constants like <b>π ≈ 3.14159…</b> and the golden ratio <b>φ ≈ 1.618…</b>']];
const T2C=[
 ['📏','<b>Locate √29</b>: 25 < 29 < 36 → √25 < √29 < √36 → <b>5 < √29 < 6</b>. 29 is closer to 25, so √29 is closer to 5. (Calculator: √29 ≈ 5.39)'],
 ['🧊','<b>Cube roots and minus signs</b>: 27 < 30 < 64 → <b>3 < ∛30 < 4</b>, closer to 3. And 36 < 40 < 49 → <b>−7 < −√40 < −6</b>']];
const T3C=[
 ['🧩','<b>Real numbers ℝ = ℚ ∪ ℚ′</b>. <b>ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ</b> and <b>ℚ′ ⊂ ℝ</b>'+VENN],
 ['🔣','<b>∈ / ∉</b> for ONE number: √7 ∈ ℝ, √7 ∉ ℚ · <b>⊂ / ⊄</b> for a SET: {0, 4} ⊂ ℤ, ℚ′ ⊄ ℚ · and <b>√(−4) ∉ ℝ</b>']];
const T4C=[
 ['⚖️','<b>Solve x²</b>: 2x² + 1 = 19 → 2x² = 18 → x² = 9 → <b>x = ±3</b>. In ℝ: {−3, 3}. In ℚ′: <b>∅</b> (3 is rational)'],
 ['🧊','<b>Solve x³</b> (one root): 3x³ = −24 → x³ = −8 → <b>x = −2</b>. And x² = −4 → <b>∅ in ℝ</b>']];
// interactive number line (after the boxes): drag the point to where the number lives, then check
function numLine(box){
  const T=[{v:'√29',x:Math.sqrt(29),lo:3,hi:8,sq:'25 < 29 < 36'},{v:'∛30',x:Math.cbrt(30),lo:1,hi:6,sq:'27 < 30 < 64'},{v:'−√40',x:-Math.sqrt(40),lo:-9,hi:-4,sq:'36 < 40 < 49'}];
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
  draw();
}
const LOCKED=t=>`<div class="fb hint" style="text-align:center">🔜 <b>${t}</b> comes next, after the pilot lesson is approved.</div>`;
// the rest of the book (term 1 contents): shown on the map so the whole book is visible; built unit by unit
const LATER=(unit,c,d,l,list)=>list.map((x,k)=>({unit,grp:'Lesson '+(k+1)+' · '+x[1],e:x[0],t:x[1],sub:x[2],c,d,l,num:String(k+1),locked:LOCKED(x[1])}));
const U1='Unit 1 · Numbers and their operations',G1='Lesson 1 · Real numbers';
const FL=[
 {unit:U1,grp:G1,num:'1.1',e:'ℚ',t:'Rational or irrational?',sub:'ℚ · ℚ′ · π · φ',c:'#0d9488',d:'#115e59',l:'#ccfbf1',say:{key:'t1'},
  story:'🛰️ <b>Mission:</b> every number in the universe belongs to a family. Some can be written as a fraction, some never can. Find out who is who.',
  cards:T1C,tip:'√ perfect square → rational · √ not perfect square → irrational · √(negative) → not real',
  chain:[['🟢','ℚ: a/b'],['🟣','ℚ′: not a/b'],['∅','ℚ ∩ ℚ′']],
  flash:[['What does <b>ℚ</b> mean?','Rational numbers: a/b, a and b integers, b ≠ 0'],['What does <b>ℚ′</b> mean?','Irrational numbers: cannot be written as a/b'],['ℚ ∩ ℚ′ = ?','∅ (no number is both)'],
   ['Is √3 rational or irrational? Why?','Irrational: 3 is not a perfect square'],['Is ∛(−8) rational or irrational?','Rational: ∛(−8) = −2 (−8 is a perfect cube)'],['Are π and φ rational or irrational?','Irrational: π ≈ 3.14159…, φ ≈ 1.618… never end or repeat']],
  sort:{bins:['🟢 ℚ rational','🟣 ℚ′ irrational','✖ not real'],items:[2,3,5,8,12,13,14,17,22,23,24].map(k=>NUMS[k]).map(x=>[x[0],x[1],x[0]+': '+x[2]])},
  q:{E:[gClass],H:[gOdd,gClass],X:[gOdd,factWhy]}},
 {unit:U1,grp:G1,num:'1.2',e:'📏',t:'Locate and estimate',sub:'between which integers? closer to which?',c:'#0891b2',d:'#155e75',l:'#cffafe',say:{key:'t2'},
  cards:T2C,tip:'Find the two perfect squares (or cubes) around the number.',
  chain:[['🔢','perfect squares around'],['↔️','between k and k+1'],['🎯','closer to']],
  flash:[['√29 is between which two integers?','5 and 6 (25 < 29 < 36)'],['Is √29 closer to 5 or to 6?','5, because 29 is closer to 25'],['∛30 is between which two integers?','3 and 4 (27 < 30 < 64)'],['−√40 is between which two integers?','−7 and −6 (36 < 40 < 49)'],['Estimate 3√26','≈ 3 × 5 = 15']],
  sort:{bins:['closer to 5','closer to 6'],items:[[26,0],[28,0],[30,0],[31,1],[33,1],[35,1]].map(([m,b])=>['√'+m,b,'√'+m+': '+m+' is closer to '+(b?'36':'25')+', so √'+m+' is closer to '+(b?6:5)+'.'])},
  extra:numLine,q:{E:[gBetween],H:[gCloser,gBetween],X:[gEst,gCloser]}},
 {unit:U1,grp:G1,num:'1.3',e:'ℝ',t:'Real numbers and symbols',sub:'ℝ = ℚ ∪ ℚ′ · ∈ ∉ ⊂ ⊄',c:'#0f766e',d:'#134e4a',l:'#ccfbf1',say:{key:'t3'},
  cards:T3C,tip:'One number → ∈ ∉ · A set → ⊂ ⊄',
  chain:[['ℕ','⊂ ℤ'],['ℤ','⊂ ℚ'],['ℚ','⊂ ℝ'],['ℚ′','⊂ ℝ']],
  flash:[['What does <b>ℝ</b> mean?','Real numbers = ℚ ∪ ℚ′'],['Fill in: ℕ ⊂ ? ⊂ ? ⊂ ℝ','ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ'],['When do we use ∈ and when ⊂?','∈ ∉ for one element · ⊂ ⊄ for a set'],['Which symbol? √(−9) … ℝ','∉ : √(−9) is not a real number']],
  sort:{bins:['✅ true','❌ false'],items:[['ℕ ⊂ ℤ',0,'Every natural number is an integer.'],['π ∈ ℝ',0,'π is irrational, and irrational numbers are real.'],['∛8 ∈ ℤ',0,'∛8 = 2, an integer.'],['ℚ ∩ ℚ′ = ∅',0,'No number is both.'],
   ['√7 ∈ ℚ',1,'√7 is irrational: √7 ∈ ℚ′.'],['ℚ′ ⊂ ℚ',1,'They share nothing.'],['√(−4) ∈ ℝ',1,'No real number squared is −4.'],['{0, −3} ⊂ ℕ',1,'−3 is not a natural number.']]},
  q:{E:[factSet],H:[gSym,factSet],X:[gSym,factSet]}},
 {unit:U1,grp:G1,num:'1.4',e:'⚖️',t:'Solving equations',sub:'x² = a · x³ = a in ℚ, ℚ′, ℝ',c:'#115e59',d:'#134e4a',l:'#ccfbf1',say:{key:'t4'},
  cards:T4C,tip:'x² → two roots (±) · x³ → one root · x² = negative → ∅ in ℝ',
  chain:[['➡️','move the number'],['➗','divide'],['√','root'],['🔍','check the set']],
  flash:[['Solve x² = 5 in ℝ','{−√5, √5}: two roots'],['Solve x² = 9 in ℚ′','∅ (±3 are rational)'],['Solve x³ = −27 in ℝ','{−3}: one root'],['Solve x² = −1 in ℝ','∅: no real solution']],
  sort:{bins:['two roots','one root','∅ no real root'],items:[['x² = 16',0,'x = ±4'],['x² = 7',0,'x = ±√7'],['x³ = −8',1,'x = −2 only'],['x³ = 10',1,'x = ∛10 only'],['x² = −9',2,'No real number squared is negative.'],['x² + 1 = 0',2,'x² = −1: no real root.']]},
  q:{E:[gSolve2],H:[gSolve2,gSolve3],X:[gSolve3,gSolve2]}},
 {unit:U1,grp:'Lesson 2 · Intervals',e:'[ ]',t:'Intervals',sub:'closed · open · half-open · ∪ ∩ −',c:'#7c3aed',d:'#5b21b6',l:'#ede9fe',num:'2',locked:LOCKED('Intervals')},
 {unit:U1,grp:'Lesson 3 · Operations on real numbers',e:'±',t:'Operations on real numbers',sub:'add · subtract · multiply roots',c:'#2563eb',d:'#1e40af',l:'#dbeafe',num:'3',locked:LOCKED('Operations on real numbers')},
 {unit:U1,grp:'Lesson 4 · Square & cube roots',e:'∛',t:'Square & cube roots',sub:'laws of √ and ∛',c:'#d97706',d:'#92400e',l:'#fef3c7',num:'4',locked:LOCKED('Square & cube roots')},
 {unit:U1,grp:'Lesson 5 · Laws of exponents',e:'xⁿ',t:'Laws of exponents',sub:'powers in ℝ',c:'#dc2626',d:'#991b1b',l:'#fee2e2',num:'5',locked:LOCKED('Laws of exponents')},
 ...LATER('Unit 2 · Algebra','#9333ea','#6b21a8','#f3e8ff',[['GCF','Factorizing by taking out GCF','greatest common factor'],['x²','Factorizing trinomial','x² + bx + c · ax² + bx + c'],['a²−b²','Factorizing special cases','difference of two squares · perfect square'],['a³±b³','Continue factorizing special cases','sum and difference of two cubes'],['( )( )','Factorizing by grouping','group, then take out']]),
 ...LATER('Unit 3 · Geometry','#16a34a','#166534','#dcfce7',[['≅','Congruence','SSS · SAS · ASA · RHS'],['📐','Pythagoras\' theorem and its converse','c² = a² + b²'],['∥','Applications of parallelism','parallel lines and transversals'],['△','Medians of the triangle','centroid · 2 : 1'],['🔺','Isosceles triangle','base angles'],['🔻','Continue the isosceles triangle','bisector · symmetry'],['⬠','Interior and exterior angles of polygons','(n − 2) × 180°']]),
 ...LATER('Unit 4 · Statistics','#2563eb','#1e40af','#dbeafe',[['📈','Ascending cumulative frequency table','table and curve'],['📊','Measures of central tendency','mean · median · mode']])];
const LEARN=`<style>
.story{border-radius:12px;padding:8px;margin:4px 0}html.fl-teen #flow .story{background:#f0fdfa;color:#134e4a;border-left:5px solid #0d9488}html.dk.fl-teen #flow .story{background:#134e4a;color:#ccfbf1}
.leaf{display:flex;gap:8px;align-items:flex-start;border-radius:12px;padding:8px 10px;margin:6px 0;border-left:5px solid var(--bc)}.leaf .ic{font-size:22px;line-height:1.2}
.tip{font-size:15px;margin-top:6px;font-weight:700}
.nl{margin-top:14px;border-top:2px dashed #99f6e4;padding-top:10px}.nlsvg{width:100%;max-width:420px;display:block;margin:6px auto;color:#1e293b}html.dk .nlsvg{color:#e2e8f0}
.nl input[type=range]{width:100%;height:44px;accent-color:#0d9488}.nlv{margin:4px 0 8px}
</style>
<h2>🛰️ Math G8 · Term 1</h2>
<div id="flHead"><p>Guess first, then follow the map: one lesson after the other, and the Big Challenge at the end.</p></div>
<div id="flow"></div>`;
function learnInit(){
  lessonFlow({root:'flow',theme:'teen',grpFold:true,pre:PRE,lessons:FL,steps:['explain','recall','boxes','quiz'],head:['flHead'],final:()=>showSec('chal'),
    txt:{right:'✅ Correct!',mapT:'🗺️ Math G8 · Term 1',lessons:(d,n)=>d+' of '+n+' stops done',follow:'👀 Follow: each card lights up while it is explained',listen:'🔊 Listen',steps:['📖 Learn','🃏 Cards','📦 Sort + Lab','❓ Quiz'],recallP:'Read the question, answer it in your head, then tap the card to check.',final:'🏁 Big Challenge',allP:'Now the 🏁 Big Challenge!',finalLock:'Finish the lessons first, then the 🏁 Big Challenge opens'},
    stk:[[[0,1],'aE',0],[[0,1],'aH',1],[[2,3],'bE',0],[[2,3],'bH',1],[[0,1,2,3],'cE',2]]});
}
const LESSON={ui:'en',child:'Champ',key:'math8_u1_v1',flowNav:true,backT:'🗺️ Back to the map',
 title:'📐 Math G8 · Term 1',
 mX:'Finish the guessing game, the 4 parts of Lesson 1 and the number-line lab',labs:['pre','L0','L1','L2','L3','line'],
 stkHint:{aE:'Finish Easy in 1.1 and 1.2',aH:'Finish Medium in 1.1 and 1.2',bE:'Finish Easy in 1.3 and 1.4',bH:'Finish Medium in 1.3 and 1.4',cE:'Finish Hard in all 4 parts of Lesson 1',cH:'Coming with Lesson 2'},
 tabs:['🗺️ Lessons','√ Real numbers','📏 Estimate','⚖️ Solve'],
 secs:[{h:'√ Rational or irrational?',short:'Real numbers',intro:'ℚ, ℚ′ and ℝ: spot the family of every number.'},
       {h:'📏 Locate and estimate',short:'Estimate',intro:'Between which integers? Closer to which one?'},
       {h:'⚖️ Solve x² and x³',short:'Solve',intro:'Solution sets in ℚ, ℚ′ and ℝ.'}],
 stk:[['🎯','First Signal'],['🟢','Rational Ranger'],['🟣','Irrational Agent'],['📏','Line Pilot'],['⚖️','Equation Ace'],['🧩','Set Master'],['🔢','Root Hunter'],['🛰️','Mission Explorer'],['🔥','On Fire'],['⚡','Lightning'],['👑','Real Crown'],['🏆','Unit Champion']],
 learnHTML:LEARN,banks:[{E:[gClass,gOdd],H:[gSym,gOdd],X:[gOdd,factWhy]},{E:[gBetween],H:[gCloser,gEst],X:[gEst,gBetween]},{E:[gSolve2],H:[gSolve2,gSolve3],X:[gSolve3,gSolve2]}],pool:POOL};
