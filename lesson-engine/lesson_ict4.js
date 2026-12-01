// ICT, Grade 4 primary, Term 1 (November revision). Generic child: name + boy/girl asked on first run (course.js gate).
// Age 9-10: owl guide, bright colours, stickers, recall + apply. English UI, Arabic glosses in hints (the book is bilingual).
const TF=(s,ok,why,ar)=>[ '✅ or ❌ ? <b>'+s+'</b>',ok?'✅ True':'❌ False',[ok?'❌ False':'✅ True','🤔 Only sometimes'],[why+(ar?'<br>'+ar:'')]];
const QF=(q,a,w,h)=>[q,a,w,h];

// ---------- 1) Data: collect, analyze, graph ----------
const DAT=[
 QF('Which one is a <b>trusted source</b> to collect data? 📚','Books and records',['A funny cartoon','A rumour from a stranger','An advert'],['Trusted sources: books, records, surveys, experiments.','مصادر موثوقة: كتب، سجلات، استطلاعات، تجارب']),
 QF('Which one is <b>NOT</b> a trusted source? 🤔','Entertainment videos',['Surveys','Experiments','Interviews'],['Entertainment videos are for fun, not for facts.']),
 QF('A <b>survey</b> means...','asking many people the same questions 📝',['drawing a picture','playing a game','deleting a file'],['Survey = استطلاع رأي.']),
 QF('What do we do <b>after</b> collecting data?','Analyze it 🔍',['Throw it away','Hide it','Copy it'],['Collect → Analyze → Graph.']),
 QF('To <b>analyze</b> data means to...','review it and understand what it means',['delete it','paint it','send it to friends'],['Analyze = تحليل: راجع النتائج وفسّر معناها.']),
 QF('The best way to understand lots of data is to look for...','trends (patterns that repeat) 🔁',['colours','the longest number','the first line only'],['Trends = الاتجاهات = الأنماط المتكررة.']),
 QF('A <b>trend</b> is...','a recurring pattern',['a computer virus','a type of graph','a trusted source'],['Recurring = متكرر.']),
 QF('After analyzing the data, we are ready to make a...','graph 📊',['virus','spam message','password'],['Graph = رسم بياني.']),
 QF('Which program is best to make <b>tables and graphs</b>? 📈','Excel',['Paint','Word','PowerPoint'],['Excel analyzes data and makes charts.']),
 QF('Which graph compares the population of two cities easily?','Bar (column) graph 📊',['A photo','A song','A story'],['Bar graph = الرسم البياني بالأعمدة.']),
 QF('Archaeologists use data to...','solve problems about the past 🏺',['play games','send spam','download viruses'],['Scientists solve problems by collecting, analyzing and graphing data.']),
 QF('Which is the <b>correct order</b>?','Collect → Analyze → Graph',['Graph → Collect → Analyze','Analyze → Graph → Collect','Graph → Analyze → Collect'],['First we need data, then we study it, then we draw it.']),
 QF('Why must your data come from <b>trusted</b> sources?','So the information is correct ✔️',['So it looks colourful','So it is longer','So it is faster'],['Wrong data = wrong answers.']),
 QF('Where can you collect data from?','Books, records, surveys, experiments',['Only from strangers online','Only from adverts','Only from games'],['Source = مصدر.']),
 TF('Surveys are a common source to collect data.',true,'Yes: surveys, books, records and experiments.','الاستطلاعات مصدر شائع.'),
 TF('Entertainment videos are a reliable source of data.',false,'No! They are for fun.','فيديوهات الترفيه ليست مصدرًا موثوقًا.'),
 TF('We make a graph <b>before</b> we collect data.',false,'First collect, then analyze, then graph.','نجمع أولًا ثم نحلل ثم نرسم.'),
 TF('Books and articles are reliable sources.',true,'Yes, they are trusted sources.','الكتب والمقالات مصادر موثوقة.')
];

