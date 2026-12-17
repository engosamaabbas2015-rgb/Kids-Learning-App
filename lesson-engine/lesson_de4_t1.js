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
const ENG=t=>`<i class="en">(${t})</i>`;   // English meaning next to every German line on the explanation cards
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
     ['🗣️','Wie heißt du? '+ENG('What is your name?')+' – Ich heiße Sara. '+ENG('My name is Sara.')+' · Woher kommst du? '+ENG('Where are you from?')+' – Ich komme <b>aus</b> Ägypten. '+ENG('I come from Egypt.')+' · Wo wohnst du? '+ENG('Where do you live?')+' – Ich wohne <b>in</b> Kairo. '+ENG('I live in Cairo.')],
     ['😊','Wie geht’s? '+ENG('How are you?')+' – Danke, sehr gut / gut / prima / super / Klasse '+ENG('Thanks, very good / good / great')+' · schlecht 😞 '+ENG('bad')],
     ['✍️','<b>Verbs:</b> ich spiel<b>e</b> · du spiel<b>st</b> · er/sie spiel<b>t</b> · wir spiel<b>en</b> '+ENG('I play · you play · he/she plays · we play')],
     ['⭐','<b>sein</b> '+ENG('to be')+': ich bin · du bist · er/sie ist · wir sind '+ENG('I am · you are · he/she is · we are')]]},
 {e:'🧑‍🤝‍🧑',t:'Freunde · Zahlen',c:'#10b981',d:'#047857',l:'#d1fae5',x:300,y:185,tip:'Hobby = verb at the END: Mein Hobby ist Gitarre spielen.',
  story:'You meet Tim. “Wer ist das?” asks Ollie. “Das ist Tim. Er ist zehn Jahre alt. Er ist sportlich und schlau!”',
  chain:[['❓','Wer ist das?'],['👦','Das ist Tim.'],['🎂','Er ist zehn.'],['⚽','Er spielt gern Fußball.']],
  L:[['🎸','<b>Hobbys</b> '+ENG('hobbies')+': Karate machen 🥋 '+ENG('do karate')+' · Sport machen 🏃 '+ENG('do sport')+' · Tennis / Gitarre / Karten / Computerspiele spielen '+ENG('play tennis / the guitar / cards / computer games')+' · telefonieren 📞 '+ENG('talk on the phone')+' · lachen 😂 '+ENG('laugh')],
     ['🗣️','Was ist dein Hobby? '+ENG('What is your hobby?')+' – Mein Hobby ist <b>Gitarre spielen</b>. '+ENG('My hobby is playing the guitar.')+' · Was macht er? '+ENG('What does he do?')+' – Er macht Sport. '+ENG('He does sport.')],
     ['🌟','<b>Friends are...</b> schlau 🧠 clever · sportlich 🏃 sporty · lustig / witzig 😄 funny · süß 🧁 cute · lieb 💕 kind'],
     ['🎂','Wie alt bist du? '+ENG('How old are you?')+' – Ich bin neun Jahre alt. '+ENG('I am nine years old.')],
     ['🔢','0 null · 1 eins · 2 zwei · 3 drei · 4 vier · 5 fünf · 6 sechs · 7 sieben · 8 acht · 9 neun · 10 zehn · 11 elf · 12 zwölf'],
     ['➕','<b>Numbers in maths:</b> + plus · − minus · = ist. 3 + 4 = 7 → <b>drei plus vier ist sieben.</b>']]},
//#full
 {e:'🎒',t:'Schulsachen',c:'#3b82f6',d:'#1d4ed8',l:'#dbeafe',x:180,y:320,tip:'-e → die · Buch, Heft, Lineal → das · the rest → der',
  story:'Ollie opens your backpack. Three colours jump out: 🔵 der-words, 🟢 das-words and 🔴 die-words!',
  chain:[['🔴','-e → die'],['🟢','Buch Heft Lineal'],['🔵','rest → der']],
  L:[['🔵','<b>der</b> (ein): '+SCH.filter(x=>x[1]=='der').map(x=>x[4]+' '+DE(x)+' '+ENG(x[3].replace(/ \((.*)\)/,', $1'))).join(' · ')],
     ['🟢','<b>das</b> (ein): '+SCH.filter(x=>x[1]=='das').map(x=>x[4]+' '+DE(x)+' '+ENG(x[3].replace(/ \((.*)\)/,', $1'))).join(' · ')],
     ['🔴','<b>die</b> (eine): '+SCH.filter(x=>x[1]=='die').map(x=>x[4]+' '+DE(x)+' '+ENG(x[3].replace(/ \((.*)\)/,', $1'))).join(' · ')],
     ['🧺','<b>Many things:</b> always <b>die</b>. die Bücher · die Hefte · die Kulis · die Scheren '+ENG('the books · copybooks · pens · scissors')],
     ['🗣️','Was ist das? '+ENG('What is this?')+' – Das ist <b>ein</b> Heft. '+ENG('This is a copybook.')+' · Das ist <b>eine</b> Schere. '+ENG('This is a pair of scissors.')+' · Das sind Hefte. '+ENG('These are copybooks.')],
     ['🔤','German extra letters: ä ö ü and <b>ß</b> (heißen '+ENG('to be called')+')']]},
 {e:'🏫',t:'Meine Schule',c:'#ec4899',d:'#be185d',l:'#fce7f3',x:60,y:185,tip:'Nein? → kein (der, das) · keine (die, many)',
  story:'In the German school, Tim shows his timetable: “Mein Lieblingsfach ist Kunst. Ich finde Kunst toll!” You say: “Ich mag Musik!”',
  chain:[['📚','Fach'],['🤩','Ich finde ... toll'],['❤️','Ich mag ...'],['🚫','kein / keine']],
  L:[['📚','<b>Fächer</b> '+ENG('school subjects')+': Deutsch 🇩🇪 · Englisch 🇬🇧 · Arabisch 🇪🇬 · Mathematik 🔢 · Musik 🎵 · Sport ⚽ · Sachkunde 🔬 · Kunst 🎨'],
     ['⭐','Was ist dein <b>Lieblingsfach</b>? (favourite subject) – Mein Lieblingsfach ist Deutsch. '+ENG('My favourite subject is German.')],
     ['🤩','Wie findest du Mathe? '+ENG('What do you think of maths?')+' – Ich finde Mathe 👍 <b>toll · cool · leicht</b> '+ENG('great · cool · easy')+' / 👎 <b>langweilig · schwer · blöd</b> '+ENG('boring · hard · silly')],
     ['🔧','<b>finden</b> '+ENG('to find, to think')+': ich finde · du findest · er/sie findet · wir finden · ihr findet '+ENG('I think · you think · he/she thinks · we think · you all think')],
     ['❤️','<b>mögen</b> (to like): ich mag · du magst · er/sie mag · wir mögen · ihr mögt '+ENG('I like · you like · he/she likes · we like · you all like')+'. Ich mag Sport <b>nicht</b>. '+ENG('I don’t like sport.')],
     ['🚫','<b>kein / keine:</b> Ist das ein Lineal? – Nein, das ist <b>kein</b> Lineal. · Nein, das ist <b>keine</b> Schere. · Wir haben <b>keine</b> Kulis. '+ENG('Is that a ruler? – No, that is not a ruler. · No, that is not a pair of scissors. · We have no pens.')]]},
