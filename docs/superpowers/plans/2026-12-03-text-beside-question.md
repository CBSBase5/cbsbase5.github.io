# Text beside the question Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** When an HQ question is about a text, show that text in a panel beside the question (slide in tab on narrow screens).

**Architecture:** One feature in the shared engine `/egw/engine.js` (used by all six HQs). Each step gets a resolved `_psg` (`{ title, html, p }` or null) from either an explicit `passage` key (hand built GCSE pages, texts declared once in `cfg.passages`) or a `pin` marker on the a2 step that holds the text (Autumn 2 packs). `go(i)` renders `_psg` into `aside#psgPanel`, which sits beside `#qCard` inside a new `div.psgrow`. CSS is injected by the engine so no stylesheet version bump is needed.

**Tech Stack:** Plain ES5 style JS (matches engine.js), static GitHub Pages, Python build scripts, Playwright (Python) for checks run from a scratch folder outside the repo.

**Spec:** `docs/superpowers/specs/2026-12-03-text-beside-question-design.md`

## Global Constraints

- ASCII only source; British English; invitational, low demand wording in anything students see.
- Steps without a passage must render exactly as today (no layout change, `.qwrap` stays 780px).
- Saved progress keys and state shape (`PREFIX + id + ".v1"`) unchanged.
- No new reading: panel title is short ("The text", "The extract", "Source A"); no instructions paragraph.
- Wide layout from 900px up; below that, slide in panel with a "Text" tab.
- LC only: read it to me speaker on the panel (`reads()` already gates this).
- HQ pages are generated: edit `egw/` and `data/a2/` sources, then run the build scripts. Never hand edit `lp/ lw/ lc/ hk/ jt-hq/` copies.

## Review Focus

1. Level or theme switch mid question: the panel must show the new level's text and new theme words.
2. Second look (review mode) shows a subset of steps: the panel must still find the right text.
3. Start, chunk end and result screens: panel and tab must not show.
4. Play layer (`play.js`, `fun.js`) inserts scenes into `#qCard`: they must still work with the card inside `.psgrow`.
5. A pinned step's own text must not appear twice (card and panel).

---

### Task 1: Engine resolves passages

**Files:**
- Modify: `egw/engine.js` (near `findLearn`, `a2Resolve`, the review copy at ~2391, the non a2 path at ~2406)
- Test: `/home/claude/tests/test_psg.py` (scratch, not committed)