// ---------- 2) Online safety ----------
const SAF=[
 QF('Which one is <b>personal information</b>? 🔒','Your home address',['The weather','A cartoon name','The date of today'],['Personal: name, address, phone, school, birthday.','معلوماتك الشخصية: الاسم والعنوان والمدرسة...']),
 QF('Which one is <b>NOT</b> personal information?','The weather today ☀️',['Your school name','Your phone number','Your address'],['Never share address, phone, school name online.']),
 QF('A <b>spam message</b> is...','an unwanted message from an unknown address with adverts 📩',['a message from your teacher','a message from your mum','a school lesson'],['Spam = رسائل مزعجة غير مرغوب فيها.']),
 QF('What should you do with a <b>spam</b> message?','Ignore it',['Reply with your address','Click every link','Send it to all friends'],['Ignore spam. Do not click.']),
 QF('Someone is unkind to you online. What do you do? 😠','Block the person 🚫',['Be unkind too','Send them your address','Meet them'],['Block = حجب الشخص.']),
 QF('A stranger sends you an unknown video. You must...','tell your parents and NOT open it',['open it to see','send it to friends','download it'],['Unknown file = danger. Tell a grown-up.']),
 QF('Your friend sends a scary photo. You should...','tell your parents to help you',['send it to all friends','copy it to your device','just say thanks'],['Tell a grown-up you trust.']),
 QF('You open an unsafe site by mistake. What is the <b>first</b> step?','Don’t panic and leave the site',['Click more links','Stay and look','Write your name there'],['1) Don’t panic 2) Leave 3) Tell a grown-up.']),
 QF('After leaving an unsafe site you should...','tell your teacher or a family member',['keep it secret','open it again','tell a stranger'],['A grown-up can help you feel safe.']),
 QF('Before you <b>click a link</b> you must be...','careful 👀',['fast','silly','sleepy'],['Do not click links you are unsure of.']),
 QF('Who should see your information on social media?','Only your friends and family 👨‍👩‍👧',['Everybody','Strangers','Anyone who asks'],['Check your <b>privacy settings</b>. خصوصية.']),
 QF('<b>Privacy settings</b> help you...','choose who can see your information 🔐',['make files bigger','play louder','download faster'],['Privacy = خصوصية.']),
 QF('Why can <b>downloading</b> a file be dangerous? 💾','It may have a virus',['It makes the screen blue','It makes the Internet longer','It is always fun'],['Viruses damage your computer or track your information.']),
 QF('A <b>virus</b> can...','damage your computer or track your information 🦠',['make you taller','clean your computer','speed up the Internet'],['Virus = فيروس.']),
 QF('Before you download a file, check that the website is...','trusted ✅',['colourful','new','funny'],['If you are not sure, do NOT download.']),
 QF('After you download a file, where is it saved?','On your computer 💻',['In the sky','Only on the website','Nowhere'],['You can open it later, even without the Internet.']),
 QF('You can talk online using...','email, instant messages and forums',['only letters on paper','only the radio','only a telescope'],['Online communication = الاتصال عبر الإنترنت.']),
 QF('Which devices can connect to the Internet?','Computers, phones and tablets',['Only chairs','Only books','Only pencils'],['Devices = أجهزة.']),
 QF('Before sharing your data online, you must ask...','your teacher or a family member',['a stranger','nobody','all your friends'],['Never share personal data without asking.']),
 TF('You must know who you are chatting with online.',true,'Yes! Some people online are unkind or try to steal information.','لازم تعرف مع مين بتتكلم.'),
 TF('You should share your personal data with all users.',false,'Never! Keep it private.','لا تشارك بياناتك الشخصية مع الجميع.'),
 TF('You use the download feature to block people.',false,'Block = حجب. Download = تحميل.','التحميل ليس للحجب.'),
 TF('Computers and phones can be used to chat online.',true,'Yes, also tablets.','أجهزة للتواصل.'),
 TF('Text messages and instant messages are used to talk to friends.',true,'Yes, they are online communication.','رسائل نصية وفورية.'),
 TF('A spam message is a useful message from your teacher.',false,'Spam is unwanted and comes from unknown addresses.','الرسائل المزعجة غير مرغوبة.')
];

