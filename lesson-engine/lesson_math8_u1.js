// SELLABLE COURSE: Math, Grade 8 (prep 2), term 1, English book. Unit 1: Numbers and their operations. Any student: no child's name.
// Age tier: Prep (G7-9) -> theme:'teen' light, 4 options from Medium up, 44px targets, "mission" frame, text-first.
// English UI. Narration: Egyptian Arabic explanation with English terms (Osama's decision, Dec 16 2026), Gemini only.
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
 ['ℚ ∩ ℚ′ = ?','∅ (the empty set)',['ℝ','ℚ','{0}'],['Can one number be rational AND irrational?']],
 ['ℚ ∪ ℚ′ = ?','ℝ',['∅','ℤ','ℕ'],['Rational + irrational together = all the real numbers.']],
 ['Which statement is true?','ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ',['ℝ ⊂ ℚ','ℚ′ ⊂ ℚ','ℤ ⊂ ℕ'],['Natural numbers are inside the integers, inside the rationals, inside the reals.']]]);

const A={E:[gClass,gBetween],H:[gCloser,gEst,gSym],X:[gSolve2,gSolve3,gOdd,factWhy]};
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
FLT.m1={"s":[[-1,0.0,9.94],[0,9.94,25.68],[1,25.68,36.8],[2,36.8,50.65],[3,50.65,63.39],[4,63.39,75.85],[5,75.85,90.85],[6,90.85,105.07]],"w":[["مهمة",0.0,0],["النهارده:",0.5,0],["كل",1.0,0],["عدد",1.72,0],["في",2.1,0],["الدنيا",2.22,0],["ليه",2.64,0],["عيلة.",2.94,0],["فيه",3.24,0],["أعداد",3.94,0],["نقدر",4.26,0],["نكتبها",4.58,0],["على",5.04,0],["شكل",5.22,0],["كسر،",5.52,0],["وفيه",5.96,0],["أعداد",6.46,0],["عمرها",6.78,0],["ما",7.16,0],["تتكتب",7.41,0],["كسر.",7.66,0],["يلا",8.04,0],["نعرف",8.64,0],["مين",9.0,0],["من",9.2,0],["أي",9.34,0],["عيلة.",9.56,0],["أول",9.94,1],["عيلة:",10.76,1],["الـ",11.13,1],["rational",11.51,1],["numbers،",11.88,1],["ورمزها",12.36,1],["Q.",13.16,1],["أي",13.38,1],["عدد",14.22,1],["نقدر",14.56,1],["نكتبه",14.84,1],["a",15.32,1],["على",15.54,1],["b،",15.74,1],["و",15.96,1],["a",16.19,1],["و",16.41,1],["b",16.64,1],["أعداد",16.86,1],["صحيحة،",17.28,1],["و",17.63,1],["b",17.99,1],["مش",18.34,1],["صفر.",18.56,1],["زي",18.94,1],["الكسور،",19.66,1],["والأعداد",20.16,1],["الصحيحة،",20.96,1],["والعشري",21.66,1],["الدوري،",22.36,1],["وكمان",22.78,1],["جذر",23.23,1],["تسعة",23.67,1],["وأربعين،",24.11,1],["لأنه",24.56,1],["سبعة.",25.12,1],["تاني",25.68,2],["عيلة:",26.82,2],["الـ",27.11,2],["irrational",27.4,2],["numbers،",28.12,2],["ورمزها",28.64,2],["Q",29.36,2],["dash.",29.57,2],["دي",29.78,2],["أعداد",30.74,2],["مستحيل",31.17,2],["تتكتب",31.61,2],["a",32.04,2],["على",32.22,2],["b.",32.44,2],["والعيلتين",32.6,2],["منفصلين",33.66,2],["تماماً:",34.2,2],["مفيش",34.74,2],["ولا",35.42,2],["عدد",35.62,2],["موجود",35.96,2],["في",36.26,2],["الاتنين.",36.36,2],["طب",36.8,3],["نعرفها",37.46,3],["إزاي؟",37.84,3],["جذر",38.42,3],["تربيعي",39.0,3],["لعدد",39.52,3],["مش",39.92,3],["perfect",40.06,3],["square،",40.32,3],["زي",40.74,3],["جذر",41.11,3],["تلاتة.",41.47,3],["أو",41.84,3],["جذر",42.4,3],["تكعيبي",42.96,3],["لعدد",43.46,3],["مش",43.88,3],["perfect",44.06,3],["cube،",44.34,3],["زي",44.68,3],["الجذر",45.18,3],["التكعيبي",45.68,3],["لخمسة.",46.15,3],["أو",46.62,3],["ثوابت",47.11,3],["مشهورة",47.6,3],["زي",48.12,3],["باي،",48.53,3],["والنسبة",48.94,3],["الذهبية",49.51,3],["فاي.",50.08,3],["جذر",50.65,4],["تسعة",51.22,4],["وعشرين",51.79,4],["مكانه",52.13,4],["فين؟",52.55,4],["ندوّر",53.01,4],["على",53.71,4],["مربعين",53.85,4],["كاملين",54.37,4],["حواليه:",54.77,4],["خمسة",55.17,4],["وعشرين",55.99,4],["وستة",56.39,4],["وتلاتين.",56.82,4],["يبقى",57.25,4],["الجذر",57.74,4],["بين",58.23,4],["خمسة",58.35,4],["وستة.",58.71,4],["وعشان",59.09,4],["تسعة",59.65,4],["وعشرين",60.21,4],["أقرب",60.57,4],["لخمسة",60.91,4],["وعشرين،",61.35,4],["يبقى",61.73,4],["الجذر",62.16,4],["أقرب",62.59,4],["لخمسة.",62.89,4],["لو",63.39,5],["جمعنا",64.19,5],["العيلتين",64.53,5],["نطلع",65.07,5],["بالـ",65.44,5],["real",65.81,5],["numbers،",66.18,5],["ورمزها",66.55,5],["R.",67.25,5],["الـ",67.73,5],["natural",68.21,5],["جوه",68.69,5],["الـ",69.06,5],["integers،",69.44,5],["والـ",69.81,5],["integers",70.18,5],["جوه",70.55,5],["الـ",70.81,5],["rational،",71.07,5],["وكله",71.33,5],["جوه",72.03,5],["الـ",72.21,5],["real.",72.39,5],["وخلّوا",72.57,5],["بالكم:",73.33,5],["جذر",73.85,5],["عدد",74.37,5],["سالب",74.63,5],["مش",75.01,5],["real",75.29,5],["أصلاً.",75.57,5],["في",75.85,6],["المعادلات:",76.75,6],["اتنين",77.41,6],["x",77.94,6],["تربيع",78.47,6],["زائد",78.89,6],["واحد",79.15,6],["يساوي",79.45,6],["تسعتاشر.",79.92,6],["ننقل",80.39,6],["الواحد",81.17,6],["ونقسم",81.61,6],["على",82.23,6],["اتنين،",82.41,6],["يطلع",82.75,6],["x",83.24,6],["تربيع",83.73,6],["يساوي",84.13,6],["تسعة.",84.49,6],["يبقى",84.83,6],["x",85.34,6],["تلاتة",85.85,6],["أو",86.61,6],["سالب",86.91,6],["تلاتة.",87.21,6],["ولو",87.61,6],["مطلوب",88.21,6],["الحل",88.57,6],["في",88.89,6],["Q",89.11,6],["dash،",89.33,6],["يبقى",89.55,6],["مجموعة",90.09,6],["خالية.",90.49,6],["والتكعيب",90.85,7],["ليه",92.07,7],["حل",92.23,7],["واحد",92.43,7],["بس:",92.75,7],["تلاتة",93.05,7],["x",93.66,7],["تكعيب",94.27,7],["يساوي",94.79,7],["سالب",95.39,7],["أربعة",95.73,7],["وعشرين،",96.05,7],["يبقى",96.47,7],["x",96.93,7],["تكعيب",97.39,7],["يساوي",97.81,7],["سالب",98.17,7],["تمانية،",98.49,7],["و",98.95,7],["x",99.4,7],["يساوي",99.85,7],["سالب",100.19,7],["اتنين.",100.51,7],["ولو",100.91,7],["x",101.46,7],["تربيع",102.01,7],["يساوي",102.43,7],["سالب",102.83,7],["أربعة،",103.11,7],["مفيش",103.49,7],["حل",104.25,7],["في",104.53,7],["R.",104.8,7]]};
const CARDS=[
 ['🟢','<b>Rational numbers ℚ</b>: a number that can be written as <b>a/b</b>, where a and b are integers and b ≠ 0. Examples: 3/5 · −2 · 0.4 · 0.3̅ · √49 = 7 · ∛(−27) = −3'],
 ['🟣','<b>Irrational numbers ℚ′</b>: a number that <b>cannot</b> be written as a/b. ℚ and ℚ′ are separate: <b>ℚ ∩ ℚ′ = ∅</b>'],
 ['🔎','<b>How to spot them</b>: √ of a number that is <b>not a perfect square</b> (√3) · ∛ of a number that is <b>not a perfect cube</b> (∛5) · constants like <b>π ≈ 3.14159…</b> and the golden ratio <b>φ ≈ 1.618…</b>'],
 ['📏','<b>Locate it</b>: 25 < 29 < 36 → √25 < √29 < √36 → <b>5 < √29 < 6</b>. 29 is closer to 25, so √29 is closer to 5. (Calculator: √29 ≈ 5.39)'],
 ['🧩','<b>Real numbers ℝ = ℚ ∪ ℚ′</b>. <b>ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ</b> and <b>ℚ′ ⊂ ℝ</b>. Use ∈ / ∉ for one number, ⊂ / ⊄ for a set. √(−4) ∉ ℝ'],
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
const FL=[
 {e:'√',t:'Real numbers',sub:'ℚ · ℚ′ · ℝ · locate · solve x², x³',c:'#0d9488',d:'#115e59',l:'#ccfbf1',
  say:{key:'m1'},story:'🛰️ <b>Mission:</b> every number in the universe belongs to a family. Some can be written as a fraction, some never can. Sort them, place them on the line, and use them to solve equations.',
  cards:CARDS,tip:'√ perfect square → rational · √ not perfect square → irrational · √(negative) → not real',
  chain:[['🟢','ℚ: a/b'],['🟣','ℚ′: not a/b'],['🧩','ℝ = ℚ ∪ ℚ′'],['📏','locate'],['⚖️','solve']],
  flash:[['ℚ','Rational numbers: a/b, a and b integers, b ≠ 0'],['ℚ′','Irrational numbers: cannot be written as a/b'],['ℝ','Real numbers = ℚ ∪ ℚ′'],['ℚ ∩ ℚ′','∅ (no number is both)'],
   ['√ of a non-perfect square','irrational (e.g. √3)'],['∛ of a perfect cube','rational (e.g. ∛(−8) = −2)'],['π and φ','irrational constants: π ≈ 3.14159…, φ ≈ 1.618…'],
   ['ℕ ⊂ ? ⊂ ? ⊂ ℝ','ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ'],['∈ / ∉ vs ⊂ / ⊄','∈ ∉ for one element · ⊂ ⊄ for a set'],['x² = 5 in ℝ','{−√5, √5}: two roots'],['x³ = −27 in ℝ','{−3}: one root'],['x² = −1 in ℝ','∅: no real solution']],
  sort:{bins:['🟢 ℚ rational','🟣 ℚ′ irrational','✖ not real'],items:[NUMS[2],NUMS[3],NUMS[5],NUMS[8],NUMS[12],NUMS[13],NUMS[14],NUMS[17],NUMS[22],NUMS[23],NUMS[24]].map(x=>[x[0],x[1],x[0]+': '+x[2]])},
  extra:numLine,q:A},
 {e:'[ ]',t:'Intervals',sub:'closed · open · half-open · ∪ ∩ −',c:'#7c3aed',d:'#5b21b6',l:'#ede9fe',locked:LOCKED('Intervals')},
 {e:'±',t:'Operations on real numbers',sub:'add · subtract · multiply roots',c:'#2563eb',d:'#1e40af',l:'#dbeafe',locked:LOCKED('Operations on real numbers')},
 {e:'∛',t:'Square & cube roots',sub:'laws of √ and ∛',c:'#d97706',d:'#92400e',l:'#fef3c7',locked:LOCKED('Square & cube roots')},
 {e:'xⁿ',t:'Laws of exponents',sub:'powers in ℝ',c:'#dc2626',d:'#991b1b',l:'#fee2e2',locked:LOCKED('Laws of exponents')}];
const LEARN=`<style>
.story{border-radius:12px;padding:8px;margin:4px 0}html.fl-teen #flow .story{background:#f0fdfa;color:#134e4a;border-left:5px solid #0d9488}html.dk.fl-teen #flow .story{background:#134e4a;color:#ccfbf1}
.leaf{display:flex;gap:8px;align-items:flex-start;border-radius:12px;padding:8px 10px;margin:6px 0;border-left:5px solid var(--bc)}.leaf .ic{font-size:22px;line-height:1.2}
.tip{font-size:15px;margin-top:6px;font-weight:700}
.nl{margin-top:14px;border-top:2px dashed #99f6e4;padding-top:10px}.nlsvg{width:100%;max-width:420px;display:block;margin:6px auto;color:#1e293b}html.dk .nlsvg{color:#e2e8f0}
.nl input[type=range]{width:100%;height:44px;accent-color:#0d9488}.nlv{margin:4px 0 8px}
</style>
<h2>🛰️ Unit 1: Numbers and their operations</h2>
<div id="flHead"><p>Guess first, then follow the map: one lesson after the other, and the Big Challenge at the end.</p></div>
<div id="flow"></div>`;
function learnInit(){
  lessonFlow({root:'flow',theme:'teen',pre:PRE,lessons:FL,steps:['explain','recall','boxes','quiz'],head:['flHead'],final:()=>showSec('chal'),
    txt:{follow:'👀 Follow: each card lights up while it is explained',listen:'🔊 Listen',steps:['📖 Learn','🃏 Cards','📦 Sort + Lab','❓ Quiz'],recallP:'Look at the card, answer in your head, then tap to flip it.',final:'🏁 Big Challenge',allP:'Now the 🏁 Big Challenge!',finalLock:'Finish the lessons first, then the 🏁 Big Challenge opens'},
    stk:[[[0],'aE',0],[[0],'aH',1],[[0],'bE',2]]});
}
const LESSON={ui:'en',child:'Champ',key:'math8_u1_v1',flowNav:true,backT:'🗺️ Back to the map',
 title:'📐 Math G8 · Unit 1: Numbers',
 mX:'Finish the guessing game, Lesson 1 and the number-line lab',labs:['pre','L0','line'],
 stkHint:{aE:'Finish Easy in Lesson 1',aH:'Finish Medium in Lesson 1',bE:'Finish Hard in Lesson 1',bH:'Coming with Lesson 2',cE:'Coming with Lesson 3',cH:'Coming with Lesson 4'},
 tabs:['🗺️ Lessons','√ Real numbers','📏 Estimate','⚖️ Solve'],
 secs:[{h:'√ Rational or irrational?',short:'Real numbers',intro:'ℚ, ℚ′ and ℝ: spot the family of every number.'},
       {h:'📏 Locate and estimate',short:'Estimate',intro:'Between which integers? Closer to which one?'},
       {h:'⚖️ Solve x² and x³',short:'Solve',intro:'Solution sets in ℚ, ℚ′ and ℝ.'}],
 stk:[['🎯','First Signal'],['🟢','Rational Ranger'],['🟣','Irrational Agent'],['📏','Line Pilot'],['⚖️','Equation Ace'],['🧩','Set Master'],['🔢','Root Hunter'],['🛰️','Mission Explorer'],['🔥','On Fire'],['⚡','Lightning'],['👑','Real Crown'],['🏆','Unit Champion']],
 learnHTML:LEARN,banks:[{E:[gClass,gOdd],H:[gSym,gOdd],X:[gOdd,factWhy]},{E:[gBetween],H:[gCloser,gEst],X:[gEst,gBetween]},{E:[gSolve2],H:[gSolve2,gSolve3],X:[gSolve3,gSolve2]}],pool:POOL};
