# Kids-Learning-App: rules for every session (Osama's project)

Reply to Osama in short Egyptian Arabic. All game code lives in `lesson-engine/` (read its README.md, do not read engine files unless needed).

## Voice for ALL lessons (personal, course, on-demand)
Free Edge TTS with MSA text, voice `ar-EG-SalmaNeural` (see the course section for the command). Never feed Egyptian dialect to Edge.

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
   - On-screen text: Modern Standard Arabic. Narration (`script_phil_uN.json`): simple MSA (Edge mispronounces Egyptian), gender-neutral plural (افتحوا، خمّنوا), short (~250 chars per clip).
   - Voice (Osama's decision, Dec 2026): **Edge only, free, no daily limit**: `TTS_ENGINE=edge EDGE_VOICE=ar-EG-SalmaNeural SSL_CERT_FILE=/root/.ccr/ca-bundle.crt` (host `speech.platform.bing.com` must be allowed in the environment). Chapters 1-2 were re-voiced with it. One voice per lesson, never mix engines; check engines.json: all 'edge'. Gemini/ElevenLabs only if Osama asks for a paid voice.
   - Source = the ministry book text (Osama attaches the chapter's .txt; text has PDF glyph errors like األ=الأ, ري=ير, عيل=على). Use its terms and definitions, but write ORIGINAL explanations, examples and questions. Never copy book exercises, images or long passages. Never use any teacher's videos, names or materials.
   - Chapters: 1 التفكير الإنساني (p7-26, done) · 2 الفلسفة وطبيعة الموقف الفلسفي (p27-52) · 3 مبادئ المنطق: الحدود والقضايا (p54-87) · 4 الاستدلال (p88-109). One chapter = one lesson game, one session.

## Course workflow (do not ask Osama which format: it is always the lesson game)
```
cd lesson-engine
TTS_ENGINE=edge EDGE_VOICE=ar-EG-SalmaNeural SSL_CERT_FILE=/root/.ccr/ca-bundle.crt python3 -I tts.py script_phil_uN.json voice/phil_uN   # audio is COMMITTED in voice/<id>/; engines.json: all 'edge'
python3 -I build.py lesson_phil_uN.js <scratch>/check voice/phil_uN --course && python3 test.py <scratch>/check/phil_uN_f.html <scratch>/shots   # and _m
# add the lesson to course.json, then rebuild EVERYTHING from the repo:
python3 -I build_all.py <scratch>/site      # -> site/falsafa/ (+hub), site/falsafa-tagroba/ (demo), and both .zip
```
Publish `<scratch>/site/falsafa/index.html` with every `phil_uN_f/m.html` in `files` to the existing course artifact
https://claude.ai/artifact/BCQrSkSHxuqDfTeUd6mCj1 (pass it as `url`; read it first if this session has not; never create a second one).
Send Osama `site/falsafa.zip` (and `site/falsafa-tagroba.zip` if chapter 1 changed) for Cloudflare.
Commit lesson + script + voice/phil_uN + course.json and push to your branch AND to the default branch `claude/vigilant-thompson-4qgj0r` (fast-forward), so the next session sees it.

## On-demand product "فاهم" (Osama's decision, Dec 2026)
- Any grade (G1 primary to G3 secondary), any subject, Arabic/English/German. Price: 149 EGP per SUBJECT per term per student. Full term delivered within 24 hours of payment.
- Flow: parent sends grade (+subject) + student email on WhatsApp -> free trial = ONE lesson as an open HTML (no Access) -> parent pays (InstaPay / Vodafone Cash, reference number only) -> Osama sends the term's book text (.txt) -> build the full term (template + free Edge voice) -> add the email to the product's Access policy.
- Parents never send photos; Osama supplies the text. Edge voices by language: Arabic `ar-EG-SalmaNeural` (MSA text), English `en-US-AnaNeural`, German `de-DE-KatjaNeural`.
- Marketing: no claims of ready content for a grade before it is built, no grade-improvement promises, no student names, ads aimed at parents.

## Live sites (Cloudflare account subdomain `fahem`)
- Paid course: `falsafa.fahem.workers.dev` behind Access policy `fahem-students` (One-time PIN). New student = add email to that policy.
- Free demo: `falsafa-tagroba.fahem.workers.dev`, no Access. Rebuild with `python3 -I make_demo.py <scratch>/course_site <out>`.
- Osama uploads folders himself (drag and drop in Workers & Pages); send him a zip of the folder.

## Selling any course (decided, applies to every product, e.g. Lara's German too)
No admin pages, codes, Resend or payment gateways for now. Each product = one Cloudflare Worker on the `fahem` account (`<name>.fahem.workers.dev`), locked by Cloudflare Access with an allowed-email policy + One-time PIN; a free demo worker without Access; WhatsApp signup (01033878557) and manual payment (InstaPay / Vodafone Cash), then Osama adds the student's email to the policy.

## Protection (decided)
Hosting: Cloudflare Pages behind Cloudflare Access (allowed-email list, one-time PIN). `course.js` shows an email watermark from `/cdn-cgi/access/get-identity`. Never embed emails in built files.
