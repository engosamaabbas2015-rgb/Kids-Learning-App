// Unit 4 spec (Statistics). Built so far: Lesson 2 (measures of central tendency). Lesson 1 is a locked stop until someone asks for it.
// Run: python3 -I factory.py math8 u4 OUTDIR
const POOL=[
 ['Center of the interval 20–30','25',['10','50','20']],
 ['Center of the interval 40–60','50',['20','100','40']],
 ['Mean of a frequency table =','Σ(f × center) ÷ Σf',['Σf ÷ number of intervals','Σ(centers) ÷ Σf','the biggest frequency']],
 ['Σ(f × center) = 1260 and Σf = 30. Mean?','42',['1290','37.8','30']],
 ['Σf = 50. Order of the median?','25',['25.5','50','12.5']],
 ['Σf = 84. Order of the median?','42',['42.5','84','21']],
 ['The median is read from the…','ascending cumulative frequency curve',['histogram','interval centers','first interval']],
 ['The mode is read from the…','histogram',['ascending cumulative curve','sum of frequencies','last interval']],
 ['The modal interval has…','the greatest frequency',['the greatest center','the median order','the smallest frequency']],
 ['The median is also called…','Q₂, the second quartile',['X̄, the mean','the mode','the range']],
 ['Frequencies 3, 8, 12, 7 for 0–, 10–, 20–, 30–. Modal interval?','20–30',['10–20','30–40','0–10']],
 ['Median interval 30–40, f = 10, order 25, cumulative before 20. Median?','35',['30','40','45']]];
const PRE=[
 ['Guess! 10 players scored between 20 and 30 points each. Without the exact scores, the best guess for each player is…','25: the middle of 20–30',['20','30','10'],'When we only know the interval, we use its center: (20 + 30) ÷ 2 = 25.'],
 ['Guess! 30 students lined up by height. The <b>median</b> height is the height of the student in place…','15: the middle',['1','30','10'],'The median is in the middle: 30 ÷ 2 = 15.'],
 ['Guess! In a class survey, the interval with the most students is called…','the modal interval',['the median interval','the mean interval','the total'],'Mode = most frequent, so the modal interval has the greatest frequency.']];
const SPEC={key:'math8_u4_v1',unit:'Unit 4 · Statistics',title:'📊 Math G8 · Unit 4',mapT:'🗺️ Math G8 · Unit 4 · Statistics',pre:PRE,pool:POOL,
 practice:[{h:'⚖️ The mean',short:'Mean',intro:'Centers, Σ(f × center) ÷ Σf, and the missing frequency k.'},{h:'📈 The median',short:'Median',intro:'Order Σf ÷ 2, the cumulative curve and the formula.'},{h:'📊 The mode',short:'Mode',intro:'The modal interval and the crossing lines.'}],
 lessons:[
 {name:'Ascending cumulative frequency table',e:'📈',locked:true},
//@include math8/u4_l2.js
 ],
 later:[]};
