// SELLABLE COURSE: German, Grade 4 primary, term 1, Lektion 1-4. Any student: no child's name.
// Built from lesson_lara_de.js. Age 9-10: owl guide (Ollie), bright colours, stickers. English UI. Questions are original (not copied from the book).
// DEMO_BUILD (prepended by make_demo for the free site): Lektion 1-2 fully playable (Learn branches 1-2, Ich & Freunde, Zahlen, hello/questions/numbers listening); Lektion 3-4 locked.
// Lektion 3-4 code sits between //#full and //#endfull lines: make_demo.py CUTS it, so the demo HTML never contains it (demo_de4.json drop_audio removes their clips too).
const DEMO=typeof DEMO_BUILD!=='undefined';
// Grammar kept to what the book teaches: no accusative traps (only das/die nouns after "haben").
const U1=s=>s.charAt(0).toUpperCase()+s.slice(1);
const sen=(t,end)=>U1(t.join(' '))+end;
const tiles=t=>{let a=shuffle(t);if(a.join()===t.join())a=a.slice().reverse();return a.join(' – ');};
const others=(arr,x,k)=>shuffle(arr.filter(y=>y!==x)).slice(0,k);

// ---------- verbs: ich, du, er/sie, wir, ihr ----------
const VB={sein:['bin','bist','ist','sind','seid'],heißen:['heiße','heißt','heißt','heißen','heißt'],kommen:['komme','kommst','kommt','kommen','kommt'],
 wohnen:['wohne','wohnst','wohnt','wohnen','wohnt'],spielen:['spiele','spielst','spielt','spielen','spielt'],singen:['singe','singst','singt','singen','singt'],
 tanzen:['tanze','tanzt','tanzt','tanzen','tanzt'],malen:['male','malst','malt','malen','malt'],schwimmen:['schwimme','schwimmst','schwimmt','schwimmen','schwimmt'],
 machen:['mache','machst','macht','machen','macht'],telefonieren:['telefoniere','telefonierst','telefoniert','telefonieren','telefoniert'],
 lachen:['lache','lachst','lacht','lachen','lacht']};
const PN=['ich','du','er / sie','wir','ihr'];
const REST={spielen:['gern Fußball','gern Tennis','gern Gitarre','gern Karten','gern Hockey','gern Basketball'],machen:['gern Sport','gern Karate'],
 singen:['gern'],tanzen:['gern'],malen:['gern'],schwimmen:['gern'],lachen:['viel'],telefonieren:['gern'],
 wohnen:['in Kairo','in Alexandria','in Berlin','in Wien'],kommen:['aus Ägypten','aus Deutschland','aus Österreich'],sein:['neun Jahre alt','zehn Jahre alt','lustig','sportlich','schlau']};
const SUBJ=[['ich',0],['du',1],['er',2],['wir',3],['Ali',2],['Mia',2],['Tom',2],['Lina',2],['mein Freund',2],['meine Freundin',2]];
const ENDH=v=>v==='sein'?'sein: ich bin · du bist · er/sie ist · wir sind':'ich -e · du -st · er/sie -t · wir -en';
// fill the gap with the right verb form (front=true: yes/no question with the verb first)
const gConj=(vs,front)=>n=>{const v=pick(vs),s=pick(SUBJ),f=VB[v],a=f[s[1]],r=pick(REST[v]);
 const q=front&&s[1]==1?'___ '+s[0]+' '+r+'?':U1(s[0])+' ___ '+r+'.';
 return mk('Fill the gap with <b>'+v+'</b>:<br><b>'+q+'</b>',a,
  [...new Set(f.slice(0,4))].filter(x=>x!==a).map(x=>[x,'<b>'+x+'</b> goes with <b>'+PN[f.indexOf(x)]+'</b>. Here the person is <b>'+s[0]+'</b>.']),
  ['Who is it? <b>'+s[0]+'</b> = '+PN[s[1]]+'.',ENDH(v),'With '+PN[s[1]]+' it is: <b>'+a+'</b>'],n);};

// ---------- question words ----------
const QWM={Wie:'How?',Woher:'From where?',Wo:'Where?',Was:'What?',Wer:'Who?'};
const QA=[['Wie','heißt du?','Ich heiße Sara.'],['Woher','kommst du?','Ich komme aus Ägypten.'],['Wo','wohnst du?','Ich wohne in Kairo.'],
 ['Was','machst du gern?','Ich male gern.'],['Wer','ist das?','Das ist Tom.'],['Wie','alt bist du?','Ich bin neun Jahre alt.'],['Wie','geht’s?','Danke, gut!'],
 ['Was','spielst du?','Ich spiele Fußball.'],['Wer','bist du?','Ich bin Sara.'],['Woher','kommt Tim?','Er kommt aus Österreich.'],['Wo','wohnt Tim?','Er wohnt in Wien.'],
 ['Was','macht Mia?','Sie telefoniert.'],['Wer','spielt Tennis?','Tim spielt Tennis.']];
const gQW=n=>{const x=pick(QA);
 return mk('Which question word fits?<br><b>___ '+x[1]+'</b> – '+x[2],x[0],Object.keys(QWM).filter(w=>w!==x[0]).map(w=>[w,'<b>'+w+'</b> means “'+QWM[w]+'”. Does “'+x[2]+'” answer that?']),
  ['Look at the answer: <b>'+x[2]+'</b>','Wie = how · Was = what · Wer = who · Wo = where · Woher = from where (aus ...)','The answer fits the question “'+QWM[x[0]]+'”'],n);};
const gQWmean=n=>{const w=pick(Object.keys(QWM).concat(['Wie alt']));const m=w==='Wie alt'?'How old?':QWM[w];
 return mk('What does <b>'+w+'?</b> mean?',m,['How?','From where?','Where?','What?','Who?','How old?'].filter(x=>x!==m),['Wo wohnst du? – Ich wohne in Kairo.','Woher kommst du? – Ich komme <b>aus</b> Ägypten.'],n);};
const factGreet=factQ([
 ['How do you say <b>Good morning</b> in German? 🌅','Guten Morgen!',['Guten Abend!','Guten Tag!','Tschüs!'],['Morgen = morning, Abend = evening.']],
 ['How do you say <b>Good evening</b> in German? 🌙','Guten Abend!',['Guten Morgen!','Guten Tag!','Bis später!'],['Morgen = morning, Abend = evening.']],
 ['<b>Tschüs!</b> means...','Bye!',['Hello!','Thank you!','Good morning!'],['You say it when you leave.']],
 ['<b>Bis später!</b> means...','See you later!',['Good evening!','How are you?','Hello!'],['später = later.']],
 ['Which one do you say to <b>say hello</b>? 👋','Guten Tag!',['Tschüs!','Auf Wiedersehen!','Bis später!'],['Hallo, Guten Morgen, Guten Tag, Guten Abend = hello words.']],
 ['Which one do you say when you <b>leave</b>? 🚪','Auf Wiedersehen!',['Hallo!','Guten Morgen!','Guten Tag!'],['Tschüs, Bis später, Auf Wiedersehen = goodbye words.']],
 ['<b>Wie geht’s?</b> means...','How are you?',['What is your name?','Where do you live?','How old are you?'],['Wie = how. geht’s = is it going.']],
 ['Wie geht’s? – You feel great! Danke, ___!','super',['schlecht','Tschüs','Hallo'],['schlecht = bad. super, prima, Klasse = great!']]]);