// ---------- 3) Posting, laws, using ICT in a good way ----------
const ETH=[
 QF('<b>Tag</b> is used to...','mention a friend in a post 🏷️',['block a friend','download a file','delete a photo'],['Tag = إشارة لشخص في منشور.']),
 QF('Before you <b>tag</b> a friend, you should...','ask if they agree',['tag them secretly','tag everyone','post first'],['Respect others’ privacy.']),
 QF('Before posting a photo or video, think: is it...','appropriate? Could it hurt or embarrass anyone? 🤔',['funny only','fast','long'],['Think before you post! فكر قبل النشر.']),
 QF('Why must we <b>credit sources</b>?','To say who gave us the information 📖',['To make the page longer','To hide the author','To delete the data'],['Credit = ذكر المصدر. Do it in posts and PowerPoint.']),
 QF('When you use information in a <b>PowerPoint</b> you must...','credit the source',['hide the source','copy and say it is yours','delete the pictures'],['Always credit.']),
 QF('The <b>Cybercrime Law</b> (No. 175 of 2018) makes it illegal to...','hack accounts and spread fake news',['draw pictures','read books','play outside'],['Also stealing personal data. قانون مكافحة جرائم تقنية المعلومات.']),
 QF('Which one is <b>illegal</b>? ⚖️','Hacking someone’s account',['Reading a book','Asking permission','Crediting a source'],['Hacking, data theft, spreading rumours = illegal.']),
 QF('The <b>Personal Data Protection Law</b> (No. 151 of 2020) protects...','people’s privacy 🔐',['only games','only cars','only food'],['Organizations must get permission before using your data.']),
 QF('Organizations must get a person’s <b>permission</b> before...','collecting or using their personal data',['saying hello','making a graph','closing a website'],['قانون حماية البيانات الشخصية.']),
 QF('A <b>positive</b> effect of ICT tools is...','getting information easily 🌍',['eye strain','headaches','wrong answers always'],['Positive = إيجابي.']),
 QF('A <b>negative</b> effect of ICT tools is...','eye strain and headaches 😵',['reading the news','learning easily','downloading photos in one click'],['Negative = سلبي. Take a break!']),
 QF('Using devices for too long can cause...','eye strain and headaches',['stronger eyes','more energy','better sleep'],['Know when to take a break.']),
 QF('What should you do to protect your eyes?','Take breaks from the screen',['Stare closer','Turn the light off','Use it all night'],['Stay active and social.']),
 QF('Sometimes searching on Google...','does not give the correct answer 🔎',['is always right','never works','is a virus'],['Check more than one source.']),
 QF('You may see something online that upsets you. Before opening a new website, ask...','your teacher or a family member',['a stranger','nobody','a robot'],['Be safe.']),
 QF('We must use ICT tools in an ______ way.','ethical (good and honest)',['angry','secret','silly'],['Ethical = أخلاقي.']),
 TF('It isn’t important to credit sources on social media.',false,'It is always important to credit sources.','لازم تذكر المصدر.'),
 TF('You can post information about friends without their permission.',false,'Always ask first.','اسأل أولًا.'),
 TF('You can get eye strain from using devices too long.',true,'Yes, so take breaks.','الإفراط يسبب إجهاد العين.'),
 TF('You must use ICT tools in an ethical way.',true,'Yes, with wisdom and respect.','باستخدام أخلاقي.'),
 TF('You must credit the sources when you share information online.',true,'Yes!','اذكر المصدر.'),
 TF('Hacking accounts is allowed if you are just joking.',false,'It is against the Cybercrime Law.','الاختراق جريمة.')
];

// Banks: E = first half (easy), H = middle, X = mixed with scenarios
const mixQ=list=>factQ(list);
const A={E:[mixQ(DAT.slice(0,9))],H:[mixQ(DAT.slice(9))],X:[mixQ(DAT)]};
const B={E:[mixQ(SAF.slice(0,12))],H:[mixQ(SAF.slice(12))],X:[mixQ(SAF)]};
const C={E:[mixQ(ETH.slice(0,10))],H:[mixQ(ETH.slice(10))],X:[mixQ(ETH)]};

const POOL=[
 ['Best program for tables and graphs?','Excel',['Paint','Word','Calculator']],
 ['Collect → ___ → Graph','Analyze',['Delete','Copy','Print']],
 ['A trusted source of data is...','a survey',['a rumour','a cartoon','an advert']],
 ['Recurring patterns are called...','trends',['viruses','spam','tags']],
 ['Unwanted adverts from an unknown address are...','spam',['tags','graphs','trends']],
 ['Which is personal information?','your address',['the weather','the moon','a cartoon']],
 ['An unknown video from a stranger: you...','tell your parents',['open it','share it','download it']],
 ['To stop an unkind person you...','block them',['tag them','download them','invite them']],
 ['A file with a virus can...','damage your computer',['clean your computer','charge it','make it faster']],
 ['To mention a friend in a post you use...','Tag',['Send','Like','Block']],
 ['Before tagging a friend you...','ask permission',['tag secretly','tag everyone','post first']],
 ['Too much screen time causes...','eye strain',['strong eyes','more friends','speed']],
 ['Law No. 175 of 2018 is about...','Cybercrime',['Cooking','Sports','Travel']],
 ['When you share information you must...','credit the source',['hide the source','delete it','shout']]];

