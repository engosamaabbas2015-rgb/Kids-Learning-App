// Ahmed, Grade 8 (2nd prep), German: November exam, book pages 16-30 only (Nozha Schools, 1st term).
// Modalverben (p16-18), Steigerung (p19-21), Lektion 22 vocabulary (p22-23), Allgemeine Übungen, Alltagssituationen, texts, dialogs (p24-30).
const U1=s=>s.charAt(0).toUpperCase()+s.slice(1);
const GN=['ich','du','er / sie / es','wir','ihr','sie / Sie (plural)'];
const uniq=a=>[...new Set(a)];
const SB=[['ich',0],['du',1],['Ali',2],['meine Mutter',2],['mein Bruder',2],['die Lehrerin',2],['Ahmed und ich',3],['wir',3],['ihr',4],['Hany und du',4],['die Schüler',5],['Amir und Ahmed',5],['meine Kinder',5],['man',2]];
// ===================== SECTION A: Modalverben (p16-18, p25) =====================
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

const factMod25=factQ([['Meine Tochter ____ das Zimmer aufräumen. <i>(müssen)</i>','muss',['müssen','musst','müsst'],['Tochter = sie (Sing.).','muss + infinitive at the end.']],
 ['Die Kinder ____ Eis. <i>(mögen)</i>','mögen',['mag','mögt','magst'],['Kinder = plural.','mögen = to like.']],
 ['Hier ____ man nicht rauchen. <i>(dürfen)</i>','darf',['dürfen','darfst','dürft'],['man = er-form.','darf.']],
 ['Ali ____ nach Berlin fliegen. <i>(möchten)</i>','möchte',['möchten','möchtest','möchtet'],['Ali = er.','möchte: no ending for ich / er.']],
 ['Alle Lehrer ____ Tennis spielen. <i>(können)</i>','können',['kann','kannst','könnt'],['Alle Lehrer = plural.','können.']],
 ['Man ____ hier nicht parken. <i>(dürfen)</i>','darf',['darfst','dürfen','dürft'],['man = er-form.','darf … nicht = not allowed.']],
 ['Der Arzt sagt, Ahmed ____ die Medizin nehmen. <i>(sollen)</i>','soll',['sollen','sollst','sollt'],['Ahmed = er.','soll.']],
 ['Meine Schüler ____ gut Deutsch sprechen. <i>(können)</i>','können',['kann','kannst','könnt'],['Schüler = plural.','können.']],
 ['____ Ahmed und du Pizza? <i>(mögen)</i>','Mögt',['Mag','Mögen','Magst'],['Ahmed und du = ihr.','ihr mögt.']]]);
const factOddM=factQ([['Which does NOT fit?<br><b>was – wer – wie – wir</b>','wir',['was','wer','wie'],['Three are question words.','wir = we.']],
 ['Which does NOT fit?<br><b>schießen – trinken – sollen – dribbeln</b>','sollen',['schießen','trinken','dribbeln'],['Three are normal verbs.','sollen is a modal verb.']],
 ['Which does NOT fit?<br><b>wie – verrückt – was – wer</b>','verrückt',['wie','was','wer'],['Three are question words.','verrückt = crazy (adjective).']],
 ['Which does NOT fit?<br><b>will – kann – dürft – muss</b>','dürft',['will','kann','muss'],['Think about the person (ich/er vs ihr).','dürft is the ihr-form.']],
 ['Which does NOT fit?<br><b>musst – könnt – sollt – dürft</b>','musst',['könnt','sollt','dürft'],['Three are ihr-forms.','musst is the du-form.']],
 ['Which does NOT fit?<br><b>darf – kann – sollt – muss</b>','sollt',['darf','kann','muss'],['Three are ich / er forms.','sollt is the ihr-form.']]]);
const A={E:[gSense,gInf,factM,factMod25],H:[gModalForm,gSense,gSep,factMod25],X:[gSense,factM,factOddM,gModalForm,gInf]};

// ===================== SECTION B: Steigerung der Adjektive (p19-21) =====================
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

const factOddS=factQ([['Which does NOT fit?<br><b>schnellsten – meisten – Studenten – jüngsten</b>','Studenten',['schnellsten','meisten','jüngsten'],['Three are superlatives.','Studenten = students (a noun).']],
 ['Which does NOT fit?<br><b>wie – hoch – was – wo</b>','hoch',['wie','was','wo'],['Three are question words.','hoch = high.']],
 ['Which does NOT fit?<br><b>toll – nett – oder – schön</b>','oder',['toll','nett','schön'],['Three are adjectives.','oder = or.']],
 ['Which does NOT fit?<br><b>Mittwoch – Mittag – Freitag – Montag</b>','Mittag',['Mittwoch','Freitag','Montag'],['Three are days of the week.','Mittag = noon.']],
 ['Which does NOT fit?<br><b>Klavier – Piano – Geige – Akkordeon – Team</b>','Team',['Klavier','Geige','Akkordeon'],['The others are instruments.','Team = team.']],
 ['Which does NOT fit?<br><b>Frühling – Sommer – Nacht – Herbst</b>','Nacht',['Frühling','Sommer','Herbst'],['Three are seasons.','Nacht = night.']]]);
