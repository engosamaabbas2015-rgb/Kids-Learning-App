// Student-style check of a German Grade 4 flow (journey map) on a phone: old saved progress, stale states, every button, reloads, overflow.
// node tests/flow_student_de.js NEW.html [OLD.html] SHOTS
const {chromium}=require('playwright');
const [file,old,shots]=process.argv.slice(2);
(async()=>{
 const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
 const ctx=await b.newContext({viewport:{width:360,height:740},hasTouch:true,isMobile:true,deviceScaleFactor:1});
 const pg=await ctx.newPage();const errs=[];let step='start';
 pg.on('pageerror',e=>errs.push(step+': '+e.message));pg.on('console',m=>{if(m.type()==='error'&&!/api\/me/.test(m.text()))errs.push(step+': '+m.text())});
 const pop=async()=>{await pg.evaluate(()=>{let n=0;const o=document.getElementById('ov');while(o&&o.classList.contains('on')&&n++<20){const b=document.getElementById('popOk')||o.querySelector('button');if(!b)break;b.click();}});};
 const tap=async s=>{await pop();await pg.locator(s).first().tap();await pg.waitForTimeout(250);};
 const gate=async()=>{if(await pg.locator('#cpGate').count()&&await pg.locator('#cpGate').isVisible()){await pg.fill('#cpName','Test');await pg.tap('#cpGate button[data-g="m"]');await pg.waitForTimeout(400);}};
 const over=async n=>{const w=await pg.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);if(w[0]>w[1]+1)errs.push(n+': horizontal overflow '+w);};
 const ok=async n=>{const t=await pg.evaluate(()=>({flow:!!document.querySelector('#flow')&&document.querySelector('#flow').innerHTML.length>50,pills:[...document.querySelectorAll('header .pill')].map(p=>p.textContent.trim())}));
   if(!t.flow)errs.push(n+': flow empty');if(t.pills.some(p=>!p))errs.push(n+': blank header pill '+JSON.stringify(t.pills));return t;};
 // 1) old build: random student clicks, then open the new build with that saved progress
 if(old&&old!=='-'){step='old';await pg.goto('file://'+old);await pg.waitForTimeout(700);await gate();
   for(let k=0;k<120;k++){await pop();const bs=await pg.$$('button:visible');const c=bs.filter(()=>1);if(!c.length)break;const x=c[Math.floor(Math.random()*c.length)];
     const t=(await x.textContent())||'';if(/بدء من جديد|ابدأ من جديد|reset|مسح/i.test(t))continue;try{await x.click({timeout:800});}catch(e){}}
   step='new after old';await pg.goto('file://'+file);await pg.waitForTimeout(900);await gate();console.log('after old progress:',JSON.stringify(await ok('after old')));await pg.screenshot({path:shots+'/s0_after_old.png'});}
 if(!old||old==='-'){await pg.goto('file://'+file);await pg.waitForTimeout(800);await gate();}
 // 2) stale / odd saved states
 const key=await pg.evaluate(()=>LESSON.key);
 for(const bad of [{fin:{pAE:{r:0,d:[1],m:0,n:8}}},{flow:{at:{i:7,s:9},lv:{0:5},done:{0:1,9:1},stars:{}}},{flow:null,explored:null},{flow:{at:{i:3,s:2},pre:true,done:{0:1,1:1,2:1}}}]){
   step='stale '+JSON.stringify(bad).slice(0,40);
   await pg.evaluate(([k,v])=>{let s={};try{s=JSON.parse(localStorage.getItem(k))||{};}catch(e){}localStorage.setItem(k,JSON.stringify(Object.assign(s,v)));},[key,bad]);
   await pg.reload();await pg.waitForTimeout(800);await gate();await ok(step);}
 await pg.evaluate(k=>localStorage.removeItem(k),key);await pg.reload();await pg.waitForTimeout(800);await gate();
 // 3) fresh student, phone, every button
 step='guess';for(let k=0;k<12;k++){const o=await pg.$('#flPre .opts button');if(!o)break;await o.tap();await tap('#flPre .fb button');}
 await over('guess');await tap('#flToMap');step='map';await over('map');await pg.screenshot({path:shots+'/s1_map.png'});
 await tap('#flGuess');step='guess again';await pg.screenshot({path:shots+'/s1b_guess_again.png'});console.log('guess again:',(await pg.locator('#flow').innerText()).slice(0,200).replace(/\n/g,' / '));if(!await pg.$('#flPre'))errs.push('guess node did not open guess');await tap('#flToMap').catch(()=>errs.push('no map button after reopening guess'));
 await pg.locator('.fl-node[data-i="2"]').tap({force:true});await pg.waitForTimeout(300);
 if(await pg.$('.fl-lhead')){await pg.locator('#homeBtn').tap();await pg.waitForTimeout(400);if(!await pg.$('.fl-map'))errs.push('open node 3 + Home did not return to the map');}   // all lessons open (paid site)
 else{const lm=await pg.evaluate(()=>$('flMsg')&&$('flMsg').innerText);if(!lm)errs.push('locked node gave no message');}                                 // demo: paid Lektion locked
 if(await pg.$('#flFinal')){await pg.locator('#flFinal').tap();await pg.waitForTimeout(200);}
 step='node tap';await pg.locator('.fl-node[data-i="0"]').tap({force:true});await pg.waitForTimeout(400);if(!await pg.$('.fl-lhead'))errs.push('tapping node 1 did not open the lesson');
 step='home in lesson';await pg.locator('#homeBtn').tap();await pg.waitForTimeout(400);if(!await pg.$('.fl-map'))errs.push('Home inside a lesson did not go back to the map');
 await pg.locator('.fl-node[data-i="0"]').tap({force:true});await pg.waitForTimeout(400);
 await tap('#flBack');step='start label';await pg.locator('.fl-st:has(.fl-node[data-i="0"]) .fl-lab').tap({force:true});await pg.waitForTimeout(400);if(!await pg.$('.fl-lhead'))errs.push('Start label did not open the lesson');console.log('after start label:',(await pg.locator('#flow').innerText()).slice(0,160).replace(/\n/g,' / '));
 step='explain';await over('explain');await pg.screenshot({path:shots+'/s2_explain.png'});
 await tap('#flPlay');await tap('#flRe');await pg.locator('.fl-part').nth(2).tap();await pg.waitForTimeout(300);
 const live=await pg.evaluate(()=>[...document.querySelectorAll('.fl-part')].findIndex(p=>p.classList.contains('live')));if(live!==2)errs.push('tapping card 3 did not jump the voice there (live='+live+')');
 step='reload mid explain';await pg.reload();await pg.waitForTimeout(900);await gate();if(!await pg.$('.fl-lhead'))errs.push('reload in lesson went back to map');
 step='steps bar';const sb=await pg.$$('.fl-steps button:not([disabled])');for(const x of sb){await x.tap();await pg.waitForTimeout(150);}
 await pg.locator('.fl-steps button').first().tap();await tap('#flNext');
 step='cards';let seenN=[];for(let k=0;k<20&&await pg.$('.fl-fc');k++){seenN.push(await pg.locator('.fl-fcn').innerText());await pg.locator('.fl-fc').tap();await pg.waitForTimeout(550);
   if(k===0)await pg.screenshot({path:shots+'/s3_card.png'});await tap(k<2?'#flFcNo':'#flFcOk');}
 console.log('card counter:',seenN.join(' | '));if(await pg.$('#flFcRe')){await tap('#flFcRe');if(!await pg.$('.fl-fc'))errs.push('cards again did not restart');}
 await over('cards');await tap('#flNext');
 step='listen';for(let k=0;k<8;k++){if(!await pg.$('#flEar'))break;await tap('#flEar');const t=await pg.evaluate(()=>__fh[0]);await pop();await pg.locator('#flBody .opts button',{hasText:t}).first().tap();await pg.waitForTimeout(150);await tap('#flBody .fb button');}
 await over('listen');await tap('#flNext');
 step='boxes';for(let k=0;k<40;k++){const it=await pg.$('#flSort .chips button:not(.done):not([disabled])');if(!it)break;await pop();await it.tap();
   const ans=await pg.evaluate(()=>{const c=document.querySelector('#flSort .chips button.sel');return c?c.dataset.b:null;});
   const bins=await pg.$$('#flSort .bin');if(!bins.length)break;await bins[ans!=null?+ans:0].tap().catch(()=>{});await pg.waitForTimeout(120);}
 await over('boxes');await pg.screenshot({path:shots+'/s4_boxes.png'});await tap('#flNext');
 step='quiz';for(let lv=0;lv<3;lv++){for(let q=0;q<12;q++){await pop();const o=await pg.$$('#flBody .opts button');if(!o.length)break;
     const ans=await pg.evaluate(()=>__fq&&__fq.ans);let hit=null;for(const x of o)if((await x.innerHTML())===ans)hit=x;
     if(q===0&&lv===0){await o.find(x=>x!==hit).tap();await pg.waitForTimeout(150);}
     await (hit||o[0]).tap();await pg.waitForTimeout(150);await pop();const nb=await pg.$('#flBody .fb button');if(nb)await nb.tap();
     if(lv===1&&q===1){step='reload mid quiz';await pg.reload();await pg.waitForTimeout(900);await gate();const lb=await pg.evaluate(()=>(document.querySelector('.fl-lvbar .on')||{}).textContent);console.log('after reload in medium:',lb);step='quiz';}}
   await over('quiz lv'+lv);await pop();const n=await pg.$('#flNext');if(n&&lv<2)await n.tap();}
 await pg.screenshot({path:shots+'/s5_end.png'});
 step='end screen';await pop();const mb=await pg.$('#flMap');if(mb)await mb.tap();
 step='header';await tap('#hStk');if(!await pg.evaluate(()=>$('stk').classList.contains('on')))errs.push('stickers pill did not open stickers');await tap('#stk .backL');
 if(!await pg.evaluate(()=>$('learn').classList.contains('on')))errs.push('back from stickers failed');
 if(await pg.$('#thm')){await tap('#thm');await tap('#thm');}
 const home=await pg.evaluate(()=>{const a=document.getElementById('homeBtn');return a?[a.textContent,a.getAttribute('href')]:null;});console.log('home pill:',home);if(!home)errs.push('no home pill');
 await over('final');console.log('errors',errs.length?errs:'none');await b.close();})();