// ---------- Learn tab ----------
const PRE=[
 ['Guess! What do we do <b>after</b> collecting data?','Analyze it',['Throw it away','Hide it'],'Collect → Analyze → Graph!'],
 ['Guess! A <b>spam</b> message is...','an unwanted message with adverts',['a message from your teacher','a lesson'],'Spam = رسالة مزعجة. Ignore it!'],
 ['Guess! A stranger sends you a video. You...','tell your parents',['open it','send it to friends'],'Never open files from people you don’t know.'],
 ['Guess! <b>Tag</b> means...','mention a friend in a post',['block a friend','download a file'],'Ask before you tag!']];
const CHG=[
 ['🔒 Keep my address private',0,'Safe ✅ Personal information stays private.'],
 ['🚫 Block an unkind person',0,'Safe ✅ Blocking protects you.'],
 ['🙋 Ask a grown-up before sharing data',0,'Safe ✅ Always ask first.'],
 ['⚠️ Leave an unsafe website and tell a family member',0,'Safe ✅ Don’t panic, leave, tell.'],
 ['🔗 Click a link from a stranger',1,'Unsafe ❌ Never click links you are unsure of.'],
 ['📎 Open a file from someone you don’t know',1,'Unsafe ❌ It may have a virus.'],
 ['🏠 Tell everyone my address',1,'Unsafe ❌ Personal information is private.'],
 ['🏷️ Tag a friend without asking',1,'Unsafe ❌ Respect their privacy, ask first.'],
 ['⬇️ Download from a site I don’t trust',1,'Unsafe ❌ It may have a virus.'],
 ['🎭 Share a friend’s photo without permission',1,'Unsafe ❌ Ask first.']];
