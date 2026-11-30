# lesson-engine: build a child's lesson game by writing ONLY the lesson file

Workflow (Claude): stage this folder -> write `lesson_<child>.js` (see `lesson_maryam.js` as the example, do not read the engine files) ->
`python3 -I build.py lesson_X.js out.html` -> `python3 -I test.py out.html shots/` (prints ~8 lines) -> look at 1-2 screenshots -> publish out.html.

## Lesson file = plain JS, runs after ui.js + core.js and before engine.js. It must define:
- Optional timeline `const M=[{n:'name',y:2,e:'emoji',who:'...',why:'...',res:'...'}, ...]` (n = unique name; used by yearQ/resQ/diffQ and the Learn tab timeline).
- Three banks `const A,B,C={E:[gen,...],H:[gen,...],X:[gen,...]}` (one per practice section). A gen is `n=>mk(question,answer,wrongs,hints,n)` where wrongs = string or [string, specific-hint-for-that-trap], hints = progressive list.
  Builders in core.js: `factQ([[q,ans,wrongs,hints],...])`, `yearQ([names])`, `resQ([names])`, `orderQ([seq],'title')`, `diffQ([names])`; `mk(...)` for custom/math generators (compute numbers in JS, build wrong options from typical mistakes).
  E = 3 options (recall), H = 4 options (apply), X = 4 options (explain-why, order, compute, odd-one-out).
- `const LESSON={ui:'ar_f'|'ar_m'|'en', child:'FirstName', key:'unique_localStorage_key', ys:' هـ'(year suffix, optional),
   title:'🐪 Title with leading emoji', tabs:[learnTab, sec1Tab, sec2Tab, sec3Tab], secs:[{h,short,intro} x3],
   stk:[[emoji,name] x12 in order: first,aE,aH,bE,bH,cE,cH,explorer,s5,s10,crown,collector],
   learnHTML:`...` (use ${OWL} and ${ROAD} from core.js; include <div class="tl" id="tl"></div><div class="tcard" id="tcard"></div><div class="prog" id="learnProg"></div> if M is used),
   M:M, banks:[A,B,C], pool:[[question, answer, [3 wrong]] x12-14]}`
- Optional `function learnInit(){}` for a custom interactive visual in the Learn tab.

Rules: verify every answer yourself; challenge pool has exactly 3 wrongs each; child first name only; Arabic lessons -> ui ar_f (girl) / ar_m (boy), English -> en.
Known test hooks: `window.__cur[boxId]()` returns current question, `window.__T.LESSON`.

## Extra options (added with Ahmed's lesson)
- `LESSON.mX` : overrides the Explorer sticker mission text.
- `LESSON.css` : extra CSS string injected at start (use for a teen theme).
- Math lessons: compute answers in JS and verify them with a regex recompute test (see tests/math_ahmed.py).
- `LESSON.finite:N` : finite mode. Each level of each section gets a fixed, seeded, non-repeating set of up to N questions; finishing a level gives a medal (and the level sticker for Easy/Hard). A flown-away sticker resets that level with a NEW set. Not enabled by default.
- Learn tab can be a mind map (see lesson_maryam.js: BR array + learnInit).

