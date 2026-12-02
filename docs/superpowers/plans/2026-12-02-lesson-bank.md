# Lesson bank Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Teach every wider pillar HQ activity to the whole group from the board: 14 Together lessons, a Make it together ending (also added to every existing pillar lesson), timetable swaps, and a lesson bank page sorted by milestone.

**Architecture:** Everything rides on the existing presenter (`/lessons/engine.js`) and plan (`/lessons/plan.js`). Together lessons are ordinary lesson files in `/lessons/l/` that sit inside their target's existing series with `together: true`, so Send to Buddy links the right target and step with no new plumbing. A new `make` frame renders the activity's make card with a row per student here. The bank page reads `B5LESSONS` only.

**Tech Stack:** Plain HTML/CSS/JS on GitHub Pages; Node `assert` for plan logic; Playwright (python) to walk every lesson in a headless browser.

**Spec:** `docs/superpowers/specs/2026-12-02-lesson-bank-design.md`

## Global Constraints

- ASCII only in every file (`LC_ALL=C grep -cP '[^\x00-\x7F]' <file>` prints 0).
- British English; invitational, low demand wording; teacher is "Jay"; initials only; no milestone wording anywhere.
- No red next to a student's initials; a pass shows as a calm dash.
- Lesson ids match `^[a-z]+-[a-z]+-\d$` (the sheet script and `sync()` both check this): Together ids are `<pillar>-tog-<n>`.
- 16 Nov rules on every new slide: something to do on every slide, hot take opener, tempting wrong answers, full bleed scenes, bold colour and motion.
- Board only: no student devices, no note taking.
- Bump `window.B5LESSONS_V` whenever lesson files change.

## Together lesson ids

| id | activity (drop) | series | step | slot |
|---|---|---|---|---|
| ac-tog-1 | what-makes-it-stand | ac-arch | 1 | Mon 7 Dec aesthetic |
| ac-tog-2 | draw-like-an-architect | ac-arch | 2 | Mon 14 Dec aesthetic |
| pw-tog-1 | design-an-expedition | pw-adventure | 1 | Tue 8 Dec physical |
| pw-tog-2 | adventure-day | pw-adventure | 2 | Tue 15 Dec physical |
| pw-tog-3 | move-balance-control | pw-balance | 1 | CC, Thu 17 Dec |
| pw-tog-4 | what-helps-me-move | pw-balance | 2 | PHSE week 7, 3 parts |
| pfa-tog-1 | getting-around | pfa-transport | 1 | Fri 11 Dec PFA |
| pfa-tog-2 | read-the-signs | pfa-transport | 2 | CC, Fri 18 Dec |
| pfa-tog-3 | careers-fair-scout | pfa-careers | 1 | Fri 18 Dec PFA |
| pfa-tog-4 | career-explorer | pfa-careers | 2 | bank only |
| hs-tog-1 | myths-then-and-now | hs-myths | 1 | CC, Mon 14 Dec |
| hs-tog-2 | hidden-messages | hs-myths | 2 | CC, Tue 15 Dec |
| se-tog-1 | what-is-it-made-of | se-earth | 1 (covers 1 to 3) | bank only |
| rel-tog-1 | my-yes-my-no | rel-assert | 1 (covers 1 to 3) | bank only, 3 parts |

## Review Focus

1. **A different board, or a wiped browser:** the slot must still open the planned Together lesson, not lesson 1. Pinned in Task 2 (`byPlan opens planned Together lesson`).
2. **Week 7 CC and PHSE slots on a day with no Together lesson (Wed trip):** slot shows "none", no crash. Pinned in Task 2.
3. **Nobody ticked as here, or everyone passes:** the make card still renders, the summary says so plainly. Pinned in Task 1 page test.
4. **Reloading mid lesson:** make answers typed so far survive a reload the same day. Pinned in Task 1 page test.
5. **Thursday slot:** adding hs Together lessons to the hs-myths series must not push them ahead of se-earth on Thursdays. Pinned in Task 2.

---

### Task 1: Make it together frame

**Files:** Modify `lessons/engine.js`, `lessons/engine.css`. Modify `teacher/sync/base5-sheet.gs.txt` (`lesson_`: per student line). Create `lessons/_build/walk.py`.

**Interfaces:** Produces lesson field `make: { title, intro, fields: [{ id, label, opts?: [string], ph? }], art?, say? }` and slide `{ type: "make", ...same }`. `build()` adds `{ k: "make", sec: "finish" }` before realworld on the last part. `S.make[fi] = { rows: { WHO: { fid: value | "-" } } }`, saved to `localStorage["b5.lessons.make." + id + "." + part]` with today's date. `summaryItems()` gets kind "Made together"; `summaryLine()` puts the made rows second; `sendBuddy()` adds `lines: { WHO: line }` with that student's own answers first (old sheet scripts ignore it).

- [ ] Walk test: `python3 lessons/_build/walk.py se-earth-1` opens `present.html?l=se-earth-1&preview=1`, presses Next to the end, fails on any console error; for lessons with make, fills one row, reloads, checks it survived, and checks a pass row shows a dash.
- [ ] Implement, run walk, commit.

### Task 2: Plan changes

**Files:** Modify `lessons/plan.js`. Create `lessons/_build/plan_test.js`.

**Interfaces:** lesson fields `together: true`, `covers: [steps]`, per lesson `split`/`parts`, `from`/`to` for week 7 byWeek slots. Slot changes: thu-project gets an explicit `order` (hs 1 to 3 then se 1 to 3); tue-physical order ends `pw-tog-1, pw-tog-2`; fri-pfa order ends `pfa-tog-1, pfa-tog-3`; cc slot series adds hs-myths, pw-balance, pfa-transport; phse slot series adds pw-balance. Produces `PLAN.bank()` returning `[{ target, title, pillar, steps: [{ step, lessons: [lesson] }] }]` for pillar targets only.

- [ ] Node test with a fixed "today": Mon 7 Dec aesthetic opens ac-tog-1 with an empty record; Tue 8 opens pw-tog-1; Fri 11 opens pfa-tog-1; Thu 10 opens se-earth-2 by plan; CC on Mon 14 opens hs-tog-1, Wed 16 none; PHSE Thu 17 opens pw-tog-4 part 2; `bank()` lists 8 targets and every step 1 to 3 that exists.
- [ ] Implement, run, commit.

### Task 3: Upgrade the two lessons taught this week

se-earth-1 (Thu 3 Dec) and pfa-careers-2 (Fri 4 Dec) get `make` from their activities. Walk both. Commit and push so they are live for tomorrow.

### Task 4: Lesson bank page

`/lessons/bank.html` (calm staff look), icon in the family, linked from `/lessons/index.html`, `/teacher/index.html`, `/nojay/`. Shows target, steps, lessons with Taught / Sent / Open / Preview and a "no evidence yet" filter. Page test: loads with no console errors and lists 8 targets.

### Tasks 5 to 18: Together lessons, in teaching order

ac-tog-1, pw-tog-1, pfa-tog-1, ac-tog-2, hs-tog-1, pw-tog-2, hs-tog-2, pw-tog-3, pfa-tog-3, pfa-tog-2, pw-tog-4, then pfa-tog-4, se-tog-1, rel-tog-1. Each: content from the HQ activity file (`data/a2/<slug>.js`), mapped as the spec says, sized to its slot, with `make` from the activity's make. Walk each, mark ready, commit, push.

### Task 19: Remaining upgrades

`make` on every other pillar lesson with a drop (ac-arch 1 to 4, hs-myths 1 to 3, se-earth 2 and 3, pw lessons, pfa lessons, rel weeks). Walk all. Commit, push.