const LABN={pre:'🔮 Guess',sort:'🎨 Safe or Unsafe'};
function labsProgress(){const el=$('labsProg');if(el)el.textContent='Your missions: '+Object.keys(LABN).map(k=>(labIsDone(k)?'✅ ':'⬜ ')+LABN[k]).join(' · ');}
const LEARN=`<style>
.card{background:#fff;border:4px solid var(--c,#c4b5fd);border-radius:20px;padding:10px 12px;margin:10px 0}.card h3{margin:0 0 6px}
.card li{margin:4px 0;line-height:1.5}.ar{display:block;color:#6b7280;font-size:14px}
.lab{background:#fff;border:3px solid #fbcfe8;border-radius:20px;padding:10px;margin:12px 0}
.flow{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;font-weight:800;margin:6px 0}.flow span{background:#ede9fe;border-radius:14px;padding:6px 12px}
.bins{display:grid;grid-template-columns:repeat(2,1fr);gap:6px}.bin h4{margin:2px 0}
</style>
<h2>💻 ICT · Term 1 Revision</h2>
<div class="row" style="align-items:center;gap:8px"><div style="width:70px;flex:none">${OWL}</div><div class="bubble">Hi <b id="nm">Champ</b>! I am <b>Ollie</b>. Let’s revise ICT together: data, staying safe online and using ICT in a good way. 🚀 ${playBtn('intro','🔊 Listen to Ollie')}</div></div>
<div class="lab"><h3>🔮 1) Guess first!</h3><p style="margin:2px 0">No hearts, no stress. Just guess!</p><div id="pre"></div></div>
<div class="card" style="--c:#a5b4fc"><h3>📊 1) Data ${playBtn('d','🔊 Listen')}</h3>
<div class="flow"><span>📚 Collect</span><span>➡️</span><span>🔍 Analyze</span><span>➡️</span><span>📈 Graph</span></div>
<ul><li>Sources: books, records, surveys, experiments <span class="ar">كتب، سجلات، استطلاعات، تجارب</span></li>
<li>Always use <b>trusted sources</b> ✅ <span class="ar">مصادر موثوقة</span></li>
<li>Analyze = review the findings and explain them. Look for <b>trends</b> (recurring patterns) <span class="ar">الاتجاهات = الأنماط المتكررة</span></li>
<li><b>Excel</b> makes tables and graphs. A <b>bar graph</b> compares things easily 📊</li></ul></div>
<div class="card" style="--c:#6ee7b7"><h3>🛡️ 2) Stay safe online ${playBtn('s','🔊 Listen')}</h3>
<ul><li>Communicate with computers, phones, tablets: email, instant messages, forums</li>
<li><b>Personal information</b>: name, address, phone, school, birthday 🔒 <span class="ar">لا تشاركها</span></li>
<li>Be kind. <b>Block</b> unkind people 🚫 and <b>ignore spam</b> 📩</li>
<li>Don’t click links you are unsure of. Unsafe site? <b>Don’t panic → Leave → Tell</b> 👨‍👩‍👧</li>
<li>Check your <b>privacy settings</b>: only friends and family see your info</li>
<li><b>Download</b> only from trusted sites. Files may have <b>viruses</b> 🦠</li></ul></div>
<div class="card" style="--c:#fcd34d"><h3>🤝 3) Use ICT in a good way ${playBtn('g','🔊 Listen')}</h3>
<ul><li>Think before you post. Is it appropriate? Could it hurt anyone?</li>
<li><b>Tag</b> = mention a friend. Ask them first! 🏷️</li>
<li><b>Credit the sources</b> in posts and PowerPoint 📖 <span class="ar">اذكر المصدر</span></li>
<li>Laws ⚖️: <b>Cybercrime Law</b> No. 175 (2018) · <b>Data Protection Law</b> No. 151 (2020)</li>
<li>Positive: information is easy to find. Negative: eye strain, headaches, wrong answers. Take breaks! 😴</li></ul></div>
<div class="lab"><h3>🎨 2) Safe or Unsafe?</h3><p style="margin:2px 0">Tap a card, then tap its box.</p><div id="sort"></div></div>
<div class="prog" id="labsProg"></div>`;
function learnInit(){
  wirePlay($('learn'));
  const sn=()=>{const e=$('nm');if(e&&e.textContent!==LESSON.child)e.textContent=LESSON.child;};sn();setInterval(sn,400);
  preTest('pre',PRE,{n:(i,t)=>`Guess ${i} of ${t}`,good:'🎯 Wow, good guess!',guess:'🤔 Nice try! Here is the answer:',done:'✅ Guessing done! Now read the cards.'});
  sortLab('sort',{bins:['✅ Safe','❌ Unsafe'],items:CHG},{left:n=>`Cards left: ${n}`,now:'Now tap the right box 👇',first:'Tap a card first 👆',done:'🎨 All sorted! You are a safe surfer!'});
  labsProgress();
}
const LESSON={ui:'en',child:'Champ',key:'ict4_t1_nov_v1',finite:8,
 title:'💻 ICT Adventure: Term 1',
 css:'#homeBtn{display:none}body{background:linear-gradient(180deg,#ede9fe,#e0f2fe)}header{background:linear-gradient(135deg,#4f46e5,#06b6d4 60%,#22c55e);box-shadow:0 6px 0 #3730a3}nav button{color:#4338ca;box-shadow:0 3px 0 #c7d2fe}h2{color:#4338ca}h3{color:#0e7490}.bubble{background:#eef2ff;border-color:#a5b4fc}.bubble:before{border-right-color:#a5b4fc!important}.qbox{background:#f5f3ff}',
 mX:'Finish the guessing game and the Safe or Unsafe sort',labs:['pre','sort'],
 tabs:['🦉 Learn','📊 Data','🛡️ Online Safety','🤝 Good Use'],
 secs:[{h:'📊 Data: collect, analyze, graph',short:'Data',intro:'Trusted sources, <b>trends</b>, Excel and bar graphs.'},
       {h:'🛡️ Protection from Internet risks',short:'Online Safety',intro:'Personal information, spam, blocking, links, privacy settings and downloads.'},
       {h:'🤝 Using ICT in a good way',short:'Good Use',intro:'Tagging, crediting sources, the laws, and positive and negative effects.'}],
 stk:[['🎯','First Star'],['📊','Data Detective'],['🔍','Trend Finder'],['🛡️','Safety Hero'],['🔒','Privacy Guard'],['🤝','Kind Surfer'],['⚖️','Law Star'],['🦉','Owl Explorer'],['🔥','On Fire'],['⚡','Lightning'],['👑','ICT Champion'],['🏆','Superstar']],
 learnHTML:LEARN,banks:[A,B,C],pool:POOL};
