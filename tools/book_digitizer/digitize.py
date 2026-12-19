#!/usr/bin/env python3
"""Book digitizer: textbook PDF -> clean structured text (.md + .docx) + cropped figures.
All heavy work is local (pymupdf + tesseract + opencv). No LLM calls.

  python3 -I tools/book_digitizer/digitize.py BOOK.pdf OUT_DIR [--lang auto|eng|ara+eng] [--toc toc.txt] [--units "A|B|C"]

Outputs in OUT_DIR: book.md, book.docx, toc.json, FIGURES_INDEX.md, REVIEW_REQUIRED.md,
figures/*.png, figures/_sheets/*.png (one contact sheet per lesson), _cache/ (OCR cache, re-runs are instant).
"""
import argparse, collections, difflib, json, os, re, sys, glob
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault('OMP_THREAD_LIMIT', '1')
import numpy as np
from PIL import Image, ImageDraw
import ocr_stage

AR_DIGITS = str.maketrans('٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹', '01234567890123456789')
ORD = {'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5, 'six': 6, 'seven': 7, 'eight': 8}
EXER_RE = re.compile(r'(?i)lesson assessment|measuring conceptual|applying concepts|\bexercises?\b|تمارين|تدريبات|تقويم الدرس')
EXER_SUB = re.compile(r'(?i)(measuring conceptual understanding|applying concepts|analysis and subjects integration|'
                      r'higher[- ]order thinking|problem solving|multiple choice|choose the correct answer|complete|true or false)')
UNIT_ASSESS_RE = re.compile(r'(?i)unit (\w+) (assessment|review|test)|final assessment|general (exercises|revision)|اختبار الوحدة|تقويم الوحدة')
STRONG_EX_RE = re.compile(r'(?i)lesson assessment|measuring conceptual|applying concepts|\bexercises?\s*\(?\d|تمارين|تدريبات|تقويم الدرس')
BACK_RE = re.compile(r'(?i)prepared by|all rights reserved|\bISBN\b|إعداد|حقوق الطبع')
OPENER_RE = re.compile(r'(?i)^\s*unit lessons\b|دروس الوحدة')

# ---------- text cleanup ----------
MATH_FIX = [
    (re.compile(r'¥'), '√'),
    (re.compile(r'(?<![A-Za-z])Z\s?(?=[A-Z]{1,3}\b)'), '∠'),      # ZABC -> ∠ABC
    (re.compile(r'(?<![A-Za-z])A (?=[A-Z]{3}\b)'), '△'),          # A ABC -> △ABC
    (re.compile(r'(?<=\d) ?° ?'), '°'),
    (re.compile(r'[“”„]'), '"'), (re.compile(r'[‘’]'), "'"),
    (re.compile(r'(?<=\d)\s?[x×]\s?(?=\d)'), ' × '),
    (re.compile(r'\s+-\s+(?=\d)'), ' − '),
    (re.compile(r'^\s*[@©®]\s*'), '• '),                          # circled item numbers
    (re.compile(r'^[»>]\s*'), ''),
    (re.compile(r'\s{2,}'), ' '),
]

def clean(t, math=True):
    t = t.translate(AR_DIGITS)
    if math:
        for rx, rep in MATH_FIX: t = rx.sub(rep, t)
    return t.strip()

def norm(t):
    return re.sub(r'[^a-z؀-ۿ]+', '', t.lower())

# ---------- TOC ----------
def parse_toc_lines(lines):
    """Lines like '1-1 Real Numbers 2' (titles may wrap). Returns lessons + section headings."""
    out, heads, pend = [], [], None
    code_rx = re.compile(r'^\s*(\d{1,2})\s*[-–.]\s*(\d{1,2})\s+(.*)$')
    for raw in lines:
        l = raw.translate(AR_DIGITS).strip()
        if not l: continue
        m = code_rx.match(l)
        if m:
            pend = dict(unit=int(m.group(1)), lesson=int(m.group(2)), title=m.group(3), page=None)
        elif pend is not None:
            pend['title'] += ' ' + l
        else:
            if re.match(r'^[A-Za-z؀-ۿ][^0-9]{3,60}$', l): heads.append((len(out), l))
            continue
        pm = re.match(r'^(.*?)[\s.]+(\d{1,3})$', pend['title'])
        if pm:
            pend['title'], pend['page'] = pm.group(1).strip(), int(pm.group(2))
            out.append(pend); pend = None
    return out, heads

def find_toc(pages):
    best = None
    for p in pages[:15]:
        lines = [l['text'] for c in p['columns'] for l in c['lines']]
        ls, heads = parse_toc_lines(lines)
        if len(ls) >= 3 and (not best or len(ls) > len(best[1])):
            best = (p['page'], ls, heads)
    return best

def page_text(p, n=None):
    return ' '.join(l['text'] for c in p['columns'] for l in c['lines'][:n] if True)

def locate_lessons(lessons, pages, skip=()):
    """Map printed page numbers to PDF pages: median offset of strong title matches, then verify each."""
    byno = {p['page']: p for p in pages}
    def score(ls, pno):
        p = byno.get(pno)
        if not p: return 0
        head = norm(page_text(p, 6))
        t = norm(ls['title'])
        if t and t in head: return 1.0
        return difflib.SequenceMatcher(None, t, head[:len(t) * 3]).find_longest_match(0, len(t), 0, min(len(head), len(t) * 3)).size / max(1, len(t))
    offs = []
    for ls in lessons:
        if ls['page'] is None: continue
        for pno in range(1, len(pages) + 1):
            if pno in skip or OPENER_RE.search(page_text(byno[pno], 3)): continue
            if score(ls, pno) >= 0.9: offs.append(pno - ls['page'])
    off = collections.Counter(offs).most_common(1)[0][0] if offs else 0
    for ls in lessons:
        guess = (ls['page'] or 0) + off
        cands = [(score(ls, g), -abs(g - guess), g) for g in range(guess - 3, guess + 4) if g in byno] or [(0, 0, min(max(guess, 1), len(pages)))]
        s, _, g = max(cands)
        ls['pdf_start'] = g if s >= 0.5 else guess
        ls['match'] = round(s, 2)
    return off

# ---------- page cleanup: drop repeated headers/footers/watermarks ----------
def repeated_lines(pages):
    cnt = collections.Counter()
    for p in pages:
        seen = set()
        for c in p['columns']:
            for l in c['lines']:
                k = norm(l['text'])
                if len(k) >= 4 and k not in seen: seen.add(k); cnt[k] += 1
    lim = max(4, len(pages) * 0.08)
    return {k for k, v in cnt.items() if v >= lim}

def page_body(p, rep, footers):
    """Return list of (kind, text) for the page: kind in main/side."""
    out = []
    for c in p['columns']:
        paras = collections.OrderedDict()
        for l in c['lines']:
            k = norm(l['text'])
            if not k or k in rep: continue
            if l['y'] > p['h'] * 0.9 and len(l['text']) < 90: continue          # footer / watermark band
            if any(f and f in k and len(k) < len(f) + 25 for f in footers) and l['y'] > p['h'] * 0.8: continue
            if l['conf'] < 35 and len(k) < 12: continue                          # OCR noise
            paras.setdefault(tuple(l['par']), []).append(l)
        for ls in paras.values():
            out.append((c['name'], ls))
    return out

# ---------- figures ----------
def detect_figures(p, img):
    import cv2
    a = np.asarray(img.convert('RGB'))
    H, W = a.shape[:2]
    hsv = cv2.cvtColor(a, cv2.COLOR_RGB2HSV)
    gray = cv2.cvtColor(a, cv2.COLOR_RGB2GRAY)
    ink = ((gray < 170) | ((hsv[..., 1] > 90) & (hsv[..., 2] < 235))).astype(np.uint8)
    for c in p['columns']:                       # erase text
        for w in c['words']:
            if w['c'] > 20 and w['h'] < H * 0.03:
                ink[max(0, w['y'] - 4):w['y'] + w['h'] + 4, max(0, w['x'] - 4):w['x'] + w['w'] + 4] = 0
    ink[int(H * 0.9):] = 0                       # footer / watermark band
    # remove long thin rules (box borders, table lines)
    hor = cv2.morphologyEx(ink, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_RECT, (int(W * 0.25), 1)))
    ver = cv2.morphologyEx(ink, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_RECT, (1, int(H * 0.2))))
    ink = ink & ~(hor | ver)
    ink = cv2.morphologyEx(ink, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    blob = cv2.dilate(ink, np.ones((35, 35), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(blob)
    figs = []
    for i in range(1, n):
        x, y, w, h, _ = st[i]
        if w < W * 0.12 or h < H * 0.06: continue
        if w > W * 0.97 and h > H * 0.8: continue
        if h < H * 0.05 or w / h > 5: continue      # banners, headings, rules
        dens = ink[y:y + h, x:x + w].mean()
        if dens < 0.04: continue
        reg = hsv[y:y + h, x:x + w]
        colour = float(((reg[..., 1] > 60) & (reg[..., 2] > 60)).mean())
        kind = 'picture' if colour > 0.25 else ('diagram' if dens < 0.22 else 'formula/text')
        figs.append([int(x), int(y), int(w), int(h), round(float(dens), 3), kind])
    return figs

def caption_near(p, box):
    x, y, w, h = box[:4]; best = None
    for c in p['columns']:
        for l in c['lines']:
            if y - p['h'] * 0.06 < l['y'] < y + 5 and len(l['text']) > 6:
                if not best or l['y'] > best['y']: best = l
    return best['text'][:80] if best else ''

# ---------- main ----------
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('pdf'); ap.add_argument('out')
    ap.add_argument('--lang', default='auto')
    ap.add_argument('--title', help='book title for the output (default: PDF file name)')
    ap.add_argument('--toc', help='manual TOC file: lines "U-L | title | printed page"')
    ap.add_argument('--units', help='unit titles separated by |')
    ap.add_argument('--no-math', action='store_true')
    ap.add_argument('--no-docx-images', action='store_true')
    ap.add_argument('--descriptions', help='json {figure_id: "short description"} merged into the text')
    a = ap.parse_args()
    out = a.out; cache = os.path.join(out, '_cache'); figdir = os.path.join(out, 'figures')
    os.makedirs(os.path.join(figdir, '_sheets'), exist_ok=True)
    print('1/5 OCR (cached) ...', file=sys.stderr)
    lang, npages = ocr_stage.run(a.pdf, cache, a.lang)
    pages = [json.load(open(f)) for f in sorted(glob.glob(os.path.join(cache, 'page_*.json')))]
    byno = {p['page']: p for p in pages}

    print('2/5 structure ...', file=sys.stderr)
    if a.toc:
        lessons = []
        for l in open(a.toc, encoding='utf8'):
            if '|' not in l: continue
            code, title, pg = [s.strip() for s in l.split('|')]
            u, n = code.translate(AR_DIGITS).split('-')
            lessons.append(dict(unit=int(u), lesson=int(n), title=title, page=int(pg.translate(AR_DIGITS))))
        toc_page, heads = None, []
    else:
        found = find_toc(pages)
        if not found: sys.exit('No contents page found: write a --toc file (see README).')
        toc_page, lessons, heads = found
    offset = locate_lessons(lessons, pages, skip=set(range(1, (toc_page or 0) + 1)))
    lessons.sort(key=lambda l: l['pdf_start'])
    unit_ids = sorted({l['unit'] for l in lessons})
    # unit titles: --units, else footer text "Unit Two: Algebra", else TOC headings
    utitles = {}
    if a.units:
        utitles = dict(zip(unit_ids, [s.strip() for s in a.units.split('|')]))
    else:
        for idx, h in heads:                      # TOC heading just before a unit's first lesson
            if idx < len(lessons) and lessons[idx]['lesson'] == 1:
                utitles[lessons[idx]['unit']] = h
        for p in pages:
            for c in p['columns']:
                for l in c['lines']:
                    m = re.search(r'(?i)unit (one|two|three|four|five|six|seven|eight|\d)\s*:\s*([A-Za-z][A-Za-z ]{2,40}?)\s*(mathematics|$)', l['text'])
                    if m:
                        u = ORD.get(m.group(1).lower()) or int(m.group(1)) if m.group(1).isdigit() or m.group(1).lower() in ORD else None
                        if u and u not in utitles: utitles[u] = m.group(2).strip()
    # page ranges + page roles
    first = lessons[0]['pdf_start']
    for i, ls in enumerate(lessons):
        end = (lessons[i + 1]['pdf_start'] - 1) if i + 1 < len(lessons) else npages
        ls['pdf_end'] = end
    role = {}
    for p in pages:
        txt = page_text(p, 4)
        if p['page'] < first: role[p['page']] = 'front'
        elif OPENER_RE.search(txt): role[p['page']] = 'opener'
        elif UNIT_ASSESS_RE.search(txt): role[p['page']] = 'unit_assess'
    for ls in lessons:                             # trim trailing unit assessment / opener / back-matter pages
        while ls['pdf_end'] > ls['pdf_start'] and role.get(ls['pdf_end']) in ('opener',):
            ls['pdf_end'] -= 1
        rng = list(range(ls['pdf_start'], ls['pdf_end'] + 1))
        cut = next((pg for pg in rng if role.get(pg) == 'unit_assess'), None)
        if cut: ls['pdf_end'] = cut - 1
        rng = [pg for pg in rng if pg <= ls['pdf_end']]
        ex = next((pg for pg in rng[1:] if EXER_RE.search(page_text(byno[pg], 6)) or STRONG_EX_RE.search(page_text(byno[pg]))), None)
        if any(byno[pg]['sidebar'] for pg in rng):   # layout hint: trailing pages without the side column = exercises
            k = len(rng)
            while k > 1 and not byno[rng[k - 1]]['sidebar']: k -= 1
            if k < len(rng) and (ex is None or rng[k] < ex): ex = rng[k]
        ls['ex_start'] = ex
    lesson_pages = {pg for ls in lessons for pg in range(ls['pdf_start'], ls['pdf_end'] + 1)}
    extras = []                                    # unit assessment blocks
    cur = None
    for pno in range(first, npages + 1):
        if pno in lesson_pages: cur = None; continue
        p = byno[pno]
        if role.get(pno) == 'opener' or p['conf'] < 50 or p['nwords'] < 15: continue
        if BACK_RE.search(page_text(p, 8)): role[pno] = 'back'; continue
        txt = page_text(p, 5)
        m = UNIT_ASSESS_RE.search(txt)
        if m or cur is None:
            prev = max([l for l in lessons if l['pdf_start'] < pno], key=lambda l: l['pdf_start'], default=None)
            label = 'FINAL ASSESSMENT' if (m and 'final' in m.group(0).lower()) else f"UNIT {prev['unit'] if prev else '?'} – ASSESSMENT"
            cur = dict(label=label, pages=[], after=prev)
            extras.append(cur)
        cur['pages'].append(pno)

    footers = {norm(l['title']) for l in lessons} | {norm(t) for t in utitles.values()}
    rep = repeated_lines(pages)

    print('3/5 figures ...', file=sys.stderr)
    figures = []
    fig_by_page = collections.defaultdict(list)
    for ls in lessons:
        k = 0
        for pno in range(ls['pdf_start'], ls['pdf_end'] + 1):
            p = byno[pno]
            img = Image.open(os.path.join(cache, f'page_{pno:03d}.png'))
            for box in sorted(detect_figures(p, img), key=lambda b: (b[1], b[0])):
                k += 1
                fid = f"U{ls['unit']}-L{ls['lesson']}-F{k:02d}"
                x, y, w, h, d, kind = box; pad = 12
                crop = img.crop((max(0, x - pad), max(0, y - pad), min(img.width, x + w + pad), min(img.height, y + h + pad)))
                crop.thumbnail((700, 700))
                crop.convert('RGB').quantize(64).save(os.path.join(figdir, fid + '.png'), optimize=True)
                in_ex = bool(ls['ex_start'] and pno >= ls['ex_start'])
                key = (not in_ex) and kind != 'formula/text' and w * h > img.width * img.height * 0.022
                f = dict(id=fid, kind=kind, page=pno, printed=pno - offset, box=box[:4], exercise=in_ex, key=key,
                         caption=caption_near(p, box), file=f'figures/{fid}.png')
                figures.append(f); fig_by_page[pno].append(f)
        sheet(ls, [f for f in figures if f['id'].startswith(f"U{ls['unit']}-L{ls['lesson']}-")], figdir)

    desc = json.load(open(a.descriptions)) if a.descriptions and os.path.exists(a.descriptions) else {}

    print('4/5 text ...', file=sys.stderr)
    math = not a.no_math
    md, review, low_lines = [], [], []
    doc_blocks = []                                 # (style, text or figure)
    def emit(style, text): md.append(text); doc_blocks.append((style, text))
    title = page_text(byno[1], 6)[:80] if pages else ''
    emit('title', f"# {a.title or os.path.splitext(os.path.basename(a.pdf))[0]}")
    emit('p', f"_Digitized locally: {npages} PDF pages, OCR language {lang}, printed page = PDF page − {offset}. "
              f"Figures are marked [FIGURE id] and saved in figures/. Exercises are summarized, not copied._")
    def body(pno, cut=False):
        p = byno[pno]
        if p['conf'] < 75: review.append((pno, pno - offset, f"low OCR confidence {p['conf']}"))
        figs = list(fig_by_page.get(pno, []))
        side = []
        for kind, ls_ in page_body(p, rep, footers):
            y = ls_[0]['y']
            for f in [f for f in figs if f['box'][1] <= y]:
                emit('fig', f); figs.remove(f)
            txt = clean(' '.join(l['text'] for l in ls_), math)
            if not txt: continue
            if cut and kind == 'main' and (STRONG_EX_RE.search(txt) or EXER_RE.match(txt)): break
            for l in ls_:
                if l['conf'] < 55 and len(l['text']) > 8: low_lines.append((pno, round(l['conf']), clean(l['text'], math)[:70]))
            if kind == 'side': side.append(txt)
            elif md and doc_blocks[-1][0] == 'p' and not re.search(r'[.:?!)\]]$', md[-1]) and re.match(r'[a-z(]', txt):
                md[-1] += ' ' + txt; doc_blocks[-1] = ('p', md[-1])
            else: emit('p', txt)
        for f in figs: emit('fig', f)
        if side: emit('note', 'Side notes: ' + ' / '.join(side))
    def exercise_summary(pnos, label):
        txt = '\n'.join(l['text'] for pno in pnos for c in byno[pno]['columns'] for l in c['lines'])
        items = len(re.findall(r'(?m)^\s*(\(\s*\d{1,2}\s*\)|\d{1,2}\s*\)|[@©®❶-❿①-⑳]\s*\S)', txt))
        subs = []
        for m in EXER_SUB.finditer(txt):
            s = m.group(1).title()
            if s not in subs: subs.append(s)
        nf = sum(1 for pno in pnos for f in fig_by_page.get(pno, []))
        emit('ex', f"[{label}: {len(pnos)} page(s) (printed {pnos[0]-offset}–{pnos[-1]-offset}), ≈{items} numbered items"
                   + (f", sections: {', '.join(subs)}" if subs else '') + (f", {nf} figure(s)" if nf else '') + ". Not copied.]")
    for ls in lessons:
        u = ls['unit']
        if ls['lesson'] == 1 or ls is lessons[0]:
            emit('h1', f"\n## UNIT {u}" + (f": {utitles[u]}" if u in utitles else ''))
        emit('h2', f"\n===== UNIT {u} – LESSON {ls['lesson']}: {ls['title']} =====")
        emit('meta', f"_PDF pages {ls['pdf_start']}–{ls['pdf_end']} (printed {ls['pdf_start']-offset}–{ls['pdf_end']-offset})_")
        if ls['match'] < 0.5: review.append((ls['pdf_start'], ls['pdf_start'] - offset, f"lesson {u}-{ls['lesson']} start page guessed from contents (title not found on page)"))
        stop = ls['ex_start'] or ls['pdf_end'] + 1
        for pno in range(ls['pdf_start'], stop): body(pno)
        if ls['ex_start'] and ls['ex_start'] <= ls['pdf_end']: body(ls['ex_start'], cut=True)   # content above the exercises heading
        if ls['ex_start']:
            exercise_summary(list(range(ls['ex_start'], ls['pdf_end'] + 1)), 'Lesson exercises')
        for e in [e for e in extras if e['after'] is ls]:
            emit('h2', f"\n===== {e['label']} =====")
            exercise_summary(e['pages'], 'Assessment')
    for f in figures:
        if f['id'] in desc: f['desc'] = desc[f['id']]

    print('5/5 writing ...', file=sys.stderr)
    def fig_md(f):
        d = f" — {f['desc']}" if f.get('desc') else (f" — near: \"{clean(f['caption'], math)}\"" if f['caption'] else '')
        return f"[FIGURE {f['id']}{' (key)' if f['key'] else ''}{d}]"
    with open(os.path.join(out, 'book.md'), 'w', encoding='utf8') as fh:
        for s in md: fh.write((fig_md(s) if isinstance(s, dict) else s) + '\n\n')
    json.dump(dict(pdf=os.path.basename(a.pdf), pages=npages, lang=lang, offset=offset, toc_page=toc_page,
                   units=utitles, lessons=lessons, extras=[dict(label=e['label'], pages=e['pages']) for e in extras]),
              open(os.path.join(out, 'toc.json'), 'w'), ensure_ascii=False, indent=1)
    with open(os.path.join(out, 'FIGURES_INDEX.md'), 'w', encoding='utf8') as fh:
        fh.write(f"# Figures index ({len(figures)} crops, {sum(f['key'] for f in figures)} key)\n\n"
                 "key = large figure in the explanation part (worth a short description). Contact sheets: figures/_sheets/.\n\n"
                 "| id | kind | PDF p. | printed p. | key | in exercises | nearby text | description |\n|---|---|---|---|---|---|---|---|\n")
        for f in figures:
            fh.write(f"| {f['id']} | {f['kind']} | {f['page']} | {f['printed']} | {'✓' if f['key'] else ''} | {'✓' if f['exercise'] else ''} | "
                     f"{clean(f['caption'], math).replace('|', '/')} | {f.get('desc', '')} |\n")
    with open(os.path.join(out, 'REVIEW_REQUIRED.md'), 'w', encoding='utf8') as fh:
        skipped = [p['page'] for p in pages if p['page'] >= first and p['page'] not in lesson_pages
                   and not any(p['page'] in e['pages'] for e in extras) and role.get(p['page']) not in ('opener',)]
        fh.write("# Review required\n\nMath symbols (√, powers, fractions, ∈ ⊂) are where OCR is weakest: check formulas against the PDF page before using them.\n\n## Pages\n\n")
        for pno, pr, why in sorted(set(review)): fh.write(f"- PDF p.{pno} (printed {pr}): {why}\n")
        if skipped: fh.write(f"\n## Skipped pages (blank, watermark, back matter or very low OCR)\n\nPDF pages: {', '.join(map(str, skipped))}\n")
        fh.write(f"\n## Low-confidence lines ({len(low_lines)})\n\n")
        for pno, c, t in low_lines[:400]: fh.write(f"- p.{pno} ({c}%): {t}\n")
    write_outline(os.path.join(out, 'OUTLINE.md'), lessons, byno, utitles, offset, math)
    write_docx(os.path.join(out, 'book.docx'), doc_blocks, out, fig_md, not a.no_docx_images)
    print(json.dumps(dict(out=out, lessons=len(lessons), units=len(unit_ids), figures=len(figures),
                          key_figures=sum(f['key'] for f in figures), review_pages=len(set(review)), offset=offset, lang=lang)))

HEAD_RE = re.compile(r'^(?:Learn!\s*(?:\S{1,4}\s+){0,2})?(?:[il|f1]{1,2}\]?|\|)\s+((?:First|Second|Third|Fourth|Fifth)?\s*[A-Z][^=]{3,80}?)\s*\|?$')
KEYWORD_HEAD = re.compile(r'^(Theorem|Corollary|Definition|Rule|Note that|Property|Case)\b', re.I)

def side_section(lines, start_rx, stop_rx):
    out, on = [], False
    for t in lines:
        if re.search(start_rx, t, re.I): on = True; continue
        if on and re.match(stop_rx, t): break
        if on: out.append(t)
    items, cur = [], ''
    for t in out:
        t = t.strip()
        if re.match(r'^[*+•»·-]\s*', t):
            if cur: items.append(cur)
            cur = re.sub(r'^[*+•»·-]\s*', '', t)
        else: cur = (cur + ' ' + t).strip()
    if cur: items.append(cur)
    return items

def write_outline(path, lessons, byno, utitles, offset, math):
    """Per lesson: objectives, vocabulary and section headings, as printed in the book (for coverage checks)."""
    with open(path, 'w', encoding='utf8') as fh:
        fh.write('# Book outline (auto-extracted: objectives, vocabulary, section headings)\n\n'
                 'Use this for coverage maps: it is short and quotes only headings and objectives.\n')
        cu = None
        for ls in lessons:
            if ls['unit'] != cu:
                cu = ls['unit']; fh.write(f"\n## Unit {cu}" + (f": {utitles[cu]}" if cu in utitles else '') + '\n')
            fh.write(f"\n### {ls['unit']}-{ls['lesson']} {ls['title']} (printed p. {ls['pdf_start'] - offset}–{ls['pdf_end'] - offset})\n")
            p = byno[ls['pdf_start']]
            side = [l['text'] for c in p['columns'] if c['name'] == 'side' for l in c['lines']]
            if not side: side = [l['text'] for c in p['columns'] for l in c['lines']]
            stop = r'^\W*(=|■)?\s*(Vocabulary|Previous Knowledge|Critical Thinking|Notation|Note|Did you know)'
            outc = side_section(side, r'Learning Outcomes|Objectives|نواتج التعلم|أهداف', stop)
            voc = side_section(side, r'Vocabulary|المفردات|المصطلحات', stop + r'|^\s*[=■]')
            if outc: fh.write('- **Objectives:** ' + '; '.join(clean(o, math) for o in outc) + '\n')
            if voc: fh.write('- **Vocabulary:** ' + ', '.join(clean(v, math) for v in voc) + '\n')
            heads = []
            last = (ls['ex_start'] or ls['pdf_end'] + 1) - 1
            for pno in range(ls['pdf_start'], last + 1):
                for c in byno[pno]['columns']:
                    if c['name'] != 'main': continue
                    for l in c['lines']:
                        t = l['text'].strip()
                        m = HEAD_RE.match(t)
                        h = m.group(1).strip(' |') if m else (t if KEYWORD_HEAD.match(t) and len(t) < 60 else None)
                        if h and l['conf'] > 60 and len(h.split()) <= 14 and h not in heads: heads.append(h)
            if heads: fh.write('- **Sections:** ' + ' · '.join(clean(h, math) for h in heads) + '\n')

def sheet(ls, figs, figdir):
    if not figs: return
    cell = 220; cols = 5; rows = (len(figs) + cols - 1) // cols
    im = Image.new('RGB', (cols * cell, rows * (cell + 18)), 'white'); d = ImageDraw.Draw(im)
    for i, f in enumerate(figs):
        t = Image.open(os.path.join(figdir, f['id'] + '.png')); t.thumbnail((cell - 8, cell - 8))
        x, y = (i % cols) * cell, (i // cols) * (cell + 18)
        im.paste(t, (x + 4, y + 4)); d.text((x + 4, y + cell), f['id'] + (' *' if f['key'] else ''), fill='red' if f['key'] else 'black')
    im.save(os.path.join(figdir, '_sheets', f"U{ls['unit']}-L{ls['lesson']}.png"), optimize=True)

def write_docx(path, blocks, out, fig_md, images):
    from docx import Document
    from docx.shared import Inches, Pt
    doc = Document(); doc.styles['Normal'].font.size = Pt(10.5)
    for style, t in blocks:
        if style == 'fig':
            if images and t['key']:
                doc.add_picture(os.path.join(out, t['file']), width=Inches(2.6))
            doc.add_paragraph(fig_md(t)).italic = True
        elif style == 'title': doc.add_heading(t.lstrip('# '), 0)
        elif style == 'h1': doc.add_heading(t.strip().lstrip('# '), 1)
        elif style == 'h2': doc.add_heading(t.strip(), 2)
        elif style in ('meta', 'ex', 'note'):
            r = doc.add_paragraph().add_run(t.strip('_')); r.italic = True
        else: doc.add_paragraph(t)
    doc.save(path)

if __name__ == '__main__':
    main()
