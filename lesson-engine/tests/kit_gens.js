// node tests/kit_gens.js core,math [N] : every generator in GEN (and every spec question) produces valid questions: right answer present once, no duplicate/empty options, no 'undefined'/'NaN'.
const fs=require('fs');const KITS=(process.argv[2]||'core,math').split(',');const src=KITS.map(k=>fs.readFileSync(__dirname+'/../kits/'+k+'.js','utf8')).join('\n');
const N=+process.argv[3]||2000;
const core=`const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const pick=a=>a[Math.floor(Math.random()*a.length)];const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};`

;
const m=fs.readFileSync(__dirname+'/../core.js','utf8');const i0=m.indexOf('function mk(');const mkSrc=m.slice(i0,m.indexOf('\n}\n',i0)+3);
const run=new Function(core+mkSrc+'\nfunction factQ(list){return n=>{const f=pick(list);return mk(f[0],f[1],f[2],f[3],n);};}\n'+src+'\nreturn {GEN,tplGen,staticGen,factsGen};');
const {GEN}=run();if(process.env.SAMPLE){for(const k of process.env.SAMPLE.split(",")){for(let i=0;i<2;i++){const q=GEN[k](4);console.log(k,q.q.replace(/<[^>]+>/g,""),"=>",q.ans,"|",q.opts.join(" ; "));for(const [o,t] of Object.entries(q.trap))console.log("    ",o,"::",t);}}process.exit(0);}let bad=0;
for(const [name,g] of Object.entries(GEN)){let b=0,ex;for(let k=0;k<N;k++){let q;try{q=g(4);}catch(e){b++;ex=e.message;continue;}
  const s=JSON.stringify(q);const o=q.opts||q.o||q.options||[];
  if(o.length<3||!o.includes(q.ans)||new Set(o).size!==o.length||o.some(x=>!String(x).trim())){b++;ex=ex||'options: '+JSON.stringify(q).slice(0,200);}
  if(/undefined|NaN|Infinity\b(?!\))/.test(s.replace(/∞/g,''))){b++;ex=ex||s.slice(0,160);}}
 console.log(name.padEnd(12),b?'BAD '+b+' e.g. '+ex:'ok');bad+=b;}
console.log(bad?'FAILED':'all generators ok');process.exit(bad?1:0);
