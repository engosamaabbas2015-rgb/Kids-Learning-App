// Ahmed, Grade 8 (2nd prep), German: November revision (Nozha Schools, 1st term): Wiederholung + Lektion 22.
// Pronouns & verb forms, Länder/Nationalitäten & Fragen, Modalverben, Steigerung der Adjektive.
// ---------- helpers ----------
const U1=s=>s.charAt(0).toUpperCase()+s.slice(1);
const GN=['ich','du','er / sie / es','wir','ihr','sie / Sie (plural)'];
const uniq=a=>[...new Set(a)];

// ===================== SECTION A: pronouns + verb forms =====================
// [text, label, hint]; labels are the 8 pronoun buttons
const PR=['er','es','sie (Sing.)','sie (Pl.)','wir','ihr','du','Sie'];
const PRN=[
 ['der Lehrer','er','Masculine singular (der) → <b>er</b>.'],['mein Hund','er','der Hund is masculine → <b>er</b>.'],['der Teppich','er','der Teppich is masculine → <b>er</b>.'],
 ['das Hemd','es','das-words → <b>es</b>.'],['mein Baby','es','das Baby → <b>es</b>.'],['mein Haus','es','das Haus → <b>es</b>.'],['Bonn','es','Cities and countries (Bonn, Kairo, Deutschland) → <b>es</b>.'],
 ['Frau Sabine','sie (Sing.)','One woman → <b>sie</b> (singular).'],['Olga','sie (Sing.)','One girl or woman → <b>sie</b> (singular).'],['meine Schule','sie (Sing.)','die Schule is feminine → <b>sie</b> (singular).'],['die Dose','sie (Sing.)','die Dose is feminine → <b>sie</b> (singular).'],['meine Familie','sie (Sing.)','die Familie is ONE feminine thing → <b>sie</b> (singular).'],
 ['Amir und Ahmed','sie (Pl.)','Two or more people you talk ABOUT → <b>sie</b> (plural).'],['die Bücher','sie (Pl.)','Plural things → <b>sie</b> (plural).'],['Italien und Spanien','sie (Pl.)','Two countries = plural → <b>sie</b>.'],['der Kuli und das Heft','sie (Pl.)','Two things = plural → <b>sie</b>.'],
 ['Florian und ich','wir','“… und ich” always means <b>wir</b>.'],
 ['Dina und du','ihr','“… und du” = you two → <b>ihr</b>.'],['Rawan und Ola, (you talk TO them)','ihr','You talk TO two or more friends → <b>ihr</b>.'],
 ['Peter, (you talk TO him)','du','You talk TO one friend → <b>du</b>.'],
 ['Herr Pedro, (you talk TO him politely)','Sie','Polite “you” (Herr / Frau, strangers) → <b>Sie</b>, always with a capital S.'],['Frau Ute, (you talk TO her politely)','Sie','Polite “you” (Herr / Frau, strangers) → <b>Sie</b>, always with a capital S.']];
const gPron=n=>{const f=pick(PRN),ws=PR.filter(x=>x!==f[1]).map(w=>[w,
  w==='sie (Sing.)'||w==='sie (Pl.)'?'Check: one person/thing (Sing.) or more than one (Pl.)? Is it the German word for “she” or for “they”?':
  w==='Sie'?'<b>Sie</b> is only for talking TO a stranger politely.':w==='du'?'<b>du</b> is for talking TO one friend.':w==='ihr'?'<b>ihr</b> is for talking TO two or more friends.':
  w==='wir'?'<b>wir</b> must include “ich”.':w==='er'?'<b>er</b> is for der-words and one man/boy.':'<b>es</b> is for das-words, cities and countries.']);
 return mk('Which pronoun replaces <b>'+f[0]+'</b>?',f[1],ws,['Is it one thing or more? Is somebody talking TO the person?',f[2],'Answer: '+f[1]],n);};

// V: [infinitive, forms ich du er wir ihr sie, rest-phrases]
const VF=[
 ['kommen',['komme','kommst','kommt','kommen','kommt','kommen'],['aus Ägypten','aus der Schweiz','aus Italien'],0],
 ['arbeiten',['arbeite','arbeitest','arbeitet','arbeiten','arbeitet','arbeiten'],['in Kairo','im Krankenhaus','von Montag bis Freitag'],0],
 ['wohnen',['wohne','wohnst','wohnt','wohnen','wohnt','wohnen'],['in Berlin','in Nasr-City'],0],
 ['fahren',['fahre','fährst','fährt','fahren','fahrt','fahren'],['nach Berlin','mit dem Bus','nach Alexandria'],1],
 ['essen',['esse','isst','isst','essen','esst','essen'],['gern Pizza','gern Fisch','Obst'],1],
 ['lesen',['lese','liest','liest','lesen','lest','lesen'],['ein Buch','jeden Abend eine Zeitung'],1],
 ['sehen',['sehe','siehst','sieht','sehen','seht','sehen'],['einen Film','gern Fußball'],1],
 ['sprechen',['spreche','sprichst','spricht','sprechen','sprecht','sprechen'],['gut Englisch','ein bisschen Italienisch'],1],
 ['nehmen',['nehme','nimmst','nimmt','nehmen','nehmt','nehmen'],['einen Tee','das Fahrrad mit'],1],
 ['schlafen',['schlafe','schläfst','schläft','schlafen','schlaft','schlafen'],['um 22 Uhr','bis 8 Uhr'],1],
 ['helfen',['helfe','hilfst','hilft','helfen','helft','helfen'],['bei den Hausaufgaben','gern'],1],
 ['haben',['habe','hast','hat','haben','habt','haben'],['Hunger','viele Freunde','ein Auto'],1],
 ['sein',['bin','bist','ist','sind','seid','sind'],['in Kairo','jetzt in Bern','nett'],1]];
const SB=[['ich',0],['du',1],['Ali',2],['meine Mutter',2],['mein Bruder',2],['die Lehrerin',2],['Ahmed und ich',3],['wir',3],['ihr',4],['Hany und du',4],['die Schüler',5],['Amir und Ahmed',5],['meine Kinder',5],['meine Familie',2]];
const naive=(inf,p)=>{if(inf==='sein'||inf==='haben')return null;const s=inf.slice(0,-2),sib=/[sßz]$/.test(s),ex=/[td]$/.test(s)?'e':'';
 return [s+'e',s+(sib?'t':ex+'st'),s+ex+'t',inf,s+ex+'t',inf][p];};
const gConj=irr=>n=>{const pool=VF.filter(v=>v[3]===(irr?1:0)),v=pick(pool),sb=pick(SB.filter(s=>irr?s[1]!==0&&s[1]!==3&&s[1]!==5||Math.random()<.2:true)),p=sb[1];
 const ans=v[1][p],rest=pick(v[2]);
 let ws=uniq(v[1].filter(x=>x!==ans)).map(w=>{const who=v[1].map((x,i)=>x===w?GN[i]:null).filter(Boolean).join(' / ');return [w,'<b>'+w+'</b> is the form for <b>'+who+'</b>, but the subject here is <b>'+GN[p]+'</b>.'];});
 const nv=naive(v[0],p);if(nv&&nv!==ans&&!ws.find(w=>w[0]===nv))ws.unshift([nv,'<b>'+v[0]+'</b> is irregular: the vowel changes in <b>du</b> and <b>er / sie / es</b>.']);
 const q=U1(sb[0])+' ____ '+rest+'.  <i>('+v[0]+')</i>';
 return mk('Fill the gap with the correct form:<br><b>'+q+'</b>',ans,ws,['Which person is “'+sb[0]+'”? '+GN[p]+'.','Regular endings: ich -e · du -st · er -t · wir -en · ihr -t · sie -en.',irr?'Irregular verb: look at the vowel in du / er.':'Add the ending to the stem: '+v[0].slice(0,-2)+'-','The answer is: '+ans],n);};
