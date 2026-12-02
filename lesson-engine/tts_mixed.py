#!/usr/bin/env python3 -I
"""python3 -I tts_mixed.py SCRIPT.json OUT_DIR   (needs edge-tts, ffmpeg, speech.platform.bing.com)
English narration with German words: text between <<double angle brackets>> is spoken by a German voice,
the rest by an English voice. Segments are joined with ffmpeg into OUT_DIR/key.mp3. Skips existing files."""
import sys, os, json, re, asyncio, subprocess, tempfile, edge_tts
EN, DE = 'en-US-AvaNeural', 'de-DE-KatjaNeural'
src, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
proxy = os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy')
async def seg(text, voice, path, rate):
    for a in range(4):
        try:
            await edge_tts.Communicate(text, voice, rate=rate, proxy=proxy).save(path)
            if os.path.getsize(path) > 0: return
        except Exception as e: print('  retry', e, flush=True); await asyncio.sleep(5)
    sys.exit('FAILED segment: ' + text[:40])
for k, text in json.load(open(src, encoding='utf8')).items():
    mp3 = os.path.join(out, k + '.mp3')
    if os.path.exists(mp3) and os.path.getsize(mp3) > 0: continue
    parts = [p for p in re.split(r'(<<.*?>>)', text) if re.search(r'\w', p)]
    with tempfile.TemporaryDirectory() as td:
        files = []
        for i, p in enumerate(parts):
            de = p.startswith('<<'); f = os.path.join(td, f'{i:03d}.mp3')
            asyncio.run(seg(p.strip('<>').strip(), DE if de else EN, f, '-12%' if de else '+0%'))
            files.append(f)
        lst = os.path.join(td, 'l.txt'); open(lst, 'w').write(''.join(f"file '{f}'\n" for f in files))
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-ar', '24000', '-ac', '1', '-b:a', '48k', mp3], check=True)
    print(k, os.path.getsize(mp3) // 1024, 'KB', flush=True)
