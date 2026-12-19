// Unit 3 spec (Geometry). Built so far: Lesson 5 (isosceles triangle) + Lesson 6 (polygons). Lessons 1-4 are locked stops until someone asks for them.
// Run: python3 -I factory.py math8 u3 OUTDIR
const POOL=[
 ['Sum of the interior angles of a convex hexagon','720°',['1080°','360°','540°']],
 ['Sum of the interior angles of a convex decagon','1440°',['1800°','1620°','360°']],
 ['Sum of the exterior angles of a convex octagon','360°',['1080°','135°','720°']],
 ['A convex polygon has interior sum 900°. Number of sides?','7',['5','9','6']],
 ['Each interior angle of a regular octagon','135°',['45°','1080°','120°']],
 ['Each exterior angle of a regular pentagon','72°',['108°','540°','60°']],
 ['A regular polygon has exterior angle 30°. Number of sides?','12',['6','10','30']],
 ['A regular polygon has interior angle 140°. Number of sides?','9',['7','10','40']],
 ['Number of diagonals of a convex hexagon','9',['18','6','3']],
 ['A convex polygon has 20 diagonals. Number of sides?','8',['10','23','7']],
 ['Diagonals from ONE vertex of a convex nonagon','6',['27','9','7']],
 ['An interior angle + its exterior angle =','180°',['360°','90°','(n − 2) × 180°']],
 ['Isosceles triangle, vertex angle 80°. Each base angle','50°',['80°','100°','40°']],
 ['Each angle of an equilateral triangle','60°',['90°','45°','180°']],
 ['Axes of symmetry of an isosceles (not equilateral) triangle','1',['0','2','3']],
 ['30°-60°-90° triangle, hypotenuse 16 cm. Side opposite 30°','8 cm',['32 cm','16 cm','4 cm']]];
const PRE=[
 ['Guess! The angles of a triangle add up to 180°. What about a <b>pentagon</b>?','540°',['180°','360°','900°'],'Draw two diagonals from one corner: the pentagon splits into 3 triangles, and 3 × 180° = 540°.'],
 ['Guess! Walk around a park with 6 corners and turn at every corner. In total you turn…','360°: one full turn',['720°','1080°','It depends on the park'],'However many corners, you end facing the way you started: one full turn, 360°.'],
 ['Guess! How many <b>diagonals</b> does a square have?','2',['4','1','0'],'A diagonal joins two corners that are not neighbours. A square has 2.']];
const SPEC={key:'math8_u3_v1',unit:'Unit 3 · Geometry',title:'📐 Math G8 · Unit 3',mapT:'🗺️ Math G8 · Unit 3 · Geometry',pre:PRE,pool:POOL,
 practice:[{h:'🔺 Isosceles and equilateral',short:'Triangles',intro:'Base angles, equal sides and the axis of symmetry.'},{h:'📐 30°-60°-90° and polygon angles',short:'Angles',intro:'Half the hypotenuse, (n − 2) × 180° and 360° outside.'},{h:'⭐ Regular polygons and diagonals',short:'Regular',intro:'360° ÷ n and n(n − 3) ÷ 2.'}],
 lessons:[
 {name:'Congruence',e:'≅',locked:true},
 {name:'Pythagoras’ theorem and its converse',e:'📐',locked:true},
 {name:'Applications of parallelism',e:'∥',locked:true},
 {name:'Medians of the triangle',e:'△',locked:true},
//@include math8/u3_l5.js
//@include math8/u3_l6.js
 ],
 before:[
 {unit:'Unit 1 · Numbers and their operations',pal:['#0d9488','#115e59','#ccfbf1'],list:[['ℝ','Real numbers','ℚ · ℚ′ · ℝ','index.html'],['[ ]','Intervals and their operations','[a, b] · ∩ ∪ −','index.html'],['±','Operations on real numbers','radicals · properties','index.html'],['∛','Laws of square and cube roots','simplify · multiply','index.html'],['xⁿ','Laws of exponents in real numbers','integer exponents','index.html']]},
 {unit:'Unit 2 · Algebra',pal:['#9333ea','#6b21a8','#f3e8ff'],list:[['GCF','Factorizing by taking out GCF','greatest common factor'],['x²','Factorizing trinomial','x² + bx + c · ax² + bx + c'],['a²−b²','Factorizing special cases','difference of squares · perfect square · cubes'],['( )( )','Factorizing by grouping','group, then take out']]}],
 later:[
 {unit:'Unit 4 · Statistics',pal:['#2563eb','#1e40af','#dbeafe'],list:[['📈','Ascending cumulative frequency table','table and curve'],['📊','Measures of central tendency','mean · median · mode','u4.html']]}]};
