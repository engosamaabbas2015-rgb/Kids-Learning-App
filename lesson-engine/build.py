#!/usr/bin/env python3 -I
"""python3 -I build.py LESSON_JS OUT_HTML [AUDIO_DIR]
python3 -I build.py LESSON_JS OUT_DIR [AUDIO_DIR] --course
python3 -I build.py --split-script SCRIPT.json OUT_DIR
assembles shell + ui + core + labs + AUDIO + lesson + engine into one HTML.
AUDIO_DIR (optional): every NAME.mp3 inside becomes AUDIO.NAME (a data: URL) for the lesson to play."""
import sys,os,base64,json,re

d=os.path.dirname(os.path.abspath(__file__))
rd=lambda f:open(os.path.join(d,f),encoding='utf8').read()
MARKER=re.compile(r'\{\{([^{}|]*)\|([^{}|]*)\}\}')

def apply_markers(text,gender):
    idx=1 if gender=='f' else 2
    return MARKER.sub(lambda m:m.group(idx),text)

def split_json(obj,gender):
    if isinstance(obj,str): return apply_markers(obj,gender)
    if isinstance(obj,list): return [split_json(x,gender) for x in obj]
    if isinstance(obj,dict): return {k:split_json(v,gender) for k,v in obj.items()}
    return obj

if '--split-script' in sys.argv:
    args=[a for a in sys.argv[1:] if a!='--split-script']
    if len(args)<2: sys.exit('usage: build.py --split-script SCRIPT.json OUT_DIR')
    src,out_dir=args[0],args[1]
    data=json.load(open(src,encoding='utf8'))
    os.makedirs(out_dir,exist_ok=True)
    for g in ('f','m'):
        p=os.path.join(out_dir,f'script_{g}.json')
        open(p,'w',encoding='utf8').write(json.dumps(split_json(data,g),ensure_ascii=False,indent=2)+'\n')
        print('wrote',p)
    sys.exit(0)

course='--course' in sys.argv
pos=[a for a in sys.argv[1:] if a!='--course']
if len(pos)<2: sys.exit('usage: build.py LESSON_JS OUT [AUDIO_DIR] [--course]')
lesson_path,out_arg=pos[0],pos[1]
audio_dir=pos[2] if len(pos)>2 else None

raw_lesson=open(lesson_path,encoding='utf8').read()
au={}
if audio_dir:
    for f in sorted(os.listdir(audio_dir)):
        if f.endswith('.mp3'):au[f[:-4]]='data:audio/mpeg;base64,'+base64.b64encode(open(os.path.join(audio_dir,f),'rb').read()).decode()

m_ui=re.search(r"\bui\s*:\s*['\"]([^'\"]+)['\"]",raw_lesson)
orig_ui=m_ui.group(1) if m_ui else 'ar_f'

def build_one(out_file,gender,force_ui=None,is_course=False):
    lesson=apply_markers(raw_lesson,gender)
    if force_ui:
        lesson=re.sub(r"(\bui\s*:\s*)(['\"])[^'\"]+\2",rf"\g<1>'{force_ui}'",lesson,count=1)
    parts=[rd('ui.js'),rd('core.js'),rd('labs.js'),rd('flow.js'),'const AUDIO='+json.dumps(au)+';',lesson]
    if is_course:
        if force_ui: parts.append(f"LESSON.ui='{force_ui}';")
        parts.append(rd('course.js'))
    parts.extend([rd('engine.js'),rd('engine2.js'),rd('fx.js')])
    js='\n'.join(parts)
    m=re.search(r"title:'(?:\S+\s)?((?:[^'\\]|\\.)*)'",lesson)
    shell=rd('shell.html').replace('<title>Lesson game</title>','<title>'+(m.group(1).replace("\\'","'").split(':')[0].strip() if m else 'Lesson game')+'</title>')
    html=shell+'<script>\n'+js+'\n</script></body></html>'
    parent=os.path.dirname(out_file)
    if parent: os.makedirs(parent,exist_ok=True)
    open(out_file,'w',encoding='utf8').write(html)
    print('built',out_file,len(html),'bytes, audio clips:',len(au))

if not course:
    g='f' if orig_ui=='ar_f' else 'm'
    build_one(out_arg,g,force_ui=None,is_course=False)
else:
    os.makedirs(out_arg,exist_ok=True)
    base=os.path.basename(lesson_path)
    if base.endswith('.js'): base=base[:-3]
    lid=base[7:] if base.startswith('lesson_') else base
    if orig_ui=='en':
        build_one(os.path.join(out_arg,lid+'.html'),'m',force_ui='en',is_course=True)
    else:
        build_one(os.path.join(out_arg,lid+'_f.html'),'f',force_ui='ar_f',is_course=True)
        build_one(os.path.join(out_arg,lid+'_m.html'),'m',force_ui='ar_m',is_course=True)
