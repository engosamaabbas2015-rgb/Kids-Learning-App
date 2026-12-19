# Kids-Learning-App: rules for every session (Osama's project)

Reply to Osama in short Egyptian Arabic. All game code lives in `lesson-engine/` (read its README.md, do not read engine files unless needed).

## Voice for ALL lessons (personal, course, on-demand): Osama's final decision, 2026-12-09
**Gemini only** (`TTS_ENGINE=gemini`, voice Laomedeia). Arabic narration is written in **Egyptian dialect**. Never Edge, never ElevenLabs, never convert a script to MSA.
If Gemini returns 429 (daily quota), stop, keep the finished clips, tell Osama, and rerun the same command later (or schedule a reminder). Never fall back to another engine. One engine per lesson; engines.json must be all 'gemini'.
(Older notes in git history say "Edge only": that decision is cancelled.)
**English narration = Edge ONLY (Osama, 2026-12-19)**: `TTS_ENGINE=edge EDGE_VOICE=en-US-AriaNeural`, no Gemini for English from now on (factory.py does it). Existing English clips (Gemini or Edge) stay as they are. Arabic stays Gemini only.
**Voice rule by language (Osama, 2026-12-17):** ENGLISH narration: superseded on 2026-12-19, Edge only (see the line above). ARABIC: when Gemini 429, WAIT for the quota to renew (never Edge). Edge details (`TTS_ENGINE=edge EDGE_VOICE=en-US-AriaNeural`; for math `python3 -I factory.py math8 u1 --deploy`). ARABIC / Egyptian narration: Gemini only, as above. ElevenLabs stays banned. Math Unit 1 is mixed on purpose (first clips Gemini, rest Edge): do not redo. Other Math units are built only when someone asks. Unit 1 is the free trial: `math8-tagroba.fahem.workers.dev` (open; build the page WITHOUT --course; `deploy_worker.py math8-tagroba <dir with index.html> --kv-audio`).
**Standing rule: updates go live (Osama, 2026-12-17).** Whenever a change is made to a course (German de4, Philosophy, Math), rebuild and redeploy it to the SAME live links without being asked again: German `almani` (--auth) + `almani-tagroba`; Philosophy `falsafa` (--auth) + `falsafa-tagroba`; Math `math8-tagroba`; also update the existing preview artifact. Keep the old safety rules (never a paid site without --auth, run the student tests first, push to the branch and the default branch). Say in the reply what was redeployed.

## Textbook PDF → text (any new book)
Use `tools/book_digitizer/` (skill `book-digitizer`): `bash tools/book_digitizer/run.sh BOOK.pdf OUT --title "..."` = local OCR, lessons split from the contents page, figures cropped, exercises summarized. Read `OUT/OUTLINE.md` first, never the pages. Ministry books only. Math G8 T1 outputs: `/mnt/project-files/math_prep2/book/`.

## Two kinds of work
1. **Personal lesson for one child**: `lesson_<child>.js`, normal build. If Osama did not name the child, ASK in one question (the same subject can belong to several children):
   - **Lara**, Grade 4 (primary), girl: German (beginner, e.g. "Lektion 1-4: Ich und du"), colourful kid style.
   - **Maryam**, Grade 6, girl, colourful style: social studies (`lesson_maryam.js`).
   - **Ahmed**, Grade 8 (2nd prep), boy, teen style: German (`lesson_ahmed_de.js`), math (`lesson_ahmed.js`), science (`lesson_ahmed_chem.js`).
   - **Salma**, Grade 10 (1st secondary), girl, teen style: personal philosophy/logic lessons (`lesson_salma*.js`).
   Put the likely child first in the options, guessed from the material's level (beginner German = Lara, not Ahmed).
   Philosophy & logic material without a child's name = the sellable course (2).