const B={E:[gStufe,gForm(false),factS],H:[gStufe,gForm(true),gForm(false),factS],X:[gOddAdj,factOddS,gStufe,gForm(true),factS]};
// ===================== SECTION C: vocabulary (p22-23), Alltagssituationen, mixed exercises, texts (p24-30) =====================
// [noun, article label, plural]
const NN=[['Karneval','der'],['Sport','der'],['Junge','der','Jungen'],['Trainer','der','Trainer'],['Kapitän','der','Kapitäne'],['Torwart','der','Torwarte'],['Fußballplatz','der'],['Spieler','der','Spieler'],['Spaß','der'],
 ['Mann','der','Männer'],['Student','der','Studenten'],['Politiker','der','Politiker'],['Gepard','der','Gepards'],['Tag','der','Tage'],['Monat','der','Monate'],['Mensch','der','Menschen'],
 ['Lieblingsfach','das'],['Spiel','das','Spiele'],['Jahr','das','Jahre'],['Wochenende','das','Wochenenden'],['Tor','das','Tore'],['Studio','das','Studios'],['Problem','das','Probleme'],['Training','das'],['Wasser','das'],['Fotomodell','das'],['Kind','das','Kinder'],['Land','das','Länder'],
 ['Zeitung','die','Zeitungen'],['Klasse','die','Klassen'],['Schule','die','Schulen'],['Hausaufgabe','die','Hausaufgaben'],['Freizeit','die'],['Woche','die','Wochen'],['Nacht','die','Nächte'],['Mannschaft','die','Mannschaften'],['Band','die','Bands'],
 ['Sprache','die','Sprachen'],['Note','die','Noten'],['Familie','die','Familien'],['Frau','die','Frauen'],['Universität','die','Universitäten'],['Weltmeisterschaft','die','Weltmeisterschaften'],['Chance','die','Chancen'],['Studentin','die','Studentinnen'],
 ['Eltern','die (Pl.)'],['Großeltern','die (Pl.)'],['Geschwister','die (Pl.)'],['Leute','die (Pl.)'],['Ferien','die (Pl.)']];
const ART=['der','das','die','die (Pl.)'];
const gArt=n=>{const w=pick(NN),pl=w[1]==='die (Pl.)',ws=ART.filter(a=>a!==w[1]&&(n>3||pl||a!=='die (Pl.)')).map(a=>[a,a==='die (Pl.)'?'<b>'+w[0]+'</b> is a singular noun here.':pl?'<b>'+w[0]+'</b> only exists in the plural: die '+w[0]+'.':'The article of <b>'+w[0]+'</b> is not '+a+'.']);
 return mk('Which article? <b>____ '+w[0]+'</b>',w[1],ws,['Say the noun with its article every time you learn it.',pl?'Eltern, Großeltern, Geschwister, Leute, Ferien are plural only.':'Think of the group: der / das / die.','Answer: '+w[1]+' '+w[0]],n);};
const gPlural=n=>{const w=pick(NN.filter(x=>x[2])),ans=w[2],base=w[0],noU=ans.replace(/[äöü]/g,m=>({'ä':'a','ö':'o','ü':'u'}[m])),cand=uniq((/e$/.test(base)?[base+'n',base+'s',base]:[base+'e',base+'en',base+'er',base+'s',base]).concat([noU])).filter(x=>x!==ans);
 return mk('What is the plural of <b>'+w[1]+' '+base+'</b>?',ans,cand.map(c=>[c,'That ending is wrong for <b>'+base+'</b>. Learn the plural with the noun.']),['Plurals are listed in your book with the noun: e.g. Kind, -er · Land, ..er.',w[1]==='der'&&base==='Mann'?'Mann → Männer (Umlaut + -er).':'Look at the ending your book shows after the noun.','Answer: '+ans],n);};
