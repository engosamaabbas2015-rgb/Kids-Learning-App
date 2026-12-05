#!/usr/bin/env python3 -I
"""python3 -I tts.py SCRIPT.json OUT_DIR
SCRIPT.json = {"key": "text to speak", ...}  -> OUT_DIR/key.mp3. No verification pass (Osama's choice).

Engine order (TTS_ENGINE=auto, default), per clip: ElevenLabs -> Gemini -> Edge.
  A clip falls through to the next engine when the current one has no quota left or keeps failing.
  Force one engine with TTS_ENGINE=eleven | gemini | edge.

ElevenLabs: key saved as an environment network secret (the proxy injects xi-api-key; we send a dummy).
  ELEVEN_VOICE (default 7GZ6jcrlHgUPw1VmtAgv = 'Guest', the account's own generated young Egyptian female voice; library voices such as Heba need a paid plan), ELEVEN_MODEL (default eleven_multilingual_v2).
  Free tier = ~10k characters/month and NO commercial use: a sold course needs a paid ElevenLabs plan.
Gemini: needs GEMINI_API_KEY + ffmpeg. GEMINI_VOICE (default Laomedeia), TTS_MODEL. Tiny free quota: GAP seconds between clips.
Edge: free, keyless. EDGE_VOICE (default ar-SA-ZariyahNeural, MSA). Needs SSL_CERT_FILE=/root/.ccr/ca-bundle.crt behind the proxy.
NEVER put style instructions in the text. Skips clips that already exist (delete one to regenerate).
Writes OUT_DIR/engines.json = which engine made each clip."""
import sys, os, json, time, base64, subprocess, urllib.request, urllib.error
src, out = sys.argv[1], sys.argv[2]
ENGINE = os.environ.get('TTS_ENGINE', 'auto')
ORDER = ['eleven', 'gemini', 'edge'] if ENGINE == 'auto' else [ENGINE]
os.makedirs(out, exist_ok=True)
log_path = os.path.join(out, 'engines.json')
used = json.load(open(log_path)) if os.path.exists(log_path) else {}

class NoQuota(Exception): pass

def http(url, body=None, headers=None, timeout=240):
    req = urllib.request.Request(url, json.dumps(body).encode() if body is not None else None, headers or {})
    return urllib.request.urlopen(req, timeout=timeout)

# ---------- ElevenLabs ----------
XI = {'xi-api-key': 'dummy', 'Content-Type': 'application/json'}
def eleven_left():
    try:
        d = json.load(http('https://api.elevenlabs.io/v1/user/subscription', headers=XI, timeout=30))
        return d['character_limit'] - d['character_count']
    except Exception as e:
        print('  eleven: cannot read quota:', e, flush=True); return 0
def eleven(text, mp3):
    if eleven_left() < len(text): raise NoQuota('ElevenLabs characters left < clip length')
    voice = os.environ.get('ELEVEN_VOICE', '7GZ6jcrlHgUPw1VmtAgv')
    body = {'text': text, 'model_id': os.environ.get('ELEVEN_MODEL', 'eleven_multilingual_v2'),
            'voice_settings': {'stability': 0.5, 'similarity_boost': 0.75}}
    try:
        data = http(f'https://api.elevenlabs.io/v1/text-to-speech/{voice}?output_format=mp3_44100_64', body, XI).read()
    except urllib.error.HTTPError as e:
        if e.code in (401, 402, 429): raise NoQuota(f'ElevenLabs HTTP {e.code}')
        raise
    open(mp3, 'wb').write(data)

# ---------- Gemini ----------
def gemini(text, mp3):
    if not os.environ.get('GEMINI_API_KEY'): raise NoQuota('no GEMINI_API_KEY')
    model = os.environ.get('TTS_MODEL', 'gemini-3.8-flash-tts')
    body = {"contents": [{"parts": [{"text": text}]}], "generationConfig": {"responseModalities": ["AUDIO"],
            "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": os.environ.get('GEMINI_VOICE', 'Laomedeia')}}}}}
    for attempt in range(3):
        try:
            part = json.load(http(f'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent', body,
                                  {'Content-Type': 'application/json', 'x-goog-api-key': os.environ['GEMINI_API_KEY']}))['candidates'][0]['content']['parts'][0]
            break
        except urllib.error.HTTPError as e:
            if e.code != 429: raise
            print(f'  gemini: 429, waiting {65 * (attempt + 1)}s', flush=True); time.sleep(65 * (attempt + 1))
    else:
        raise NoQuota('Gemini quota (429)')
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 's16le', '-ar', '24000', '-ac', '1', '-i', '-', '-b:a', '48k', mp3],
                   input=base64.b64decode(part['inlineData']['data']), check=True)
    time.sleep(float(os.environ.get('GAP', '25')))

# ---------- Edge ----------
def edge(text, mp3):
    import asyncio, edge_tts
    proxy = os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy')
    asyncio.run(edge_tts.Communicate(text, os.environ.get('EDGE_VOICE', 'ar-SA-ZariyahNeural'), proxy=proxy).save(mp3))

ENG = {'eleven': eleven, 'gemini': gemini, 'edge': edge}
dead = set()   # engines out of quota for the rest of this run
for k, text in json.load(open(src, encoding='utf8')).items():
    mp3 = os.path.join(out, k + '.mp3')
    if os.path.exists(mp3) and os.path.getsize(mp3) > 0:
        continue
    for name in ORDER:
        if name in dead: continue
        try:
            ENG[name](text, mp3)
            if os.path.getsize(mp3) > 0:
                used[k] = name; print(k, name, os.path.getsize(mp3) // 1024, 'KB', flush=True); break
        except NoQuota as e:
            print(f'  {k}: {e} -> next engine', flush=True); dead.add(name)
        except Exception as e:
            print(f'  {k}: {name} failed ({e}) -> next engine', flush=True)
        if os.path.exists(mp3) and os.path.getsize(mp3) == 0: os.remove(mp3)
    else:
        json.dump(used, open(log_path, 'w'), indent=1); sys.exit(f'FAILED {k}: every engine failed')
json.dump(used, open(log_path, 'w'), indent=1)
mixed = set(used.values())
if len(mixed) > 1: print('WARNING: clips come from different engines (voices differ):', used)
