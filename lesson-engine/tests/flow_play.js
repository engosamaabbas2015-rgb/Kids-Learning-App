const {chromium}=require('playwright');
const [file,shots,demo]=process.argv.slice(2);
(async()=>{
 const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
 const pg=await b.newPage({viewport:{width:400,height:820}});
 const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 const pop=async()=>{await pg.evaluate(()=>{let n=0;while(document.getElementById('ov').classList.contains('on')&&n++<20)document.getElementById('popOk').click()});};
 const _c=pg.click.bind(pg);pg.click=async(a,o)=>{await pop();return _c(a,o)};
 await pg.goto('file://'+file);await pg.waitForTimeout(800);
 // course profile card may appear
 if(await pg.locator('#cpGate').count()&&await pg.locator('#cpGate').isVisible()){await pg.fill('#cpName','Test');await pg.click('#cpGate button[data-g="m"]');await pg.waitForTimeout(500);}
 await pg.screenshot({path:shots+'/0_guess.png'});
 // guesses
 for(let k=0;k<12;k++){const o=await pg.$('#flPre .opts button');if(!o)break;await o.click();await pg.click('#flPre .fb button');}
 await pg.click('#flToMap');await pg.waitForTimeout(400);
 await pg.locator('.fl-map').screenshot({path:shots+'/1_map.png'});
 const nL=await pg.evaluate(()=>__flow.LS.filter(l=>!l.locked).length);
 for(let L=0;L<nL;L++){
  if(L===0)await pg.click('.fl-node[data-i="0"]',{force:true});
  await pg.waitForTimeout(2500);
  const hl=await pg.evaluate(()=>{const n=document.querySelector('.fl-part.live');const k=document.querySelector('.fl-k.now');return (n?n.dataset.p:'none')+' word:'+(k?k.textContent:'-')});
  console.log('L'+L,'explain highlight after 2.5s:',hl);
  if(L===0){for(const t of [5,6,9]){await pg.waitForTimeout(t*1000-2500>0?3000:0);const h=await pg.evaluate(()=>{const n=document.querySelector('.fl-part.live');const k=document.querySelector('.fl-k.now');return (n?n.dataset.p:'none')+' word:'+(k?k.textContent:'-')});console.log('  later:',h);}await pg.screenshot({path:shots+'/2_explain.png'});}
  await pg.click('#flNext');await pg.waitForTimeout(300);
  if(await pg.$('#flFc')){   // flashcards: flip each card; first one goes back once ("Again")
    let n=0,again=false;
    while(await pg.$('#flFc .fl-fc')&&n++<60){
      if(L===0&&n===1)await pg.screenshot({path:shots+'/2b_card_front.png'});
      await pg.click('#flFc .fl-fc');await pg.waitForTimeout(700);
      if(L===0&&n===1)await pg.screenshot({path:shots+'/2c_card_back.png'});
      if(!again){again=true;await pg.click('#flFcNo');}else await pg.click('#flFcOk');}
    console.log('L'+L,'flashcards:',(await pg.innerText('#flFc')).replace(/\n/g,' ').slice(0,80));
    await pg.click('#flNext');await pg.waitForTimeout(300);}
  for(let k=0;k<6;k++){if(!await pg.$('#flEar'))break;const t=await pg.evaluate(()=>__fh[0]);await pg.locator('#flBody .opts button',{hasText:t}).first().click({force:true});await pg.click('#flBody .fb button');}
  if(L===0)await pg.screenshot({path:shots+'/3_listen_done.png'});
  await pg.click('#flNext');await pg.waitForTimeout(300);
  const items=await pg.evaluate(L=>__flow.LS[L].sort.items.map(x=>[x[0],x[1]]),L);
  for(const [t,j] of items){await pg.locator('#flSort .chips button',{hasText:t}).first().click({force:true});await pg.locator('#flSort .bin').nth(j).click({force:true});}
  if(L===0)await pg.screenshot({path:shots+'/4_boxes.png'});
  await pg.click('#flNext');await pg.waitForTimeout(300);
  for(let lv=0;lv<3;lv++){
   if(L===1&&lv===1){await pg.screenshot({path:shots+'/5_medium.png'});await pg.click('#flSkip');console.log('L1 skipped at medium');break;}
   for(let k=0;k<5;k++){const a=await pg.evaluate(()=>__fq.ans);
     if(k===0&&lv===0){const w=await pg.$$('#flBody .opts button');for(const x of w){if(await x.innerHTML()!==a){await pop();await x.click();break;}}}
     const btns=await pg.$$('#flBody .opts button');let hit=false;for(const x of btns){if(await x.innerHTML()===a){await pop();await x.click();hit=true;break;}}
     if(!hit)console.log('NO ANSWER MATCH',a);
     await pg.click('#flBody .fb button');}
   if(lv<2)await pg.click('#flNext');
  }
  await pg.waitForTimeout(500);
  const ban=await pg.evaluate(()=>{const x=document.querySelector('.fl-banner');return x?x.textContent:document.querySelector('#flow').innerText.slice(0,120)});
  console.log('after L'+L+':',ban);
 }
 await pg.waitForTimeout(400);
 await pg.evaluate(()=>{const o=document.getElementById('popOk');while(document.getElementById('ov').classList.contains('on'))document.getElementById('popOk').click()});
 await pg.screenshot({path:shots+'/6_end.png'});
 await pg.evaluate(()=>__flow.map());await pg.waitForTimeout(300);
 await pg.locator('.fl-map').screenshot({path:shots+'/7_map_after.png'});
 console.log('earned',await pg.evaluate(()=>S.earned.join(',')),'flow',await pg.evaluate(()=>JSON.stringify(S.flow.stars)));
 console.log('errors',errs.slice(0,5));
 await b.close();
})();