// hobbies and friends' adjectives
const HOB=[['Karate machen','🥋 do karate'],['Computerspiele spielen','🎮 play computer games'],['Tennis spielen','🎾 play tennis'],['Gitarre spielen','🎸 play the guitar'],
 ['Sport machen','🏃 do sports'],['Karten spielen','🃏 play cards'],['telefonieren','📞 talk on the phone'],['lachen','😂 laugh'],['singen','🎤 sing'],['tanzen','💃 dance'],['malen','🎨 paint'],['schwimmen','🏊 swim']];
const gHob=n=>{const h=pick(HOB);return mk('Mein Hobby ist <b>'+h[0]+'</b>. What is the hobby?',h[1],others(HOB,h,6).map(x=>x[1]),['Look at the word list in branch 2 of the map.'],n);};
const ADJ=[['schlau','🧠 clever'],['sportlich','🏃 sporty'],['lustig','😄 funny'],['witzig','😄 funny'],['süß','🧁 sweet / cute'],['lieb','💕 kind']];
const gAdj=n=>{const a=pick(ADJ);return mk('My friend is <b>'+a[0]+'</b>. What does it mean?',a[1],[...new Set(ADJ.map(x=>x[1]))].filter(x=>x!==a[1]),['schlau = clever · sportlich = sporty · lustig / witzig = funny · süß = cute · lieb = kind'],n);};
const ADJC=[['Petra ist gut in Mathe. Sie ist ___.','schlau'],['Max macht jeden Tag Sport. Er ist ___.','sportlich'],['Tom lacht viel und macht Witze. Er ist ___.','lustig'],
['Lina hilft immer gern. Sie ist ___.','lieb']];
const gAdjC=n=>{const c=pick(ADJC);return mk('<b>'+c[0]+'</b>',c[1],['schlau','sportlich','lustig','lieb'].filter(x=>x!==c[1]),
 ['gut in Mathe = good at maths · Sport = sport · lacht = laughs · hilft = helps','schlau = clever · sportlich = sporty · lustig = funny · süß = cute · lieb = kind'],n);};

// ---------- sentence order (Schreib die Sätze richtig) ----------
const ORD=()=>{const t=Math.random(),s=pick(SUBJ.filter(x=>x[1]!==1)),v=pick(['spielen','machen','singen','tanzen','malen','schwimmen']),r=pick(REST[v]).split(' ');
 const f=VB[v][s[1]],sw=s[0].split(' ');
 if(t<.4)return {ok:sen([...sw,f,...r],'.'),bad:[[sen([...sw,...r,f],'.'),'The verb is not at the end. It is the <b>2nd</b> part.'],[sen([...r,...sw,f],'.'),'Start with the person: '+U1(s[0])+' ...'],[sen([f,...sw,...r],'.'),'With a full stop it is a sentence, not a question: the verb is 2nd.']],tok:[...sw,f,...r],kind:'sentence'};
 const g=VB[v][1];
 if(t<.7)return {ok:sen(['was',g,'du','gern'],'?'),bad:[[sen(['was','du',g,'gern'],'?'),'After the question word comes the VERB, then du.'],[sen(['du',g,'was','gern'],'?'),'The question word <b>Was</b> comes first.'],[sen([g,'du','was','gern'],'?'),'The question word <b>Was</b> comes first.']],tok:['was',g,'du','gern'],kind:'W-question'};
 const r2=pick(REST[v]).split(' ');
 return {ok:sen([g,'du',...r2],'?'),bad:[[sen(['du',g,...r2],'?'),'That is a sentence with a “?”. In a yes/no question the verb comes FIRST.'],[sen([g,...r2,'du'],'?'),'du comes right after the verb.'],[sen([...r2,'du',g],'?'),'In a yes/no question the verb comes FIRST.']],tok:[g,'du',...r2],kind:'yes/no question'};};
const gOrd=n=>{const o=ORD();return mk('Schreib den Satz richtig! (a '+o.kind+')<br><b>'+tiles(o.tok)+'</b>',o.ok,o.bad,
 ['Sentence: person + verb + rest. ✏️ Er spielt gern Tennis.','W-question: Was + verb + du ...? · Yes/no question: verb + du ...?'],n);};

// ---------- odd one out (Was passt hier nicht?) ----------
const CAT={pron:[['ich','du','er','sie','wir'],'a person word'],inf:[['malen','spielen','wohnen','singen','tanzen','schwimmen','lachen'],'a verb that ends in -en'],
 du:[['bist','malst','spielst','singst','machst','lachst','wohnst','kommst'],'a du-form (-st)'],ich:[['bin','male','spiele','singe','mache','lache','heiße','komme'],'an ich-form (-e)'],
 qw:[['Wer','Was','Wo','Woher','Wie'],'a question word'],num:[['eins','zwei','drei','vier','fünf','sechs','neun','zehn'],'a number']};
const oddGen=(cats)=>n=>{const ks=shuffle(cats),A=CAT[ks[0]],B=CAT[ks[1]],three=shuffle(A[0]).slice(0,3),odd=pick(B[0]);
 return mk('Was passt hier nicht? Which word does <b>NOT</b> belong?<br><b>'+shuffle(three.concat(odd)).join(' – ')+'</b>',odd,three.map(x=>[x,'<b>'+x+'</b> is '+A[1]+', like two others.']),
  ['Three words are the same kind. Find the one that is different.','<b>'+three.slice(0,2).join(', ')+'</b> are '+A[1]+'.'],n);};