const FA=[['Meine Familie ____ gern Pizza. <i>(essen)</i>','isst',['essen','esst','esse'],['“Meine Familie” = ONE thing = sie (Sing.) → er/sie/es form.','essen: du isst · er isst.']],
 ['Wir ____ in Kairo. <i>(sein)</i>','sind',['seid','ist','bin'],['wir → sie/Sie/wir share one form.','sein: bin · bist · ist · sind · seid · sind.']],
 ['Meine Kinder, ____ ihr Hunger? <i>(haben)</i>','habt',['haben','hat','hast'],['ihr form of haben.','haben: habe · hast · hat · haben · habt · haben.']],
 ['Omnia ____ mir bei den Hausaufgaben. <i>(helfen)</i>','hilft',['helft','helfen','hilfst'],['er/sie/es → vowel change e→i.','helfen: helfe · hilfst · hilft.']],
 ['Mein Kind ____ um 22 Uhr. <i>(schlafen)</i>','schläft',['schlaft','schlafen','schlafe'],['a→ä in du / er-sie-es.','schlafen: schläfst · schläft.']],
 ['Wann ____ das Fußballspiel ____? <i>(anfangen)</i>','fängt … an',['fangt … an','fangen … an','anfängt'],['a→ä in er/sie/es.','Separable verb: the prefix goes to the END: fängt … an.']],
 ['Hany ____ das Fahrrad mit. <i>(nehmen)</i>','nimmt',['nehmt','nehmen','nehmt'],['nehmen is very irregular: nimmst · nimmt.','er → nimmt.']],
 ['Ahmed und Mai ____ gern. <i>(lesen)</i>','lesen',['liest','lest','lese'],['Ahmed und Mai = sie (Pl.) → the infinitive form.','Plural “sie” = -en.']]];
const factA=factQ(FA);
const GRP=[ ['a → ä in du/er',['fahren','schlafen','laufen','tragen','waschen','gefallen']],
 ['e → i in du/er',['sprechen','essen','treffen','geben','helfen','vergessen']],
 ['-est / -et (stem ends in t/d)',['arbeiten','bilden','kosten','finden','warten']],
 ['only -t after s/ß/z',['heißen','reisen','tanzen','sitzen']],
 ['e → ie in du/er',['lesen','sehen']]];
const gOddVerb=n=>{const big=GRP.filter(g=>g[1].length>=3),g=pick(big),others=GRP.filter(x=>x!==g),og=pick(others),odd=pick(og[1]);
 const three=shuffle(g[1]).slice(0,3);
 const ws=three.map(t=>[t,'<b>'+t+'</b> belongs to the group “'+g[0]+'”, like the others.']);
 return mk('Three verbs change in the SAME way. Which one is the odd one out?<br><b>'+shuffle(three.concat([odd])).join(' – ')+'</b>',odd,ws,
  ['Think about the du-form of each verb.','Groups: a→ä (fahren) · e→i (sprechen) · e→ie (lesen) · -est (arbeiten) · -t (heißen).','The group is “'+g[0]+'”. The odd one is not in it.'],n);};
const gPronVerb=n=>{const PRP=['der Lehrer','Frau Sabine','Olga','Amir und Ahmed','Florian und ich','Dina und du'],f=pick(PRN.filter(p=>PRP.includes(p[0]))),v=pick(VF.filter(x=>['sein','haben','kommen','wohnen'].includes(x[0])));
 const idx={'er':2,'es':2,'sie (Sing.)':2,'sie (Pl.)':5,'wir':3,'ihr':4,'du':1,'Sie':5}[f[1]];const ans=v[1][idx];
 const sent=U1(f[0])+' '+(v[0]==='sein'?'____ in Kairo':v[0]==='haben'?'____ Hunger':v[0]==='kommen'?'____ aus Italien':'____ in Berlin')+'. <i>('+v[0]+')</i>';
 const ws=uniq(v[1].filter(x=>x!==ans)).map(w=>[w,'That is the form for '+v[1].map((x,i)=>x===w?GN[i]:null).filter(Boolean).join(' / ')+'.']);
 return mk('Step 1: find the pronoun for the subject. Step 2: conjugate.<br><b>'+sent+'</b>',ans,ws,['Replace the subject with a pronoun: '+f[1]+'.',f[2],'Now take the '+f[1]+'-form of '+v[0]+'.'],n);};
const gIrregTrap=n=>{const v=pick(VF.filter(x=>x[3]===1&&!['sein','haben'].includes(x[0]))),p=pick([1,2]),ans=v[1][p],nv=naive(v[0],p);
 return mk('Which is the correct <b>'+GN[p].split(' ')[0]+'</b>-form of <b>'+v[0]+'</b>?',ans,
  [[nv,'That is the regular pattern. <b>'+v[0]+'</b> changes its vowel in du and er/sie/es.'],[v[1][0],'That is the ich-form.'],[v[1][3],'That is the wir / sie form.']],
  ['Does '+v[0]+' change its vowel?','du + er/sie/es are the “changing” persons.','Answer: '+ans],n);};
const A={E:[gPron,gConj(false),factA],H:[gConj(true),gPron,gPronVerb],X:[gOddVerb,gIrregTrap,gPronVerb,factA]};

// ===================== SECTION B: Länder, Nationalitäten, Fragen =====================
// [Land (with article), aus-phrase, male, female, language]
const CT=[['Ägypten','aus Ägypten','Ägypter','Ägypterin','Arabisch'],['England','aus England','Engländer','Engländerin','Englisch'],['Amerika','aus Amerika','Amerikaner','Amerikanerin','Englisch'],
 ['Italien','aus Italien','Italiener','Italienerin','Italienisch'],['Brasilien','aus Brasilien','Brasilianer','Brasilianerin','Portugiesisch'],['Marokko','aus Marokko','Marokkaner','Marokkanerin','Arabisch'],
 ['Spanien','aus Spanien','Spanier','Spanierin','Spanisch'],['Russland','aus Russland','Russe','Russin','Russisch'],['die Türkei','aus der Türkei','Türke','Türkin','Türkisch'],
 ['die Schweiz','aus der Schweiz','Schweizer','Schweizerin','Deutsch'],['Deutschland','aus Deutschland','Deutscher','Deutsche','Deutsch'],['Österreich','aus Österreich','Österreicher','Österreicherin','Deutsch'],
 ['Griechenland','aus Griechenland','Grieche','Griechin','Griechisch'],['Australien','aus Australien','Australier','Australierin','Englisch'],['Bulgarien','aus Bulgarien','Bulgare','Bulgarin','Bulgarisch'],
 ['China','aus China','Chinese','Chinesin','Chinesisch'],['Frankreich','aus Frankreich','Franzose','Französin','Französisch']];
