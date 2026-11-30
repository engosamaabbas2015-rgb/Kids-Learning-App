#!/usr/bin/env python3 -I
"""python3 -I make_demo.py COURSE_SITE_DIR OUT_DIR
Free demo site: chapter 1 (both genders) + hub from course_demo.json + WhatsApp signup box. Upload OUT_DIR to Cloudflare WITHOUT Access."""
import sys,os,shutil,subprocess,urllib.parse
src,out=sys.argv[1],sys.argv[2];d=os.path.dirname(os.path.abspath(__file__))
os.makedirs(out,exist_ok=True)
for f in ('phil_u1_f.html','phil_u1_m.html'):shutil.copy(os.path.join(src,f),out)
subprocess.run([sys.executable,'-I',os.path.join(d,'build_course.py'),os.path.join(d,'course_demo.json'),out],check=True)
p=os.path.join(out,'index.html');s=open(p,encoding='utf8').read()
txt=urllib.parse.quote('مرحباً، جربت النسخة التجريبية وعايز أشترك في كورس الفلسفة والمنطق - أولى ثانوي')
cta=('<div id="ctaFull" style="max-width:560px;margin:14px auto 28px;padding:16px 18px;border-radius:20px;border:2px dashed rgba(16,185,129,.6);background:rgba(16,185,129,.10);text-align:center;direction:rtl;line-height:1.7">'
 '<div style="font-size:20px;font-weight:800">🎁 دي نسخة تجريبية مجانية</div><div style="font-size:16px;margin-top:4px">النسخة الكاملة فيها الفصول الأربعة + مراجعة نهائية قبل الامتحان.<br>للاشتراك كلمنا على واتساب: <b dir="ltr">01018023848</b>'
 '<br><a href="https://wa.me/201018023848?text='+txt+'" target="_blank" rel="noopener" style="display:inline-block;margin-top:10px;padding:10px 22px;border-radius:999px;background:#16a34a;color:#fff;font-weight:800;font-size:17px;text-decoration:none;box-shadow:0 4px 0 #166534">💬 اشترك عبر واتساب</a></div></div>\n')
i=s.rindex('</body>');open(p,'w',encoding='utf8').write(s[:i]+cta+s[i:]);print('demo ready in',out)