// ---------- reading (Lies den Text) ----------
const KIDS=[['Tom','er'],['Lina','sie'],['Adam','er'],['Anna','sie'],['Tim','er'],['Julia','sie']];
const PLACES=[['Ägypten','Kairo'],['Ägypten','Alexandria'],['Deutschland','Berlin'],['Deutschland','Hamburg'],['Österreich','Wien']];
const NUMW=['null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn','elf','zwölf'];
const gRead=n=>{const k=pick(KIDS),P=U1(k[1]),age=ri(8,11),pl=pick(PLACES),h=pick(['Fußball','Tennis','Gitarre','Hockey','Basketball']),nv=pick(['singen','malen','tanzen','schwimmen']);
 const txt='Hallo! Ich bin '+k[0]+'. Ich bin '+NUMW[age]+' Jahre alt. Ich komme aus '+pl[0]+' und wohne in '+pl[1]+'. Ich spiele gern '+h+'. Ich '+VB[nv][0]+' nicht gern.';
 const T=[k[0]+' ist '+NUMW[age]+' Jahre alt.',P+' kommt aus '+pl[0]+'.',P+' wohnt in '+pl[1]+'.',k[0]+' spielt gern '+h+'.',k[0]+' '+VB[nv][2]+' nicht gern.'];
 const op=pick(PLACES.filter(x=>x[0]!==pl[0])),oc=pick(PLACES.filter(x=>x[1]!==pl[1]));
 const F=[[k[0]+' ist '+NUMW[age+1]+' Jahre alt.','Read again: '+k[0]+' is <b>'+NUMW[age]+'</b>.'],[P+' kommt aus '+op[0]+'.','Read again: aus <b>'+pl[0]+'</b>.'],
  [P+' wohnt in '+oc[1]+'.','Read again: wohne in <b>'+pl[1]+'</b>.'],[k[0]+' spielt gern '+pick(['Karten','Klavier','Volleyball'].filter(x=>x!==h))+'.','Read again: spiele gern <b>'+h+'</b>.'],[k[0]+' '+VB[nv][2]+' gern.','Read again: '+k[0]+' does <b>NOT</b> like it (nicht gern).']];
 const i=ri(0,4);
 return mk('<div class="txt">📖 '+txt+'</div>Richtig oder falsch? Which sentence is <b>richtig</b> (true)?',T[i],F.filter((_,j)=>j!==i),
  ['Read the text slowly, one sentence at a time.','ich → '+k[1]+': Ich wohne → '+P+' wohnt.'],n);};

const A={E:[gConj(['spielen','wohnen','kommen','sein','singen','malen'],false),factGreet,gQWmean,gHob],
 H:[gQW,gConj(Object.keys(REST),true),gAdj,gOrd],
 X:[gRead,oddGen(['pron','inf','du','ich','qw','num']),gOrd,gAdjC]};

// ---------- B: numbers (Lektion 2) + school things (Lektion 3, full version only) ----------
const gNumW=n=>{const k=ri(0,12),near=[k-1,k+1,k+2,k-2,(k+6)%13].filter(x=>x>=0&&x<=12&&x!==k);
 return mk('Write the number in letters: <b>'+k+'</b>',NUMW[k],near.map(x=>[NUMW[x],NUMW[x]+' = '+x]),['Count: eins, zwei, drei ...','sechs = 6, sieben = 7 · elf = 11, zwölf = 12'],n);};
const gNumD=n=>{const k=ri(0,12);return mk('<b>'+NUMW[k]+'</b> = ?',String(k),[k+1,k-1,k+2,k-2,(k+5)%13].filter(x=>x>=0&&x<=12&&x!==k).map(String),['Count with your fingers: eins, zwei, drei ...'],n);};
const gMath=n=>{const plus=Math.random()<.5;let a,b,r;
 if(plus){a=ri(1,8);b=ri(1,12-a);r=a+b;}else{a=ri(3,12);b=ri(1,a-1);r=a-b;}
 const other=plus?a-b:a+b,w=[r+1,r-1,other,r+2,r-2].filter(x=>x>=0&&x<=12&&x!==r);
 return mk('Wie viel ist <b>'+NUMW[a]+' '+(plus?'plus':'minus')+' '+NUMW[b]+'</b>?',NUMW[r],w.map(x=>[NUMW[x],x===other?'Careful: <b>'+(plus?'plus':'minus')+'</b> means '+(plus?'+':'−')+'.':NUMW[a]+' = '+a+', '+NUMW[b]+' = '+b]),
  [NUMW[a]+' = '+a+' · '+NUMW[b]+' = '+b,a+' '+(plus?'+':'−')+' '+b+' = '+r],n);};
let B={E:[gNumW,gNumD],H:[gMath,gNumD,gNumW],X:[gMath,gNumW]};
//#full
const SCH=[['Kuli','der','Kulis','pen','🖊️'],['Bleistift','der','Bleistifte','pencil','✏️'],['Buntstift','der','Buntstifte','coloured pencil','🖍️'],
 ['Spitzer','der','Spitzer','sharpener','🔺'],['Rucksack','der','Rucksäcke','backpack','🎒'],['Radiergummi','der','Radiergummis','eraser (rubber)','🧽'],['Füller','der','Füller','fountain pen','🖋️'],
 ['Buch','das','Bücher','book','📕'],['Heft','das','Hefte','copybook','📒'],['Lineal','das','Lineale','ruler','📏'],
 ['Schere','die','Scheren','scissors','✂️'],['Tasche','die','Taschen','bag','👜'],['Federtasche','die','Federtaschen','pencil case','👝']];
const ART_RULE='🔴 Ends in <b>-e</b> → <b>die</b> · 🟢 Only 3 <b>das</b>: Buch, Heft, Lineal · 🔵 all the others → <b>der</b>';
const artWhy=w=>w[1]==='die'?'<b>'+w[0]+'</b> ends in -e → die':w[1]==='das'?'<b>'+w[0]+'</b> is one of the 3 das-words (Buch, Heft, Lineal)':'<b>'+w[0]+'</b> does not end in -e and is not Buch, Heft or Lineal → der';
const gArt=n=>{const w=pick(SCH);return mk('der, das or die? '+w[4]+'<br><b>___ '+w[0]+'</b>',w[1],['der','das','die'].filter(x=>x!==w[1]).map(x=>[x,artWhy(w)]),[ART_RULE,artWhy(w)],n);};
const gMean=n=>{const w=pick(SCH);return mk('What is <b>'+w[1]+' '+w[0]+'</b>?',w[3],others(SCH,w,12).map(x=>x[3]),['Picture it: '+w[4],'Look at branch 3 of the map.'],n);};
const gWord=n=>{const w=pick(SCH);return mk('How do you say '+w[4]+' <b>'+w[3]+'</b> in German?',w[1]+' '+w[0],others(SCH,w,12).map(x=>x[1]+' '+x[0]),['Look at branch 3 of the map.'],n);};
const EIN={der:'ein',das:'ein',die:'eine'};
const gEin=n=>{const w=pick(SCH),a=EIN[w[1]],wa=a==='ein'?'eine':'ein';
 return why(mk('Which is right? '+w[4]+'<br><b>Das ist ___</b>',a+' '+w[0],[[wa+' '+w[0],'It is <b>'+w[1]+' '+w[0]+'</b>, so: <b>'+a+'</b>.'],...['der','das','die'].filter(x=>x!==w[1]).map(x=>[x+' '+w[0],artWhy(w)])],
  ['der → ein · das → ein · die → eine',artWhy(w)],n),
  ['Why is it <b>'+a+' '+w[0]+'</b>?','Because it is '+w[1]+' '+w[0],['Because the word is short','Because it is the first word','Because ein and eine are the same'],'der and das → ein. die → eine.']);};
const gPl=n=>{const w=pick(SCH.filter(x=>x[2]!==x[0])),wr=[w[0]+'s',w[0]+'e',w[0]+'en',w[0]+'n',w[0]+'er'].filter(x=>x!==w[2]);
 return mk('One <b>'+w[0]+'</b> '+w[4]+', two ... Which is right?<br><b>zwei ___</b>',w[2],wr,['Plural words are in the word list (branch 3).','The plural article is always <b>die</b>: die '+w[2]],n);};