//#endfull
];
//#full
// sort lab (test.py solves it through CHG = [text, bin, why])
const CHG=SCH.slice(0,12).map(w=>[w[4]+' '+w[0],{der:0,das:1,die:2}[w[1]],w[1]+' '+w[0]+': '+artWhy(w).replace(/<[^>]+>/g,'')]);
//#endfull
// ---------- free demo (DEMO_BUILD) ----------
const WA_NUM='01003243639';
const WA_TXT='https://wa.me/2'+WA_NUM+'?text='+encodeURIComponent('مرحباً، جربت النسخة التجريبية وعايز أشترك في كورس الألماني - رابعة ابتدائي');
const LOCK='<div class="lockbox">🔒 <b>In the full version</b><br>Lektion 3 + 4, all practice levels and the final review.<br>النسخة الكاملة: 149 جنيه للترم الأول + المراجعة النهائية<br>للاشتراك: واتساب <b dir="ltr">'+WA_NUM+'</b><br><a href="'+WA_TXT+'" target="_blank" rel="noopener">💬 اشترك عبر واتساب</a></div>';
function demoLock(){
  const st=document.createElement('style');st.textContent='.lockbox{background:#f0fdf4;color:#14532d;border:3px dashed #16a34a;border-radius:18px;padding:14px;text-align:center;font-weight:700;line-height:1.7}.lockbox a{display:inline-block;margin-top:8px;padding:9px 20px;border-radius:999px;background:#16a34a;color:#fff;text-decoration:none;font-weight:800}';
  document.head.appendChild(st);
  ['pC'].forEach(id=>{const b=$(id);if(b)b.outerHTML='<div id="'+id+'">'+LOCK+'</div>';});
}
// ---------- the lesson flow (flow.js): guess → map → per Lektion: explain → listen → boxes → Easy/Medium/Hard → next Lektion ----------
// say.text must be the exact narration of the clip (script_de4_t1.json) for the read-along highlight.
const FLT={};   // real timings, written by align_flow.py
FLT.f0={"s":[[-1,0,13.76],[0,13.76,22.9],[1,22.9,30.56],[2,30.56,41.14],[3,41.14,51.84],[4,51.84,64.46],[5,64.46,76.62],[6,76.62,84.05]],"w":[["Lektion",0,0],["eins:",0.64,0],["Ich",1.6,0],["und",1.96,0],["du.",2.46,0],["Ollie",3.36,0],["lands",4.26,0],["at",4.56,0],["a",4.68,0],["school",4.76,0],["in",5.08,0],["Berlin.",5.3,0],["A",5.98,0],["girl",6.4,0],["waves",6.6,0],["and",7,0],["says:",7.24,0],["Hallo!",7.94,0],["Wie",8.48,0],["heißt",8.66,0],["du?",8.88,0],["And",9.32,0],["you",9.72,0],["smile:",9.86,0],["Ich",10.7,0],["heiße",10.92,0],["...",11.29,0],["Ich",11.66,0],["komme",12.06,0],["aus",12.38,0],["Ägypten!",12.68,0],["To",13.76,1],["say",14.28,1],["hello:",14.56,1],["Hallo!",15.46,1],["In",16.12,1],["the",16.52,1],["morning:",16.62,1],["Guten",17.36,1],["Morgen!",17.56,1],["In",18.28,1],["the",18.74,1],["day:",18.84,1],["Guten",19.56,1],["Tag!",19.8,1],["In",20.56,1],["the",20.88,1],["evening:",21,1],["Guten",21.9,1],["Abend!",22.14,1],["To",22.9,2],["say",23.58,2],["bye:",23.8,2],["Tschüs!",24.62,2],["See",25.44,2],["you",25.88,2],["later",26.04,2],["is:",26.28,2],["Bis",26.86,2],["später!",26.98,2],["And",27.62,2],["a",28,2],["polite",28.14,2],["goodbye:",28.42,2],["Auf",29.08,2],["Wiedersehen!",29.42,2],["Now",30.56,3],["the",31.2,3],["question",31.34,3],["words.",31.68,3],["Wie",32.68,3],["means",32.84,3],["how.",33.42,3],["Was",34.06,3],["means",34.66,3],["what.",35,3],["Wer",35.96,3],["means",36.2,3],["who.",36.62,3],["Wo",37.56,3],["means",37.82,3],["where.",38.32,3],["And",39.16,3],["Woher",39.28,3],["means",39.76,3],["from",40.12,3],["where.",40.52,3],["Let's",41.14,4],["ask",41.72,4],["and",41.98,4],["answer.",42.12,4],["Wie",43.18,4],["heißt",43.34,4],["du?",43.58,4],["Ich",44.1,4],["heiße",44.46,4],["Sara.",44.99,4],["Woher",45.52,4],["kommst",46,4],["du?",46.32,4],["Ich",46.74,4],["komme",47.2,4],["aus",47.48,4],["Ägypten.",47.68,4],["Wo",48.62,4],["wohnst",49.02,4],["du?",49.4,4],["Ich",49.82,4],["wohne",50.2,4],["in",50.5,4],["Kairo.",50.74,4],["How",51.84,5],["are",52.3,5],["you?",52.52,5],["In",52.88,5],["German:",53.18,5],["Wie",54.02,5],["geht's?",54.14,5],["Answer:",55.02,5],["Danke,",55.98,5],["sehr",56.56,5],["gut!",56.68,5],["Or:",57.36,5],["gut,",57.68,5],["prima,",58.56,5],["super,",59.72,5],["Klasse.",60.6,5],["And",61.6,5],["if",61.9,5],["you",62.06,5],["feel",62.14,5],["bad:",62.3,5],["schlecht.",63.1,5],["Verbs",64.46,6],["change",65.1,6],["with",65.42,6],["the",65.66,6],["person.",65.76,6],["Ich",67,6],["spiele,",67.18,6],["with",68.1,6],["E.",68.66,6],["Du",69.22,6],["spielst,",69.44,6],["with",70.4,6],["S",70.52,6],["T.",70.78,6],["Er",71.46,6],["or",71.75,6],["sie",72.04,6],["spielt,",72.4,6],["with",73.18,6],["T.",73.44,6],["Wir",74.2,6],["spielen,",74.52,6],["with",75.34,6],["E",75.59,6],["N.",75.84,6],["And",76.62,7],["the",77.22,7],["verb",77.32,7],["sein,",77.62,7],["to",78.48,7],["be:",78.58,7],["ich",79.5,7],["bin,",79.62,7],["du",80.16,7],["bist,",80.58,7],["er",81.18,7],["or",81.51,7],["sie",81.84,7],["ist,",82.04,7],["wir",82.66,7],["sind.",83.16,7]]};
FLT.f1={"s":[[-1,0.0,25.82],[0,25.82,53.49],[1,53.49,68.41],[2,68.41,83.73],[3,83.73,90.41],[4,90.41,112.93],[5,112.93,127.9]],"w":[["Lektion",0.0,0],["zwei:",1.04,0],["Freunde",1.86,0],["und",2.62,0],["Zahlen,",3.18,0],["friends",4.02,0],["and",4.72,0],["numbers.",5.0,0],["You",6.1,0],["meet",6.54,0],["a",6.84,0],["new",7.08,0],["boy.",7.26,0],["Ollie",7.91,0],["asks:",8.56,0],["Wer",9.36,0],["ist",9.96,0],["das?",10.16,0],["Who",10.82,0],["is",11.38,0],["that?",11.54,0],["Das",12.38,0],["ist",12.92,0],["Tim.",13.1,0],["That",13.98,0],["is",14.5,0],["Tim.",14.72,0],["Er",15.54,0],["ist",16.06,0],["zehn",16.3,0],["Jahre",16.76,0],["alt.",17.14,0],["He",17.88,0],["is",18.32,0],["ten",18.56,0],["years",18.82,0],["old.",19.12,0],["Er",20.0,0],["ist",20.54,0],["sportlich",20.82,0],["und",21.52,0],["schlau!",22.08,0],["He",22.86,0],["is",23.44,0],["sporty",23.64,0],["and",24.12,0],["clever!",24.68,0],["Hobbys,",25.82,1],["that",26.96,1],["means",27.5,1],["hobbies!",27.82,1],["Karate",29.6,1],["machen:",30.0,1],["do",30.72,1],["karate.",31.16,1],["Sport",32.38,1],["machen:",32.9,1],["do",33.68,1],["sport.",34.08,1],["Tennis",35.28,1],["spielen:",35.68,1],["play",36.6,1],["tennis.",36.92,1],["Gitarre",38.1,1],["spielen:",38.64,1],["play",39.58,1],["the",39.78,1],["guitar.",39.94,1],["Karten",40.73,1],["spielen:",41.53,1],["play",42.32,1],["cards.",42.6,1],["Computerspiele",43.86,1],["spielen:",44.66,1],["play",45.58,1],["computer",45.78,1],["games.",46.24,1],["Telefonieren:",47.05,1],["talk",48.31,1],["on",48.95,1],["the",49.11,1],["phone.",49.21,1],["And",49.89,1],["lachen:",50.43,1],["laugh.",51.75,1],["Ask",53.49,2],["a",53.87,2],["friend:",53.99,2],["Was",54.61,2],["ist",55.21,2],["dein",55.39,2],["Hobby?",55.55,2],["What",56.33,2],["is",56.73,2],["your",56.87,2],["hobby?",57.01,2],["Mein",57.79,2],["Hobby",58.29,2],["ist",58.57,2],["Gitarre",58.83,2],["spielen.",59.29,2],["My",59.99,2],["hobby",60.55,2],["is",60.81,2],["playing",61.07,2],["the",61.33,2],["guitar.",61.49,2],["Was",62.49,2],["macht",63.07,2],["er?",63.31,2],["What",63.99,2],["does",64.43,2],["he",64.59,2],["do?",64.71,2],["Er",65.35,2],["macht",65.81,2],["Sport.",66.03,2],["He",66.87,2],["does",67.21,2],["sport.",67.37,2],["What",68.41,3],["are",69.09,3],["your",69.25,3],["friends",69.41,3],["like?",69.71,3],["Schlau",70.69,3],["means",71.39,3],["clever.",71.93,3],["Sportlich",73.17,3],["means",73.93,3],["sporty.",74.51,3],["Lustig",75.75,3],["and",76.45,3],["witzig",76.83,3],["mean",77.31,3],["funny.",77.73,3],["Süß",78.75,3],["means",79.45,3],["cute.",79.97,3],["And",80.91,3],["lieb",81.27,3],["means",81.81,3],["kind.",82.37,3],["Wie",83.73,4],["alt",84.07,4],["bist",84.27,4],["du?",84.45,4],["How",85.11,4],["old",85.39,4],["are",85.63,4],["you?",85.75,4],["Ich",86.41,4],["bin",86.73,4],["neun",86.91,4],["Jahre",87.23,4],["alt.",87.49,4],["I",88.31,4],["am",88.47,4],["nine",88.61,4],["years",88.85,4],["old.",89.09,4],["Now",90.41,5],["let's",90.75,5],["count",91.23,5],["slowly.",91.37,5],["Null,",92.31,5],["zero.",93.25,5],["Eins,",94.17,5],["one.",94.97,5],["Zwei,",96.11,5],["two.",96.49,5],["Drei,",97.27,5],["three.",97.65,5],["Vier,",98.03,5],["four.",99.61,5],["Fünf,",100.0,5],["five.",100.39,5],["Sechs,",101.17,5],["six.",102.75,5],["Sieben,",103.55,5],["seven.",104.47,5],["Acht,",105.15,5],["eight.",105.87,5],["Neun,",106.83,5],["nine.",107.41,5],["Zehn,",108.25,5],["ten.",108.97,5],["Elf,",109.32,5],["eleven.",109.67,5],["Zwölf,",110.85,5],["twelve.",112.07,5],["Now",112.93,6],["we",113.43,6],["use",113.75,6],["the",113.97,6],["numbers",114.11,6],["in",114.39,6],["maths.",114.59,6],["Plus",115.63,6],["is",115.95,6],["plus.",116.45,6],["Minus",117.29,6],["is",117.93,6],["minus.",118.37,6],["And",119.11,6],["equals,",119.63,6],["in",120.45,6],["German,",120.79,6],["is",121.49,6],["ist.",121.63,6],["Drei",122.6,6],["plus",123.01,6],["vier",123.63,6],["ist",123.95,6],["sieben:",124.45,6],["three",125.17,6],["plus",125.59,6],["four",126.23,6],["is",126.63,6],["seven.",127.03,6]]};
const FL=[
 {e:'👋',t:'Ich und du',sub:'Hallo · Wie heißt du? · ich spiele, du spielst',c:'#f59e0b',d:'#b45309',l:'#fef3c7',br:0,
  say:{key:'f0'},
  flash:[['👋 Hallo!','Hi! / Hello!'],['🌅 Guten Morgen!','Good morning!'],['🌙 Guten Abend!','Good evening!'],['🚪 Tschüs!','Bye!'],['🤝 Auf Wiedersehen!','Goodbye! (polite)'],
   ['❓ Wie heißt du?','What is your name?<br><b>Ich heiße Sara.</b>'],['🌍 Woher kommst du?','Where are you from?<br><b>Ich komme aus Ägypten.</b>'],['🏠 Wo wohnst du?','Where do you live?<br><b>Ich wohne in Kairo.</b>'],
   ['😊 Wie geht’s?','How are you?<br><b>Danke, gut!</b>'],['✍️ ich spiel<b>e</b> · du spiel<b>st</b> · er spiel<b>t</b>','I play · you play · he plays'],['⭐ ich bin · du bist · er ist','I am · you are · he is']],
  hear:['Hallo!','Guten Morgen!','Guten Abend!','Tschüs!','Auf Wiedersehen!','Bis später!','Wie heißt du?','Woher kommst du?','Wo wohnst du?'].map((t,k)=>[t,'h'+k]),
  sort:{bins:['👋 Hello','🚪 Bye','❓ Question'],items:[['Hallo!',0,'Hallo! = hello'],['Guten Morgen!',0,'Guten Morgen! = good morning'],['Guten Tag!',0,'Guten Tag! = good day'],['Guten Abend!',0,'Guten Abend! = good evening'],
   ['Tschüs!',1,'Tschüs! = bye'],['Bis später!',1,'Bis später! = see you later'],['Auf Wiedersehen!',1,'Auf Wiedersehen! = goodbye'],
   ['Wie heißt du?',2,'Wie heißt du? = What is your name?'],['Woher kommst du?',2,'Woher kommst du? = Where are you from?'],['Wo wohnst du?',2,'Wo wohnst du? = Where do you live?']]},
  q:{E:[gConj(['spielen','wohnen','kommen','sein','singen','malen'],false),factGreet,gQWmean],H:[gQW,gConj(Object.keys(REST),true),gOrd],X:[gOrd,oddGen(['pron','inf','du','ich','qw']),gConj(Object.keys(REST),true)]}},
 {e:'🧑‍🤝‍🧑',t:'Freunde · Zahlen',sub:'Hobbys · Mein Freund ist ... · 0 - 12',c:'#10b981',d:'#047857',l:'#d1fae5',br:1,
  say:{key:'f1'},
  flash:[['❓ Wer ist das?','Who is that?<br><b>Das ist Tim.</b>'],['🎸 Was ist dein Hobby?','What is your hobby?<br><b>Mein Hobby ist Gitarre spielen.</b>'],['🥋 Karate machen','to do karate'],['📞 telefonieren','to talk on the phone'],
   ['🧠 schlau','clever'],['🏃 sportlich','sporty'],['😄 lustig / witzig','funny'],['💕 lieb','kind'],['🎂 Wie alt bist du?','How old are you?<br><b>Ich bin neun Jahre alt.</b>'],
   ['sieben','7'],['elf','11'],['zwölf','12'],['➕ drei plus vier ist sieben','3 + 4 = 7']],
  hear:[['Wie alt bist du?','h9']].concat(['zwei','drei','sechs','sieben','elf','zwölf'].map((t,k)=>[t,'h'+(16+k)])),
  sort:{bins:['🎸 Hobby','🌟 My friend is ...','🔢 Number'],items:HOB.slice(0,4).map(h=>[h[0],0,h[0]+' = '+h[1]+': a hobby'])
   .concat(ADJ.filter(a=>a[0]!=='witzig').slice(0,4).map(a=>[a[0],1,a[0]+' = '+a[1]+': my friend is '+a[0]]))
   .concat([[3,'drei'],[7,'sieben'],[11,'elf'],[12,'zwölf']].map(x=>[x[1],2,x[1]+' = '+x[0]]))},
  q:{E:[gHob,gNumD,gAdj],H:[gAdj,gNumW,gMath],X:[gAdjC,gMath,gRead,oddGen(['num','pron','inf'])]}}];