const MN=['Pedro','Klaus','Tarek','Andro','Jürgen','Zidan','Arno','Alexander'],FN=['Petra','Nada','Farah','Rawan','Steffi','Anna','Aya','Sabine'];
const gNat=n=>{const c=pick(CT),fem=Math.random()<.5,nm=pick(fem?FN:MN),ans=fem?c[3]:c[2],other=fem?c[2]:c[3];
 const ws=[[other,'Wrong gender: '+nm+' is '+(fem?'a girl, so the word ends in <b>-in</b> (or -e).':'a boy, so use the masculine word.')],
  [c[0].replace(/^die /,''),'That is the <b>country</b>, not the person. The question asks for the nationality.'],[c[4],'That is the <b>language</b>, not the nationality.']];
 return mk(nm+' kommt '+c[1]+'. '+(fem?'Sie':'Er')+' ist ____.',ans,ws,['The word is the person’s nationality.',fem?'Women: usually add -in (Ägypter → Ägypterin). Deutscher → Deutsche!':'Men: Ägypter, Italiener … but Russe, Türke, Grieche end in -e.','Answer: '+ans],n);};
const gLang=n=>{const c=pick(CT),fem=Math.random()<.5,nm=pick(fem?FN:MN),other=pick(CT.filter(x=>x[4]!==c[4]));
 return mk(nm+' ist '+(fem?c[3]:c[2])+'. '+(fem?'Sie':'Er')+' spricht ____.',c[4],
  [[fem?c[3]:c[2],'That is the nationality. What does '+(fem?'she':'he')+' speak?'],[c[0].replace(/^die /,''),'That is a country. What does '+(fem?'she':'he')+' speak?'],[other[4],'That is the language of '+other[0].replace(/^die /,'')+'.']],
  ['The language ends with -isch (Arabisch, Italienisch …); Deutsch and Englisch are exceptions.','sprechen: ich spreche · du sprichst · er spricht.','Answer: '+c[4]],n);};
const WM={'Wohin':'a direction (to where)','Woher':'where from (origin)','Wo':'a place','Wann':'a time','Warum':'a reason','Wie alt':'an age','Wie viele':'a number (count)','Wie viel':'an amount / price','Wie oft':'how often','Wer':'a person','Was':'a thing','Wie':'how / opinion / name'};
const WQ=[['____ fliegst du? – Nach Köln.','Wohin'],['____ kommt Ali nicht? – Denn er hat Kopfschmerzen.','Warum'],['____ bist du? – 8 Jahre alt.','Wie alt'],['____ Hefte hast du? – 3.','Wie viele'],
 ['____ findest du Mathe? – Blöd.','Wie'],['____ ist dein Lieblingsfach? – Arabisch.','Was'],['____ gehst du ins Theater? – Selten.','Wie oft'],['____ macht die Hausaufgabe? – Martin und Ali.','Wer'],
 ['____ ist dein Name? – Peter.','Wie'],['____ ist dein Heft? – Hier.','Wo'],['____ kommst du? – Aus Ägypten.','Woher'],['____ kommst du? – Um 7 Uhr.','Wann'],['____ Geld hast du? – 100 Euro.','Wie viel']];
const gW=n=>{const q=pick(WQ),ws=Object.keys(WM).filter(w=>w!==q[1]).map(w=>[w,'<b>'+w+'</b> asks for '+WM[w]+'. Look at the answer: it gives '+WM[q[1]]+'.']);
 return mk('Which question word fits?<br><b>'+q[0]+'</b>',q[1],ws,['Look at the ANSWER after the dash: what kind of information is it?','It gives '+WM[q[1]]+'.','Answer: '+q[1]],n);};
// Alltagssituationen: [topic (German), English, example question]
const SIT=[['dem Namen','the name','Wie heißt du?'],['dem Alter','the age','Wie alt bist du?'],['dem Hobby','the hobby','Was ist dein Hobby?'],['dem Wohnort','where someone lives','Wo wohnst du?'],
 ['der Herkunft','where someone comes from','Woher kommst du?'],['der Person','who somebody is','Wer ist das?'],['dem Befinden','how someone feels','Wie geht’s?'],['dem Beginn','the start time','Wann beginnt der Film?'],
 ['der Farbe','the colour','Welche Farbe hat der Himmel?'],['dem Grund','the reason','Warum lernst du Deutsch?'],['der Uhrzeit','the time','Wie spät ist es?'],['der Meinung','the opinion','Wie findest du den Mantel?'],
 ['der Dauer','how long it lasts','Wie lange dauert die Serie?'],['dem Preis','the price','Was kostet das?'],['dem Geburtsort','the birthplace','Wo bist du geboren?'],['dem Geburtsdatum','the date of birth','Wann bist du geboren?'],
 ['dem Arbeitsort','where someone works','Wo arbeitest du?'],['dem Beruf','the job','Was bist du von Beruf?'],['dem Traumberuf','the dream job','Was möchtest du werden?'],['dem Studium','what someone studies','Was studierst du?'],
 ['der Lage','where a place is','Wo liegt München?'],['dem Wetter','the weather','Wie ist das Wetter heute?'],['den Temperaturen','the temperature','Wie viel Grad sind es heute?'],['der Anzahl','the number','Wie viele Geschwister hat Ali?']];
const gSit=n=>{const s=pick(SIT),ws=shuffle(SIT.filter(x=>x!==s)).map(x=>[x[2],'That question asks about <b>'+x[0]+'</b> ('+x[1]+').']);
 return mk('You ask about <b>'+s[0]+'</b> ('+s[1]+'). Which question do you ask?',s[2],ws,['Translate the topic: '+s[1]+'.','Think of the W-word you need.','Answer: '+s[2]],n);};
const gSitRev=n=>{const s=pick(SIT),ws=shuffle(SIT.filter(x=>x!==s)).map(x=>[x[0]+' ('+x[1]+')','That topic goes with: '+x[2]]);
 return mk('<b>“'+s[2]+'”</b> – What are you asking about?',s[0]+' ('+s[1]+')',ws,['Which W-word starts the question?','Think about what kind of answer you expect.','Answer: '+s[0]],n);};
const FB=[['Du fragst Frau Sara nach dem Alter. Was sagst du?','Wie alt sind Sie?',['Wie alt bist du?','Wie alt sind sie?','Wie alt seid ihr?'],['Frau Sara = polite “you” → <b>Sie</b> with a capital S.','Verb: Sie sind.']],
 ['Du fragst deine Freunde nach dem Grund. Was sagst du?','Warum kommt ihr nicht?',['Warum kommst du nicht?','Warum kommt er nicht?','Wir haben keine Zeit.'],['Several friends → <b>ihr</b>.','ihr kommt.']],
 ['Du fragst nach dem Familienstand. Was sagst du?','Bist du verheiratet?',['Hast du ein Telefon?','Wie alt ist dein Kind?','Wie geht’s Ihnen?'],['Familienstand = married / single.','verheiratet = married.']],
 ['Du fragst nach dem Befinden. Was sagst du?','Wie geht’s Ihnen?',['350 Euro.','Wie ist die Bluse?','Das ist prima.'],['Befinden = how someone feels.','Wie geht’s?']],
 ['Dein Freund ist krank. Was sagst du?','Gute Besserung!',['Guten Tag.','Das ist prima.','Das ist schlecht.'],['Gute Besserung = get well soon.','Use it when someone is ill.']],
 ['Du fragst nach der Zeitdauer des Films. Was sagst du?','Wie lange dauert der Film?',['3 Uhren.','45 Minuten.','Wann beginnt der Film?'],['Dauer = duration.','Wie lange …?']],
 ['Du fragst nach dem Lieblingssänger. Was sagst du?','Wen hörst du gern?',['Ich höre gern Amr Diab.','Kannst du singen?','Wie alt ist er?'],['You are ASKING, so a question.','Wen = whom.']],
 ['Ich habe einen Onkel und eine Tante. Man fragt nach …','den Verwandten',['den Geschwistern','den Großeltern','den Eltern'],['Onkel and Tante are relatives.','Verwandte = relatives.']]];