const gCount=n=>{const it=shuffle(SCH.filter(x=>['Kuli','Heft','Buch','Bleistift','Lineal','Schere'].includes(x[0]))).slice(0,3),c=shuffle([2,3,4,5,6,7]).slice(0,3),q=ri(0,2);
 const txt='Hallo, ich bin Markus. Das sind meine Schulsachen. Ich habe '+it.map((x,j)=>NUMW[c[j]]+' '+x[2]).join(', ').replace(/, ([^,]*)$/,' und $1')+'.';
 return mk('<div class="txt">📖 '+txt+'</div>Wie viele <b>'+it[q][2]+'</b> hat Markus?',NUMW[c[q]],c.filter((_,j)=>j!==q).map(x=>[NUMW[x],'That number is for another thing. Find <b>'+it[q][2]+'</b> in the text.']).concat([c[q]+1,c[q]-1,c[q]+2].map(x=>NUMW[x])),
  ['Find the word <b>'+it[q][2]+'</b> in the text.','The number is just before it.'],n);};
const gOddArt=n=>{const ar3=pick(['der','das','die']),A3=shuffle(SCH.filter(x=>x[1]===ar3)).slice(0,3),odd=pick(SCH.filter(x=>x[1]!==ar3));
 return mk('Was passt hier nicht? (Think: der, das or die?)<br><b>'+shuffle(A3.concat([odd]).map(x=>x[0])).join(' – ')+'</b>',odd[0],A3.map(x=>[x[0],'It is <b>'+ar3+' '+x[0]+'</b>, like two others.']),[ART_RULE,'Three words have the same article. One has a different one.'],n);};
const factB=factQ([
 ['In the plural (many things), the article is always...','die',['der','das'],['die Bücher, die Hefte, die Kulis.']],
 ['Das ___ Hefte. 📒📒','sind',['ist','bin'],['one thing: Das ist ... · many things: Das sind ...']],
 ['Das ___ ein Heft. 📒','ist',['sind','bin'],['one thing: Das ist ... · many things: Das sind ...']],
 ['<b>3 + 4 = 7</b> in German is...','drei plus vier ist sieben',['drei minus vier ist sieben','vier plus drei ist acht'],['+ = plus · − = minus · = = ist / gleich']],
 ['Which letter is only in German? 🔤','ß',['b','k'],['ß sounds like “ss”: heißen.']]]);
B={E:[gArt,gNumW,gMean,factB],H:[gEin,gMath,gWord,gNumD],X:[gCount,gOddArt,gPl,gMath]};
//#endfull

// ---------- C: my school (Lektion 4, full version only; the demo keeps a numbers bank behind the lock) ----------
let C=B;
//#full
VB.finden=['finde','findest','findet','finden','findet'];VB.mögen=['mag','magst','mag','mögen','mögt'];
const FACH=[['Deutsch','🇩🇪 German'],['Englisch','🇬🇧 English'],['Arabisch','🇪🇬 Arabic'],['Mathematik','🔢 maths'],['Musik','🎵 music'],['Sport','⚽ PE (sports)'],['Sachkunde','🔬 science (Sachkunde)'],['Kunst','🎨 art']];
const gFach=n=>{const f=pick(FACH);return Math.random()<.5?mk('What is <b>'+f[0]+'</b>?',f[1],others(FACH,f,7).map(x=>x[1]),['Look at branch 4 of the map.'],n)
 :mk('Mein Lieblingsfach ist ... '+f[1].split(' ')[0]+'<br>Which subject is it?',f[0],others(FACH,f,7).map(x=>x[0]),['Lieblingsfach = favourite subject.',f[1]],n);};
const GOOD=[['toll','🤩 great'],['cool','😎 cool'],['leicht','👍 easy']],BAD=[['langweilig','🥱 boring'],['schwer','😓 difficult'],['blöd','😖 silly']];
const gWie=n=>{const w=pick(GOOD.concat(BAD));return mk('<b>'+w[0]+'</b> means...',w[1],GOOD.concat(BAD).filter(x=>x!==w).map(x=>x[1]),['toll, cool, leicht = 👍 · langweilig, schwer, blöd = 👎'],n);};
const gWieC=n=>{const f=pick(FACH),g=Math.random()<.5,w=pick(g?GOOD:BAD);
 return mk((g?'You LOVE '+f[0]+'! 😍':'You do NOT like '+f[0]+'. 😩')+'<br><b>Ich finde '+f[0]+' ___.</b>',w[0],(g?BAD:GOOD).map(x=>[x[0],x[0]+' = '+x[1]]),['toll, cool, leicht = 👍 · langweilig, schwer, blöd = 👎'],n);};
const SUBC=[['ich',0],['du',1],['Sara',2],['Amir',2],['wir',3],['ihr',4],['meine Freundin',2]];
const gVerb=(v,front)=>n=>{const s=pick(SUBC),f=VB[v],a=f[s[1]],fa=pick(FACH)[0],adj=pick(GOOD.concat(BAD))[0];
 let q;if(v==='mögen')q=front&&(s[1]==1||s[1]==4)?U1('___ '+s[0]+' '+fa+'?'):U1(s[0])+' ___ '+fa+'.';
 else q=front&&(s[1]==1||s[1]==4)?'Wie ___ '+s[0]+' '+fa+'?':U1(s[0])+' ___ '+fa+' '+adj+'.';
 return mk('Fill the gap with <b>'+v+'</b>:<br><b>'+q+'</b>',a,[...new Set(f)].filter(x=>x!==a).map(x=>[x,'<b>'+x+'</b> goes with '+f.map((y,j)=>y===x?PN[j]:null).filter(Boolean).join(' / ')+'. Here it is <b>'+s[0]+'</b>.']),
  [v==='mögen'?'ich mag · du magst · er/sie mag · wir mögen · ihr mögt':'ich finde · du findest · er/sie findet · wir finden · ihr findet','With '+PN[s[1]]+': <b>'+a+'</b>'],n);};
const KEIN=SCH.map(x=>x.concat([x[1]==='die'?'keine':'kein']));
const gKein=n=>{const w=pick(KEIN),pl=Math.random()<.3,hv=w[1]!=='der'&&Math.random()<.5;let q,a;
 if(pl){q='Habt ihr '+w[2]+'? – Nein, wir haben ___ '+w[2]+'.';a='keine';}
 else if(hv){q='Hast du '+EIN[w[1]]+' '+w[0]+'? – Nein, ich habe ___ '+w[0]+'.';a=w[5];}
 else{q='Ist das '+EIN[w[1]]+' '+w[0]+'? – Nein, das ist ___ '+w[0]+'.';a=w[5];}
 const r=pl?'Many things (plural) → <b>keine</b>.':'It is <b>'+w[1]+' '+w[0]+'</b>: '+(a==='keine'?'die → eine → keine':w[1]+' → ein → kein');
 const o=mk(w[4]+' <b>'+q+'</b>',a,['kein','keine','ein','eine'].filter(x=>x!==a).map(x=>[x,x.startsWith('k')?r:'The answer starts with <b>Nein</b>, so we need kein / keine.']),['Nein → kein / keine.','der, das → kein · die → keine · plural → keine'],n);
 return pl||a!=='keine'?o:why(o,['Why <b>keine '+w[0]+'</b>?','Because it is die '+w[0],['Because the word is long','Because the answer says Nein','Because keine is always after “ist”'],'die → eine → keine. der and das → ein → kein.']);};
