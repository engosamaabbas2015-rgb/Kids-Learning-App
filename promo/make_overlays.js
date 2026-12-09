// node make_overlays.js FONTS_DIR(with @fontsource/baloo-bhaijaan-2 + aref-ruqaa in node_modules) OUT_DIR scenes.json
const {chromium}=require('playwright'),fs=require('fs');
const F=process.argv[2],OUT=process.argv[3];
const sc=JSON.parse(fs.readFileSync(process.argv[4],'utf8'));
const css=`@font-face{font-family:B;src:url(data:font/woff2;base64,${fs.readFileSync(F+'/node_modules/@fontsource/baloo-bhaijaan-2/files/baloo-bhaijaan-2-arabic-800-normal.woff2').toString('base64')})}
@font-face{font-family:R;src:url(data:font/woff2;base64,${fs.readFileSync(F+'/node_modules/@fontsource/aref-ruqaa/files/aref-ruqaa-arabic-700-normal.woff2').toString('base64')})}
*{margin:0;box-sizing:border-box}body{width:1080px;height:1350px;font-family:B;direction:rtl;position:relative;overflow:hidden;background:transparent}
.t{position:absolute;top:56px;left:50%;transform:translateX(-50%);background:#061C2E;color:#fff;font-size:64px;line-height:1.25;padding:18px 44px;border-radius:28px;border:4px solid #F5B83D;white-space:nowrap;box-shadow:0 10px 30px #0006}
.t b{color:#F5B83D;font-weight:inherit}
.sub{position:absolute;top:210px;left:50%;transform:translateX(-50%);background:#F5B83D;color:#061C2E;font-size:44px;padding:8px 30px;border-radius:22px;white-space:nowrap}
.cap{position:absolute;bottom:40px;left:40px;right:40px;background:rgba(6,28,46,.88);color:#EDF3F8;font-size:40px;line-height:1.5;padding:20px 30px;border-radius:24px;text-align:center}
.brand{position:absolute;bottom:0;left:52px;transform:translateY(-200%);}
.win{position:absolute;left:50%;top:330px;width:500px;height:923px;margin-left:-250px;border-radius:44px;box-shadow:0 0 0 14px #1d3b55,0 0 0 18px #F5B83D,0 0 0 2000px #061C2E}
.grid{position:absolute;inset:0;background-image:linear-gradient(#ffffff08 2px,transparent 2px),linear-gradient(90deg,#ffffff08 2px,transparent 2px);background-size:60px 60px}`;
const cap=s=>`<div class="cap">${s}</div>`;
const pages={
 s1:`<div class="t">درس المدرسة… <b>لعبة؟</b></div>`+cap(sc.s1),
 s2:`<div class="t">منهج المدرسة <b>ألعاب بالصوت</b></div><div class="sub">ابتدائي · إعدادي · ثانوي · عربي · English · Deutsch</div>`+cap(sc.s2),
 s3:`<div class="win"></div><div class="grid"></div><div class="t">🗺️ خريطة + <b>تخمين</b></div>`+cap(sc.s3),
 s4:`<div class="win"></div><div class="grid"></div><div class="t">🧪 توقّع ← شوف ← <b>فسّر</b></div>`+cap(sc.s4),
 s5:`<div class="win"></div><div class="grid"></div><div class="t">💡 <b>تلميح</b> عند الخطأ</div>`+cap(sc.s5),
 s6:`<div class="t">📲 ابعت <b>الصف والمادة</b></div><div class="sub">🎁 درس تجريبي مجاني</div>`+cap(sc.s6),
 s7:`<div class="t"><b>١٤٩ جنيه</b> للمادة في الترم</div><div class="sub">⏱️ يوصلك خلال ٢٤ ساعة</div>`+cap(sc.s7),
 s8:`<div style="position:absolute;inset:0;background:#061C2E"></div><div class="grid"></div>
  <div style="position:absolute;top:300px;width:100%;text-align:center;color:#F5B83D;font-size:230px;line-height:1">فاهم</div>
  <div style="position:absolute;top:580px;width:100%;text-align:center;color:#fff;font-family:R;font-size:90px">العب… وافهم</div>
  <div style="position:absolute;top:790px;left:50%;transform:translateX(-50%);background:#F5B83D;color:#061C2E;font-size:56px;padding:14px 44px;border-radius:30px;white-space:nowrap">🎁 اطلب درسك التجريبي المجاني</div>
  <div style="position:absolute;top:950px;width:100%;text-align:center;color:#EDF3F8;font-size:76px;direction:ltr">💬 01033878557</div>
  <div style="position:absolute;top:1080px;width:100%;text-align:center;color:#8FA3B5;font-size:40px">واتساب · من أولى ابتدائي لتالتة ثانوي</div>`
};
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1350}});
 for(const [k,h] of Object.entries(pages)){await pg.setContent(`<html><head><style>${css}</style></head><body>${h}</body></html>`);await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(200);
  await pg.screenshot({path:`${OUT}/${k}.png`,omitBackground:true});}
 await b.close();console.log('done')})();
