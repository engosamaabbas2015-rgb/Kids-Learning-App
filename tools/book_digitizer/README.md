# Book digitizer (textbook PDF → structured text + figures, ~0 tokens)

Turns a ministry textbook PDF (scanned or with a text layer, English or Arabic) into clean, lesson-split text.
All work is local code (pymupdf + tesseract + opencv). The LLM never reads pages: it reads only the outputs below.

```
bash tools/book_digitizer/run.sh "BOOK.pdf" /tmp/book_out --title "Math G8 Term 1"
cp -r /tmp/book_out/{book.md,book.docx,OUTLINE.md,FIGURES_INDEX.md,REVIEW_REQUIRED.md,toc.json,figures} /mnt/project-files/<course>/book/
```
A 131-page scanned book takes ~75 s on 4 cores. Re-runs reuse `OUT/_cache` (OCR per page), so tweaks are instant. Do not copy `_cache` (≈2 MB/page).

## What it does
1. Text layer if the page has one, else OCR (`--lang auto` votes eng vs ara+eng). A tinted side column is detected and OCR'd separately (becomes "Side notes").
2. Contents page → lessons (`1-1 Title  page`), printed→PDF page offset found by matching titles, each lesson start verified.
3. Drops repeated headers/footers/watermarks, joins broken lines, fixes common math OCR (√ ∠ △ × −).
4. Lesson exercises / unit assessments are **summarized as one count line**, never copied.
5. Figures: auto-cropped per lesson as `U1-L1-F01.png` (+ `kind`: picture/diagram/formula, `key` = big figure in the explanation). One contact sheet per lesson in `figures/_sheets/`.

## Outputs
| file | use |
|---|---|
| `OUTLINE.md` | per lesson: objectives, vocabulary, section headings. **Read this first** (≈10 KB for a whole book): coverage maps, lesson plans. |
| `book.md` / `book.docx` | full lesson text, `===== UNIT X – LESSON Y: title =====`, `[FIGURE id]` markers. Read only the lesson you build (grep by the marker). |
| `FIGURES_INDEX.md` | every crop with page, kind, key, nearby text. |
| `figures/_sheets/U1-L1.png` | look at ONE sheet image per lesson instead of many pages (only if the lesson needs diagrams). |
| `REVIEW_REQUIRED.md` | low-confidence pages/lines, skipped pages, guessed lesson starts. Formulas: check against the PDF page. |
| `toc.json` | units, lessons, PDF/printed page ranges. |

## Token-cheap workflow for a new lesson
1. `grep -n "=====" book.md` → line range of the lesson → read only those lines.
2. Need a diagram? open `figures/_sheets/Ux-Ly.png` (one small image), optionally write short descriptions into
   `desc.json` (`{"U3-L2-F04": "squares on the sides of a right triangle"}`) and re-run with `--descriptions desc.json`.
3. Formulas the OCR garbled are listed in REVIEW_REQUIRED.md: crop/zoom that page only.

## Options
`--lang eng|ara|ara+eng` · `--title` · `--units "Numbers|Algebra|Geometry|Statistics"` · `--no-math` · `--no-docx-images` ·
`--toc toc.txt` when the contents page can't be parsed (Arabic books often): one line per lesson `1-1 | العنوان | 12` (printed page).

Rules: ministry books only (never commercial guides); output is for our own lesson writing: take terms/definitions, write original explanations and questions.
