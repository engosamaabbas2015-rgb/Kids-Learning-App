---
name: book-digitizer
description: Use when Osama uploads a textbook PDF (any grade/subject, English or Arabic) to digitize it into lesson-split text, outline and cropped figures with local OCR, near-zero tokens.
---
# Book digitizer

1. Copy the PDF from `/mnt/project-files/...` to a scratch dir (never run tools inside the upload dir).
2. `bash tools/book_digitizer/run.sh /tmp/bk/book.pdf /tmp/bk/out --title "<book>"` (installs tesseract/pymupdf/opencv if missing; ~1 min per 130 pages).
3. Do NOT open page images or book.md whole. Read `OUTLINE.md` (objectives + vocabulary + headings per lesson) and the summary JSON line printed at the end.
4. Copy outputs (not `_cache`) to `/mnt/project-files/<course>/book/`.
5. If the contents page was not parsed (common for Arabic books): look at the contents page once, write `toc.txt` (`1-1 | title | printed page`), re-run with `--toc toc.txt` (OCR is cached).
6. Report: lessons/units found, pages in REVIEW_REQUIRED.md, where outputs are. Never paste book text into chat.
7. Ministry books only. Exercises are summarized as counts, never copied. Details: `tools/book_digitizer/README.md`.
