---
name: age-tiers
description: Use before designing, restyling or reviewing any lesson-game screen in lesson-engine/ (any course, any child) to fit the look, wording and interaction to the student's grade, from primary G1 to secondary G3.
---

# Age tiers for Fahem lesson games

Every lesson screen must match its student's grade. Pick the tier FIRST, from the grade (not the subject), then apply all of its rules. When a course spans grades, use the youngest grade's tier.

| | Primary low (G1-G3, ages 6-9) | Primary high (G4-G6, ages 9-12) | Prep (G7-G9, ages 12-15) | Secondary (G10-G12, ages 15-18) |
|---|---|---|---|---|
| Existing look | colourful default | colourful default (Lara, Maryam, almani) | `theme:'teen'` light | `theme:'teen'` (falsafa) |
| Body font size | 20px+ | 18px | 17px | 17px |
| Line length | short sentences, 1 idea per card | 2-3 short sentences per card | normal | normal, longer reasoning OK |
| Tap targets | 56px+ | 48px+ | 44px+ | 44px+ |
| Choices per question | 2-3 | 3-4 | 4 | 4 |
| Colour | bright, many colours, big icons/emoji | bright, stickers + medals | 2-3 colours, calm | navy/teal calm, no bouncing |
| Motion | celebratory, every correct answer | celebratory on milestones | subtle, on milestones only | almost none; feedback only |
| Mascot / story | cartoon mascot, talks a lot | adventure / journey guide | mission / lab / detective | none or a thin "case" frame |
| Rewards | stickers, stars, hearts | stickers, medals, map | ranks, streaks | progress %, mastery, exam readiness |
| Tone of on-screen text | warm, very simple | encouraging big sibling | smart friend, no baby talk | respectful, exam-focused |
| Reading load | narration carries the lesson; text minimal | text + narration | text-first | text-first, definitions exact |
| Questions | recall, picture matching | recall + apply | why/how, predict | why/how, compare, exam-style |

## Rules for every tier
- Contrast: every text 4.5:1 (3:1 for big text), dark and light. Run `node lesson-engine/tests/contrast.js FILE dk` and `lt`.
- Tap targets: run `node lesson-engine/tests/tap_targets.js FILE MIN` with MIN from the table (56 / 48 / 44 / 44).
- Mobile first: check at 360px wide. No horizontal scroll. One primary action per screen.
- RTL: Arabic UI is `dir=rtl`; numbers, English terms and formulas stay LTR inside it (wrap in `<bdi>` or `dir=ltr`). Mirrored arrows point the reading direction.
- Respect `prefers-reduced-motion`.
- Never baby talk above G6; never dense paragraphs below G4.
- Gender markers `{{girl|boy}}` stay as they are; the tier changes look and tone, not content rules in CLAUDE.md.
- Do not change narration, voice or scripts for a tier change: that is CLAUDE.md territory (Gemini only).

## How this works with the other UI skills in .claude/skills
- `frontend-design` (Anthropic) and `no-ui-slop` (UXKIN): general design taste. Where they conflict with this table, THIS skill wins for students. Example: no-ui-slop says "no emoji as icons"; for primary tiers emoji/stickers are allowed and wanted.
- `ux-ui-audit` (UXBYISSA): measured audit (contrast, tap targets, focus, Hick/Fitts, RTL). Its Arabic engine flags "dialect and register mixing": in our courses MSA on screen + Egyptian narration is INTENDED (CLAUDE.md), so do not report or fix that.

## Workflow
1. Name the tier and say why in one line.
2. For a new look or a big restyle, also follow the `frontend-design` skill (plan tokens first, then build), inside the tier's limits above.
3. Prefer a theme switch in `flow.js` (like `theme:'teen'`) over per-lesson CSS, so one tier = one theme reused by every course of that tier.
4. Build, take 360px screenshots (dark + light), run contrast.js and tap_targets.js, fix, then send ONE preview to Osama (do not republish while he tests).
