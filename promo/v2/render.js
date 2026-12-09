// node render.js FONTS_DIR GSAP_JS FRAMES_DIR(map_guess/lab/hint jpg @30fps) OUT_DIR [fps]
// Renders promo/v2/index.html frame by frame (GSAP timeline seeked), then: ffmpeg -framerate 30 -i OUT/%05d.jpg -i voiceover_eg.mp3 ...
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const [FONTS,GSAP,FR,OUT,FPS='30']=process.argv.slice(2);const fps=+FPS;const D=path.dirname(path.resolve(__filename));
const html=fs.readFileSync(D+'/index.html','utf8').replaceAll('{{FONTS}}','file://'+FONTS).replaceAll('{{GSAP}}','file://'+GSAP).replaceAll('{{IMG}}','file://'+path.resolve(D,'../img'));
fs.mkdirSync(OUT,{recursive:true});const page=path.join(OUT,'_page.html');fs.writeFileSync(page,html);
const CL=[[12.72,15.78,'map_guess',2.0,3.0],[15.78,20.72,'lab',0.8,1.9],[20.72,30.05,'hint',0.5,1.35]];
const cnt={};for(const c of CL)cnt[c[2]]=fs.readdirSync(path.join(FR,c[2])).length;
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1350}});
 await pg.goto('file://'+page);await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(500);
 const N=Math.ceil(44.2*fps);let last='';
 const F0=+(process.env.F0||0),F1=+(process.env.F1||N);
 for(let f=F0;f<Math.min(N,F1);f++){const t=f/fps;const c=CL.find(c=>t>=c[0]&&t<c[1]);
  if(c){const i=Math.min(cnt[c[2]],Math.max(1,Math.round((c[3]+(t-c[0])*c[4])*30)+1));const src='file://'+path.join(FR,c[2],String(i).padStart(5,'0')+'.jpg');
   if(src!==last){last=src;await pg.evaluate(async s=>{const im=document.getElementById('fr');im.src=s;await im.decode();},src);}}
  await pg.evaluate(t=>window.seek(t),t);
  await pg.screenshot({path:path.join(OUT,String(f+1).padStart(5,'0')+'.jpg'),type:'jpeg',quality:90});
  if(f%150===0)console.log('frame',f,'/',N);}
 await b.close();console.log('done',N);})();
