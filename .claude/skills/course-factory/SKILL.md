---
name: course-factory
description: Use when building or extending ANY sellable lesson-game course unit (math, Arabic, science, languages...) in lesson-engine/. Spec-driven: write content files, run one command, read a 10-line report. Never hand-write lesson JS.
---
# Course factory (spec -> lesson game -> tests -> deploy), built to spend few tokens

## Files (all in `lesson-engine/`)
- `courses/<id>.json`: one course = `{id, title, ui:'en'|'ar', kits:['core',...], dir, trial, paid, artifact}`. Example: `courses/math8.json`.
- `kits/core.js`: subject-independent pieces: `GEN`/`LAB`/`HELP` registries, question templates `tplGen`, fixed questions, `{facts:[..]}`, whiteboard `BD` (svg, line, text, dot).
- `kits/<subject>.js`: a subject kit adds generators (`Object.assign(GEN,{...})`), labs (`Object.assign(LAB,{...})`), helpers (`HELP`) and whiteboard pieces (`BD.iv` in math). Add a kit ONCE per subject; reuse forever.
- `unit.js`: interpreter SPEC -> flow.js lessons, stickers, banks, challenge. English (`ui:'en'`, LTR) and Arabic (`ui:'ar'`, RTL, MSA on screen, `{{girl|boy}}` markers, built with --course) packs inside. Rarely touched.
- `<dir>/<unit>.spec.js`: unit header (key, unit, title, mapT, ui, pre guesses, pool challenge, later locked stops) + one `//@include <dir>/<unit>_l<N>.js` per lesson.
- `<dir>/<unit>_l<N>.js`: ONE LESSON `{name,e,topics:[...]}`, followed by `,`. The only file you write per lesson. The last include line in the spec is followed by ` ],`.
- `lesson_<id>_<unit>.js`: GENERATED. Never edit.

## A topic (about 4 per lesson, one per book section)
`{e,t,sub,key:'u1_3_1', story, cards:[[emoji,html]x3], tip, chain:[[emoji,label]x3], flash:[[question,answer]x5], sort:{bins,items:[[label,bin,why]x6]}, lab?:{type,name,...}, narr:[[-1,story],[0,card0],[1,card1],[2,card2]], q:{E,H,X}}`
- **Creative explanation, DEFAULT for every new topic (Osama, Dec 18-19)**, all written once, no runtime AI:
  - `life:[emoji,html]`: a "🌍 In your life" card with a concrete example from home, street, school or football (real numbers, book terms). It is narrated: add `[cards.length, text]` to `narr` (usually `[3,...]`).
  - `play:{type,...}`: an explorable drawing under the explanation (drag / tap, live result, no right or wrong). Math: `ivPlay` (number line, modes one|ray|ops|diff, `say(S,R,h)` = live sentence). For a new idea, add a play widget to the subject kit's `LAB` once and reuse it. Example: math8/u1_l2.js.
- Whiteboard: put `BD.svg(330,H, ...pieces)` inside a card's html; each piece has a,b = start/end as fraction of THAT card's narration; flow.js draws it with a pen in time with the voice.
- `q` items: GEN name, template `{tpl,v,pre,ok,a,w:[expr,[expr,'why']],h}` (JS strings; helpers from HELP), fixed `{q,a,w:[[wrong,why]],h}`, or `{facts:[...]}`. Every wrong answer should carry a WHY. Never a one-element array as a wrong.
- Content rules: book terms and definitions only; ORIGINAL explanations, examples, questions; no child names.

## Run (the only command)
`cd lesson-engine && python3 -I factory.py <course> <unit> [OUTDIR] [--no-voice] [--no-test] [--deploy]`
Voices only new/changed narration. English: Edge (Aria) only (Osama 2026-12-19; old Gemini clips stay). Arabic/Egyptian: Gemini only; on 429 it stops, rerun later. Aligns timings, builds, tests (kit generators, every spec question, full student playthrough, contrast), `--deploy` updates the trial worker (and paid with --auth). Then publish OUTDIR/index.html to the course's preview artifact (same slug). Standing rule: every update goes live on the same links.
New question type: add to the subject kit, then `SAMPLE=name node tests/kit_gens.js core,<kit>` prints samples with their traps: read them.
Source books: `/mnt/project-files/<course>/book/` (OUTLINE.md + book.md, from tools/book_digitizer). Read OUTLINE + only the lesson block.