const factB=factQ(FB);
const gOddNat=n=>{const kinds={male:CT.map(c=>c[2]),fem:CT.map(c=>c[3]),land:CT.map(c=>c[0].replace(/^die /,'')),lang:uniq(CT.map(c=>c[4]))},
 kn={male:'masculine nationalities',fem:'feminine nationalities',land:'countries',lang:'languages'},ks=Object.keys(kinds),k=pick(ks),ko=pick(ks.filter(x=>x!==k));
 const three=shuffle(kinds[k]).slice(0,3),odd=pick(kinds[ko]);
 return mk('Which word does NOT fit?<br><b>'+shuffle(three.concat([odd])).join(' – ')+'</b>',odd,three.map(t=>[t,'<b>'+t+'</b> belongs to the group “'+kn[k]+'”.']),
  ['Sort the words: countries, nationalities (m / f), languages.','Three words are '+kn[k]+'.','The odd one is from the group: '+kn[ko]+'.'],n);};
const gSieDu=n=>{const g=pick([['Sara','Frau Sara','Wie alt sind Sie?','Wie alt bist du?'],['Herr Peter','Herr Peter','Woher kommen Sie?','Woher kommst du?'],['Frau Ute','Frau Ute','Was trinken Sie?','Was trinkst du?']]);
 return mk('You ask <b>'+g[1]+'</b> (formal: Herr / Frau). Which question is right?',g[2],[[g[3],'du is for friends and children. For Herr/Frau use <b>Sie</b>.'],[g[2].replace('Sie','sie'),'Polite “Sie” is written with a capital S.'],[g[3].replace('du','ihr').replace('bist','seid').replace('kommst','kommt').replace('trinkst','trinkt'),'ihr = several friends.']],
  ['Herr / Frau → formal.','Formal = <b>Sie</b> + plural verb form.','Answer: '+g[2]],n);};
const B={E:[gNat,gW,gSit],H:[gNat,gLang,gSitRev,gW],X:[gOddNat,factB,gSieDu,gSitRev]};

// ===================== SECTION C: Modalverben + Steigerung =====================
const MD={möchten:['möchte','möchtest','möchte','möchten','möchtet','möchten'],können:['kann','kannst','kann','können','könnt','können'],müssen:['muss','musst','muss','müssen','müsst','müssen'],
 mögen:['mag','magst','mag','mögen','mögt','mögen'],wollen:['will','willst','will','wollen','wollt','wollen'],sollen:['soll','sollst','soll','sollen','sollt','sollen'],dürfen:['darf','darfst','darf','dürfen','dürft','dürfen']};
const MM={möchten:'would like to (wish)',können:'can / is able to (ability)',müssen:'must (necessity)',mögen:'like (a thing)',wollen:'want / plan to',sollen:'should (somebody told you)',dürfen:'may / is allowed to (permission)'};
const MS=[['Du ____ hier nicht fotografieren. Das ist verboten.','dürfen',1],['Es ist schon spät. Wir ____ sofort gehen.','müssen',3],['Ich habe morgen eine Prüfung. Ich ____ heute lernen.','müssen',0],
 ['Mama, ____ ich jetzt spielen? – Ja, natürlich.','dürfen',0],['Der Arzt sagt, Omar ____ drei Tage im Bett bleiben.','sollen',2],['Mama hat gesagt, ich ____ meinem Bruder helfen.','sollen',0],
 ['Leider habe ich kein Auto. Ich ____ den Zug nehmen.','müssen',0],['Nancy ____ sehr gut Klavier spielen.','können',2],['Nada ____ im Sommer nach Berlin fliegen. Ihr Onkel lebt dort.','wollen',2],
 ['Man ____ hier parken. Das ist erlaubt.','dürfen',2],['Was ____ Sie trinken, Frau Rawan? – Apfelsaft.','möchten',3],['Heute habe ich frei. Ich ____ lange schlafen.','können',0],
 ['Meine Mutter ist krank. Ich ____ ihr helfen.','müssen',0],['Mein Vater ____ nach Hamburg fahren.','wollen',2]];
const CF={müssen:['sollen'],sollen:['müssen'],wollen:['möchten'],möchten:['wollen'],dürfen:['können'],können:['dürfen']};
const gSense=n=>{const s=pick(MS),ans=MD[s[1]][s[2]],ws=Object.keys(MD).filter(m=>m!==s[1]&&m!=='mögen'&&!CF[s[1]].includes(m)&&MD[m][s[2]]!==ans).map(m=>[MD[m][s[2]],'<b>'+MD[m][s[2]]+'</b> ('+m+') means “'+MM[m]+'”. That does not match the situation.']);
 return mk('Which modal verb fits the meaning?<br><b>'+s[0]+'</b>',ans,ws,['Read the situation: ability, permission, duty, wish, advice?','The modal must also match the subject: '+GN[s[2]]+'.','Answer: '+ans+' ('+s[1]+')'],n);};
const INF=[['gehen','in den Klub'],['fahren','nach Berlin'],['helfen','meinem Bruder'],['lernen','heute Deutsch'],['spielen','Tennis'],['kommen','morgen'],['trinken','Wasser'],['schreiben','die Hausaufgaben']];
const gInf=n=>{const f=pick(INF),sb=pick(['Ali','Ich','Wir','Meine Mutter']),m=pick(['kann','muss','will','soll','darf']),
 st=f[0].slice(0,-2),ws=[[st+'e','After a modal the second verb stays in the <b>infinitive</b> (-en). It is not conjugated.'],[st+'t','The modal is the conjugated verb. The second verb stays in the infinitive.'],[st+'st','That is the du-form. After a modal the second verb stays in the infinitive.']];
 const mf=sb==='Wir'?{kann:'können',muss:'müssen',will:'wollen',soll:'sollen',darf:'dürfen'}[m]:m;
 return mk('Which form of the second verb?<br><b>'+sb+' '+mf+' '+f[1]+' ____.</b>',f[0],ws,['Modal verb + … + infinitive at the END.','The infinitive ends in -en.','Answer: '+f[0]],n);};
const gSep=n=>{const v=pick([['aufräumen','das Zimmer',['räumt auf','räumen auf','aufräumt']],['einkaufen','Obst',['kauft ein','kaufen ein','einkauft']],['aufmachen','die Tür',['macht auf','machen auf','aufmacht']],['fernsehen','jetzt',['sieht fern','sehen fern','fernsieht']]]);
 return mk('Kannst du '+v[1]+' ____?',v[0],v[2].map(w=>[w,'After a modal the separable verb stays together in the infinitive.']),['Modal verb → infinitive at the end.','The prefix is NOT separated in the infinitive.','Answer: '+v[0]],n);};
const factM=factQ([['Du darfst hier fotografieren. Das ist ____.','erlaubt',['verboten','muss','nicht'],['dürfen = allowed.','erlaubt = allowed, verboten = forbidden.']],
 ['Man darf hier nicht rauchen. Rauchen ist ____.','verboten',['erlaubt','Muss','möglich'],['nicht dürfen = forbidden.','verboten = forbidden.']],
 ['____ man hier rauchen? – Rauchen ist verboten.','Darf',['Möchte','Kann','Soll'],['Asking for permission → dürfen.','Darf man …?']],
 ['Ahmed ____ Deutsch. (he likes it)','mag',['mögt','dürft','mögen'],['mögen: ich mag · du magst · er mag.','No second verb here: mögen = like.']],
 ['Mein Vater ____ nach Hamburg fahren.','will',['möchtet','könnt','wollen'],['Vater = er-form.','er will.']],
 ['Wir ____ heute lieber zu Hause bleiben.','möchten',['kann','müsst','möchte'],['wir → -en form.','wir möchten.']],
 ['____ ihr ein Handy kaufen? – Ja.','Wollt',['Will','Wollen','Möchte'],['ihr → -t form.','ihr wollt.']]]);