//#full
FLT.f2={"s":[[-1,0.39,17.74],[0,17.74,45.3],[1,45.3,60.84],[2,60.84,76.76],[3,76.76,92.02],[4,92.02,107.9],[5,107.9,116.18]],"w":[["Lektion",0.39,0],["drei:",0.78,0],["Meine",1.39,0],["Schulsachen,",2.0,0],["my",2.98,0],["school",3.46,0],["things.",3.78,0],["Ollie",5.08,0],["opens",5.54,0],["your",6.0,0],["backpack.",6.18,0],["Three",7.16,0],["colours",7.66,0],["jump",8.16,0],["out:",8.46,0],["blue",9.1,0],["der",10.1,0],["words,",10.66,0],["green",11.92,0],["das",12.84,0],["words",13.4,0],["and",14.4,0],["red",14.74,0],["die",15.8,0],["words!",16.0,0],["Blue",17.74,1],["der",18.94,1],["words:",19.06,1],["der",20.2,1],["Kuli,",20.88,1],["the",21.5,1],["pen.",22.0,1],["Der",23.2,1],["Bleistift,",23.66,1],["the",24.64,1],["pencil.",24.9,1],["Der",25.96,1],["Buntstift,",26.6,1],["the",27.4,1],["coloured",27.72,1],["pencil.",28.04,1],["Der",28.4,1],["Spitzer,",29.8,1],["the",30.44,1],["sharpener.",30.96,1],["Der",32.34,1],["Rucksack,",32.8,1],["the",33.54,1],["backpack.",33.96,1],["Der",35.16,1],["Radiergummi,",35.93,1],["the",36.7,1],["eraser.",37.1,1],["Der",38.22,1],["Füller,",38.83,1],["the",39.44,1],["fountain",39.84,1],["pen.",40.08,1],["For",41.06,1],["one",41.8,1],["thing,",42.02,1],["der",42.59,1],["becomes",43.16,1],["ein.",43.82,1],["Green",45.3,2],["das",46.3,2],["words.",46.72,2],["There",47.56,2],["are",48.22,2],["only",48.36,2],["three:",48.62,2],["das",49.68,2],["Buch,",50.22,2],["the",50.8,2],["book.",51.18,2],["Das",52.46,2],["Heft,",52.82,2],["the",53.38,2],["copybook.",53.74,2],["Das",54.94,2],["Lineal,",55.6,2],["the",56.38,2],["ruler.",56.72,2],["Das",58.16,2],["also",58.56,2],["becomes",59.08,2],["ein.",59.54,2],["Red",60.84,3],["die",62.04,3],["words",62.16,3],["end",62.88,3],["with",63.24,3],["E:",63.46,3],["die",64.72,3],["Schere,",65.24,3],["the",65.94,3],["scissors.",66.24,3],["Die",67.38,3],["Tasche,",68.04,3],["the",68.62,3],["bag.",68.98,3],["Die",70.32,3],["Federtasche,",70.94,3],["the",71.56,3],["pencil",71.92,3],["case.",72.16,3],["For",72.48,3],["one",73.74,3],["thing,",74.0,3],["die",74.74,3],["becomes",74.88,3],["eine.",75.52,3],["Many",76.76,4],["things?",77.52,4],["Then",78.04,4],["it",78.6,4],["is",78.8,4],["always",78.94,4],["die:",79.38,4],["die",80.82,4],["Bücher,",81.38,4],["the",81.94,4],["books.",82.26,4],["Die",83.3,4],["Hefte,",83.96,4],["the",84.54,4],["copybooks.",84.86,4],["Die",86.26,4],["Kulis,",86.92,4],["the",87.58,4],["pens.",87.88,4],["Die",89.16,4],["Scheren,",89.7,4],["the",90.32,4],["scissors.",90.7,4],["Was",92.02,5],["ist",92.54,5],["das?",92.76,5],["What",93.24,5],["is",93.74,5],["this?",93.92,5],["Das",95.4,5],["ist",95.64,5],["ein",95.84,5],["Heft.",96.06,5],["This",96.6,5],["is",97.18,5],["a",97.34,5],["copybook.",97.44,5],["Das",98.8,5],["ist",99.4,5],["eine",99.62,5],["Schere.",99.84,5],["This",100.48,5],["is",101.0,5],["a",101.16,5],["pair",101.24,5],["of",101.42,5],["scissors.",101.56,5],["And",102.68,5],["for",103.28,5],["many",103.42,5],["things:",103.64,5],["Das",104.4,5],["sind",104.68,5],["Hefte.",105.0,5],["These",105.64,5],["are",106.18,5],["copybooks.",106.36,5],["German",107.9,6],["has",108.5,6],["extra",108.76,6],["letters:",109.16,6],["ä,",109.9,6],["ö,",110.7,6],["ü,",111.62,6],["and",112.14,6],["the",112.62,6],["letter",112.74,6],["ß,",113.28,6],["like",113.82,6],["in",114.3,6],["heißen,",114.48,6],["to",115.22,6],["be",115.44,6],["called.",115.54,6]]};
FLT.f3={"s":[[-1,0.0,24.98],[0,24.98,53.35],[1,53.35,68.47],[2,68.47,90.4],[3,90.4,111.98],[4,111.98,141.53],[5,141.53,162.89]],"w":[["Lektion",0.0,0],["vier:",1.02,0],["Meine",1.84,0],["Schule,",2.64,0],["my",3.64,0],["school.",4.14,0],["In",5.34,0],["the",5.98,0],["German",6.12,0],["school,",6.4,0],["Tim",7.16,0],["shows",7.36,0],["his",7.74,0],["timetable.",8.0,0],["Mein",9.66,0],["Lieblingsfach",10.28,0],["ist",11.16,0],["Kunst.",11.52,0],["My",12.54,0],["favourite",13.08,0],["subject",13.62,0],["is",14.0,0],["art.",14.34,0],["Ich",15.82,0],["finde",16.02,0],["Kunst",16.4,0],["toll!",16.86,0],["I",17.94,0],["think",18.5,0],["art",18.78,0],["is",19.04,0],["great!",19.24,0],["And",20.36,0],["you",20.96,0],["say:",21.12,0],["Ich",22.26,0],["mag",22.42,0],["Musik!",22.74,0],["I",23.74,0],["like",24.3,0],["music!",24.58,0],["The",24.98,1],["school",26.62,1],["subjects,",26.88,1],["die",27.82,1],["Fächer:",28.58,1],["Deutsch,",29.74,1],["German.",31.06,1],["Englisch,",32.46,1],["English.",33.96,1],["Arabisch,",35.22,1],["Arabic.",36.9,1],["Mathematik,",38.36,1],["maths.",39.86,1],["Musik,",41.04,1],["music.",42.32,1],["Sport,",43.92,1],["sport.",44.77,1],["Sachkunde,",46.19,1],["that",47.51,1],["is",48.09,1],["science.",48.31,1],["And",49.43,1],["Kunst,",50.01,1],["that",50.99,1],["is",51.57,1],["art.",51.73,1],["Your",53.35,2],["favourite",53.76,2],["subject",54.17,2],["is",54.47,2],["your",54.87,2],["Lieblingsfach.",55.13,2],["Was",57.25,2],["ist",57.65,2],["dein",57.91,2],["Lieblingsfach?",58.13,2],["What",59.47,2],["is",60.13,2],["your",60.27,2],["favourite",60.53,2],["subject?",60.79,2],["Mein",62.25,2],["Lieblingsfach",63.05,2],["ist",63.85,2],["Deutsch.",64.13,2],["My",65.05,2],["favourite",65.55,2],["subject",66.05,2],["is",66.41,2],["German.",66.67,2],["Wie",68.47,3],["findest",68.75,3],["du",69.19,3],["Mathe?",69.35,3],["What",70.17,3],["do",70.79,3],["you",70.91,3],["think",71.01,3],["of",71.21,3],["maths?",71.35,3],["Ich",72.71,3],["finde",73.27,3],["Mathe",73.57,3],["toll:",73.97,3],["great.",74.77,3],["Cool:",76.05,3],["cool.",77.25,3],["Leicht:",78.63,3],["easy.",79.69,3],["Or",80.97,3],["not",81.13,3],["so",81.37,3],["good:",81.53,3],["langweilig,",82.59,3],["boring.",83.97,3],["Schwer,",85.43,3],["hard.",86.55,3],["Blöd,",87.67,3],["silly.",88.79,3],["The",90.4,4],["verb",90.86,4],["finden",91.14,4],["means",91.76,4],["to",92.5,4],["find,",92.82,4],["or",93.22,4],["to",93.86,4],["think:",94.08,4],["ich",95.02,4],["finde,",95.58,4],["I",96.3,4],["think.",96.74,4],["Du",97.78,4],["findest,",98.36,4],["you",99.14,4],["think.",99.7,4],["Er",100.8,4],["or",101.4,4],["sie",101.92,4],["findet,",102.26,4],["he",103.42,4],["or",103.98,4],["she",104.38,4],["thinks.",104.64,4],["Wir",105.96,4],["finden,",106.36,4],["we",107.08,4],["think.",107.58,4],["Ihr",108.82,4],["findet,",109.22,4],["you",109.96,4],["all",110.48,4],["think.",110.72,4],["The",111.98,5],["verb",112.8,5],["mögen",113.12,5],["means",113.86,5],["to",114.58,5],["like:",114.88,5],["ich",115.82,5],["mag,",116.38,5],["I",116.98,5],["like.",117.48,5],["Du",118.65,5],["magst,",119.02,5],["you",119.74,5],["like.",120.28,5],["Er",121.09,5],["or",121.9,5],["sie",122.4,5],["mag,",122.72,5],["he",123.82,5],["or",124.36,5],["she",124.72,5],["likes.",124.96,5],["Wir",126.52,5],["mögen,",126.66,5],["we",127.4,5],["like.",127.84,5],["Ihr",129.16,5],["mögt,",129.42,5],["you",130.18,5],["all",130.58,5],["like.",130.84,5],["To",132.14,5],["say",132.88,5],["you",133.14,5],["don't",133.5,5],["like",133.82,5],["it,",134.06,5],["put",134.46,5],["nicht",134.96,5],["at",135.56,5],["the",136.06,5],["end:",136.18,5],["Ich",137.09,5],["mag",137.59,5],["Sport",137.85,5],["nicht.",138.29,5],["I",138.97,5],["don't",139.55,5],["like",139.83,5],["sport.",140.01,5],["To",141.53,6],["say",142.13,6],["no,",142.35,6],["use",143.03,6],["kein",143.55,6],["or",144.09,6],["keine.",144.65,6],["Ist",146.33,6],["das",146.51,6],["ein",146.71,6],["Lineal?",146.91,6],["Is",147.67,6],["that",148.13,6],["a",148.25,6],["ruler?",148.35,6],["Nein,",149.67,6],["das",150.39,6],["ist",150.53,6],["kein",150.75,6],["Lineal.",151.09,6],["No,",151.91,6],["that",152.59,6],["is",152.79,6],["not",152.93,6],["a",153.09,6],["ruler.",153.21,6],["Nein,",154.15,6],["das",155.15,6],["ist",155.31,6],["keine",155.53,6],["Schere.",155.93,6],["No,",156.69,6],["that",157.39,6],["is",157.55,6],["not",157.69,6],["a",157.85,6],["pair",157.97,6],["of",158.13,6],["scissors.",158.25,6],["Wir",159.61,6],["haben",159.83,6],["keine",160.11,6],["Kulis.",160.55,6],["We",161.25,6],["have",161.75,6],["no",161.91,6],["pens.",162.11,6]]};
FL.push(
 {e:'🎒',t:'Schulsachen',sub:'der · das · die · ein · eine',c:'#3b82f6',d:'#1d4ed8',l:'#dbeafe',br:2,
  say:{key:'f2'},
  flash:SCH.slice(0,10).map(w=>[`<span class="w ${w[1]}">${w[1]} ${w[0]}</span>`,w[4]+" "+w[3]]).concat([['🔴 Words that end in -e take...','<b>die</b><br>die Schere, die Tasche'],['🟢 The 3 das-words','das Buch · das Heft · das Lineal'],['📒 ___ Heft · ✂️ ___ Schere','<b>ein</b> Heft · <b>eine</b> Schere'],['🧺 Many things: ___ Hefte','<b>die</b> Hefte · Das <b>sind</b> Hefte.']]),
  hear:['die Schere','die Tasche','der Bleistift','der Buntstift','das Lineal','das Heft'].map((t,k)=>[t,'h'+(10+k)]),
  sort:{bins:['🔵 der','🟢 das','🔴 die'],items:CHG},
  q:{E:[gArt,gMean,factB],H:[gEin,gWord,gArt],X:[gCount,gOddArt,gPl]}},
 {e:'🏫',t:'Meine Schule',sub:'Fächer · Wie findest du ...? · mögen · kein',c:'#ec4899',d:'#be185d',l:'#fce7f3',br:3,
  say:{key:'f3'},
  flash:FACH.map(f=>[f[0],f[1]]).concat([['⭐ das Lieblingsfach','favourite subject'],['🤔 Wie findest du Mathe?','How do you find maths?<br><b>Ich finde Mathe toll!</b>'],['👍 toll · cool · leicht','great · cool · easy'],['👎 langweilig · schwer · blöd','boring · difficult · silly'],
   ['❤️ ich mag · du magst','I like · you like'],['🚫 Das ist kein Lineal.','That is not a ruler.'],['🚫 Das ist keine Schere.','That is not a pair of scissors.']]),
  hear:['Ich mag Musik.','Ich mag Mathe.','Mein Lieblingsfach ist Kunst.','Mein Lieblingsfach ist Sport.'].map((t,k)=>[t,'h'+(22+k)]),
  sort:{bins:['📚 Fach (subject)','👍 good','👎 bad'],items:FACH.slice(0,4).map(f=>[f[0],0,f[0]+' = '+f[1]+': a school subject'])
   .concat(GOOD.map(w=>[w[0],1,w[0]+' = '+w[1]]),BAD.map(w=>[w[0],2,w[0]+' = '+w[1]]))},
  q:C});