const gNicht=n=>{const f=pick(FACH)[0];return mk('You do NOT like '+f+'. Which sentence is right?','Ich mag '+f+' nicht.',
 [['Ich nicht mag '+f+'.','The verb mag comes 2nd, right after ich.'],['Nicht ich mag '+f+'.','Start with ich.'],['Mag ich '+f+' nicht.','With a full stop the verb is 2nd, not first.']],['Ich mag Sport. → Ich mag Sport <b>nicht</b>.','nicht goes to the end.'],n);};
const gPaul=n=>{const k=pick(KIDS),P=U1(k[1]),f3=shuffle(FACH.map(x=>x[0])).slice(0,4),fav=f3[ri(0,2)],ins=shuffle(['Gitarre','Klavier']),age=ri(9,11);
 const txt='Ich bin '+k[0]+'. Ich bin '+NUMW[age]+' Jahre alt. Am Montag habe ich '+f3.slice(0,2).join(', ')+' und '+f3[2]+'. Mein Lieblingsfach ist '+fav+'. Ich spiele gern '+ins[0]+'. '+ins[1]+' mag ich nicht.';
 const T=[k[0]+' hat am Montag '+f3[1]+'.','Das Lieblingsfach von '+k[0]+' ist '+fav+'.',P+' spielt gern '+ins[0]+'.',P+' mag '+ins[1]+' nicht.',k[0]+' ist '+NUMW[age]+' Jahre alt.'];
 const nf=f3.filter(x=>x!==fav&&x!==f3[3])[0];
 const F=[[k[0]+' hat am Montag '+f3[3]+'.','Read again: on Monday there is no <b>'+f3[3]+'</b>.'],['Das Lieblingsfach von '+k[0]+' ist '+nf+'.','Read again: Mein Lieblingsfach ist <b>'+fav+'</b>.'],
  [P+' spielt gern '+ins[1]+'.','Read again: '+ins[1]+' mag ich <b>nicht</b>.'],[P+' mag '+ins[0]+' nicht.','Read again: Ich spiele <b>gern</b> '+ins[0]+'.'],[k[0]+' ist '+NUMW[age-1]+' Jahre alt.','Read again: '+NUMW[age]+' Jahre alt.']];
 const i=ri(0,4);return mk('<div class="txt">📖 '+txt+'</div>Which sentence is <b>richtig</b> (true)?',T[i],F.filter((_,j)=>j!==i),['Read one sentence at a time.','ich → '+k[1]+': Ich spiele → '+P+' spielt.'],n);};
CAT.fach=[['Deutsch','Englisch','Mathe','Kunst','Musik','Sport','Sachkunde'],'a school subject'];CAT.sach=[['Lineal','Heft','Schere','Kuli','Rucksack','Buch','Spitzer'],'a school thing'];
CAT.adj=[['toll','cool','leicht','schwer','langweilig','blöd'],'a “how do you find it” word'];CAT.mog=[['mag','magst','mögen','mögt'],'a form of mögen'];
C={E:[gFach,gWie,gVerb('mögen',false)],H:[gVerb('mögen',true),gVerb('finden',true),gKein,gWieC],X:[gPaul,gKein,oddGen(['fach','sach','adj','mog']),gNicht]};
//#endfull

// ---------- challenge pool [q, answer, 3 wrongs] ----------
const POOL=[
 ['Woher kommst du?','Ich komme aus Ägypten.',['Ich wohne in Kairo.','Ich heiße Sara.','Ich bin neun Jahre alt.']],
 ['Wo wohnst du?','Ich wohne in Kairo.',['Ich komme aus Ägypten.','Ich spiele Fußball.','Danke, gut!']],
 ['Wie alt bist du?','Ich bin neun Jahre alt.',['Ich heiße Sara.','Das ist Tom.','Ich male gern.']],
 ['Du ___ gern Tennis.','spielst',['spiele','spielt','spielen']],
 ['Er ___ zehn Jahre alt.','ist',['bin','bist','sind']],
 ['zwölf minus fünf ist ...','sieben',['acht','sechs','siebzehn']],
//#full
 ['___ Lineal 📏','das',['der','die','eine']],
 ['___ Schere ✂️','die',['der','das','ein']],
 ['Das ist ___ Bleistift. ✏️','ein',['eine','die','das']],
 ['Ist das eine Tasche? – Nein, das ist ___ Tasche.','keine',['kein','eine','ein']],
 ['Wir ___ Deutsch.','mögen',['mag','magst','mögt']],
 ['Wie ___ du Mathe?','findest',['finde','findet','finden']],
 ['Mein ___ ist Kunst. 🎨','Lieblingsfach',['Lineal','Freund','Rucksack']],
 ['Was passt hier nicht? Musik – Kunst – Sport – Heft','Heft',['Musik','Kunst','Sport']],
//#endfull
];

// ---------- Learn tab ----------
const PRE=[
//#full
 ['Guess! <b>die Schere</b> is...','✂️ scissors',['📏 a ruler','🎒 a backpack','📕 a book'],'die Schere = scissors ✂️. You will meet all your school things in branch 3!'],
//#endfull
 ['Guess! <b>zwölf</b> is the number...','12',['2','11','20'],'zwölf = 12. zwei = 2 and elf = 11 sound a bit like it!'],
//#full
 ['Guess! Which little word goes with <b>Tasche</b> (bag)?','die',['der','das'],'die Tasche! Super trick: words that end in -e are usually die.'],
 ['Guess! <b>Ich mag Musik</b> means...','I like music.',['I play music.','I hate music.','I am music.'],'mögen = to like. ich mag = I like.'],
//#endfull
 ['Guess! When do you say <b>Tschüs!</b>?','when you leave 👋',['when you meet someone','when you say thank you','when you are hungry'],'Tschüs = bye! Hallo = hi!']];
if(DEMO)PRE.push(['Guess! <b>Woher kommst du?</b> means...','Where are you from?',['How old are you?','Where do you live?','What is your name?'],'woher = from where. Ich komme aus Ägypten!'],
 ['Guess! <b>Mein Freund ist lustig.</b> My friend is...','😄 funny',['🧠 clever','🏃 sporty','🧁 cute'],'lustig = funny. witzig is funny too!']);