const gModalForm=n=>{const m=pick(Object.keys(MD).filter(x=>x!=='mögen')),sb=pick(SB.filter(s=>true)),p=sb[1],ans=MD[m][p],f=pick(INF);
 const ws=uniq(MD[m].filter(x=>x!==ans)).map(w=>[w,'<b>'+w+'</b> is the form for '+MD[m].map((x,i)=>x===w?GN[i]:null).filter(Boolean).join(' / ')+'.']);
 return mk('Fill the gap:<br><b>'+U1(sb[0])+' ____ '+f[1]+' '+f[0]+'.</b> <i>('+m+')</i>',ans,ws,['Which person is “'+sb[0]+'”? '+GN[p]+'.','ich and er/sie/es have the SAME form (kann, muss, darf …).','Answer: '+ans],n);};
// Steigerung: [positive, komparativ, superlativ, rule]
const AD=[['klein','kleiner','kleinsten',''],['schnell','schneller','schnellsten',''],['alt','älter','ältesten','a→ä, and -t → -esten'],['lang','länger','längsten','a→ä'],['stark','stärker','stärksten','a→ä'],
 ['warm','wärmer','wärmsten','a→ä'],['schwach','schwächer','schwächsten','a→ä'],['arm','ärmer','ärmsten','a→ä'],['jung','jünger','jüngsten','u→ü'],['klug','klüger','klügsten','u→ü'],
 ['dumm','dümmer','dümmsten','u→ü'],['kurz','kürzer','kürzesten','u→ü, and -z → -esten'],['kalt','kälter','kältesten','a→ä, and -t → -esten'],['frisch','frischer','frischesten','-sch → -esten'],
 ['teuer','teurer','teuersten','teuer loses an e'],['dunkel','dunkler','dunkelsten','dunkel loses an e'],['schön','schöner','schönsten',''],['langsam','langsamer','langsamsten',''],
 ['gern','lieber','liebsten','irregular'],['gut','besser','besten','irregular'],['viel','mehr','meisten','irregular'],['hoch','höher','höchsten','irregular'],['nah','näher','nächsten','irregular'],['groß','größer','größten','irregular: -ten']];
const CP=[['Der Elefant','die Maus','groß','Von allen Tieren ist der Elefant am ____.'],['Der Gepard','das Pferd','schnell','Von allen Tieren ist der Gepard am ____.'],['Der Puma','das Pferd','schnell','In diesem Rennen ist der Puma am ____.'],['Die Schildkröte','der Tiger','langsam','Von allen Tieren ist die Schildkröte am ____.'],
 ['Das Flugzeug','das Auto','schnell','Von allen Fahrzeugen ist das Flugzeug am ____.'],['Der Mantel','der Pulli','teuer','Von allen Kleidern ist der Mantel am ____.'],['Mona','Noha','alt','In der Klasse ist Mona am ____.'],
 ['Der Bleistift','das Lineal','kurz','Von allen Stiften ist der Bleistift am ____.'],['Omar','Osama','klein','In der Familie ist Omar am ____.'],['Samar','Basma','jung','In der Klasse ist Samar am ____.'],
 ['Ahmed','Amr','klug','In der Gruppe ist Ahmed am ____.'],['Der Löwe','die Katze','stark','Von allen Tieren ist der Löwe am ____.'],
 ['Das Hemd','das T-Shirt','teuer','Von allen Kleidern ist das Hemd am ____.']];
const lw=s=>s.charAt(0).toLowerCase()+s.slice(1),lc=s=>/^(Der|Die|Das)\b/.test(s)?lw(s):s;
const ADJ=a=>AD.find(x=>x[0]===a);
const gStufe=n=>{const c=pick(CP),a=ADJ(c[2]),m=pick(['pos','comp','sup']);let q,ans,ws,h;
 if(m==='pos'){q=c[0]+' ist so ____ wie '+lc(c[1])+'.';ans=a[0];ws=[[a[1],'<b>so … wie</b> needs the base form (positive), not the -er form.'],[a[2],'<b>so … wie</b> needs the base form, not the superlative.'],['mehr '+a[0],'There is no “mehr” in German comparison. Use so + base form + wie.']];h='so … wie → the BASE form (Positiv).';}
 else if(m==='comp'){q=c[0]+' ist ____ als '+lc(c[1])+'.';ans=a[1];ws=[[a[0],'<b>als</b> needs the comparative (-er).'],[a[2],'-sten needs <b>am</b>. With <b>als</b> use the -er form.'],[a[0]+'er'!==a[1]?a[0]+'er':a[0]+'est','Check the spelling: '+(a[3]||'-er')+'.']];h='… als → comparative (add -er).';}
 else{q=c[3];ans=a[2];ws=[[a[0],'After <b>am</b> you need the -sten form.'],[a[1],'<b>am</b> + comparative is wrong. Use -sten.'],[a[0]+'sten','Check the rule: '+(a[3]||'-sten')+'.']];h='am ____ → superlative (-sten / -esten).';}
 ws=ws.filter(w=>w[0]!==ans);
 return mk('Which form fits?<br><b>'+q+'</b>',ans,ws,['Look for the signal word: so … wie / als / am.',h,'Answer: '+ans],n);};
const gForm=sup=>n=>{const a=pick(AD.filter(x=>sup?!['nah','gern','gut','viel','hoch','groß'].includes(x[0])||Math.random()<.5:true)),i=sup?2:1,ans=sup?'am '+a[2]:a[1];
 const naiveC=a[0]+'er',naiveS='am '+a[0]+'sten';const ws=[];
 if(sup){ws.push([naiveS,'Check: '+(a[3]||'the rule')+'.'],['am '+a[1],'am + comparative is wrong.'],['am '+a[0],'You must add -sten / -esten.']);ws.push([!a[3].startsWith('irregular')?'am '+(/esten$/.test(a[2])?a[2].replace(/esten$/,'sten'):a[2].replace(/sten$/,'esten')):'am '+a[0]+'sten','Check the ending rule: '+(a[3]||'-sten')+'.']);}
 else{ws.push([naiveC,'Check the vowel / the rule: '+(a[3]||'-er')+'.'],[a[0]+'sten','That looks like a superlative.'],['mehr '+a[0],'German adds -er; no “mehr”.']);ws.push([a[2],'That is the superlative.']);}
 const filtered=ws.filter(w=>w[0]!==ans);
 return mk('The '+(sup?'<b>superlative</b> (am …)':'<b>comparative</b> (… -er)')+' of <b>'+a[0]+'</b> is:',ans,filtered,['Rule: '+(a[3]||'regular: add -er / -sten'),'Many one-syllable adjectives with a, o, u take an Umlaut (alt → älter).','Answer: '+ans],n);};
