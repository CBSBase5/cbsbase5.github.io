# Type Rex: LP's typing game (design)

Date: 1 Dec 2026. Asked for by Jay for LP. Working name "Type Rex" is Claude's call; Jay can rename it.

## Why

LP has got really into typing tests (Nitro Type, Entertrained) to test his speed and accuracy.
Jay wants to build on that passion so it supports LP's GCSE English, specifically:
spelling, accuracy, punctuation, and writing under pressure.

Success: LP chooses to play it, his bests climb, and the slips he makes in his
writing (spelling, punctuation) are slips he starts catching himself. It should feel like
a typing game he would pick over Nitro Type, not like an English lesson.

## Goals

- Two modes, both built (Jay chose "both"):
  1. **Track**: an original Nitro Type style racer. Typing drives the car.
  2. **Long haul**: an Entertrained style train journey, retyping a whole public domain
     novella chapter by chapter.
- Plus **Sprint** inside Track: a timed prompt where LP writes his own sentences, for writing
  under pressure (copying alone does not train composing).
- Aligned with LP's GCSE and Autumn 2 English targets (below).
- LP is the hero: a dinosaur with glasses and an orange and black stripy beanie,
  who says "rawr" using LP's own recording (Jay's decision, 1 Dec 2026).

## Non goals