const factVocab=factQ([['Jetzt gehe ich in den Klub. Ich habe ein ____.','Training',['Karneval','Mannschaft'],['A das-word fits “ein”.','Training is das Training.']],
 ['Der ____ hat 30 Tage.','Monat',['Jahr','Woche'],['A month has about 30 days.','der Monat.']],
 ['Mein Vater liest eine ____.','Zeitung',['Buch','Comic'],['“eine” goes with a die-word.','die Zeitung.']],
 ['Wir sind jetzt auf dem ____.','Fußballplatz',['Schule','Universität'],['“dem” + a place for football.','der Fußballplatz.']],
 ['England und China sind ____.','Länder',['Land','Städte'],['More than one country.','das Land → die Länder.']],
 ['Deutsch macht mir ____.','Spaß',['Tor','Wasser'],['It means: I enjoy German.','Spaß machen = to be fun.']],
 ['Ola ist Studentin. Sie studiert an der ____.','Universität',['Schule','Studio'],['“an der” = a die-word.','die Universität.']],
 ['____ Kind ist 4 Jahre alt.','Mein',['Meine','Meinen'],['Kind = das-word, singular.','mein Kind.']],
 ['Der ____ läuft schnell.','Gepard',['Pferd','Kuh'],['“Der” needs a der-word.','der Gepard (das Pferd, die Kuh).']],
 ['Mohamed Salah schießt viele ____.','Tore',['Tor','Ferien'],['“viele” = plural.','das Tor → die Tore.']]]);
const factOddV=factQ([['Which does NOT fit?<br><b>Handball – Auto – Tischtennis – Volleyball</b>','Auto',['Handball','Tischtennis','Volleyball'],['Three are sports.','Auto = car.']],
 ['Which does NOT fit?<br><b>nicht – kein – Fußballmannschaft – keine</b>','Fußballmannschaft',['nicht','kein','keine'],['Three are negation words.','Fußballmannschaft is a noun.']],
 ['Which does NOT fit?<br><b>gewinnen – feiern – toll – machen</b>','toll',['gewinnen','feiern','machen'],['Three are verbs.','toll = great (an adjective).']],
 ['Which does NOT fit?<br><b>Kapitän – dribbeln – Trainer – Torwart</b>','dribbeln',['Kapitän','Trainer','Torwart'],['Three are people.','dribbeln is a verb.']],
 ['Which does NOT fit?<br><b>Englisch – Brasilien – Amerika – Österreich</b>','Englisch',['Brasilien','Amerika','Österreich'],['Three are countries.','Englisch is a language.']],
 ['Which does NOT fit?<br><b>Nacht – Woche – Leute – Freizeit</b>','Leute',['Nacht','Woche','Freizeit'],['Three are singular (die …).','Leute is plural only.']],
 ['Which does NOT fit?<br><b>Eltern – Großeltern – Tag – Geschwister</b>','Tag',['Eltern','Großeltern','Geschwister'],['Three are family members.','der Tag = day.']],
 ['Which does NOT fit?<br><b>Schule – Klasse – Torwart – Fußballplatz</b>','Torwart',['Schule','Klasse','Fußballplatz'],['Three are places.','der Torwart is a person.']],
 ['Which does NOT fit?<br><b>Kapitän – Spiel – Spieler – Torwart</b>','Spiel',['Kapitän','Spieler','Torwart'],['Three are people.','das Spiel = game.']]]);
