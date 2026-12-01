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
- Paid course: `falsafa.fahem.workers.dev` behind Access policy `fahem-students` (One-time PIN). New student = add email to that policy.
- Free demo: `falsafa-tagroba.fahem.workers.dev`, no Access. Rebuild with `python3 -I make_demo.py <scratch>/course_site <out>`.
- Osama uploads folders himself (drag and drop in Workers & Pages); send him a zip of the folder.

## Selling any course (decided, applies to every product, e.g. Lara's German too)
No admin pages, codes, Resend or payment gateways for now. Each product = one Cloudflare Worker on the `fahem` account (`<name>.fahem.workers.dev`), locked by Cloudflare Access with an allowed-email policy + One-time PIN; a free demo worker without Access; WhatsApp signup (01033878557) and manual payment (InstaPay / Vodafone Cash), then Osama adds the student's email to the policy.

## Product 2: German Grade 4, term 1 (sellable, English UI, single file per lesson)
- Lesson: `lesson-engine/lesson_de4_t1.js` (generic copy of `lesson_lara_de.js`, Lektion 1-4, no child name). Hub: `course_de4.json`; demo hub: `course_de4_demo.json`; demo config: `demo_de4.json` (`DEMO_BUILD` locks Lektion 3-4 + practice sections 2-3).
- Price 149 EGP (term 1 + final review). Final review lesson = next to build (unit already in `course_de4.json`).
- Audio: `script_de4_t1.json` (intro + b0-b3, Gemini Laomedeia) + German clips h0-h25 (ElevenLabs voice Jessica, `eleven_multilingual_v2`). Keep the audio dir in scratch; rebuilds need it.
- Build: `python3 -I build.py lesson_de4_t1.js <scratch>/site_de4 <audio> --course` · `python3 -I build_course.py course_de4.json <scratch>/site_de4` · `python3 -I make_demo.py <scratch>/site_de4 <scratch>/demo_de4 demo_de4.json <audio>`
- Sites: paid `almani.fahem.workers.dev` (Access policy `almani-students`, One-time PIN), demo `almani-tagroba.fahem.workers.dev` (no Access). The connected Cloudflare token is read-only for Workers and Access: Osama creates the Access app and uploads the zips himself. Create the Access app BEFORE uploading the paid site.

## Protection (decided)
Hosting: Cloudflare Pages behind Cloudflare Access (allowed-email list, one-time PIN). `course.js` shows an email watermark from `/cdn-cgi/access/get-identity`. Never embed emails in built files.