const gOddAdj=n=>{const K={pos:['klein','schnell','alt','schön','langsam','teuer'],comp:['kleiner','schneller','älter','schöner','besser','mehr'],sup:['am kleinsten','am schnellsten','am ältesten','am besten','am liebsten','am höchsten']},
 nm={pos:'base forms (Positiv)',comp:'comparatives (Komparativ)',sup:'superlatives (Superlativ)'},ks=Object.keys(K),k=pick(ks),ko=pick(ks.filter(x=>x!==k)),three=shuffle(K[k]).slice(0,3),odd=pick(K[ko]);
 return mk('Which one does NOT fit?<br><b>'+shuffle(three.concat([odd])).join(' – ')+'</b>',odd,three.map(t=>[t,'<b>'+t+'</b> is one of the '+nm[k]+'.']),['Positiv / Komparativ (-er) / Superlativ (am … -sten).','Three words are '+nm[k]+'.','The odd one is a different step: '+nm[ko]+'.'],n);};
const factS=factQ([['Was trinkst du am ____? – Kaffee.','liebsten',['lieber','gern','liebst'],['gern → lieber → am liebsten.','Superlative after am.']],
 ['Das Hemd kostet ____ als das T-Shirt.','mehr',['viel','meisten','meist'],['viel → mehr → am meisten.','als → comparative: mehr.']],
 ['Mein Haus ist ____ als Alis Haus.','höher',['hoch','höchsten','hohen'],['hoch → höher → am höchsten.','als → comparative.']],
 ['Es ist heute kälter ____ gestern.','als',['wie','am','so'],['Comparative + als.','kälter ist already the comparative.']],
 ['Ola ist so groß ____ Sara.','wie',['als','am','mehr'],['so … wie.','Equal → wie.']],
 ['Abu Treika ist am ____.','besten',['besser','gut','beste'],['gut → besser → am besten.','am + superlative.']],
 ['____ ist am schnellsten? – Das Flugzeug.','Was',['Wer','Wie','Wo'],['A thing (not a person) → Was.','Wer is for people.']],
 ['Messi spielt so ____ wie Ronaldo.','gut',['besser','am besten','mehr'],['so … wie → base form.','gut']]]);
const C={E:[gSense,gStufe,gForm(false),gInf],H:[gModalForm,gStufe,gForm(true),gSep],X:[gOddAdj,gSense,factM,factS,gStufe]};

// ---------- challenge pool [question, answer, [3 wrong]] (his real worksheet) ----------
const POOL=[
 ['Text: „Sandra hat am 15. März Geburtstag. Ihre Freundin Petra kommt früh. Ihr Freund Dirk spielt Gitarre.“ Dirk, Sandra und Petra sind ...','Freunde',['Verwandten','Geschwister','Lehrer']],
 ['Text: „Sandra bekommt viele Geschenke z.B. Bücher, Kassetten und Blumen.“ Welche Geschenke hat Sandra bekommen?','Kassetten, Bücher und Blumen',['Handy und Laptop','Nur Bücher','Torte und Eis']],
 ['Text: „Nach der Arbeit koche ich gern. Am Abend lese ich, surfe im Internet oder sehe fern.“ Karla sieht ... fern.','am Abend',['am Wochenende','am Nachmittag','am Morgen']],
 ['Text: „Mein Name ist Karla. Ich bin Ärztin von Beruf. Ich arbeite von Montag bis Freitag.“ Karla erzählt über ...','ihren Alltag',['ihre Familie','die Ferien','ihre Schule']],
 ['Text: „Samstagabends treffe ich mich meistens mit Freunden. Wir gehen ins Kino.“ Wohin geht Karla mit ihren Freunden?','Sie geht ins Kino.',['Sie geht ins Schwimmbad.','Sie geht in den Park.','Sie geht ins Restaurant.']],
 ['Text: „Ich esse nicht gern im Restaurant. Ich koche gern in meiner neuen Küche.“ Karla isst meistens ...','zu Hause',['im Restaurant','auf der Straße','im Park']],
 ['Isra ist genauso ____ wie Jan.','klein',['kleiner','kleinsten','am klein']],
 ['Die Schildkröte ist ____ als der Tiger.','langsamer',['langsam','am langsamsten','so langsam']],
 ['Der Gepard ist am ____.','schnellsten',['schneller','frischesten','schnell']],
 ['Ahmad ____ 50 Kilo.','wiegt',['schießt','fängt','macht']],
 ['Meine Jacke kostet ____ als deine Hose.','mehr',['teurer','größer','am meisten']],
 ['Herr Samy sagt, ich soll die Hausaufgaben ____.','schreiben',['macht','schreibt','schreibe']],
 ['Wir ____ heute lieber zu Hause bleiben.','möchten',['kann','müsst','möchtet']],
 ['Kannst du jetzt das Zimmer ____?','aufräumen',['räumt auf','räumen auf','aufräumt']]];

// ---------- LESSON ----------
const LESSON={ui:'en',child:'Ahmed',key:'ahmed_de_nov_g8_v1',
 title:'🇩🇪 Ahmed\'s November Revision',
 css:'body{background:linear-gradient(180deg,#e2e8f0,#f1f5f9)}header{background:linear-gradient(135deg,#0f172a,#7f1d1d 62%,#b45309);box-shadow:0 6px 0 #1e1b4b}nav button{color:#7f1d1d;box-shadow:0 3px 0 #fca5a5}h2{color:#7f1d1d}h3{color:#b45309}.bubble{background:#fef2f2;border-color:#fca5a5}.bubble:before{border-right-color:#fca5a5!important}.qbox{background:#fef2f2}',
 mX:'Open all 5 branches of the mind map',
 tabs:['🧠 Learn','🔤 Pronouns & verbs','🌍 Länder & Fragen','🛠️ Modal & Steigerung'],
 secs:[{h:'🔤 Pronouns and verb forms',short:'Pronouns & verbs',intro:'Replace nouns with <b>pronouns</b> (er, es, sie, wir, ihr, Sie) and use the right <b>verb ending</b>. Watch the irregular verbs: <i>fährst, isst, liest, nimmt</i>.'},
       {h:'🌍 Länder, Nationalitäten and Fragen',short:'Länder & Fragen',intro:'Country → nationality (m / f) → language. Pick the right <b>W-word</b> by looking at the answer, and use <b>Sie</b> for Herr / Frau.'},
       {h:'🛠️ Modalverben and Steigerung',short:'Modal & Steigerung',intro:'Modal verb 2nd, <b>infinitive at the end</b>. Compare with <b>so … wie</b>, <b>-er … als</b>, <b>am … -sten</b>.'}],
 stk:[['🎯','First Hit'],['🔤','Pronoun Pro'],['🏃','Verb Machine'],['🌍','Country Expert'],['❓','Fragen Boss'],['🛠️','Modal Master'],['📈','Steigerung Star'],['🗺️','Map Explorer'],['🔥','On Fire'],['⚡','Lightning'],['👑','Nov Revision King'],['🏆','Legend']],
 learnHTML:`<style>
 .leaf{transition:all .25s}.leaf.now{background:#fef08a!important;box-shadow:0 0 0 3px #f59e0b;transform:scale(1.015)}
 .chain.now{box-shadow:0 0 0 4px #f59e0b;background:#fde68a}
 .mm{background:linear-gradient(180deg,#fff7ed,#fef2f2);border-radius:22px;padding:6px;border:3px solid #fecaca}
 .mm svg{width:100%;display:block;touch-action:manipulation}
 .mm g.nd{cursor:pointer}.mm g.nd rect{transition:all .2s}.mm g.nd:active rect{transform:scale(.96)}
 .mm path.fl{stroke-dasharray:7 7;animation:flow 1.4s linear infinite}@keyframes flow{to{stroke-dashoffset:-28}}
 .mm .ctr{animation:pulse 2.4s ease-in-out infinite;transform-origin:180px 185px}@keyframes pulse{50%{transform:scale(1.06)}}
 .mmbar{display:flex;gap:8px;align-items:center;justify-content:space-between;margin:8px 0}
 .mmbar button{border:3px solid #fca5a5;background:#fff;border-radius:14px;padding:6px 10px;font:inherit;font-weight:800;cursor:pointer;color:#7f1d1d}
 .mmbar button.on{background:#7f1d1d;color:#fff}
 .bp{border:4px solid #ddd;border-radius:20px;padding:10px;margin:6px 0;background:#fff}
 .bp h3{margin:0 0 6px}.leaf{display:flex;gap:8px;align-items:flex-start;background:#fafafa;border-radius:12px;padding:6px 8px;margin:5px 0;border-left:5px solid var(--bc)}
 .leaf .ic{font-size:24px;line-height:1.1}.leaf.hid span.tx{filter:blur(7px);cursor:pointer}.leaf.hid{cursor:pointer}
 .chain{display:flex;flex-wrap:wrap;gap:4px;align-items:center;justify-content:center;font-size:30px;background:#fffbeb;border:3px dashed #fcd34d;border-radius:16px;padding:6px;margin-top:8px}
 .chain i{font-style:normal;font-size:18px;color:#d97706}.chain small{display:block;font-size:11px;font-weight:700;color:#475569;text-align:center}
 .chain div{text-align:center}.tip{font-size:14px;margin-top:6px;color:#7c2d12;font-weight:700}
 </style>
 <h2>The November revision map 🧠</h2>
 <div class="bubble" style="margin:8px 0">This is everything in your <b>November revision</b>: Wiederholung + Lektion 22. The whole lesson is on <b>one map</b>: the big idea is in the middle and there are <b>5 branches</b>. <b>Tap a branch</b> to open its rules, a memory chain and a trick. ${playBtn('intro','🔊 Briefing')}</div>
 <div class="mm"><svg id="mmap" viewBox="0 0 360 360" role="img" aria-label="Mind map of German sentence structure"></svg></div>
 <div class="mmbar"><span id="mmCount" style="font-weight:800;color:#7f1d1d"></span><button id="recall">🧠 Recall mode: hide details</button></div>
 <div id="bp"></div>`,
 finite:6,
 banks:[A,B,C],pool:POOL};

