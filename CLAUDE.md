# Kids-Learning-App: rules for every session (Osama's project)

Reply to Osama in short Egyptian Arabic. All game code lives in `lesson-engine/` (read its README.md, do not read engine files unless needed).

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
   - Modern Standard Arabic everywhere. Narration script gender-neutral MSA (`script_phil_uN.json`), voice: `TTS_ENGINE=edge` + `ar-SA-ZariyahNeural`.
   - Source = the ministry book text (Osama attaches the chapter's .txt; text has PDF glyph errors like األ=الأ, ري=ير, عيل=على). Use its terms and definitions, but write ORIGINAL explanations, examples and questions. Never copy book exercises, images or long passages. Never use any teacher's videos, names or materials.
   - Chapters: 1 التفكير الإنساني (p7-26, done) · 2 الفلسفة وطبيعة الموقف الفلسفي (p27-52) · 3 مبادئ المنطق: الحدود والقضايا (p54-87) · 4 الاستدلال (p88-109). One chapter = one lesson game, one session.

## Course workflow (do not ask Osama which format: it is always the lesson game)
```
SSL_CERT_FILE=/root/.ccr/ca-bundle.crt TTS_ENGINE=edge python3 -I tts.py script_phil_uN.json <scratch>/audio_uN ar-SA-ZariyahNeural
python3 -I build.py lesson_phil_uN.js <scratch>/course_site <scratch>/audio_uN --course
python3 test.py <scratch>/course_site/phil_uN_f.html <scratch>/shots   # and _m.html; needs: pip install playwright
python3 -I build_course.py course.json <scratch>/course_site            # after adding the lesson to course.json
```
All units' lessons must be in `<scratch>/course_site` before publishing. Publish `index.html` as the page with every `phil_uN_f/m.html` in `files`, to the existing course artifact (ask Osama for its link; never create a second one). Commit lesson + script + course.json and push.

## Live sites (Cloudflare account subdomain `fahem`)
- Paid course: `falsafa.fahem.workers.dev`, our phone + code login since 2026-12-08 (Access app removed). Deploy: `python3 -I deploy_worker.py falsafa <scratch>/course_site --auth` (never without `--auth`). New student = Osama adds the phone on the admin page.
- Free demo: `falsafa-tagroba.fahem.workers.dev`, no Access. Rebuild with `python3 -I make_demo.py <scratch>/course_site <out>`.
- Claude deploys with `lesson-engine/deploy_worker.py`. The demo `falsafa-tagroba` is still Osama's drag-and-drop upload (2026-11-30). Narration needs `pip install edge-tts` first.

## Selling any course (decided, applies to every product, e.g. Lara's German too)
No admin pages, codes, Resend or payment gateways for now. Each product = one Cloudflare Worker on the `fahem` account (`<name>.fahem.workers.dev`), locked by our phone + code login (see Student login); a free demo worker without Access; WhatsApp signup (number per product: Philosophy 01033878557, German Grade 4 01003243639; set `wa_num` in the demo config) and manual payment (Vodafone Cash to the product's WhatsApp number, screenshot on WhatsApp, activation within 24 h), then Osama adds the student's phone on the admin page and sends the code.

## Product 2: German Grade 4, term 1 (sellable, English UI, single file per lesson)
- Lesson: `lesson-engine/lesson_de4_t1.js` (generic copy of `lesson_lara_de.js`, Lektion 1-4, no child name). Hub: `course_de4.json`; demo hub: `course_de4_demo.json`; demo config: `demo_de4.json` (`DEMO_BUILD`: Lektion 1-2 fully playable incl. a numbers-only 2nd section; Lektion 3-4 locked). Lektion 3-4 code sits between `//#full` / `//#endfull` lines in the lesson: `make_demo.py` cuts it, and `drop_audio` in the demo config leaves their clips out, so the demo HTML does not contain paid content at all. New paid-only code must go inside those markers. test.py on the demo stops at the locked 3rd section: expected.
- Price 149 EGP (term 1 + final review). Final review lesson = next to build (unit already in `course_de4.json`).
- Audio: `script_de4_t1.json` (intro + b0-b3, Gemini Laomedeia) + German clips h0-h25 (ElevenLabs voice Jessica, `eleven_multilingual_v2`). Keep the audio dir in scratch; rebuilds need it.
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
