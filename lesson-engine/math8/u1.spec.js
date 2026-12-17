// Unit 1 spec: lesson content for mkunit.py. Edit this file, then run: python3 -I math_unit.py u1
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
const SPEC={key:'math8_u1_v1',unit:'Unit 1 · Numbers and their operations',title:'🛰️ Math G8 · Term 1',mapT:'🗺️ Math G8 · Term 1',pre:PRE,pool:POOL,
 practice:[{h:'√ Rational or irrational?',short:'Real numbers',intro:'ℚ, ℚ′ and ℝ: spot the family of every number.'},{h:'📏 Locate and estimate',short:'Estimate',intro:'Between which integers? Closer to which one?'},{h:'⚖️ Solve x² and x³',short:'Solve',intro:'Solution sets in ℚ, ℚ′ and ℝ.'}],
 lessons:[
 {name:'Real numbers',topics:[
 {e:'ℚ',t:'Rational or irrational?',sub:'ℚ · ℚ′ · π · φ',key:'t1',
  story:'🛰️ <b>Mission:</b> every number in the universe belongs to a family. Some can be written as a fraction, some never can. Find out who is who.',
  cards:T1C,tip:'√ perfect square → rational · √ not perfect square → irrational · √(negative) → not real',
  chain:[['🟢','ℚ: a/b'],['🟣','ℚ′: not a/b'],['∅','ℚ ∩ ℚ′']],
  flash:[['What does <b>ℚ</b> mean?','Rational numbers: a/b, a and b integers, b ≠ 0'],['What does <b>ℚ′</b> mean?','Irrational numbers: cannot be written as a/b'],['ℚ ∩ ℚ′ = ?','∅ (no number is both)'],
   ['Is √3 rational or irrational? Why?','Irrational: 3 is not a perfect square'],['Is ∛(−8) rational or irrational?','Rational: ∛(−8) = −2 (−8 is a perfect cube)'],['Are π and φ rational or irrational?','Irrational: π ≈ 3.14159…, φ ≈ 1.618… never end or repeat']],
  sort:{bins:['🟢 ℚ rational','🟣 ℚ′ irrational','✖ not real'],items:[2,3,5,8,12,13,14,17,22,23,24].map(k=>NUMS[k]).map(x=>[x[0],x[1],x[0]+': '+x[2]])},
  q:{E:['classify'],H:['odd','classify'],X:['odd','whyNum']}},
 {e:'📏',t:'Locate and estimate',sub:'between which integers? closer to which?',key:'t2',
  cards:T2C,tip:'Find the two perfect squares (or cubes) around the number.',
  chain:[['🔢','perfect squares around'],['↔️','between k and k+1'],['🎯','closer to']],
  flash:[['√29 is between which two integers?','5 and 6 (25 < 29 < 36)'],['Is √29 closer to 5 or to 6?','5, because 29 is closer to 25'],['∛30 is between which two integers?','3 and 4 (27 < 30 < 64)'],['−√40 is between which two integers?','−7 and −6 (36 < 40 < 49)'],['Estimate 3√26','≈ 3 × 5 = 15']],
  sort:{bins:['closer to 5','closer to 6'],items:[[26,0],[28,0],[30,0],[31,1],[33,1],[35,1]].map(([m,b])=>['√'+m,b,'√'+m+': '+m+' is closer to '+(b?'36':'25')+', so √'+m+' is closer to '+(b?6:5)+'.'])},
  lab:{type:'numLine'},q:{E:['between'],H:['closer','between'],X:['estimate','closer']}},
 {e:'ℝ',t:'Real numbers and symbols',sub:'ℝ = ℚ ∪ ℚ′ · ∈ ∉ ⊂ ⊄',key:'t3',
  cards:T3C,tip:'One number → ∈ ∉ · A set → ⊂ ⊄',
  chain:[['ℕ','⊂ ℤ'],['ℤ','⊂ ℚ'],['ℚ','⊂ ℝ'],['ℚ′','⊂ ℝ']],
  flash:[['What does <b>ℝ</b> mean?','Real numbers = ℚ ∪ ℚ′'],['Fill in: ℕ ⊂ ? ⊂ ? ⊂ ℝ','ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ'],['When do we use ∈ and when ⊂?','∈ ∉ for one element · ⊂ ⊄ for a set'],['Which symbol? √(−9) … ℝ','∉ : √(−9) is not a real number']],
  sort:{bins:['✅ true','❌ false'],items:[['ℕ ⊂ ℤ',0,'Every natural number is an integer.'],['π ∈ ℝ',0,'π is irrational, and irrational numbers are real.'],['∛8 ∈ ℤ',0,'∛8 = 2, an integer.'],['ℚ ∩ ℚ′ = ∅',0,'No number is both.'],
   ['√7 ∈ ℚ',1,'√7 is irrational: √7 ∈ ℚ′.'],['ℚ′ ⊂ ℚ',1,'They share nothing.'],['√(−4) ∈ ℝ',1,'No real number squared is −4.'],['{0, −3} ⊂ ℕ',1,'−3 is not a natural number.']]},
  q:{E:['whySet'],H:['symbol','whySet'],X:['symbol','whySet']}},
 {e:'⚖️',t:'Solving equations',sub:'x² = a · x³ = a in ℚ, ℚ′, ℝ',key:'t4',
  cards:T4C,tip:'x² → two roots (±) · x³ → one root · x² = negative → ∅ in ℝ',
  chain:[['➡️','move the number'],['➗','divide'],['√','root'],['🔍','check the set']],
  flash:[['Solve x² = 5 in ℝ','{−√5, √5}: two roots'],['Solve x² = 9 in ℚ′','∅ (±3 are rational)'],['Solve x³ = −27 in ℝ','{−3}: one root'],['Solve x² = −1 in ℝ','∅: no real solution']],
  sort:{bins:['two roots','one root','∅ no real root'],items:[['x² = 16',0,'x = ±4'],['x² = 7',0,'x = ±√7'],['x³ = −8',1,'x = −2 only'],['x³ = 10',1,'x = ∛10 only'],['x² = −9',2,'No real number squared is negative.'],['x² + 1 = 0',2,'x² = −1: no real root.']]},
  q:{E:['solve2'],H:['solve2','solve3'],X:['solve3','solve2']}}]},
 {name:'Intervals',locked:1,e:'[ ]',sub:'closed · open · half-open · ∪ ∩ −'},
 {name:'Operations on real numbers',locked:1,e:'±',sub:'add · subtract · multiply roots'},
 {name:'Square & cube roots',locked:1,e:'∛',sub:'laws of √ and ∛'},
 {name:'Laws of exponents',locked:1,e:'xⁿ',sub:'powers in ℝ'}],
 later:[
 {unit:'Unit 2 · Algebra',pal:['#9333ea','#6b21a8','#f3e8ff'],list:[['GCF','Factorizing by taking out GCF','greatest common factor'],['x²','Factorizing trinomial','x² + bx + c · ax² + bx + c'],['a²−b²','Factorizing special cases','difference of two squares · perfect square'],['a³±b³','Continue factorizing special cases','sum and difference of two cubes'],['( )( )','Factorizing by grouping','group, then take out']]},
 {unit:'Unit 3 · Geometry',pal:['#16a34a','#166534','#dcfce7'],list:[['≅','Congruence','SSS · SAS · ASA · RHS'],['📐','Pythagoras\' theorem and its converse','c² = a² + b²'],['∥','Applications of parallelism','parallel lines and transversals'],['△','Medians of the triangle','centroid · 2 : 1'],['🔺','Isosceles triangle','base angles'],['🔻','Continue the isosceles triangle','bisector · symmetry'],['⬠','Interior and exterior angles of polygons','(n − 2) × 180°']]},
 {unit:'Unit 4 · Statistics',pal:['#2563eb','#1e40af','#dbeafe'],list:[['📈','Ascending cumulative frequency table','table and curve'],['📊','Measures of central tendency','mean · median · mode']]}]};