//#full
const DE=w=>`<span class="w ${w[1]}">${w[1]} ${w[0]}</span>`;
//#endfull
const BR=[
 {e:'👋',t:'Ich und du',c:'#f59e0b',d:'#b45309',l:'#fef3c7',x:180,y:50,tip:'ich -e · du -st · er/sie -t · wir -en',
  story:'Ollie lands at a school in Berlin. A girl waves: “Hallo! Wie heißt du?” You smile: “Ich heiße ... Ich komme aus Ägypten!”',
  chain:[['👋','Hallo!'],['❓','Wie heißt du?'],['🙋‍♀️','Ich heiße ...'],['👋','Tschüs!']],
  L:[['🌅','<b>Hello:</b> Hallo! · Guten Morgen! (morning) · Guten Tag! (day) · Guten Abend! (evening)'],
     ['🚪','<b>Bye:</b> Tschüs! · Bis später! (see you later) · Auf Wiedersehen!'],
     ['❓','<b>Wie?</b> how · <b>Was?</b> what · <b>Wer?</b> who · <b>Wo?</b> where · <b>Woher?</b> from where'],
     ['🗣️','Wie heißt du? – Ich heiße Sara. · Woher kommst du? – Ich komme <b>aus</b> Ägypten. · Wo wohnst du? – Ich wohne <b>in</b> Kairo.'],
     ['😊','Wie geht’s? – Danke, sehr gut / gut / prima / super / Klasse / schlecht 😞'],
     ['✍️','<b>Verbs:</b> ich spiel<b>e</b> · du spiel<b>st</b> · er/sie spiel<b>t</b> · wir spiel<b>en</b>'],
     ['⭐','<b>sein:</b> ich bin · du bist · er/sie ist · wir sind']]},
 {e:'🧑‍🤝‍🧑',t:'Freunde · Zahlen',c:'#10b981',d:'#047857',l:'#d1fae5',x:300,y:185,tip:'Hobby = verb at the END: Mein Hobby ist Gitarre spielen.',
  story:'You meet Tim. “Wer ist das?” asks Ollie. “Das ist Tim. Er ist zehn Jahre alt. Er ist sportlich und schlau!”',
  chain:[['❓','Wer ist das?'],['👦','Das ist Tim.'],['🎂','Er ist zehn.'],['⚽','Er spielt gern Fußball.']],
  L:[['🎸','<b>Hobbys:</b> Karate machen 🥋 · Sport machen 🏃 · Tennis / Gitarre / Karten / Computerspiele spielen · telefonieren 📞 · lachen 😂'],
     ['🗣️','Was ist dein Hobby? – Mein Hobby ist <b>Gitarre spielen</b>. · Was macht er? – Er macht Sport.'],
     ['🌟','<b>Friends are...</b> schlau 🧠 clever · sportlich 🏃 sporty · lustig / witzig 😄 funny · süß 🧁 cute · lieb 💕 kind'],
     ['🎂','Wie alt bist du? – Ich bin neun Jahre alt.'],
     ['🔢','0 null · 1 eins · 2 zwei · 3 drei · 4 vier · 5 fünf · 6 sechs · 7 sieben · 8 acht · 9 neun · 10 zehn · 11 elf · 12 zwölf'],
     ['➕','+ plus · − minus · = ist / gleich. <b>drei plus vier ist sieben.</b>']]},
//#full
 {e:'🎒',t:'Schulsachen',c:'#3b82f6',d:'#1d4ed8',l:'#dbeafe',x:180,y:320,tip:'-e → die · Buch, Heft, Lineal → das · the rest → der',
  story:'Ollie opens your backpack. Three colours jump out: 🔵 der-words, 🟢 das-words and 🔴 die-words!',
  chain:[['🔴','-e → die'],['🟢','Buch Heft Lineal'],['🔵','rest → der']],
  L:[['🔵','<b>der</b> (ein): '+SCH.filter(x=>x[1]=='der').map(x=>x[4]+' '+DE(x)).join(' ')],
     ['🟢','<b>das</b> (ein): '+SCH.filter(x=>x[1]=='das').map(x=>x[4]+' '+DE(x)).join(' ')],
     ['🔴','<b>die</b> (eine): '+SCH.filter(x=>x[1]=='die').map(x=>x[4]+' '+DE(x)).join(' ')],
     ['🧺','<b>Many things:</b> always <b>die</b>. die Bücher · die Hefte · die Kulis · die Scheren'],
     ['🗣️','Was ist das? – Das ist <b>ein</b> Heft. · Das ist <b>eine</b> Schere. · Das sind Hefte.'],
     ['🔤','German extra letters: ä ö ü and <b>ß</b> (heißen)']]},
 {e:'🏫',t:'Meine Schule',c:'#ec4899',d:'#be185d',l:'#fce7f3',x:60,y:185,tip:'Nein? → kein (der, das) · keine (die, many)',
  story:'In the German school, Tim shows his timetable: “Mein Lieblingsfach ist Kunst. Ich finde Kunst toll!” You say: “Ich mag Musik!”',
  chain:[['📚','Fach'],['🤩','Ich finde ... toll'],['❤️','Ich mag ...'],['🚫','kein / keine']],
  L:[['📚','<b>Fächer:</b> Deutsch 🇩🇪 · Englisch 🇬🇧 · Arabisch 🇪🇬 · Mathematik 🔢 · Musik 🎵 · Sport ⚽ · Sachkunde 🔬 · Kunst 🎨'],
     ['⭐','Was ist dein <b>Lieblingsfach</b>? (favourite subject) – Mein Lieblingsfach ist Deutsch.'],
     ['🤩','Wie findest du Mathe? – Ich finde Mathe 👍 <b>toll · cool · leicht</b> / 👎 <b>langweilig · schwer · blöd</b>'],
     ['🔧','<b>finden:</b> ich finde · du findest · er/sie findet · wir finden · ihr findet'],
     ['❤️','<b>mögen</b> (to like): ich mag · du magst · er/sie mag · wir mögen · ihr mögt. Ich mag Sport <b>nicht</b>.'],
     ['🚫','<b>kein / keine:</b> Ist das ein Lineal? – Nein, das ist <b>kein</b> Lineal. · Nein, das ist <b>keine</b> Schere. · Wir haben <b>keine</b> Kulis.']]},
//#endfull
];
//#full
// sort lab (test.py solves it through CHG = [text, bin, why])
const CHG=SCH.slice(0,12).map(w=>[w[4]+' '+w[0],{der:0,das:1,die:2}[w[1]],w[1]+' '+w[0]+': '+artWhy(w).replace(/<[^>]+>/g,'')]);
//#endfull
// listening lab: AUDIO.h0..h25, groups of similar phrases as [first audio index, phrases]
const HEAR=[[0,['Hallo!','Guten Morgen!','Guten Abend!','Tschüs!','Auf Wiedersehen!','Bis später!']],[6,['Wie heißt du?','Woher kommst du?','Wo wohnst du?','Wie alt bist du?']],
//#full
 [10,['die Schere','die Tasche','der Bleistift','der Buntstift','das Lineal','das Heft']],
//#endfull
 [16,['zwei','drei','sechs','sieben','elf','zwölf']],
//#full
 [22,['Ich mag Musik.','Ich mag Mathe.','Mein Lieblingsfach ist Kunst.','Mein Lieblingsfach ist Sport.']],
//#endfull
];
const HK=[];HEAR.forEach(([b,g],gi)=>g.forEach((t,j)=>HK.push([t,gi,b+j])));   // [text, group, audio index h<n>]
function hearLab(){
  const box=$('hear'),R=6;let i=0,ok=0,order=shuffle(HK.map((_,k)=>k)).slice(0,R);
  if(!Object.keys(AUDIO).some(k=>k[0]=='h')){box.innerHTML='<div class="fb hint">🔇 No sound in this version.</div>';return;}
  function draw(){
    if(i>=R){box.innerHTML=`<div class="done">🎧 ${ok} of ${R} right! ${ok>=4?'Super Ohren! (super ears)':'Try again to train your ears.'}</div><button class="big gr" id="hearAgain">🔁 Again</button>`;
      if(ok>=4)labDone('hear');$('hearAgain').onclick=()=>{i=0;ok=0;order=shuffle(HK.map((_,k)=>k)).slice(0,R);draw();};return;}
    const k=order[i],it=HK[k],opts=shuffle([it[0]].concat(others(HEAR[it[1]][1],it[0],3)));
    box.innerHTML=`<div class="prog">🎧 ${i+1} of ${R}</div><div class="row" style="justify-content:center"><button class="big g" id="hearPlay">🔊 Listen</button></div><div class="opts">${opts.map(o=>`<button>${o}</button>`).join('')}</div><div class="fb"></div>`;
    const play=()=>{const a=new Audio(AUDIO['h'+it[2]]);a.play().catch(()=>{});};
    $('hearPlay').onclick=play;play();let done=false;
    box.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{if(done)return;done=true;const r=b.textContent===it[0];if(r)ok++;
      b.classList.add(r?'right':'wrong');box.querySelectorAll('.opts button').forEach(x=>{if(x.textContent===it[0])x.classList.add('right');});
      const f=box.querySelector('.fb');f.className='fb '+(r?'good':'bad');f.innerHTML=(r?'✅ Richtig! ':'🤔 It was: <b>'+it[0]+'</b> ')+`<button class="big g" style="margin-top:6px">Next ➡</button>`;
      f.querySelector('button').onclick=()=>{i++;draw();};});
  }
  draw();
}
// ---------- free demo (DEMO_BUILD) ----------
const WA_NUM='01003243639';
const WA_TXT='https://wa.me/2'+WA_NUM+'?text='+encodeURIComponent('مرحباً، جربت النسخة التجريبية وعايز أشترك في كورس الألماني - رابعة ابتدائي');
const LOCK='<div class="lockbox">🔒 <b>In the full version</b><br>Lektion 3 + 4, all practice levels and the final review.<br>النسخة الكاملة: 149 جنيه للترم الأول + المراجعة النهائية<br>للاشتراك: واتساب <b dir="ltr">'+WA_NUM+'</b><br><a href="'+WA_TXT+'" target="_blank" rel="noopener">💬 اشترك عبر واتساب</a></div>';
if(BR.length<4)BR.push(   // demo: Lektion 3-4 branches are locked stubs (their content is not in this file)
 {e:'🎒',t:'Schulsachen',c:'#3b82f6',d:'#1d4ed8',l:'#dbeafe',x:180,y:320,tip:'🔒 Full version',story:'🔒 This branch is in the full version.',chain:[['🔒','Lektion 3']],L:[['🔒',LOCK]]},
 {e:'🏫',t:'Meine Schule',c:'#ec4899',d:'#be185d',l:'#fce7f3',x:60,y:185,tip:'🔒 Full version',story:'🔒 This branch is in the full version.',chain:[['🔒','Lektion 4']],L:[['🔒',LOCK]]});
