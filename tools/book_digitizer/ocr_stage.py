"""Stage 1: render + text-layer/OCR every page into a cache (no LLM).
Cache per page: page_NNN.png (colour render), page_NNN.json (lines, words, conf, columns)."""
import json, os, subprocess, sys, csv, io
os.environ.setdefault("OMP_THREAD_LIMIT", "1")
from multiprocessing import Pool
import numpy as np
from PIL import Image
import pymupdf

DPI = 250

def find_sidebar(img):
    """Return (x0,x1) of a coloured full-height side column, or None.
    Books often put notes in a tinted strip on the left/right."""
    a = np.asarray(img.convert('RGB').resize((200, 280))).astype(int)
    mx, mn = a.max(2), a.min(2)
    sat = (mx - mn) > 18                       # tinted pixel
    light = mn > 150                           # pale background (not ink)
    tint = (sat & light)[40:240].mean(0)       # per-column share, middle rows
    cols = tint > 0.55
    best = None
    for side in ('L', 'R'):
        rng = range(200) if side == 'L' else range(199, -1, -1)
        run, start = 0, None
        for x in rng:
            if cols[x]:
                run += 1; start = x if start is None else start
            elif start is not None:
                break
        if start is not None and 30 <= run <= 90:  # 15%..45% of width
            x0, x1 = (start, start + run) if side == 'L' else (start - run + 1, start + 1)
            if side == 'L' and x0 > 12: continue
            if side == 'R' and x1 < 188: continue
            if not best or run > best[2]:
                best = (x0 / 200, x1 / 200, run, side)
    return best

def tesseract_tsv(img, lang, psm):
    buf = io.BytesIO(); img.save(buf, 'PNG')
    r = subprocess.run(['tesseract', 'stdin', 'stdout', '-l', lang, '--psm', str(psm), 'tsv'],
                       input=buf.getvalue(), capture_output=True)
    rows = list(csv.DictReader(io.StringIO(r.stdout.decode('utf8', 'replace')), delimiter='\t', quoting=csv.QUOTE_NONE))
    words = []
    for w in rows:
        if w.get('level') != '5': continue
        t = (w.get('text') or '').strip()
        if not t: continue
        words.append(dict(t=t, c=float(w['conf']), x=int(w['left']), y=int(w['top']), w=int(w['width']), h=int(w['height']),
                          k=(int(w['block_num']), int(w['par_num']), int(w['line_num']))))
    return words

def words_to_lines(words):
    lines, cur, key = [], [], None
    for w in words:
        if w['k'] != key and cur:
            lines.append(cur); cur = []
        key = w['k']; cur.append(w)
    if cur: lines.append(cur)
    out = []
    for ln in lines:
        out.append(dict(text=' '.join(w['t'] for w in ln), conf=round(sum(w['c'] for w in ln) / len(ln), 1),
                        y=min(w['y'] for w in ln), x=min(w['x'] for w in ln),
                        par=ln[0]['k'][:2]))
    return out

def do_page(args):
    pdf, i, cache, lang = args
    out = os.path.join(cache, f'page_{i+1:03d}.json')
    if os.path.exists(out): return i
    doc = pymupdf.open(pdf); page = doc[i]
    layer = page.get_text().strip()
    pix = page.get_pixmap(dpi=DPI)
    img = Image.frombytes('RGB', (pix.width, pix.height), pix.samples)
    img.save(os.path.join(cache, f'page_{i+1:03d}.png'))
    rec = dict(page=i + 1, w=img.width, h=img.height, source='ocr', sidebar=None, columns=[])
    if len(layer) > 200 and sum(c.isalnum() for c in layer) > 120:
        rec['source'] = 'text'
        rec['columns'] = [dict(name='main', lines=[dict(text=l, conf=100, y=0, x=0, par=(0, 0)) for l in layer.splitlines() if l.strip()], words=[])]
    else:
        sb = find_sidebar(img)
        parts = [('main', (0, img.width))]
        if sb:
            x0, x1 = int(sb[0] * img.width), int(sb[1] * img.width)
            rec['sidebar'] = [x0, x1]
            main = (x1, img.width) if sb[3] == 'L' else (0, x0)
            parts = [('main', main), ('side', (x0, x1))]
        for name, (a, b) in parts:
            crop = img.crop((a, 0, b, img.height))
            words = tesseract_tsv(crop, lang, 3)
            for w in words: w['x'] += a
            rec['columns'].append(dict(name=name, x0=a, x1=b, lines=words_to_lines(words),
                                       words=[{k: w[k] for k in 'tcxywh'} for w in words]))
    allw = [w for c in rec['columns'] for w in c['words']]
    rec['conf'] = round(sum(w['c'] for w in allw) / len(allw), 1) if allw else (100 if rec['source'] == 'text' else 0)
    rec['nwords'] = len(allw)
    json.dump(rec, open(out, 'w'), ensure_ascii=False)
    return i

def pick_lang(pdf, n):
    """Quick vote on 3 middle pages: eng vs ara vs both."""
    doc = pymupdf.open(pdf); scores = {}
    for lang in ('eng', 'ara'):
        cs = []
        for i in (n // 4, n // 2, 3 * n // 4):
            pix = doc[i].get_pixmap(dpi=150)
            img = Image.frombytes('RGB', (pix.width, pix.height), pix.samples)
            ws = [w for w in tesseract_tsv(img, lang, 3) if len(w['t']) > 2]
            cs += [w['c'] for w in ws]
        scores[lang] = (np.mean(cs) if cs else 0, len(cs))
    e, a = scores['eng'][0], scores['ara'][0]
    if e > 75 and a > 75: return 'ara+eng'
    return 'eng' if e >= a else 'ara+eng'

def run(pdf, cache, lang='auto', pages=None, jobs=None):
    os.makedirs(cache, exist_ok=True)
    n = len(pymupdf.open(pdf))
    if lang == 'auto':
        lang = pick_lang(pdf, n)
    idx = list(range(n)) if not pages else [p - 1 for p in pages]
    with Pool(jobs or os.cpu_count()) as pool:
        for k, _ in enumerate(pool.imap_unordered(do_page, [(pdf, i, cache, lang) for i in idx])):
            if k % 10 == 0: print(f'  ocr {k+1}/{len(idx)}', file=sys.stderr, flush=True)
    return lang, n

if __name__ == '__main__':
    print(run(sys.argv[1], sys.argv[2]))