//#endfull
FL.forEach(L=>{const b=BR[L.br];L.story=b.story;L.cards=b.L;L.tip=b.tip;});
if(FL.length<4)FL.push({e:'🎒',t:'Schulsachen',sub:'🔒 Full version',c:'#3b82f6',d:'#1d4ed8',l:'#dbeafe',locked:LOCK},{e:'🏫',t:'Meine Schule',sub:'🔒 Full version',c:'#ec4899',d:'#be185d',l:'#fce7f3',locked:LOCK});
const LEARN=`<style>
.story{background:#fff7ed;border-radius:12px;padding:8px;margin:4px 0;font-style:italic}
.leaf{display:flex;gap:8px;align-items:flex-start;background:#fafafa;border-radius:12px;padding:6px 8px;margin:5px 0;border-left:5px solid var(--bc)}.leaf .ic{font-size:24px;line-height:1.1}
.tip{font-size:15px;margin-top:6px;color:#9d174d;font-weight:800}
.w{display:inline-block;border-radius:10px;padding:1px 7px;margin:2px 1px;font-weight:800;color:#fff}.w.der{background:#2563eb}.w.das{background:#16a34a}.w.die{background:#dc2626}
.txt{background:#fffbeb;border:2px dashed #fcd34d;border-radius:12px;padding:8px;margin-bottom:8px;font-weight:600;line-height:1.5}
.bins{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.fl-steps{grid-template-columns:repeat(5,minmax(0,1fr))!important}.fl-steps button{font-size:15px!important;padding:6px 1px}
i.en{font-style:normal;color:#64748b;font-weight:600;font-size:.88em}html.dk i.en{color:#94a3b8}
.fl-fb{background:linear-gradient(160deg,#fef3c7,#fce7f3)!important;justify-content:center;text-align:center!important;align-items:center!important}.fl-fb .tx{font-size:22px;font-weight:700;line-height:1.5;color:#7c2d12}.fl-fb .tx b{color:#9d174d}.fl-ff .fl-fct{font-size:26px}.bin h4{margin:2px 0}
.play{border:3px solid #fcd34d;background:#fff;border-radius:14px;padding:6px 10px;font:inherit;font-weight:800;cursor:pointer;color:#92400e}.play.on{background:#92400e;color:#fff}
</style>
<h2>🦉 Your trip to Germany 🇩🇪</h2>
<div class="row" id="flHead" style="align-items:center;gap:8px"><div style="width:70px;flex:none">${OWL}</div><div class="bubble">Hallo! I am <b>Ollie</b>. <span id="hiSub">Guess first, then follow the map: one lesson after the other, and the Big Challenge at the end!</span> ${playBtn('intro','🔊 Listen to Ollie')}</div></div>
<div id="flow"></div>`;
function learnInit(){
  if(DEMO)demoLock();
  wirePlay($('learn'));
  if(DEMO)$('hiSub').textContent='Lektion 1 and 2 are free here: hello, me and you, friends, hobbies and numbers!';
  lessonFlow({root:'flow',pre:PRE,lessons:FL,steps:['explain','recall','hear','boxes','quiz'],head:['flHead'],final:()=>showSec('chal'),
    txt:{steps:['📖 Learn','🃏 Cards','🎧 Listen','📦 Boxes','❓ Quiz'],recallP:'Flashcards! Look at the card, say the answer in your head, then tap to flip it.',final:'🏁 Big Challenge',allP:'Now the 🏁 Big Challenge! Win the 👑 crown.',finalLock:'Finish all the lessons first, then the 🏁 Big Challenge opens'},
    stk:[[[0,1],'aE',0],[[0,1],'aH',1],[[2],'bE',0],[[2],'bH',1],[[3],'cE',0],[[3],'cH',1]]});
}
const STKH={aE:'Finish Easy in Lektion 1 and 2',aH:'Finish Medium in Lektion 1 and 2',bE:DEMO?'🔒 Full version':'Finish Easy in Lektion 3',bH:DEMO?'🔒 Full version':'Finish Medium in Lektion 3',
 cE:DEMO?'🔒 Full version':'Finish Easy in Lektion 4',cH:DEMO?'🔒 Full version':'Finish Medium in Lektion 4'};