function demoLock(){
  const st=document.createElement('style');st.textContent='.lockbox{background:#f0fdf4;color:#14532d;border:3px dashed #16a34a;border-radius:18px;padding:14px;text-align:center;font-weight:700;line-height:1.7}.lockbox a{display:inline-block;margin-top:8px;padding:9px 20px;border-radius:999px;background:#16a34a;color:#fff;text-decoration:none;font-weight:800}';
  document.head.appendChild(st);
  ['pC'].forEach(id=>{const b=$(id);if(b)b.outerHTML='<div id="'+id+'">'+LOCK+'</div>';});
}
const LABN={pre:'🔮 Guess',map:'🗺️ Map',hear:'🎧 Listen',sort:'🎨 der·das·die'};
function labsProgress(){const el=$('labsProg');if(el)el.textContent='Your trip: '+Object.keys(LABN).map(k=>(labIsDone(k)?'✅ ':'⬜ ')+LABN[k]).join(' · ');}
const LEARN=`<style>
.mm{background:linear-gradient(180deg,#fffbeb,#fdf2f8);border-radius:22px;padding:6px;border:3px solid #fde68a}
.mm svg{width:100%;display:block;touch-action:manipulation}.mm g.nd{cursor:pointer}
.mm path.fl{stroke-dasharray:7 7;animation:flow 1.4s linear infinite}@keyframes flow{to{stroke-dashoffset:-28}}
.mm .ctr{animation:pulse 2.4s ease-in-out infinite;transform-origin:180px 185px}@keyframes pulse{50%{transform:scale(1.06)}}
.mmbar{display:flex;gap:8px;align-items:center;justify-content:space-between;margin:8px 0;flex-wrap:wrap}
.mmbar button,.play{border:3px solid #fcd34d;background:#fff;border-radius:14px;padding:6px 10px;font:inherit;font-weight:800;cursor:pointer;color:#92400e}
.mmbar button.on,.play.on{background:#92400e;color:#fff}
.bp{border:4px solid #ddd;border-radius:20px;padding:10px;margin:6px 0;background:#fff}.bp h3{margin:0 0 6px}
.leaf{display:flex;gap:8px;align-items:flex-start;background:#fafafa;border-radius:12px;padding:6px 8px;margin:5px 0;border-left:5px solid var(--bc)}
.leaf .ic{font-size:24px;line-height:1.1}.leaf.hid span.tx{filter:blur(7px);cursor:pointer}.leaf.hid{cursor:pointer}
.story{background:#fff7ed;border-radius:12px;padding:8px;margin:4px 0;font-style:italic}
.chain{display:flex;flex-wrap:wrap;gap:4px;align-items:center;justify-content:center;font-size:26px;background:#fffbeb;border:3px dashed #fcd34d;border-radius:16px;padding:6px;margin-top:8px}
.chain i{font-style:normal;font-size:16px;color:#d97706}.chain small{display:block;font-size:11px;font-weight:700;color:#475569;text-align:center}.chain div{text-align:center}
.tip{font-size:15px;margin-top:6px;color:#9d174d;font-weight:800}
.w{display:inline-block;border-radius:10px;padding:1px 7px;margin:2px 1px;font-weight:800;color:#fff}.w.der{background:#2563eb}.w.das{background:#16a34a}.w.die{background:#dc2626}
.lab{background:#fff;border:3px solid #fbcfe8;border-radius:20px;padding:10px;margin:12px 0}
.txt{background:#fffbeb;border:2px dashed #fcd34d;border-radius:12px;padding:8px;margin-bottom:8px;font-weight:600;line-height:1.5}
.bins{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.bin h4{margin:2px 0}
</style>
<h2>🦉 Your trip to Germany 🇩🇪</h2>
<div class="row" style="align-items:center;gap:8px"><div style="width:70px;flex:none">${OWL}</div><div class="bubble">Hallo <span id="hiName"></span>! I am <b>Ollie</b>. <span id="hiSub">Let’s learn your 4 German lessons together: hello, friends, school things and school!</span> ${playBtn('intro','🔊 Listen to Ollie')}</div></div>
<div class="lab"><h3>🔮 1) Guess first!</h3><p style="margin:2px 0">No hearts, no stress. Just guess!</p><div id="pre"></div></div>
<h3>🗺️ 2) The map: tap each branch</h3>
<div class="mm"><svg id="mmap" viewBox="0 0 360 370" role="img" aria-label="Mind map of German lessons 1 to 4"></svg></div>
<div class="mmbar"><span id="mmCount" style="font-weight:800;color:#92400e"></span><button id="recall">🧠 Hide details</button></div>
<div id="bp"></div>
<div class="lab"><h3>🎧 3) Hören: listen and tap</h3><p style="margin:2px 0">Press 🔊, listen, then tap what you heard.</p><div id="hear"></div></div>
<div class="lab" id="sortLab"><h3>🎨 4) der · das · die</h3><p style="margin:2px 0">Tap a word card, then tap its box. 🔵 der · 🟢 das · 🔴 die</p><div id="sort"></div></div>
<div class="prog" id="labsProg"></div>`;
function learnInit(){
  if($('hiName'))$('hiName').textContent=LESSON.child;
  if(DEMO)demoLock();
  wirePlay($('learn'));
  preTest('pre',PRE,{n:(i,t)=>`Guess ${i} of ${t}`,good:'🎯 Wow, good guess!',guess:'🤔 Nice try! Here is the answer:',done:'✅ Guessing done! Now open the map.'});
  mindMap({BR,center:{e:'🇩🇪',l1:'Deutsch',l2:'Lektion 1-4',c1:'#fbbf24',c2:'#dc2626'},ids:{svg:'mmap',bp:'bp',count:'mmCount',recall:'recall'},
    txt:{all:'🗺️ All 4 branches opened!',count:(n,t)=>`Branches opened: ${n} of ${t}`,tap:'👆 Tap a branch on the map. Tap 🔊 to hear Ollie.',recall:'🧠 Hide details',show:'👀 Show details',listen:'🔊 Listen'}});
  hearLab();
  if(DEMO){$('hiSub').textContent='Lektion 1 and 2 are free here: hello, me and you, friends, hobbies and numbers!';$('sortLab').innerHTML='<h3>🎨 4) der · das · die</h3>'+LOCK;}
//#full
  if(!DEMO)sortLab('sort',{bins:['🔵 der','🟢 das','🔴 die'],items:CHG},{left:n=>`Cards left: ${n}`,now:'Now tap the right box 👇',first:'Tap a word card first 👆',done:'🎨 All sorted! You know der, das and die!'});
//#endfull
  labsProgress();
}
const LESSON={ui:'en',child:'Champ',key:'de4_t1_demo_v1',finite:8,
 title:'🇩🇪 German Adventure: Lektion 1-2 (free demo)',
 css:'body{background:linear-gradient(180deg,#fef3c7,#fdf2f8)}header{background:linear-gradient(135deg,#1f2937,#dc2626 55%,#f59e0b);box-shadow:0 6px 0 #7f1d1d}nav button{color:#9d174d;box-shadow:0 3px 0 #f9a8d4}h2{color:#9d174d}h3{color:#b45309}.bubble{background:#fff7ed;border-color:#fdba74}.bubble:before{border-right-color:#fdba74!important}.qbox{background:#fff7ed}',
 mX:'Finish the guessing game, open the map branches and the listening game',labs:['pre','map','hear'],
 tabs:['🦉 Learn','👋 Ich & Freunde','🔢 Zahlen','🔒 Schule'],
 secs:[{h:'👋 Ich und du · Meine Freunde',short:'Ich & Freunde',intro:'Hello and bye, the question words <b>Wie · Was · Wer · Wo · Woher</b>, verbs (ich spiel<b>e</b>, du spiel<b>st</b>, er spiel<b>t</b>), hobbies and friends.'},
       {h:'🔢 Die Zahlen (Lektion 2)',short:'Zahlen',intro:'Numbers 0-12, plus and minus. <b>drei plus vier ist sieben</b>.'},
       {h:'🔒 Meine Schule (Lektion 4)',short:'Schule',intro:'This part is in the full version.'}],
 stk:[['🎯','First Star'],['👋','Hallo Hero'],['🗣️','Chat Champ'],['✏️','Pencil Pro'],['🎒','Backpack Boss'],['🏫','School Star'],['🎨','Word Artist'],['🦉','Owl Explorer'],['🔥','On Fire'],['⚡','Lightning'],['👑','Deutsch Crown'],['🏆','Superstar']],
 learnHTML:LEARN,banks:[A,B,C],pool:POOL};