const factAlltag=factQ([['“Bitte!” – When do you say that?','Somebody said “Danke!” to you.',['Somebody asked you.','Somebody helped you.'],['Bitte = you are welcome.','It answers “Danke”.']],
 ['Wann fängt der Film an? – Somebody asks about ...','dem Beginn',['der Dauer','der Uhrzeit'],['fängt … an = starts.','Beginn = start.']],
 ['Somebody asks you about the weather in Hamburg. What does he say?','Wie ist das Wetter in Hamburg?',['Es sind 7 Grad.','Es regnet viel.'],['He ASKS.','The other two are answers.']],
 ['“Jeden Tag.” – Somebody asks:','Wie oft trainierst du?',['Wann ist die Bank geöffnet?','Wie viel Uhr ist es?'],['Jeden Tag = every day = how often.','Wie oft …?']],
 ['Somebody asks about the time. What does he say?','Wie viel Uhr ist es?',['Es ist 10 Uhr.','Wie viele Stunden hast du heute?'],['Uhrzeit = time of day.','Wie viel Uhr ist es?']],
 ['“Ich bin Deutschlehrer.” – Somebody asks:','Was sind Sie von Beruf?',['Wo arbeiten Sie?','Wer ist das?'],['Deutschlehrer = a job.','Beruf = job.']],
 ['You ask about the opinion. What do you say?','Wie findest du den Mathelehrer?',['Ich finde den Mathelehrer streng.','Wie geht es dir?'],['Meinung = opinion.','findest du = do you find.']],
 ['You ask about a person. What do you say?','Wer ist das?',['Was ist das?','Wie heißt du?'],['A person → Wer.','Was is for things.']],
 ['“Nein, Tennis.” – Somebody asks:','Spielst du Fußball?',['Was spielst du?','Spielst du Tennis?'],['Nein → the question was about something else.','The answer corrects football.']],
 ['“Wie findest du den Englischlehrer?” – Your answer:','Er ist lieb.',['Sie sind freundlich.','Er unterrichtet Englisch.'],['You give an opinion.','Englischlehrer = er.']],
 ['“Mir geht es gut.” – Somebody asks about ...','dem Befinden',['der Uhrzeit','dem Wohnort'],['gut = how you feel.','Befinden = well-being.']],
 ['Your friend goes on a trip. What do you say?','Gute Reise!',['Alles Gute zum Geburtstag!','Viel Erfolg!'],['Reise = trip.','Gute Reise!']],
 ['“Wie geht es dir?” – Your answer:','Danke, gut.',['Ich bin Schüler.','Ich komme aus Kairo.'],['It asks how you feel.','Danke, gut.']],
 ['“Wie alt bist du?” – Your answer:','Ich bin 16 Jahre alt.',['Nein, ich bin noch jung.','Nein.'],['An age is a number.','… Jahre alt.']],
 ['Smoking is forbidden. Which sentence?','Hier darf man nicht rauchen.',['Hier darf man nicht parken.','Hier darf man nicht fotografieren.'],['rauchen = to smoke.','Hier darf man nicht rauchen.']],
 ['You want to ask a question. What do you say?','Darf ich etwas fragen?',['Darf ich auf die Frage antworten?','Darf Hans auch kommen?'],['Ask permission → darf.','Etwas fragen = to ask something.']],
 ['An old lady needs help. What does she say?','Können Sie mir helfen?',['Ich helfe Ihnen gern.','Kann ich Ihnen helfen?'],['SHE needs help, so she asks.','Können Sie mir helfen?']],
 ['You do not understand the exercise. What do you say?','Können Sie bitte das noch einmal sagen?',['Was kann ich für Sie tun?','Kann ich Ihnen helfen?'],['You ask the teacher to repeat.','Können Sie … sagen?']],
 ['“Ja, ich möchte gut Englisch sprechen.” – Your friend asks:','Willst du einen Englischkurs machen?',['Kannst du Englisch sprechen?','Willst du einen Deutschkurs machen?'],['The answer is about English.','Englischkurs.']]]);
const factMixed=factQ([['____ ist Maria? – Sie ist Deutsche.','Wer',['Wen','Was','Wo'],['A person → Wer.','Wer ist Maria?']],
 ['____ kommt aus Ägypten? – Ahmed und Sara.','Wer',['Woher','Wo','Wen'],['The answer is two people.','Wer kommt …?']],
 ['____ findest du nett? – Den Lehrer.','Wen',['Wer','Wo','Was'],['Den Lehrer = accusative.','Wen (whom) findest du nett?']],
 ['Meine Geschwister ____ gut Englisch. <i>(sprechen)</i>','sprechen',['spricht','sprecht','spreche'],['Geschwister = plural.','sie → -en.']],
 ['Wir ____ aus Berlin. <i>(sein)</i>','sind',['seid','ist','bin'],['wir → sind.','sein: bin · bist · ist · sind · seid.']],
 ['Meine Tochter ____ das Zimmer aufräumen. <i>(müssen)</i>','muss',['müssen','musst','müsst'],['Tochter = sie (Sing.).','muss + infinitive.']],
 ['Die Kinder ____ Eis. <i>(mögen)</i>','mögen',['mag','mögt','magst'],['Kinder = plural.','mögen.']],
 ['Hier ____ man nicht rauchen. <i>(dürfen)</i>','darf',['dürfen','darfst','dürft'],['man = er-form.','darf.']],
 ['Ali ____ nach Berlin fliegen. <i>(möchten)</i>','möchte',['möchten','möchtest','möchtet'],['Ali = er.','möchte.']],
 ['Alle Lehrer ____ Tennis spielen. <i>(können)</i>','können',['kann','kannst','könnt'],['Alle Lehrer = plural.','können.']],
 ['Ich komme aus England. Ich ____ Englisch.','spreche',['bin','komme','sprichst'],['What language?','sprechen: ich spreche.']],
 ['Woher ____ Petra und Sabine? – Aus Brasilien.','kommen',['kommt','kommst','komme'],['Petra und Sabine = sie (Pl.).','sie → -en.']],
 ['____ bist du jetzt? – Zu Hause.','Wo',['Woher','Wohin','Wer'],['Zu Hause = a place.','Wo?']],
 ['Farah ist ____.','Marokkanerin',['Marokkaner','Marokko','Marokkanisch'],['Farah is a girl.','Marokko → Marokkanerin.']],
 ['Arno ist aus ____.','Bulgarien',['Bulgarisch','Bulgare','Bulgarin'],['“aus” + country.','Bulgarien.']],
 ['Das ist Alexander. Er spricht ____.','Russisch',['Russe','Russland','Russin'],['A language.','Russisch.']],
 ['Warum ____ Adel nicht? – Er ist krank.','läuft',['lauft','laufen','läufst'],['a → ä for er.','laufen: er läuft.']],
 ['Herr Omar, was ____ Sie gern? – Fisch.','essen',['isst','esst','esse'],['Sie (polite) → -en.','Sie essen.']],
 ['Hamburg liegt in ____.','Deutschland',['China','England','Österreich'],['Hamburg is a German city.','Deutschland.']]]);
