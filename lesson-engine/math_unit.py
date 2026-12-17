#!/usr/bin/env python3 -I
"""python3 -I math_unit.py u1 [--no-voice] [--no-test] [OUTDIR]
The whole pipeline for one math unit, with a SHORT printout (so a session spends few tokens):
 1. mkunit.py: spec math8/<n>.spec.js (+ //@include lesson files) -> lesson_math8_<n>.js, narration script
 2. English voice: Gemini (Laomedeia) until its quota ends, then Edge (Aria) for the rest; only for narration keys that are new or whose text changed (hashes in voice/math8_<n>/texts.json)
    429 / no key: stops, keeps the finished clips, prints what is missing (rerun later: it continues)
 3. align_flow.py for the new clips (real word timings), 4. build.py --course, 5. tests: generators, full playthrough, contrast, tap targets."""
import sys,os,json,hashlib,subprocess,re
os.chdir(os.path.dirname(os.path.abspath(__file__)))
a=[x for x in sys.argv[1:] if not x.startswith('--')];n=a[0];out=a[1] if len(a)>1 else '/tmp/math_'+n
voice='--no-voice' not in sys.argv;test='--no-test' not in sys.argv
def run(cmd,env=None,show=False):
    r=subprocess.run(cmd,capture_output=True,text=True,env=dict(os.environ,**(env or {})))
    if show or r.returncode:print((r.stdout+r.stderr)[-1500:])
    return r
print(run(['python3','-I','mkunit.py',n]).stdout.strip())
S=json.load(open(f'script_math8_{n}_flow.json',encoding='utf8'));vd=f'voice/math8_{n}';os.makedirs(vd,exist_ok=True)
H=json.load(open(vd+'/texts.json')) if os.path.exists(vd+'/texts.json') else {}
txt={k:' '.join(t for _,t in v) for k,v in S.items()};sha=lambda t:hashlib.sha1(t.encode()).hexdigest()[:12]
for k,t in txt.items():
    if k not in H and os.path.exists(f'{vd}/{k}.mp3'):H[k]=sha(t)   # clips made before hashes existed: assume in sync
need=[k for k,t in txt.items() if not os.path.exists(f'{vd}/{k}.mp3') or H.get(k)!=sha(t)]
if voice and need:
    for k in need:
        if os.path.exists(f'{vd}/{k}.mp3'):os.remove(f'{vd}/{k}.mp3')
    json.dump({k:txt[k] for k in need},open('/tmp/_tts_in.json','w'),ensure_ascii=False)
    r=run(['python3','-I','tts.py','/tmp/_tts_in.json',vd],{'TTS_ENGINE':os.environ.get('MATH_TTS','gemini'),'EDGE_VOICE':'en-US-AriaNeural'})
    left=[k for k in need if not os.path.exists(f'{vd}/{k}.mp3')]
    if left and os.environ.get('MATH_TTS','gemini')=='gemini':   # English rule (Osama): Gemini until its quota ends, then Edge for the rest
        print('gemini quota ended: %d clips continue with Edge (en-US-AriaNeural)'%len(left))
        json.dump({k:txt[k] for k in left},open('/tmp/_tts_in.json','w'),ensure_ascii=False)
        run(['python3','-I','tts.py','/tmp/_tts_in.json',vd],{'TTS_ENGINE':'edge','EDGE_VOICE':'en-US-AriaNeural'})
    done=[k for k in need if os.path.exists(f'{vd}/{k}.mp3')]
    for k in done:H[k]=sha(txt[k])
    json.dump(H,open(vd+'/texts.json','w'),indent=0)
    print('voice: %d/%d new clips'%(len(done),len(need)),'(STOPPED: quota/key, rerun later)' if len(done)<len(need) else '')
    if done:
        r=run(['python3','-I','align_flow.py',f'script_math8_{n}_flow.json',vd,f'lesson_math8_{n}.js']+done);print('\n'.join(l for l in r.stdout.splitlines() if 'matched' in l))
else:print('voice: nothing to do' if not need else 'voice skipped, missing: %s'%need)
json.dump(H,open(vd+'/texts.json','w'),indent=0)
os.makedirs(out,exist_ok=True)
print(run(['python3','-I','build.py',f'lesson_math8_{n}.js',out,vd,'--course']).stdout.strip().splitlines()[-1])
if test:
    html=f'{out}/math8_{n}.html'
    print('gens :',run(['node','tests/math_gens.js','1500']).stdout.strip().splitlines()[-1])
    r=run(['node','tests/math_smoke.js',html,out]);print('play :',' | '.join(l[:300] for l in r.stdout.splitlines()[-2:]) or r.stderr[-300:])
    for th in ('dk','lt'):
        r=run(['node','tests/contrast.js',html,th]);print('contrast',th,':',(r.stdout.strip().splitlines() or ['?'])[-1][:200])