## Deep-learning upgrade (added with Ahmed's chemistry lesson)
Goal: the lesson sticks and is understood deeply. No spaced review and no voice recording (Osama's choice).
Workflow now: write `lesson_X.js` + `script.json` (narration) -> `python3 -I tts.py script.json audio/` -> `python3 -I build.py lesson_X.js out.html audio/` -> `python3 -I test.py out.html shots/`.

### Language rule (fixed, Osama's decision)
The lesson language decides EVERYTHING: Arabic lesson → `ui:'ar_f'/'ar_m'`, all texts in Arabic, narration script in **Modern Standard Arabic** (Edge voice; Egyptian only with Gemini).
English lesson (taught in English at school) → `ui:'en'`, all texts in English, narration script in **English**. Never mix (no Egyptian narration for an English lesson).

### Match the child's age (always decide this first)
| age | tone | story | examples | look | questions |
|---|---|---|---|---|---|
| 6-9 | warm, very simple | cartoon mascot (OWL) | toys, colours | many colours, stickers | recall |
| 10-12 | encouraging big sibling | adventure / journey | home, school | stickers + medals | recall + apply |
| 13+ | smart friend, no baby talk | mission / lab / detective | cooking, phones, cars, fireworks | dark "lab" theme, ranks as sticker names | why/how, predict, exam G.R. |
Narration (tts.py): Osama's current choice for Arabic lessons = Modern Standard Arabic script + free Microsoft Edge voice `ar-SA-ZariyahNeural` (`TTS_ENGINE=edge`, run with `SSL_CERT_FILE=/root/.ccr/ca-bundle.crt`; needs speech.platform.bing.com allowed). Edge reads Egyptian dialect with a wrong accent, so never feed it Egyptian text. English lessons: `en-US-AvaNeural`. Gemini (default engine, voice Laomedeia) is the only one that speaks real Egyptian, but its free quota is tiny: one request per clip, GAP between clips, no verification pass. Egyptian scripts are kept as `script_X_eg.json` for that. NEVER put style instructions in the TTS text.

### New tools (labs.js, all optional)
- `why(mkResult, [q, ans, [wrongs], explanation])`: after a correct answer the child must answer "why?" (no heart lost). Use it on core concepts.
- `LESSON.conf:true`: a "🤔 Not sure" toggle. Wrong while sure → "you were sure, remember this one" (hypercorrection).
- `mindMap({BR,...})`: the mind map, each branch may have `story` (one vivid scene/analogy) and narration `AUDIO['b'+i]`. Also `playBtn('intro',label)` for a briefing.
- `preTest(id, [[q,ans,[wrongs],reveal]])`: guess BEFORE learning, no penalty (pretesting effect).
- `poeLab(id,{predict,run,explain})`: predict → watch an animation (`run(stage)` returns a Promise, about 3 s) → explain. Give every experiment in the book its own POE (see `CLUES` + `runFrames` in lesson_ahmed_chem.js).
- Animate what cannot be seen: e.g. `atomLab()` moves the real atoms (bonds break → rearrange → new bonds) with a before/after atom count.
- `sortLab(id,{bins,items:[[text,bin,why]]})`: tap a card, tap the bin (generation effect, classification).
- `LESSON.labs=['map','poe',...]`: the Explorer sticker is earned when all these labs are done (`labDone(name)`).
- Mnemonic + analogy in every branch (e.g. "Police Catch Gas Leaks" = Precipitate, Colour, Gas, Light).
Do not name a lesson constant `CH` (engine2 uses it). See `lesson_ahmed_chem.js` as the full example.

### Celebrations + combo (fx.js, automatic for every lesson)
Correct answer: "+1" and a small spark burst at the tap. Combo milestones (3, 5, 10, 15, 20, 30...): a toast "🔥 COMBO x5 · On fire!", bursts at 5, fireworks from 10. The 🔥 streak pill glows hotter at 3/5/10. A wrong answer after a combo of 3+ shows "💨 Combo lost" and the pill fizzles. Fireworks also for the crown, the collector and the explorer stickers. Arabic or English texts follow `U.lang`; everything respects prefers-reduced-motion.

## Course mode
Publish a multi-lesson course for any student with a shared profile, gendered Arabic text, a course hub (`index.html`), and an anti-leak email watermark.

- **Gender markers**: write `{{girl-text|boy-text}}` anywhere in a lesson JS file or narration JSON script (e.g. `'{{افتحي|افتح}} الخريطة'`). Non-course builds resolve markers using `ar_f` (girl) vs anything else (boy).
- **Commands**:
  - `python3 -I build.py LESSON_JS OUT_DIR [AUDIO_DIR] --course` — builds `OUT_DIR/<lesson-id>_f.html` (`ui:'ar_f'`) and `OUT_DIR/<lesson-id>_m.html` (`ui:'ar_m'`), or a single `OUT_DIR/<lesson-id>.html` for `ui:'en'`. Injects `course.js` (first-run `course_profile` card, gender redirect, header `🏠 الدروس` button, watermark).
  - `python3 -I build.py --split-script SCRIPT.json OUT_DIR` — writes `OUT_DIR/script_f.json` and `OUT_DIR/script_m.json`.
  - `python3 -I build_course.py course.json OUT_DIR` — builds `OUT_DIR/index.html` with unit/lesson cards, `earned / 12` progress bars, profile editor (`تغيير الاسم`), light/dark mode, and watermark.
- **Email watermark (course builds + hub only)**: at runtime, queries Cloudflare Access `/cdn-cgi/access/get-identity` (`credentials:'include'`, 3 s timeout) and caches `email` in `localStorage['course_profile']`. Falls back to cached `course_profile.email` when offline; if neither exists, no watermark is shown. Renders a diagonal fixed overlay (`<name> · <email>`, re-applied via `MutationObserver`) plus `🔒 نسخة خاصة بـ <email>` at the bottom of each question box and the hub page.