const factText=factQ([['Text: „Laila und Ramy sind Geschwister … Ramy ist schlecht in der Schule.“ Ramy ist Lailas ...','Bruder',['Schwester','Vater','Freund'],['Geschwister = brother or sister.','Ramy is a boy’s name.']],
 ['Text: „Laila und Ramy … gehen in die Schule in Kairo.“ Wo ist Lailas Schule?','In Kairo.',['In Berlin.','Zu Hause.','In Alexandria.'],['Find “Schule in …”.','In Kairo.']],
 ['Text: „Sie ist sehr gut in Mathe, Physik und Chemie.“ Ist Laila schlecht in Chemie?','Nein, sie ist sehr gut in Chemie.',['Ja, sie ist schlecht in Chemie.','Nein, sie hat eine Vier.','Ja, sie lernt nicht gern.'],['sehr gut = very good.','Nein + full answer.']],
 ['Text: „Zu Hause lernt Laila viel, und sie macht auch die Hausarbeit.“ Wer macht die Hausarbeit?','Laila',['Ramy','Die Eltern','Alle Kinder'],['Find “macht die Hausarbeit”.','Laila.']],
 ['Text: „Nur Sport findet er toll.“ Ramy findet Sport ...','toll',['schlecht','streng','langweilig'],['findet … toll = thinks it is great.','toll.']],
 ['Text: „Tina … übt viel zu Hause.“ Wo übt Tina Piano?','Zu Hause.',['In der Musikschule.','Bei Frau Wagner.','Im Park.'],['üben = to practise.','Zu Hause.']],
 ['Text: „Tinas Musiklehrerin ist Frau Wagner.“ Frau Wagner arbeitet als ...','Musiklehrerin',['Ärztin','Schülerin','Trainerin'],['Find “Lehrerin”.','Musiklehrerin.']],
 ['Text: „Tina geht auch in die Musikschule und lernt dort Piano.“ Spielt Tina Geige?','Nein, sie spielt Piano.',['Ja, sie spielt Geige.','Ja, sie übt Geige zu Hause.','Nein, sie spielt Fußball.'],['The text says Piano.','Nein + correct instrument.']],
 ['Text: „Manchmal vergisst Tina die Hausaufgaben.“ Tina vergisst ...','die Hausaufgaben',['die Musik','das Piano','die Schule'],['vergessen = to forget.','die Hausaufgaben.']],
 ['Text: „Sie ist 50 Jahre alt und sehr locker.“ Wie alt ist Frau Wagner?','Sie ist 50 Jahre alt.',['Sie ist 15 Jahre alt.','Sie ist 70 Jahre alt.','Sie ist sehr locker.'],['A number + Jahre alt.','50.']]]);
const factDialog=factQ([['A: ____? – B: Ich mache morgen eine Party.','Was machst du morgen?',['Wo ist die Party?','Wann beginnt die Party?','Wie alt bist du?'],['The answer says what B does.','Was machst du …?']],
 ['A: ____? – B: Um 19 Uhr.','Wann beginnt die Party?',['Wo ist die Party?','Was machst du morgen?','Wer ist das?'],['Um 19 Uhr = a time.','Wann …?']],
 ['A: ____? – B: Gut, danke!','Wie geht es dir?',['Wie alt bist du?','Wer ist das?','Wo wohnst du?'],['Gut, danke = how you feel.','Wie geht es dir?']],
 ['A: ____? – B: Das ist meine Oma.','Wer ist das?',['Was ist das?','Wie alt ist sie?','Wo wohnt sie?'],['A person.','Wer ist das?']],
 ['A: ____? – B: Sie ist 70 Jahre alt.','Wie alt ist sie?',['Wo wohnt sie?','Wer ist das?','Wie geht es ihr?'],['70 Jahre alt = age.','Wie alt …?']]]);
const C={E:[gArt,factVocab,factAlltag,factMixed],H:[gArt,gPlural,factVocab,factAlltag,factDialog],X:[factOddV,factText,factAlltag,factMixed,gPlural]};

