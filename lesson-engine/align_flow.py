#!/usr/bin/env python3 -I
"""python3 -I align_flow.py SCRIPT_FLOW.json AUDIO_DIR LESSON_JS [KEY ...]
Arabic scripts: whisper runs with language=ar; words are normalised like flNz() in flow.js.
Real word timings for the lesson-flow explanation (flow.js): each clip AUDIO_DIR/<key>.mp3 is transcribed by Cloudflare
Workers AI whisper-large-v3-turbo (word timestamps, proxy-injected token), aligned to the script words, and written into LESSON_JS
as one line `FLT.<key>={s:[[card,t0,t1]...],w:[[word,t,seg]...]};` (the line must already exist, e.g. inside //#full for paid lessons)."""
import sys,json,re,difflib,urllib.request,subprocess,base64
src,aud,les=sys.argv[1:4]
ACC='869a8185f9f713747f0c3c83a30b9fc4'
NUM={w:str(i) for i,ws in enumerate(zip('null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf'.split(),'zero one two three four five six seven eight nine ten eleven twelve'.split())) for w in ws}
NUM['ein']='1'
def nz(t):   # same rules as flNz() in flow.js (Latin + Arabic)
    t=re.sub('اً|ًا','',t.lower());t=re.sub('[\u064B-\u065F\u0670\u0640]','',t)
    for a,b in (('[أإآٱ]','ا'),('ى','ي'),('ة','ه'),('ئ','ي'),('ؤ','و'),('ء','')):t=re.sub(a,b,t)
    t=re.sub('[^a-zäöüß0-9\u0621-\u064A\u0660-\u0669]','',t)
    m=re.match('^[وف]?[بلك]?ال(...+)$',t)
    if m:t=m.group(1)
    elif re.match('^[وف]...',t):t=t[1:]
    return NUM.get(t,t)
S=json.load(open(src,encoding='utf8'));js=open(les,encoding='utf8').read()
ARABIC=any(re.search('[\u0600-\u06FF]',t) for v in S.values() for _,t in v)
ONLY=sys.argv[4:]   # optional: only these keys
for key,segs in S.items():
    if ONLY and key not in ONLY:continue
    mp3=f'{aud}/{key}.mp3'
    dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',mp3]))
    # long clips: whisper can skip a whole stretch and hallucinate a tail, so transcribe in ~45 s pieces cut at silences
    sil=[float(x) for x in re.findall(r'silence_end: ([0-9.]+)',subprocess.run(['ffmpeg','-hide_banner','-i',mp3,'-af','silencedetect=n=-40dB:d=0.6','-f','null','-'],capture_output=True,text=True).stderr)]
    cuts=[0.0]
    for t in sil:
        if t-cuts[-1]>=45 and dur-t>=10:cuts.append(t-0.3)
    cuts.append(dur);r=[]
    for c0,c1 in zip(cuts,cuts[1:]):
        part=subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-ss',str(c0),'-to',str(c1),'-i',mp3,'-f','mp3','-'],capture_output=True).stdout
        res=json.load(urllib.request.urlopen(urllib.request.Request(f'https://api.cloudflare.com/client/v4/accounts/{ACC}/ai/run/@cf/openai/whisper-large-v3-turbo',
            json.dumps(dict({'audio':base64.b64encode(part).decode()},**({'language':'ar'} if ARABIC else {}))).encode(),{'Content-Type':'application/json','Authorization':'Bearer x'}),timeout=300))['result']
        r+=[dict(w,start=w['start']+c0) for sg in res['segments'] if sg.get('avg_logprob',0)>-1.5 for w in sg['words']]   # drop hallucinated tails
    W=[(w,i) for i,(_,t) in enumerate(segs) for w in t.split()]
    a=[nz(w) for w,_ in W];b=[nz(x['word']) for x in r]
    T=[None]*len(W)
    for blk in difflib.SequenceMatcher(None,a,b,autojunk=False).get_matching_blocks():
        for k in range(blk.size):T[blk.a+k]=r[blk.b+k]['start']
    known=[k for k,t in enumerate(T) if t is not None]
    for k in range(len(T)):   # interpolate words whisper heard differently
        if T[k] is None:
            p=max([j for j in known if j<k],default=None);n=min([j for j in known if j>k],default=None)
            tp=T[p] if p is not None else 0.0;tn=T[n] if n is not None else dur
            T[k]=tp+(tn-tp)*(k-(p if p is not None else -1))/((n if n is not None else len(T))-(p if p is not None else -1))
    for k in range(1,len(T)):T[k]=max(T[k],T[k-1])
    first=[min(k for k,(_,i) in enumerate(W) if i==s) for s in range(len(segs))]
    s=[[segs[i][0],round(T[first[i]],2),round(T[first[i+1]] if i+1<len(segs) else dur,2)] for i in range(len(segs))]
    line=f'FLT.{key}='+json.dumps({'s':s,'w':[[w,round(T[k],2),i] for k,(w,i) in enumerate(W)]},ensure_ascii=False,separators=(',',':'))+';'
    js,n=re.subn(rf'^FLT\.{key}=.*;$',lambda m:line,js,flags=re.M)
    open(f'/tmp/whisper_{key}.txt','w').write(' '.join(x['word'] for x in r))
    print(key,f'{dur:.1f}s','matched %d/%d words'%(len(known),len(W)),'replaced' if n else 'NO FLT LINE in lesson')
open(les,'w',encoding='utf8').write(js)
