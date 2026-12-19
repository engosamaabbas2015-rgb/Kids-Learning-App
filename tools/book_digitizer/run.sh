#!/usr/bin/env bash
# One-line use:  bash tools/book_digitizer/run.sh BOOK.pdf OUT_DIR [extra digitize.py flags]
# Installs what is missing (tesseract eng+ara, pymupdf, opencv, python-docx), then digitizes. No LLM.
set -e
if ! command -v tesseract >/dev/null || ! tesseract --list-langs 2>/dev/null | grep -q '^ara$'; then
  (apt-get install -y -q tesseract-ocr tesseract-ocr-ara tesseract-ocr-eng >/dev/null 2>&1 \
   || (apt-get update -q >/dev/null && apt-get install -y -q tesseract-ocr tesseract-ocr-ara tesseract-ocr-eng >/dev/null))
fi
python3 -c "import pymupdf, cv2, docx" 2>/dev/null || pip install -q pymupdf opencv-python-headless python-docx
python3 -I "$(dirname "$0")/digitize.py" "$@"