// ---------- challenge pool [question, answer, [3 wrong]] (book pages 16-30) ----------
const POOL=[
 ['Du ____ hier nicht fotografieren. Das ist verboten.','darfst',['musst','möchtest','willst']],
 ['Wir ____ heute lieber zu Hause bleiben.','möchten',['kann','müsst','möchtet']],
 ['Meine Mutter hat gesagt, ich ____ meinem Bruder helfen.','soll',['kann','mag','dürft']],
 ['Kannst du jetzt das Zimmer ____?','aufräumen',['räumt auf','räumen auf','aufräumt']],
 ['Die Schildkröte ist ____ als der Tiger.','langsamer',['langsam','am langsamsten','so langsam']],
 ['Isra ist genauso ____ wie Jan.','klein',['kleiner','kleinsten','am klein']],
 ['Der Gepard ist am ____.','schnellsten',['schneller','schnell','am schnell']],
 ['Meine Jacke kostet ____ als deine Hose.','mehr',['teurer','größer','am meisten']],
 ['Which is correct? gut – spricht – meine Schwester – Deutsch – sehr','Meine Schwester spricht sehr gut Deutsch.',['Meine Schwester sehr gut spricht Deutsch.','Meine Schwester Deutsch spricht sehr gut.','Spricht meine Schwester sehr gut Deutsch.']],
 ['Which is correct? fängt – um – drei Uhr – an – der Film','Der Film fängt um drei Uhr an.',['Der Film um drei Uhr fängt an.','Der Film fängt an um drei Uhr.','Der Film anfängt um drei Uhr.']],
 ['Which is correct? will – England – fliegen – nach – Arno','Arno will nach England fliegen.',['Arno will fliegen nach England.','Arno nach England will fliegen.','Arno fliegen will nach England.']],
 ['Which is correct? lädst – zum Geburtstag – du – wen – ein?','Wen lädst du zum Geburtstag ein?',['Wen du lädst zum Geburtstag ein?','Wen lädst du ein zum Geburtstag?','Wen zum Geburtstag lädst du ein?']],
 ['Text: „Sie ist sehr gut in Mathe, Physik und Chemie.“ Ist Laila schlecht in Chemie?','Nein, sie ist sehr gut in Chemie.',['Ja, sie ist schlecht in Chemie.','Nein, sie hat eine Vier.','Ja, sie lernt nicht gern.']],
 ['Text: „Frau Wagner ist 50 Jahre alt und sehr locker.“ Wie alt ist Frau Wagner?','Sie ist 50 Jahre alt.',['Sie ist 15 Jahre alt.','Sie ist 70 Jahre alt.','Sie ist sehr locker.']]];