const LESSON={ui:'en',child:'Champ',key:'de4_t1_demo_v1',flowNav:true,stkHint:STKH,backT:'🗺️ Back to the map',
 title:'🇩🇪 German Adventure: Lektion 1-2 (free demo)',
 css:'body{background:linear-gradient(180deg,#fef3c7,#fdf2f8)}header{background:linear-gradient(135deg,#1f2937,#dc2626 55%,#f59e0b);box-shadow:0 6px 0 #7f1d1d}nav button{color:#9d174d;box-shadow:0 3px 0 #f9a8d4}h2{color:#9d174d}h3{color:#b45309}.bubble{background:#fff7ed;border-color:#fdba74}.bubble:before{border-right-color:#fdba74!important}.qbox{background:#fff7ed}',
 mX:'Finish the guessing game and Lektion 1 and 2',labs:['pre','L0','L1'],
 tabs:['🗺️ Lessons','👋 Ich & Freunde','🔢 Zahlen','🔒 Schule'],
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
 mX:'Finish the guessing game and all 4 lessons',labs:['pre','L0','L1','L2','L3'],
 tabs:['🗺️ Lessons','👋 Ich & Freunde','🎒 Schulsachen','🏫 Schule'],
 secs:[LESSON.secs[0],
       {h:'🎒 Zahlen · Meine Schulsachen',short:'Schulsachen',intro:'Numbers 0-12, plus and minus, and your school things with <b>der · das · die</b> and <b>ein · eine</b>.'},
       {h:'🏫 Meine Schule',short:'Schule',intro:'School subjects, <b>Wie findest du ...?</b>, <b>mögen</b> (ich mag, du magst ...) and <b>kein · keine</b>.'}]});
//#endfull
