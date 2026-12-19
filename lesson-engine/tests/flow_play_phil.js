// End-to-end play of a philosophy chapter in the lesson flow (mind-map mode, steps explain→recall→boxes→quiz).
// node tests/flow_play_phil.js FILE.html SHOTS_DIR
const {chromium}=require('playwright');
const [file,shots]=process.argv.slice(2);
(async()=>{
 const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
 const pg=await b.newPage({viewport:{width:400,height:820}});
 const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 const pop=async()=>{await pg.evaluate(()=>{let n=0;const o=document.getElementById('ov');while(o&&o.classList.contains('on')&&n++<20)document.getElementById('popOk').click()});};
 const _c=pg.click.bind(pg);pg.click=async(a,o)=>{await pop();return _c(a,o)};
 await pg.goto('file://'+file);await pg.waitForTimeout(800);
 if(await pg.locator('#cpGate').count()&&await pg.locator('#cpGate').isVisible()){await pg.fill('#cpName','Test');await pg.click('#cpGate button[data-g="f"]');await pg.waitForTimeout(500);}
 await pg.screenshot({path:shots+'/0_guess.png'});
 for(let k=0;k<12;k++){const o=await pg.$('#flPre .opts button');if(!o)break;await o.click();await pg.click('#flPre .fb button');}
 await pg.click('#flToMap');await pg.waitForTimeout(400);
 await pg.locator('.fl-mind').screenshot({path:shots+'/1_map.png'});
 // every lesson is open in any order (Osama, Dec 19): node 4 opens straight away, then back to the map
 await pg.click('.fl-mn[data-i="3"]',{force:true});await pg.waitForTimeout(300);console.log('node 4 opens:',!!await pg.$('.fl-lhead'));await pg.evaluate(()=>__flow.map());await pg.waitForTimeout(200);
 const nL=await pg.evaluate(()=>__flow.LS.length);
 for(let L=0;L<nL;L++){
  if(L===0)await pg.click('#flGo');
  await pg.waitForTimeout(2500);
  const hl=await pg.evaluate(()=>{const n=document.querySelector('.fl-part.live');const k=document.querySelector('.fl-k.now');return (n?n.dataset.p:'none')+' word:'+(k?k.textContent:'-')});
  console.log('L'+L,'explain after 2.5s:',hl);
  if(L===0)await pg.screenshot({path:shots+'/2_explain.png'});
  await pg.click('#flNext');await pg.waitForTimeout(300);
  // recall: open every card
  // flashcards: flip each, first one 'again' once, then 'I knew it' until the deck is empty
  for(let k=0;k<30&&await pg.$('.fl-fc');k++){if(L===0&&k===0)await pg.screenshot({path:shots+'/3_card_front.png'});
   await pg.click('.fl-fc');await pg.waitForTimeout(550);if(L===0&&k===0)await pg.screenshot({path:shots+'/3_card_back.png'});
   await pg.click(k===0?'#flFcNo':'#flFcOk');}
  if(L===0){console.log('cards:',await pg.evaluate(()=>$('flFc').innerText.trim()));await pg.screenshot({path:shots+'/3_recall.png'});}
  await pg.click('#flNext');await pg.waitForTimeout(300);
  const items=await pg.evaluate(L=>__flow.LS[L].sort.items.map(x=>[x[0],x[1]]),L);
  for(const [t,j] of items){await pg.locator('#flSort .chips button',{hasText:t}).first().click({force:true});await pg.locator('#flSort .bin').nth(j).click({force:true});}
  const sd=await pg.evaluate(()=>$('flSort').innerText.includes('📦'));if(!sd)console.log('  boxes NOT finished');
  if(L===0||L===5)await pg.screenshot({path:shots+`/4_boxes_L${L}.png`,fullPage:false});
  await pg.click('#flNext');await pg.waitForTimeout(300);
  for(let lv=0;lv<3;lv++){
   if(L===1&&lv===1){await pg.screenshot({path:shots+'/5_medium.png'});await pg.click('#flSkip');console.log('L1 skipped at medium');break;}
   const seen=[];
   for(let k=0;k<5;k++){
     if(!await pg.$('#flBody .opts button'))break;
     const q=await pg.evaluate(()=>[__fq.q,__fq.ans,__fq.opts.length]);seen.push(q[2]);
     const btns=await pg.$$('#flBody .opts button');let hit=false;for(const x of btns){if(await x.innerHTML()===q[1]){await pop();await x.click();hit=true;break;}}
     if(!hit)console.log('NO ANSWER MATCH',q);
     await pg.click('#flBody .fb button');}
   console.log(`  L${L} lv${lv}: ${seen.length} questions, options ${seen.join(',')}`);
   if(lv<2)await pg.click('#flNext');
  }
  await pg.waitForTimeout(500);
  const ban=await pg.evaluate(()=>{const x=document.querySelector('.fl-banner');return x?x.innerText.replace(/\n/g,' / '):document.querySelector('#flow').innerText.slice(0,120)});
  console.log('after L'+L+':',ban);
 }
 await pg.waitForTimeout(400);await pop();
 await pg.screenshot({path:shots+'/6_end.png'});
 if(await pg.$('#flFin')){await pg.click('#flFin');await pg.waitForTimeout(300);console.log('final button opens:',await pg.evaluate(()=>document.querySelector('section.on').id));
   await pg.screenshot({path:shots+'/8_challenge.png'});await pg.click('#chal .backL');}
 console.log('nav visible:',await pg.evaluate(()=>getComputedStyle($('nav')).display));
 await pg.click('#hStk');await pg.waitForTimeout(300);console.log('sticker pill opens:',await pg.evaluate(()=>document.querySelector('section.on').id));
 await pg.screenshot({path:shots+'/9_stickers.png'});await pg.click('#stk .backL');
 await pg.evaluate(()=>__flow.map());await pg.waitForTimeout(300);
 await pg.locator('.fl-mind').screenshot({path:shots+'/7_map_after.png'});
 console.log('earned',await pg.evaluate(()=>S.earned.join(',')),'stars',await pg.evaluate(()=>JSON.stringify(S.flow.stars)));
 console.log('errors',errs.slice(0,5));
 await b.close();
})();