// ---------- LESSON ----------
const LESSON={ui:'en',child:'Ahmed',key:'ahmed_de_nov_p16_30_v1',
 title:'🇩🇪 Ahmed\'s November Exam (p. 16–30)',
 css:'body{background:linear-gradient(180deg,#e2e8f0,#f1f5f9)}header{background:linear-gradient(135deg,#0f172a,#7f1d1d 62%,#b45309);box-shadow:0 6px 0 #1e1b4b}nav button{color:#7f1d1d;box-shadow:0 3px 0 #fca5a5}h2{color:#7f1d1d}h3{color:#b45309}.bubble{background:#fef2f2;border-color:#fca5a5}.bubble:before{border-right-color:#fca5a5!important}.qbox{background:#fef2f2}',
 mX:'Open all 5 branches of the mind map',
 tabs:['🧠 Learn','🛠️ Modalverben','📈 Steigerung','📚 Wörter & Alltag'],
 secs:[{h:'🛠️ Modalverben (p. 16–18)',short:'Modalverben',intro:'Modal verb in position 2, <b>infinitive at the end</b>. Learn the forms and the meaning: <i>können, müssen, wollen, möchten, sollen, mögen, dürfen</i>.'},
       {h:'📈 Steigerung der Adjektive (p. 19–21)',short:'Steigerung',intro:'<b>so … wie</b>, <b>-er … als</b>, <b>am … -sten</b>. Watch the Umlaut and the irregular forms.'},
       {h:'📚 Wörter, Alltag und Texte (p. 22–30)',short:'Wörter & Alltag',intro:'Nouns with <b>der / das / die</b>, everyday situations, mixed exercises, texts and dialogs.'}],
 stk:[['🎯','First Hit'],['🛠️','Modal Pro'],['🧱','Frame Builder'],['📈','Comparer'],['🥇','Superlative'],['📚','Vocab Pro'],['💬','Alltag Pro'],['🗺️','Map Explorer'],['🔥','On Fire'],['⚡','Lightning'],['👑','Exam King'],['🏆','Legend']],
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
 <h2>The November exam map 🧠</h2>
 <div class="bubble" style="margin:8px 0">This is everything in your <b>November exam</b>: book pages <b>16 to 30</b>. The whole lesson is on <b>one map</b>: the big idea is in the middle and there are <b>5 branches</b>. <b>Tap a branch</b> to open its rules, a memory chain and a trick. ${playBtn('intro','🔊 Briefing')}</div>
 <div class="mm"><svg id="mmap" viewBox="0 0 360 360" role="img" aria-label="Mind map of German sentence structure"></svg></div>
 <div class="mmbar"><span id="mmCount" style="font-weight:800;color:#7f1d1d"></span><button id="recall">🧠 Recall mode: hide details</button></div>
 <div id="bp"></div>`,
 finite:6,
 banks:[A,B,C],pool:POOL};


// ---- mind map (Learn tab) ----
const BR=[
 {e:'🛠️',t:'Modalverben',c:'#8b5cf6',d:'#6d28d9',l:'#ede9fe',x:180,y:40,tip:'Modal verb in position 2, infinitive at the END.',
  chain:[['🔧','modal'],['🧺','middle'],['🏁','infinitive']],
  L:[['🔧','<b>möchte · kann · muss · mag · will · soll · darf</b> (ich = er/sie/es: no ending!).'],
     ['👤','<b>du:</b> möchtest · kannst · musst · magst · willst · sollst · darfst &nbsp; <b>ihr:</b> möchtet · könnt · müsst · mögt · wollt · sollt · dürft'],
     ['🎯','<b>Meanings:</b> können = ability · müssen = duty · wollen = plan · möchten = polite wish · sollen = somebody told me · mögen = like · dürfen = permission.'],
     ['🚫','<b>dürfen:</b> <i>Du darfst hier fotografieren</i> = erlaubt. <i>Du darfst hier nicht rauchen</i> = verboten.'],
     ['🖼️','<b>Frame:</b> <i>Ali kann heute in den Klub <u>gehen</u>.</i> Second verb = infinitive, never conjugated. Separable: <i>Wir müssen die Wohnung <u>aufräumen</u>.</i>']]},
 {e:'📈',t:'Steigerung',c:'#ec4899',d:'#be185d',l:'#fce7f3',x:302,y:128,tip:'Signal word: so…wie · …als · am…',
  chain:[['🟰','so … wie'],['➕','-er … als'],['🏆','am -sten']],
  L:[['🟰','<b>Positiv:</b> so + adjective + <b>wie</b> → <i>Omar ist so alt wie Farida.</i>'],
     ['➕','<b>Komparativ:</b> adjective + <b>-er</b> + <b>als</b> → <i>Der Zug ist schneller als das Fahrrad.</i>'],
     ['🏆','<b>Superlativ:</b> <b>am</b> + adjective + <b>-sten</b> → <i>Das Flugzeug ist am schnellsten.</i> After t / z / sch / x: <b>-esten</b> (am kältesten, am kürzesten, am frischesten).'],
     ['🔀','<b>Umlaut a/o/u:</b> alt → älter → am ältesten · lang · stark · warm · arm · jung → jünger · klug · dumm · kurz.'],
     ['⭐','<b>Irregular:</b> gern → lieber → am liebsten · gut → besser → am besten · viel → mehr → am meisten · hoch → höher → am höchsten · nah → näher → am nächsten · groß → größer → am größten · teuer → teurer.']]},
 {e:'📚',t:'Lektion 22 words',c:'#10b981',d:'#047857',l:'#d1fae5',x:262,y:290,tip:'Always learn the noun WITH its article.',
  chain:[['📚','noun'],['🅰️','article'],['🔢','plural']],
  L:[['🔵','<b>der</b> words: Karneval · Sport · Junge · Trainer · Kapitän · Torwart · Fußballplatz · Spieler · Spaß · Mann · Student · Politiker · Gepard · Tag · Monat · Mensch.'],
     ['🟡','<b>das</b> words: Lieblingsfach · Spiel · Jahr · Wochenende · Tor · Studio · Problem · Training · Wasser · Fotomodell · Kind · Land.'],
     ['🔴','<b>die</b> words: Zeitung · Klasse · Schule · Hausaufgabe · Freizeit · Woche · Nacht · Mannschaft · Band · Sprache · Note · Familie · Frau · Universität · Weltmeisterschaft · Chance · Studentin.'],
     ['👥','<b>Plural only:</b> die Eltern · Großeltern · Geschwister · Leute · Ferien. Careful: <i>Mein Kind</i> is singular.'],
     ['🔢','<b>Plurals:</b> Junge → Jungen · Spiel → Spiele · Tor → Tore · Tag → Tage · Kind → Kinder · Land → Länder · Mann → Männer · Student → Studenten · Frau → Frauen · Hausaufgabe → Hausaufgaben.'],
     ['⚽','<b>Football words:</b> schießen (to shoot) · dribbeln · gewinnen (to win) · feiern (to celebrate) · der Torwart · der Kapitän · der Trainer.']]},
 {e:'💬',t:'Alltag',c:'#3b82f6',d:'#1d4ed8',l:'#dbeafe',x:98,y:290,tip:'Match the situation to the right sentence.',
  chain:[['🗣️','situation'],['❓','question'],['💬','answer']],
  L:[['❓','<b>You ask about …</b> Beginn → <i>Wann beginnt der Film?</i> · Uhrzeit → <i>Wie viel Uhr ist es?</i> · Dauer → <i>Wie lange dauert …?</i> · Meinung → <i>Wie findest du …?</i> · Person → <i>Wer ist das?</i> · Beruf → <i>Was sind Sie von Beruf?</i> · Häufigkeit → <i>Wie oft trainierst du?</i>'],
     ['💬','<b>Answers:</b> <i>Wie geht es dir?</i> → <i>Danke, gut.</i> · <i>Wie alt bist du?</i> → <i>Ich bin 16 Jahre alt.</i> · <i>Wie findest du den Englischlehrer?</i> → <i>Er ist lieb.</i>'],
     ['🎉','<b>Wishes:</b> <i>Gute Reise!</i> (trip) · <i>Gute Besserung!</i> (illness) · <i>Viel Erfolg!</i> (exam) · <i>Alles Gute zum Geburtstag!</i> · <i>Bitte!</i> = you are welcome (after <i>Danke!</i>).'],
     ['🙏','<b>Polite requests:</b> <i>Können Sie mir helfen?</i> · <i>Können Sie bitte das noch einmal sagen?</i> · <i>Darf ich etwas fragen?</i> · offering help: <i>Kann ich Ihnen helfen?</i>'],
     ['🚫','<b>Rules:</b> <i>Hier darf man nicht rauchen / parken / fotografieren.</i> = verboten.'],
     ['🧱','<b>Sentence order:</b> <i>Arno will nach England fliegen.</i> · <i>Wen lädst du zum Geburtstag ein?</i> · <i>Der Film fängt um drei Uhr an.</i>']]},
 {e:'📖',t:'Texte & Dialoge',c:'#f59e0b',d:'#b45309',l:'#fef3c7',x:58,y:128,tip:'Question first, then hunt for the sentence in the text.',
  chain:[['❓','question'],['🔍','find it'],['✍️','answer']],
  L:[['🔍','<b>Read the question first</b>, then find the matching sentence in the text. The answer is a part of that sentence.'],
     ['✅','<b>Yes/No questions:</b> start with <i>Ja,</i> or <i>Nein,</i> and answer in a full sentence: <i>Ist Laila schlecht in Chemie? – Nein, sie ist sehr gut in Chemie.</i>'],
     ['🧩','<b>Useful text phrases:</b> <i>sehr gut in Mathe</i> · <i>immer pünktlich</i> · <i>Sport findet er toll</i> · <i>vergisst die Hausaufgaben</i> · <i>arbeitet als Musiklehrerin</i> · <i>… Jahre alt</i>.'],
     ['🗨️','<b>Dialogs:</b> read the answer, write the question. <i>Um 19 Uhr.</i> → <i>Wann beginnt die Party?</i> · <i>Das ist meine Oma.</i> → <i>Wer ist das?</i> · <i>Sie ist 70 Jahre alt.</i> → <i>Wie alt ist sie?</i>'],
     ['👋','<b>Endings of a dialog:</b> <i>Tschüs!</i> · <i>Auf Wiedersehen!</i> · <i>Gut, danke!</i>']]}
];
function learnInit(){
  const svg=$('mmap'),CX=180,CY=185;let sel=-1,recall=false;
  const nOpen=()=>S.explored.filter(x=>typeof x==='number').length;
  const nodes=BR.map((b,i)=>{
    const mx=(CX+b.x)/2+(i%2?14:-14),my=(CY+b.y)/2;
    return `<path class="fl" d="M${CX},${CY} Q${mx},${my} ${b.x},${b.y}" fill="none" stroke="${b.c}" stroke-width="5" stroke-linecap="round" opacity=".75"/>`;}).join('')
   +`<g class="ctr"><circle cx="${CX}" cy="${CY}" r="46" fill="url(#cg)" stroke="#fff" stroke-width="4"/><text x="${CX}" y="${CY-8}" text-anchor="middle" font-size="22">🇩🇪</text><text x="${CX}" y="${CY+10}" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">Nov. Exam</text><text x="${CX}" y="${CY+25}" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">p. 16–30</text></g>`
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