2. **The sellable course (default from now on)**: Philosophy & Logic, Grade 10, term 1, for ANY student.
   - Template: `lesson-engine/lesson_phil_u1.js` (chapter 1, done). Copy its structure for the next chapters.
   - Generic student: never a child's name. Every word addressed to the student uses `{{girl|boy}}` markers, e.g. `{{افتحي|افتح}}`.
   - On-screen text: Modern Standard Arabic. Narration (`script_phil_uN.json`): EGYPTIAN dialect, gender-neutral plural (افتحوا، خمّنوا), short (~250 chars per clip).
   - Voice: Gemini only, Egyptian (see the Voice section). All 4 chapters are voiced with Gemini (audio committed in `voice/phil_u1..4`).
   - Source = the ministry book text (Osama attaches the chapter's .txt; text has PDF glyph errors like األ=الأ, ري=ير, عيل=على). Use its terms and definitions, but write ORIGINAL explanations, examples and questions. Never copy book exercises, images or long passages. Never use any teacher's videos, names or materials.
   - Chapters (ALL DONE, term 1 complete, live 2026-12-09): 1 التفكير الإنساني · 2 الفلسفة وطبيعة الموقف الفلسفي · 3 مبادئ المنطق: الحدود والقضايا · 4 الاستدلال. Price 149 EGP per term.
   - **Lesson flow (LIVE on falsafa + falsafa-tagroba since 2026-12-12)**: all 4 chapters use `flow.js` like German, but with the chapter mind map kept, `theme:'teen'` (IBM Plex Sans Arabic, calm look; hub too via course.json `"theme":"teen"` + hub_teen.css), flashcards recall, `flowNav:true`. Narration `script_phil_uN_flow.json` (p0-p7, one Gemini clip per branch, `voice/phil_uN/p*.mp3`), aligned with `align_flow.py`. Before ANY preview/deploy run: `tests/flow_student_phil.js NEW OLD|- SHOTS`, `tests/flow_play_phil.js`, `tests/flow_review_phil.js`, `tests/flow_qcount.js`, `tests/contrast.js FILE dk|lt`.

## Course workflow (do not ask Osama which format: it is always the lesson game)
```
cd lesson-engine
TTS_ENGINE=gemini python3 -I tts.py script_phil_uN.json voice/phil_uN   # audio is COMMITTED in voice/<id>/; engines.json: all 'gemini'
python3 -I build.py lesson_phil_uN.js <scratch>/check voice/phil_uN --course && python3 test.py <scratch>/check/phil_uN_f.html <scratch>/shots   # and _m
# add the lesson to course.json, then rebuild EVERYTHING from the repo:
python3 -I build_all.py <scratch>/site      # -> site/falsafa/ (+hub), site/falsafa-tagroba/ (demo), and both .zip
```
Publish `<scratch>/site/falsafa/index.html` with every `phil_uN_f/m.html` in `files` to the existing course artifact
https://claude.ai/artifact/BCQrSkSHxuqDfTeUd6mCj1 (pass it as `url`; read it first if this session has not; never create a second one).
Deploy yourself (see Live sites): `deploy_worker.py falsafa <scratch>/site/falsafa --auth` and `deploy_worker.py falsafa-tagroba <scratch>/site/falsafa-tagroba`.
Commit lesson + script + voice/phil_uN + course.json and push to your branch AND to the default branch `claude/vigilant-thompson-4qgj0r` (fast-forward), so the next session sees it.

## On-demand product "فاهم" (Osama's decision, Dec 2026)
- Any grade (G1 primary to G3 secondary), any subject, Arabic/English/German. Price: 149 EGP per SUBJECT per term per student. Full term delivered within 24 hours of payment.
- Flow: parent sends grade (+subject) + student phone on WhatsApp -> free trial = ONE lesson as an open HTML -> parent pays by Vodafone Cash ONLY (to the product WhatsApp number, screenshot on WhatsApp) -> Osama sends the term's book text (.txt) -> build the full term (template + Gemini voice) -> deploy with `--auth` and Osama adds the student's phone on the admin page.
- Parents never send photos; Osama supplies the text. Narration with Gemini: Arabic in Egyptian dialect; English / German narration in that language.
- Marketing: no claims of ready content for a grade before it is built, no grade-improvement promises, no student names, ads aimed at parents.

## Live sites (Cloudflare account subdomain `fahem`)
- Paid course: `falsafa.fahem.workers.dev`, our phone + code login since 2026-12-08 (Access app removed). Deploy: `python3 -I deploy_worker.py falsafa <scratch>/course_site --auth` (never without `--auth`). New student = Osama adds the phone on the admin page.
- Free demo: `falsafa-tagroba.fahem.workers.dev`, no Access. Rebuild with `python3 -I make_demo.py <scratch>/course_site <out>`.
- Claude deploys both with `lesson-engine/deploy_worker.py` (redeployed 2026-12-09: 4 chapters + Gemini demo).

## Selling any course (decided, applies to every product, e.g. Lara's German too)
Payment = Vodafone Cash only (never InstaPay or anything else, in every message). No Resend or payment gateways for now (the only admin page is ours, below). Each product = one Cloudflare Worker on the `fahem` account (`<name>.fahem.workers.dev`), locked by our phone + code login (see Student login); a free demo worker without Access; WhatsApp signup (number per product: Philosophy 01033878557, German Grade 4 01003243639; set `wa_num` in the demo config) and manual payment (Vodafone Cash to the product's WhatsApp number, screenshot on WhatsApp, activation within 24 h), then Osama adds the student's phone on the admin page and sends the code.

## Product 2: German Grade 4, term 1 (sellable, English UI, single file per lesson)
- Lesson: `lesson-engine/lesson_de4_t1.js` (generic copy of `lesson_lara_de.js`, Lektion 1-4, no child name). Hub: `course_de4.json`; demo hub: `course_de4_demo.json`; demo config: `demo_de4.json` (`DEMO_BUILD`: Lektion 1-2 fully playable incl. a numbers-only 2nd section; Lektion 3-4 locked). Lektion 3-4 code sits between `//#full` / `//#endfull` lines in the lesson: `make_demo.py` cuts it, and `drop_audio` in the demo config leaves their clips out, so the demo HTML does not contain paid content at all. New paid-only code must go inside those markers. test.py on the demo stops at the locked 3rd section: expected.
- Price 149 EGP (term 1 + final review). Final review lesson = next to build (unit already in `course_de4.json`).
- **Lesson flow (LIVE on almani + almani-tagroba since 2026-12-11, `flowNav:true`: no tabs, stickers from the header pill, Big Challenge = map trophy)**: the Learn tab is now `flow.js` `lessonFlow()`: guess → journey map → per Lektion: explanation: the narration lights up the written explanation cards themselves (card glows + its words light up; no separate text). Narration: `script_de4_flow.json` = per Lektion [card index (-1 = story), text] covering EVERY card in order, voiced as one Gemini clip per Lektion (`voice/de4_t1/f0..f3`), then `python3 -I align_flow.py script_de4_flow.json voice/de4_t1 lesson_de4_t1.js` writes real word timings (Workers AI whisper) into the `FLT.fN=` lines. Before sending a preview, REVIEW: run the review script (every card narrated, every lit word right) and read the whisper transcript against the script → listen (that Lektion's clips) → boxes (that Lektion's sort) → Easy/Medium/Hard (Medium + Hard have "Skip to the next lesson") → next Lektion. Config = `FL` in the lesson file. Plan: apply the same flow to other courses later.
- Audio: committed in `voice/de4_t1/` (recovered from the live KV). `script_de4_t1.json` (intro + b0-b3, Gemini Laomedeia) + German clips h0-h25 (ElevenLabs voice Jessica, `eleven_multilingual_v2`). Rebuild with `voice/de4_t1` as the audio dir.
- Build: `python3 -I build.py lesson_de4_t1.js <scratch>/site_de4 <audio> --course` · `python3 -I build_course.py course_de4.json <scratch>/site_de4` · `python3 -I make_demo.py <scratch>/site_de4 <scratch>/demo_de4 demo_de4.json <audio>`
- Sites (live since 2026-12-01): paid `almani.fahem.workers.dev` (our phone + code login since 2026-12-08, Access app removed), demo `almani-tagroba.fahem.workers.dev` (open).
- Deploy yourself: `python3 -I deploy_worker.py almani <scratch>/site_de4 --auth` (never without `--auth`: that would open the paid course) and `python3 -I deploy_worker.py almani-tagroba <scratch>/demo_de4`. New student = Osama adds the phone on the admin page.

## Cloudflare token (api.cloudflare.com, proxy-injected)
Token "Claude fahem" (account token: Manage Account > Account API Tokens): Workers Scripts Edit, Workers KV Storage Edit, Access Apps and Policies Edit, Access IdPs Read, Workers AI Read. Claude cannot change its permissions: Osama edits it. Account id 869a8185f9f713747f0c3c83a30b9fc4. workers.dev pages cannot be opened from the sandbox (proxy 403): check through the API and ask Osama to open them. Never deploy a paid site without `--auth`.

## Student login (our own, replaces Cloudflare Access for courses: Access free plan = 50 seats total)
- Student logs in with phone number + a personal 6-digit code that Osama sends on WhatsApp; max 2 devices per student; 5 wrong tries = 15 min lock. Records in KV namespace `fahem-students` (id in `lesson-engine/auth.json`), key `st:<course>:<phone>`.
- Course worker: `python3 -I deploy_worker.py <course id> <site dir> --auth` (course ids, titles, URLs, WhatsApp numbers in `auth.json`; code: `auth_worker.js`). The watermark shows the phone via `/api/me`.
- Admin page for Osama: `fahem-admin.fahem.workers.dev` (`admin_worker.js`, `deploy_worker.py --admin`). Login = admin phone + 8-digit admin code (no Cloudflare Access). Only phones Osama names are admins: `python3 -I admin_users.py add|newcode|del|list PHONE` (prints a one-time code; Osama changes it on the page). 5 wrong tries lock a phone 15 min, 30 wrong in total lock the page 1 h. Add student, new code, reset devices, stop, delete; it writes the WhatsApp activation message. Admin phones also open every course with their admin code (no device limit).
- `--auth` moves every embedded mp3 out of the script into KV (`asset:<hash>`, served at `/a/<hash>.mp3` only after login), so the script stays far below the 3 MB Workers free limit.
- New course = add it to `auth.json` courses, redeploy the admin, deploy the course with `--auth`. Once a course runs on `--auth`, delete its old Access app so it stops using seats.
- Live since 2026-12-08: `fahem-admin` (admin phones 01018023848, 01030133629, 01033878557, 01003243639; Access app removed) and `almani`. `falsafa` moved too: no Cloudflare Access apps are left.

## Protection (decided)
Hosting: Cloudflare Workers behind our phone + code login (Student login). `course.js` shows a phone watermark from `/api/me`. Never embed emails or phones in built files.