**Interfaces:**
- Produces: `attachPassages(list)` sets `list[i]._psg` for every step. `_psg` is `null` or `{ title: string, html: string, p: number[] }`.
- Step keys read: `passage` (`"id"`, `{ id, p }`, `["a","b"]`, or `false`), `pin` (`true` uses the step's `.a2task` blocks from `html`/`q`; `"fig"` uses its `fig`), `pinTitle` (optional title).
- `cfg.passages`: `{ id: { title, html } }`; `html` is a string or a per level object `{ mild, medium, spicy, extra }` (extra falls back to spicy, any missing level to the first defined). Run through `tok()`.

- [ ] **Step 1: Write the failing test** `test_attach_passages`: serve the repo (`python3 -m http.server 8765` from repo root), open `/egw/english-language.html`, then in page JS check a test hook `EGW._psgOf(i)` returns null for a maths style step and `{title:"The extract"}` for a step given `passage:"storm"` in an inline cfg run through `EGW._attach`. Also for `/lp/a2-prove-it.html`: step 2 `_psg.html` contains "slammed", step 1 `_psg.html` contains "slammed" (pin step shows its own text in the panel), step 16 non null, step 9 null.
- [ ] **Step 2: Run to see it fail** `python3 /home/claude/tests/test_psg.py -k attach` Expected: FAIL, `EGW._psgOf` undefined.
- [ ] **Step 3: Implement `attachPassages(list)`** Rule for step i: `passage === false` gives null; `passage` set gives the lookup (array joins each with an `<h4>` title); else in a2 packs walk back from i within the same `topic` to the nearest step with `pin` (including i itself) and stop early with null if a step between has its own `.a2task` and no `pin`, or if step i has its own `.a2task` and no `pin`. Call it at the end of `a2Resolve()`, after `steps = c.steps` in the normal path, and on `srcSteps` before the review subset is copied (copy keeps `_psg`). Expose `_psgOf` and `_attach` on the returned EGW object.
- [ ] **Step 4: Run to see it pass** Expected: PASS.
- [ ] **Step 5: Commit** `git commit -m "HQ engine: work out which text each question is about"`

### Task 2: Panel beside the question

**Files:**
- Modify: `egw/engine.js` (`build()` qCard markup ~549, `showOnly()` ~679, `go()` ~1066, injected style)
- Test: `/home/claude/tests/test_psg.py`

**Interfaces:**
- Consumes: `steps[i]._psg` from Task 1.
- Produces: `showPassage(psg)`; DOM `div.psgrow#psgRow` wrapping `aside.psg#psgPanel` then `#qCard`; `button.psgtab#psgTab`; class `psg-on` on `<html>` while a passage shows; `.psg-hi` on highlighted paragraphs (top level `<p>` children, numbered from 1).

- [ ] **Step 1: Write the failing tests**
  - `test_wide_beside` (1280x800): on a passage step `#psgPanel` is visible, its box is left of `#qCard` with no overlap, and both tops are on screen.
  - `test_highlight`: a step with `p:[3,4]` gives exactly two `.psg-hi` in the panel and the first is inside the panel's visible scroll area.
  - `test_narrow_tab` (390x800): panel not in view, `#psgTab` visible; click tab, panel in view; click close, out of view.
  - `test_no_passage_unchanged`: on `/egw/maths-money.html` `html.psg-on` absent, `#psgTab` hidden, `.qwrap` width 780 or less.
  - `test_screens_hide`: on the start card and after finishing a chunk, panel and tab hidden.
  - `test_pin_no_double`: on `/lp/a2-prove-it.html` step 1, `#qBody .a2task` count 0, panel contains "slammed".
  - `test_level_switch`: on a pinned a2 step, switching level via `.a2qset` chips changes panel text to that level's version.
  - `test_play_layer`: on an HQ with the play layer (`/hk/a2-prove-it.html`), the scene element still sits inside `#qCard` and no console errors.
- [ ] **Step 2: Run to see them fail** Expected: FAIL, no `#psgPanel`.
- [ ] **Step 3: Implement** Wrap qCard in `.psgrow` (span 12). Injected CSS: from 900px, `html.psg-on .qwrap{max-width:1180px}`, `.psgrow` grid `minmax(0,5fr) minmax(0,6fr)` gap 14px, panel sticky top 12px with `max-height:calc(100vh - 24px)` and its own scroll, styled as a card in the HQ's colours (`var(--accent-soft)` paper, existing card radius); under 900px panel fixed full height from the left, transformed off screen, `.open` slides it in (transition, no flashing), close button in its top bar, `.psgtab` fixed on the left edge, vertical, labelled "Text". In `go(i)`: `showPassage(s._psg)`; on a `pin` step remove `.a2task` blocks (or `.fig` for `"fig"`) from `#qBody` after the renderer runs; scroll panel to the first `.psg-hi`; keep the narrow panel open if the next step has the same html, close it otherwise; if `reads()` add the speaker to the panel. `showOnly(id)` removes `psg-on` and hides the tab unless `id === "qCard"`.
- [ ] **Step 4: Run to see them pass** Expected: all PASS, plus screenshots at 1280 and 390 saved to `/home/claude/tests/shots/` and looked at.
- [ ] **Step 5: Commit** `git commit -m "HQ engine: show the text beside the question"`

### Task 3: GCSE English pages use passages

**Files:**
- Modify: `egw/english-language.html`, `egw/english-nonfiction.html`, `egw/english-creative.html`
- Regenerate: `python3 lp/_build/build_lp.py` (LP copies)
- Test: `/home/claude/tests/test_psg.py`

**Interfaces:**
- Consumes: `cfg.passages`, `step.passage` from Task 1.

- [ ] **Step 1: Write the failing test** `test_gcse_every_reading_step`: for each of the three pages (EGW and LP), every non learn step whose `q` mentions the extract, a paragraph, a quotation from the text, Source A or Source B, or sits in topics First read, Spotting methods, Zooming in, Structure, Your paragraph, Older texts, Finding the facts, Reading between the lines, Language in older texts, Comparing viewpoints, Your comparison, Do you agree? has `_psg`; and no `#qBody details.working` holds the extract.
- [ ] **Step 2: Run to see it fail**
- [ ] **Step 3: Edit the pages** Declare `passages: { storm: { title: "The extract", html: EXTRACT } }` (language), `{ a: { title: "Source A, the 1872 letter", html: SRC_A }, b: { title: "Source B, the blog", html: SRC_B } }` (nonfiction), `{ extract: { title: "The extract", html: EXTRACT } }` (creative). Replace every `fig: FOLD`, `FOLD_A`, `FOLD_B`, `FOLD_AB` and inline `EXTRACT` in learn html with `passage` (`["a","b"]` for both). Add `p` where the question names paragraphs (e.g. "paragraphs 3 and 4" gives `p:[3,4]`; the "clawed" question gets the paragraph holding "clawed"). Keep `STATEMENT` in the question. Delete the now unused `FOLD` helpers.
- [ ] **Step 4: Rebuild LP and run the test** Expected: PASS for EGW and LP copies.
- [ ] **Step 5: Commit** `git commit -m "GCSE English: extracts sit beside the questions"`

### Task 4: Autumn 2 reading packs get pins

**Files:**
- Modify: `data/a2/core-spin-detector.js`, `prove-it.js`, `detail-hunt.js`, `join-dots.js`, `link-words.js`, `core-get-the-gist.js`, `core-same-story.js`, `core-sum-it-up.js`, `core-make-it-scannable.js`, plus any of `myths-then-and-now.js`, `text-skeleton.js`, `whose-side.js`, `hidden-messages.js`, `fact-or-opinion.js`, `case-file.js`, `core-built-for-effect.js`, `scene-change.js` found in Step 1 to have a question about a text shown earlier
- Regenerate: `python3 data/a2/_build/build_a2.py` (with `ENGINE_V = "28"`)
- Test: `/home/claude/tests/test_psg.py`

**Interfaces:**
- Consumes: `pin`, `pinTitle`, `passage:false` from Task 1.

- [ ] **Step 1: Write the failing test** `test_a2_reading_questions`: load every English pack in node; for each non learn step whose `q` names a text ("the text", "the article", "the news piece", "the story", "the review", "the leaflet", "the notice", "Jay's message", "from the") and has no `.a2task` or text `fig` of its own, assert `_psg` non null. Assert punctuation packs (`semicolons`, `end-marks`, `glue-words`, `capitals-stops`, `commas-apostrophes`, `core-full-stop`, `proofread`) have no `_psg` anywhere.
- [ ] **Step 2: Run to see it fail** and print the failing list.
- [ ] **Step 3: Add pins** Pin the step holding the real text, not worked examples: spin detector 0 (`pinTitle:"The article"`) and 4 ("The news piece"); prove it 1, 4, 13; detail hunt 0, 4 ("Jay's message"), 14 ("The review"); join the dots 2, 7, 15; link words 10; get the gist 11; same story 1, 5, 9; sum it up 8; make it scannable 5 ("The notice"), 15; plus whatever Step 2 lists (use `pin:"fig"` where the text is drawn in a figure). Add `passage:false` to any later step in a pinned topic that is unrelated.
- [ ] **Step 4: Set `ENGINE_V = "28"`, rebuild, run all tests** Expected: PASS; `grep -rl "engine.js?v=27"` lists only files the a2 build does not write; bump those to 28 too.
- [ ] **Step 5: Commit** `git commit -m "Autumn 2 reading activities: pin the text beside its questions"`

### Task 5: Check as a student and put it live

- [ ] **Step 1:** At 1280x800 and 390x800, play through Language detective chunk 1 (EGW) and Prove It (LC and HK), with text size set to biggest (`b5.hqtext.v1 = 2`), in guest mode (`?guest=1`) too. Screenshots looked at; no console errors.
- [ ] **Step 2:** Push to `CBSBase5/cbsbase5.github.io` main (or hand Jay the changed file list if push access is refused).
- [ ] **Step 3:** Update Jay's memory file for the site with the `passages` / `pin` convention so future activities use it.