// ---- mind map (Learn tab) ----
const BR=[
 {e:'🔤',t:'Pronouns & verbs',c:'#f59e0b',d:'#b45309',l:'#fef3c7',x:180,y:40,tip:'Find the pronoun first, then pick the verb ending.',
  chain:[['👤','noun'],['🔤','pronoun'],['🏃','verb form']],
  L:[['👤','<b>er</b> = der-words · <b>es</b> = das-words, cities, countries · <b>sie</b> = die-words / one woman · <b>sie (Pl.)</b> = more than one.'],
     ['💬','<b>du</b> = one friend (Peter,) · <b>ihr</b> = several friends · <b>Sie</b> = polite (Herr / Frau). “… und ich” = <b>wir</b>.'],
     ['✍️','<b>Endings:</b> ich -e · du -st · er/sie/es -t · wir -en · ihr -t · sie/Sie -en. Stem ends in t/d: arbeit<u>e</u>st, arbeit<u>e</u>t.'],
     ['🔀','<b>Vowel change (du + er/sie/es):</b> a→ä fahren, schlafen, laufen · e→i sprechen, essen, helfen, nehmen (nimmst!) · e→ie lesen, sehen.'],
     ['⭐','<b>Very irregular:</b> sein = bin · bist · ist · sind · seid · sind &nbsp; haben = habe · hast · hat · haben · habt · haben.'],
     ['⚠️','<b>Your trap:</b> <i>Meine Familie isst</i> (ONE thing = sie Sing.) and <i>Peter ist aus Italien</i> (not “kommst”).']]},
 {e:'🌍',t:'Länder & Sprachen',c:'#10b981',d:'#047857',l:'#d1fae5',x:302,y:128,tip:'Country → nationality (m / f) → language: three different words.',
  chain:[['🌍','Land'],['🧑','Nationalität'],['🗣️','Sprache']],
  L:[['🧑','<b>Men / women:</b> Ägypter → Ägypter<b>in</b>, Italiener → Italiener<b>in</b>. Special: <b>Deutscher → Deutsche</b>.'],
     ['✂️','<b>Men ending in -e:</b> Russe, Türke, Grieche, Bulgare, Chinese, Franzose → women: Russin, Türkin, Griechin, Bulgarin, Chinesin, Französin.'],
     ['🗣️','<b>Languages:</b> Arabisch · Englisch · Italienisch · Russisch · Türkisch · Französisch. In Deutschland, Österreich, der Schweiz: <b>Deutsch</b>.'],
     ['🧭','<b>Woher kommst du?</b> Ich komme <b>aus</b> Ägypten / <b>aus der</b> Türkei / <b>aus der</b> Schweiz. Ich bin Ägypter.'],
     ['🗺️','Cities: München liegt in <b>Deutschland</b> · Hamburg liegt in <b>Deutschland</b>.']]},
 {e:'❓',t:'Fragen',c:'#3b82f6',d:'#1d4ed8',l:'#dbeafe',x:262,y:290,tip:'Read the ANSWER: it tells you which W-word to use.',
  chain:[['❓','W-word'],['📍','answer type'],['✅','match']],
  L:[['🔎','<b>Wie</b> (opinion, name) · <b>Wie alt</b> · <b>Wie viele</b> (count) · <b>Wie viel</b> (amount, price) · <b>Wie oft</b> (frequency).'],
     ['📍','<b>Wo</b> (place) · <b>Woher</b> (origin) · <b>Wohin</b> (direction) · <b>Wann</b> (time) · <b>Warum</b> (reason) · <b>Wer</b> (person) · <b>Was</b> (thing).'],
     ['🧩','<b>Alltagssituationen:</b> Name → <i>Wie heißt du?</i> · Age → <i>Wie alt bist du?</i> · Origin → <i>Woher kommst du?</i> · Time → <i>Wie spät ist es?</i> · Duration → <i>Wie lange dauert …?</i>'],
     ['🙏','<b>Formal:</b> to Frau Sara say <i>Wie alt sind <u>Sie</u>?</i> To friends say <i>Warum kommt <u>ihr</u> nicht?</i>'],
     ['💊','Useful phrase: <b>Gute Besserung!</b> when somebody is ill.']]},
 {e:'🛠️',t:'Modalverben',c:'#8b5cf6',d:'#6d28d9',l:'#ede9fe',x:98,y:290,tip:'Modal verb in position 2, infinitive at the END.',
  chain:[['🔧','modal'],['🧺','middle'],['🏁','infinitive']],
  L:[['🔧','<b>möchte · kann · muss · mag · will · soll · darf</b> (ich = er/sie/es: no ending!).'],
     ['👤','<b>du:</b> möchtest · kannst · musst · magst · willst · sollst · darfst &nbsp; <b>ihr:</b> möchtet · könnt · müsst · mögt · wollt · sollt · dürft'],
     ['🎯','<b>Meanings:</b> können = ability · müssen = duty · wollen = plan · möchten = polite wish · sollen = somebody told me · mögen = like · dürfen = permission.'],
     ['🚫','<b>dürfen:</b> <i>Du darfst hier fotografieren</i> = erlaubt. <i>Du darfst hier nicht rauchen</i> = verboten.'],
     ['🖼️','<b>Frame:</b> <i>Ali kann heute in den Klub <u>gehen</u>.</i> Second verb = infinitive, never conjugated. Separable: <i>Wir müssen die Wohnung <u>aufräumen</u>.</i>']]},
 {e:'📈',t:'Steigerung',c:'#ec4899',d:'#be185d',l:'#fce7f3',x:58,y:128,tip:'Signal word: so…wie · …als · am…',
  chain:[['🟰','so … wie'],['➕','-er … als'],['🏆','am -sten']],
  L:[['🟰','<b>Positiv:</b> so + adjective + <b>wie</b> → <i>Omar ist so alt wie Farida.</i>'],
     ['➕','<b>Komparativ:</b> adjective + <b>-er</b> + <b>als</b> → <i>Der Zug ist schneller als das Fahrrad.</i>'],
     ['🏆','<b>Superlativ:</b> <b>am</b> + adjective + <b>-sten</b> → <i>Das Flugzeug ist am schnellsten.</i> After t / z / sch / x: <b>-esten</b> (am kältesten, am kürzesten, am frischesten).'],
     ['🔀','<b>Umlaut a/o/u:</b> alt → älter → am ältesten · lang · stark · warm · arm · jung → jünger · klug · dumm · kurz.'],
     ['⭐','<b>Irregular:</b> gern → lieber → am liebsten · gut → besser → am besten · viel → mehr → am meisten · hoch → höher → am höchsten · nah → näher → am nächsten · groß → größer → am größten · teuer → teurer.']]}
];
function learnInit(){
  const svg=$('mmap'),CX=180,CY=185;let sel=-1,recall=false;
  const nOpen=()=>S.explored.filter(x=>typeof x==='number').length;
  const nodes=BR.map((b,i)=>{
    const mx=(CX+b.x)/2+(i%2?14:-14),my=(CY+b.y)/2;
    return `<path class="fl" d="M${CX},${CY} Q${mx},${my} ${b.x},${b.y}" fill="none" stroke="${b.c}" stroke-width="5" stroke-linecap="round" opacity=".75"/>`;}).join('')
   +`<g class="ctr"><circle cx="${CX}" cy="${CY}" r="46" fill="url(#cg)" stroke="#fff" stroke-width="4"/><text x="${CX}" y="${CY-8}" text-anchor="middle" font-size="22">🇩🇪</text><text x="${CX}" y="${CY+10}" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">Nov. Revision</text><text x="${CX}" y="${CY+25}" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">8. Klasse</text></g>`
   +BR.map((b,i)=>`<g class="nd" data-i="${i}" tabindex="0" role="button"><rect x="${b.x-54}" y="${b.y-27}" width="108" height="56" rx="18" fill="${b.l}" stroke="${b.c}" stroke-width="4"/><text x="${b.x}" y="${b.y-4}" text-anchor="middle" font-size="22">${b.e}</text><text x="${b.x}" y="${b.y+19}" text-anchor="middle" font-size="12" font-weight="800" fill="${b.d}">${b.t}</text><circle cx="${b.x+44}" cy="${b.y-24}" r="11" fill="${b.c}" stroke="#fff" stroke-width="2"/><text x="${b.x+44}" y="${b.y-20}" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">${i+1}</text><text class="ck" x="${b.x-52}" y="${b.y-18}" font-size="14"></text></g>`).join('');
  svg.innerHTML=`<defs><radialGradient id="cg" cx="35%" cy="30%"><stop offset="0" stop-color="#ef4444"/><stop offset="1" stop-color="#7f1d1d"/></radialGradient></defs>`+nodes;
  function marks(){svg.querySelectorAll('g.nd').forEach((g,k)=>{g.querySelector('.ck').textContent=S.explored.includes(k)?'✅':'';});
    $('mmCount').textContent=nOpen()>=BR.length?'🗺️ You opened all 5 branches!':'Branches opened: '+nOpen()+' of '+BR.length;}
  const sq={aud:null,btn:null};
  function stopSeq(){if(sq.aud){sq.aud.onended=null;sq.aud.pause();sq.aud=null;}
    document.querySelectorAll('.leaf.now,.chain.now').forEach(e=>e.classList.remove('now'));
    if(sq.btn){sq.btn.classList.remove('on');sq.btn.textContent=sq.btn.dataset.l;sq.btn=null;}}
  function playSeq(i,btn){const same=sq.btn===btn;stopSeq();if(same)return;
    try{if(_aud){_aud.pause();if(_audBtn){_audBtn.classList.remove('on');_audBtn.textContent=_audBtn.dataset.l;}_aud=null;_audBtn=null;}}catch(e){}
    const n=BR[i].L.length,keys=BR[i].L.map((_,j)=>'b'+i+'_'+j).concat('b'+i+'_c');
    sq.btn=btn;btn.classList.add('on');btn.textContent='⏸ Stop';let k=0;
    const next=()=>{if(sq.btn!==btn)return;if(k>=keys.length){stopSeq();return;}
      document.querySelectorAll('.leaf.now,.chain.now').forEach(e=>e.classList.remove('now'));
      const el=k<n?$('bp').querySelectorAll('.leaf')[k]:$('bp').querySelector('.chain');
      if(el){el.classList.add('now');el.classList.remove('hid');el.scrollIntoView({block:'center',behavior:'smooth'});}
      const key=keys[k++];if(!AUDIO[key]){next();return;}
      const a=new Audio(AUDIO[key]);sq.aud=a;a.onended=()=>setTimeout(next,400);a.play().catch(()=>stopSeq());};
    next();}
  function show(i){
    stopSeq();sel=i;const b=BR[i];
    if(!S.explored.includes(i)){S.explored.push(i);save();hud();}
    svg.querySelectorAll('g.nd').forEach((g,k)=>{const r=g.querySelector('rect');r.setAttribute('stroke-width',k===i?7:4);r.setAttribute('fill',k===i?BR[k].c+'55':BR[k].l);});
    $('bp').innerHTML=`<div class="bp" style="border-color:${b.c};--bc:${b.c}"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h3 style="color:${b.d};margin:0">${b.e} ${i+1}) ${b.t}</h3>${AUDIO['b'+i+'_0']?'<button class="play" data-seq="'+i+'" data-l="🔊 Listen">🔊 Listen</button>':''}</div>`
      +b.L.map(l=>`<div class="leaf ${recall?'hid':''}"><span class="ic">${l[0]}</span><span class="tx">${l[1]}</span></div>`).join('')
      +`<div class="chain">${b.chain.map((c,k)=>(k?'<i>▶</i>':'')+`<div>${c[0]}<small>${c[1]}</small></div>`).join('')}</div><div class="tip">💡 ${b.tip}</div></div>`;
    $('bp').querySelectorAll('.leaf').forEach(l=>l.onclick=()=>l.classList.remove('hid'));wirePlay($('bp'));$('bp').querySelectorAll('.play[data-seq]').forEach(b=>b.onclick=()=>playSeq(+b.dataset.seq,b));
    marks();
    if(nOpen()>=BR.length)award('explorer');
  }
  svg.querySelectorAll('g.nd').forEach(g=>{g.onclick=()=>show(+g.dataset.i);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')show(+g.dataset.i);};});
  $('recall').onclick=()=>{recall=!recall;$('recall').classList.toggle('on',recall);$('recall').textContent=recall?'👀 Show details':'🧠 Recall mode: hide details';if(sel>=0)show(sel);};
  $('bp').innerHTML='<div class="bubble" style="margin:8px 0">👆 Tap a branch on the map to start.</div>';marks();wirePlay($('learn')||document);
}

