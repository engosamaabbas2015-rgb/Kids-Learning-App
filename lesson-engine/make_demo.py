#!/usr/bin/env python3 -I
"""python3 -I make_demo.py COURSE_SITE_DIR OUT_DIR [DEMO_CONFIG.json AUDIO_DIR]
Free demo site + hub + WhatsApp signup box. Upload OUT_DIR to Cloudflare WITHOUT Access.
No config = Philosophy (chapter 1, both genders, course_demo.json).
DEMO_CONFIG = {"demo_json", "copy":[files from COURSE_SITE_DIR], "demo_lessons":[lesson js rebuilt with DEMO_BUILD=true + AUDIO_DIR],
               "wa_text", "cta_body", "wa_num"} (e.g. demo_de4.json for German grade 4)."""
import sys,os,json,shutil,subprocess,urllib.parse,tempfile
src,out=sys.argv[1],sys.argv[2];d=os.path.dirname(os.path.abspath(__file__))
cfg={'demo_json':'course_demo.json','copy':['phil_u1_f.html','phil_u1_m.html'],'demo_lessons':[],
     'wa_text':'مرحباً، جربت النسخة التجريبية وعايز أشترك في كورس الفلسفة والمنطق - أولى ثانوي',
     'cta_body':'النسخة الكاملة فيها الفصول الأربعة + مراجعة نهائية قبل الامتحان.',
     'wa_num':'01033878557'}   # WhatsApp signup number: per product (CLAUDE.md)
if len(sys.argv)>3:cfg.update(json.load(open(sys.argv[3],encoding='utf8')))
WA=cfg['wa_num']
os.makedirs(out,exist_ok=True)
for f in cfg.get('copy',[]):shutil.copy(os.path.join(src,f),out)
for lj in cfg.get('demo_lessons',[]):
    with tempfile.TemporaryDirectory() as t:
        tmp=os.path.join(t,os.path.basename(lj))
        open(tmp,'w',encoding='utf8').write('const DEMO_BUILD=true;\n'+open(os.path.join(d,lj),encoding='utf8').read())
        subprocess.run([sys.executable,'-I',os.path.join(d,'build.py'),tmp,out]+([sys.argv[4]] if len(sys.argv)>4 else [])+['--course'],check=True)
subprocess.run([sys.executable,'-I',os.path.join(d,'build_course.py'),os.path.join(d,cfg['demo_json']),out],check=True)
p=os.path.join(out,'index.html');s=open(p,encoding='utf8').read()
txt=urllib.parse.quote(cfg['wa_text'])
cta=('<div id="ctaFull" style="max-width:560px;margin:14px auto 28px;padding:16px 18px;border-radius:20px;border:2px dashed rgba(16,185,129,.6);background:rgba(16,185,129,.10);text-align:center;direction:rtl;line-height:1.7">'
 '<div style="font-size:20px;font-weight:800">🎁 دي نسخة تجريبية مجانية</div><div style="font-size:16px;margin-top:4px">'+cfg['cta_body']+'<br>للاشتراك كلمنا على واتساب: <b dir="ltr">'+WA+'</b>'
 '<br><a href="https://wa.me/2'+WA+'?text='+txt+'" target="_blank" rel="noopener" style="display:inline-block;margin-top:10px;padding:10px 22px;border-radius:999px;background:#16a34a;color:#fff;font-weight:800;font-size:17px;text-decoration:none;box-shadow:0 4px 0 #166534">💬 اشترك عبر واتساب</a></div></div>\n')
i=s.rindex('</body>');open(p,'w',encoding='utf8').write(s[:i]+cta+s[i:]);print('demo ready in',out)