- No multiplayer or online racing against other students.
- No hall of fame or leaderboard (it is LP's game; he races his own ghosts).
- No English Literature set text content (kept out of the GCSE HQs by Jay's earlier choice).
- Not for other students' HQs for now.

## Anti goals (it fails if...)

- It feels like a worksheet: walls of instructions, lots of reading before play.
- Red crosses, red text, "wrong", or anything that shames a slip.
- Speed is rewarded over accuracy (that would train the opposite of what GCSE marks).
- It copies Nitro Type's or Entertrained's names, logos, cars or art.

## Alignment

### Edexcel GCSE English Language (1EN0)
- Section B of both papers is 45 minutes of writing (Paper 1 imaginative, Paper 2 transactional),
  and a big share of its marks is spelling, punctuation, vocabulary and sentence variety.
- Paper 1's reading source is 19th century fiction, so Track race texts and the Long haul
  novella come from 19th century public domain fiction: the register LP will meet in the exam.
- Sprint prompts are in the style of Section B tasks (describe, narrate, write a letter,
  article or speech), in bursts that grow from 5 minutes towards the full 45.

### LP's Autumn 2 English targets (named by title only; never his milestone wording on the page)
- Punctuation: Mild texts lean on capitals, full stops, question and exclamation marks;
  Medium adds commas, apostrophes and speech marks; Spicy adds semicolons, colons and dashes.
- Text organisation and cohesion: Sprint asks for paragraphs and gives signposting word
  chips (First, However, Meanwhile, Finally...); the check counts paragraphs and link words.
- Each slip type is tagged so evidence can say which target area the practice touched.

### Spelling bank
GCSE high frequency misspellings and homophones seeded into race texts:
necessary, definitely, separate, beginning, believe, receive, government, environment,
embarrass, occasionally, rhythm, their/there/they're, your/you're, its/it's, where/were/wear,
to/too/two, affect/effect, practice/practise, lose/loose, quiet/quite, of/off, could have.
British spellings throughout.

## How it plays

### The hero
LP's dinosaur: teal, round glasses, orange and black stripy beanie, Buddy style dot eyes,
drawn in code (SVG/canvas). Drives the car in Track and leans out of the train in Long haul.
Rawrs (LP's recording) at the start lights, on a personal best, and at the end of a chapter.
A mute toggle is always on screen.

### Track (races)
- One big Start. Lights count down, dino rawrs, race begins.
- A race is one passage of about 30 to 70 words (by level). The car moves with correct characters.
- Typing rule (as in Nitro Type): a wrong key does not advance; the letter glows amber and LP types the
  right one. No backspace needed. This makes accuracy the way to go fast.
- **Clean streak fills Nitro.** Every 20 clean characters earns a nitro; pressing Enter spends it
  for a burst. A slip resets the streak, so accuracy beats speed.
- Opponents are ghosts: LP's own last three bests, plus a Jay car (messy brown hair, big eyebrows)
  and Bonnie (brown toy poodle, no tail) in a tiny car. Light touch, never the focus.
- After a race: WPM, accuracy, and up to two named slips, kindly ("necessary: one c, double s").
  A slip word from this race is quietly slipped into a later race (spaced, not announced).
- Three races then a pit stop: a natural stopping point, progress saved (five minute chunks rule).
- Levels, switchable any time, with themed names: **Sunday drive** (Mild), **Rush hour** (Medium),
  **Full throttle** (Spicy). Never easy/hard.
- Garage: cars and paint jobs unlock from total clean characters and personal bests (not from
  winning). Includes at least one silly car. All drawn in code.

### Sprint (writing under pressure)
- A Section B style prompt, a clock (5, 10, 15, 25 or 45 minutes; LP picks), and a blank box.
- Live WPM and word count; no live spellcheck squiggles (the browser's own spellcheck is off).
- At the end, a kind check: likely misspellings (word list, British), sentences that start without a
  capital, missing full stops, homophone suspects, paragraph count, link words used.
  Each named as a slip, amber not red, with LP able to fix them and see his clean version.
- Optional Send to Jay (send.js) of the finished piece.

### Long haul (train)
- Retype a public domain novella chapter by chapter; the train travels a map as he types.
- Novella: H. G. Wells, The Time Machine (1895, about 32,000 words, public domain in the UK) is
  Claude's call: 19th century fiction like Paper 1, not a Literature set text (those stay out of the
  GCSE HQs), and it is literally about time travel, the Autumn 2 driving question.
  Chapters split into five minute legs with a station at each stop (saved).
- Light time travel touch: the train runs alongside the Time Traveller's journey; one stop per
  chapter offers a single optional "would you go?" question.
- Same amber typing rule and named slips; old spellings and punctuation from the text are kept
  (that is the exam register).

### Each session ends with
- Something he made: a race card or a ticket (PNG) with his dino, his best, and the car or
  chapter, to save or send to Jay.
- A one line real world moment (e.g. "Section B is 45 minutes. Today you held 34 wpm with
  96% accuracy for 10 minutes.").
- Optional "teach it back": he writes a tricky word or sentence for Jay.
- Hidden surprises (never scored): typing "rawr" at the start line triggers a giant rawr;
  one Jay saying hidden somewhere.

## Where it lives and how it saves

- One self contained page: `/lp/type-rex.html` (not in build_lp.py's HUBS, so the build leaves it).
- Opens from LP's HQ as a new room (HQRooms entry with `only: ["LP"]`); the link element on LP's
  HQ home is added through `lp/_build/build_lp.py` so a rebuild keeps it.
- Saves under `b5.lp.typerex.*` so bests, garage and progress follow LP through the shared memory.
  Guest mode and offline work for free.
- Evidence: `B5Evidence.start({ slug: "game-type-rex", kind: "practice", subject: "English", line })`,
  where line reads the save, e.g. "6 races, best 34 wpm at 97% accuracy; practised necessary and their/there."
- Audio: LP's recording trimmed of silence and saved as `/lp/type-rex/rawr.webm` plus an `.mp3`
  backup; played with Web Audio at a capped volume.
- Favicon: a new icon in the family (paper tile, teal dino head, orange beanie stripe, dot eyes),
  added to make_icons.py, ICON_MAP and B5ICON_MAP.
- House style: ASCII only, British English, invitational language, no names or initials shown
  in the game, very little reading, no flashing, readable on the board, works on a Chromebook.

## Approaches considered

1. Racer only (Claude's first recommendation): fastest to build, one clear thing.
2. Train only: calmer, more stamina, more reading, less game.
3. **Both (chosen by Jay)**: racer as the main game, train as a second mode. Most depth.

## Calls Claude made (check these)

- Name "Type Rex"; level names; The Time Machine as the novella; race passages avoid GCSE
  Literature set texts too.
- Finishing a pit stop or a station earns HQ sparks the same way an HQ activity chunk does.
- Wrong key blocks until fixed (Nitro Type rule) rather than letting errors through.
- Sprint has no live spellcheck; the check comes at the end.
- Assumes LP handwrites in the exam; if he uses a word processor, Sprint becomes even more central.

## Left to the builder

- Exact race passages (public domain 19th century fiction that is not a GCSE Literature set text, trimmed; spelling bank words woven in
  where they read naturally, plus a few written passages in the same register).
- British word list for the Sprint check (from a public word list reachable on GitHub, trimmed).
- Car, track and train art; garage unlock curve.
