---
name: math-unit-builder
description: Use when building or extending a lesson-game unit for the sellable Math Grade 8 course (or any English math unit) in lesson-engine/. Spec-driven: write content in math8/, run one command, read a 10-line report. Do not hand-write lesson JS.
---
# Math unit builder (spec -> lesson game), built to spend few tokens

Course: Math Grade 8 (prep 2), term 1, ministry English book. English LTR screen, `theme:'teen'`, English Gemini narration (Laomedeia). Sellable: never a child's name.
Book text is already digitized: `/mnt/project-files/math_prep2/book/` (`OUTLINE.md` = objectives and vocabulary per lesson, `book.md` = text split by `===== UNIT X – LESSON Y`). Read OUTLINE + only the lesson's block. Use the book's terms and definitions; write ORIGINAL explanations, examples, questions (never copy book exercises).

## Files (all in `lesson-engine/`)
- `mathkit.js`: helpers, question generators (`GEN` registry), template generator `tplGen`, interval engine `IV`, labs (`LAB`: numLine, intervalLab, intervalOpsLab, simplifyLab, expLab). Add a generator or lab here once, reuse forever.
- `mathunit.js`: interpreter (SPEC -> flow.js lessons, stickers, banks, challenge pool). Rarely touched.
- `math8/<unit>.spec.js`: unit header (key, unit title, `pre` guess questions, `pool` challenge questions, `later` locked stops) + one `//@include math8/<unit>_l<N>.js` line per lesson.
- `math8/<unit>_l<N>.js`: ONE LESSON = `{name,e,topics:[...]}`. This is the only file you write per lesson.
- `lesson_math8_<unit>.js`: GENERATED. Never edit.

## A topic (4 per lesson, one per book section)
`{e,t,sub,key:'u1_3_1', story, cards:[[emoji,html]x3], tip, chain:[[emoji,label]x3], flash:[[question,answer]x5], sort:{bins:[..],items:[[label,binIndex,why]x6]}, lab?:{type:'intervalLab',name:'iv1',..}, narr:[[-1,storyText],[0,card0],[1,card1],[2,card2]], q:{E:[..],H:[..],X:[..]}}`
- `narr` = English narration, short sentences, every card in order (-1 = story). One Gemini clip per topic.
- `q.E/H/X` items: a name from `GEN` (e.g. `'radAdd'`, `'ivOpsUI'`, `'powAlg'`), a template `{tpl:'... ${a} ...',v:{a:[2,9],m:{pick:[..]}},pre:'var A=a*a',ok:'cond',a:'answerExpr',w:['wrong1',['wrong2','why'],..],h:['hint ${a}']}` (strings are JS; `tpl`/hints are template literals; helpers: rad, sg, sqF, cbF, pw, sup, fr, gcd, pick, ri), a fixed `{q,a,w:[[wrong,why]],h}` or `{facts:[..]}`.
- Hard rules: every wrong answer should carry a WHY (shown as feedback). Use `'4*r'` strings, never one-element arrays, for wrongs without a why. Options containing `<` `>` are escaped automatically.
- `lab` optional; `__labSolve` is built into each lab for the tests.

## Run (the only command)
`cd lesson-engine && python3 -I math_unit.py u1 [OUTDIR]`
It regenerates the lesson, voices ONLY new/changed narration (Gemini only; on 429 it stops and keeps finished clips: rerun later), aligns word timings, builds `OUTDIR/math8_u1.html`, then runs: generator sanity (`tests/math_gens.js`), every spec question + full playthrough of EVERY unlocked topic (`tests/math_smoke.js`), contrast dark/light. Output is ~10 lines. `--no-voice` skips TTS, `--no-test` skips tests.
Then publish `OUTDIR/math8_u1.html` as `index.html` to the existing course preview artifact (see `/channel_private/math_prep2.md` in memory); never create a second page. Push to the thread branch.

## Adding a lesson
1. Write `math8/u1_l6.js` (copy the shape of `u1_l5.js`), replace the locked lesson line in `math8/u1.spec.js` by `//@include math8/u1_l6.js`.
2. Missing question type? add a generator to `mathkit.js` (+ entry in `GEN`) and test: `SAMPLE=name node tests/math_gens.js` prints two samples with their traps; read them.
3. Run the command above. A new unit (Unit 2...) = copy `u1.spec.js` to `u2.spec.js` (new `key`, `unit`, pre/pool) and run with `u2`.
