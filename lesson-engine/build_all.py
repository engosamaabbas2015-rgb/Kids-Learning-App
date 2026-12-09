#!/usr/bin/env python3 -I
"""python3 -I build_all.py OUT_DIR
Rebuilds the whole sellable course from the repo alone:
  OUT_DIR/falsafa/          every lesson in course.json (both genders, audio from voice/<id>/) + index.html hub
  OUT_DIR/falsafa-tagroba/  free demo (chapter 1 + WhatsApp box)
  OUT_DIR/falsafa.zip, OUT_DIR/falsafa-tagroba.zip   ready for Osama to upload to Cloudflare
Audio lives in lesson-engine/voice/<lesson id>/ (committed), so no session depends on another session's scratch."""
import sys, os, json, subprocess, shutil
d = os.path.dirname(os.path.abspath(__file__)); out = os.path.abspath(sys.argv[1])
run = lambda *a: subprocess.run([sys.executable, '-I', *a], check=True)
site, demo = os.path.join(out, 'falsafa'), os.path.join(out, 'falsafa-tagroba')
for p in (site, demo):
    if os.path.isdir(p): shutil.rmtree(p)
os.makedirs(site)
for u in json.load(open(os.path.join(d, 'course.json'), encoding='utf8'))['units']:
    for l in u['lessons']:
        voice = os.path.join(d, 'voice', l['id'])
        args = [os.path.join(d, 'build.py'), os.path.join(d, 'lesson_' + l['id'] + '.js'), site]
        if os.path.isdir(voice): args.append(voice)
        else: print('WARNING: no audio for', l['id'])
        run(*args, '--course')
run(os.path.join(d, 'build_course.py'), os.path.join(d, 'course.json'), site)
run(os.path.join(d, 'make_demo.py'), site, demo)
for name in ('falsafa', 'falsafa-tagroba'):
    shutil.make_archive(os.path.join(out, name), 'zip', out, name)
print('ready:', out)
