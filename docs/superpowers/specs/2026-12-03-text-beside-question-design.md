# Text beside the question (HQ engine)

## Why
In English activities, questions often depend on a text that is not on screen with the
question. Students have to go back to the start to reread it, and lose their place.

## Goal
Whenever a question is about a text, that text is on screen beside it, with no hunting.

Not in scope: maths, the Edexcel mock papers (they already have a side insert),
rewriting any questions.

Would count as failure: the question or answers pushed off screen, more reading on
screen than now, or anything that breaks saved progress.

## Approaches
- A. Text pinned beside the question (chosen by Jay): a side panel on Chromebook and
  board, a slide in "Text" tab on narrow screens. One engine change covers all six HQs.
- B. A "Peek at the text" button that pops the text over the question. Lighter, but
  still a tap away.
- C. Repeat the text on every question. Simple, but longer pages and more scrolling.

## Design
- Activities can name their texts once (`texts: { storm: "...html..." }`), and a step
  says which text it uses (`src: "storm"`), optionally with the paragraphs it is about
  (`src: { t: "storm", p: [3, 4] }`).
- The engine (`/egw/engine.js`, shared by every HQ) shows that text in a panel beside
  the question when the window is wide enough (about 900px), and the question card
  widens to fit. Narrower than that, a "Text" tab sits on the edge of the card and
  slides the text in over the question, with a close button.
- Paragraphs the question is about get a soft highlight and the panel scrolls to them.
- The panel takes the HQ's own look and the HQ text size button. LC's panel gets the
  read it to me speaker, as LC's activities already do.
- Learn cards that introduce a text show it in the panel too, so it never moves.
- Steps without `src` look exactly as they do now.

## Content changes
- GCSE English pages (EGW and LP): Language detective, non fiction, creative. Replace
  the `FOLD` figures and the extract on first cards with `src`, and add `src` to the
  questions that have no text today (e.g. "clawed", structure, the final paragraph).
- Autumn 2 packs: mark the step that holds a real text (`pin`), so the later questions
  in that topic show it beside them. A closer audit found this covers roughly 40
  questions across about a dozen reading activities, not ten. Worked examples and
  punctuation activities are not pinned, so they gain no extra reading. Questions that
  already carry the text inline are left alone.
- Rebuild the HQ copies with the existing build scripts and bump `engine.js?v=`.

## Left to the builder
Exact breakpoint, panel width, animation, and the highlight colour per HQ theme.