if(DEMO)LESSON.pool=POOL.concat([   // demo: extra Lektion 1-2 challenges
 ['Wie heißt du?','Ich heiße Sara.',['Ich komme aus Ägypten.','Das ist Tom.','Ich bin zehn.']],
 ['Tschüs! means...','Bye!',['Hello!','Thank you!','Good morning!']],
 ['Ich ___ gern. (singen)','singe',['singst','singt','singen']],
 ['drei plus vier ist ...','sieben',['sechs','acht','zwölf']],
 ['Wer ist das?','Das ist Tim.',['Ich wohne in Kairo.','Danke, gut!','Ich male gern.']],
 ['Mein Freund ist <b>sportlich</b>. He is...','sporty',['funny','clever','kind']]]);
// ---------- full version (paid): everything below is removed from the free demo by make_demo.py ----------
//#full
if(!DEMO)Object.assign(LESSON,{key:'de4_t1_v1',title:'🇩🇪 German Adventure: Lektion 1-4',
 mX:'Finish the guessing game, open all 4 map branches, the listening game and the der·das·die sort',labs:['pre','map','hear','sort'],
 tabs:['🦉 Learn','👋 Ich & Freunde','🎒 Schulsachen','🏫 Schule'],
 secs:[LESSON.secs[0],
       {h:'🎒 Zahlen · Meine Schulsachen',short:'Schulsachen',intro:'Numbers 0-12, plus and minus, and your school things with <b>der · das · die</b> and <b>ein · eine</b>.'},
       {h:'🏫 Meine Schule',short:'Schule',intro:'School subjects, <b>Wie findest du ...?</b>, <b>mögen</b> (ich mag, du magst ...) and <b>kein · keine</b>.'}]});
//#endfull
