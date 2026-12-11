// Per lesson and level: how many distinct questions the flow can draw (needs 5) and the smallest option count.
// node tests/flow_qcount.js FILE.html
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();await pg.goto('file://'+process.argv[2]);await pg.waitForTimeout(600);
 const r=await pg.evaluate(()=>__flow.LS.map((L,i)=>'L'+(i+1)+' '+['E','H','X'].map((k,lv)=>{const seen=new Set();let mo=9,bad=0;
   for(let t=0;t<400;t++){const q=pick(L.q[k])(lv?4:3);seen.add(q.q+q.ans);mo=Math.min(mo,q.opts.length);if(!q.opts.includes(q.ans)||/\{\{|undefined/.test(q.q+q.opts.join()))bad++;}
   return k+':'+seen.size+'q/'+mo+'opt'+(bad?' BAD'+bad:'');}).join('  ')));
 console.log(r.join('\n'));await b.close();})();
