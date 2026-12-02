# Lesson bank: the wider pillar milestones, taught together

Date: 2 Dec 2026. Status: waiting for Jay's approval.

## Why

Students only really work on English and Maths in their HQs. The 14 wider
pillar HQ activities (the ones that carry the milestone work and the evidence
for each step) are not being opened, so that milestone learning is not
happening on its own. Jay wants it taught to the whole group from the board
instead, and a bank on the Base 5 site with a teacher directed lesson for
every milestone.

## What Jay chose

Option 2 plus the upgrade:

1. **Together lessons.** One new board lesson for each of the 14 pillar HQ
   activities: the activity itself, done as a group and taught by Jay.
2. **A lesson bank page** sorted by milestone (pillar target, then step),
   listing every lesson that teaches each step.
3. **Timetable swaps.** Together lessons take over planned slots so every
   activity is taught to the group by 18 Dec.
4. **The upgrade.** Every existing pillar lesson ends with its activity's
   task done as a group, which breaks the earlier "no end product" rule on
   purpose.

## Goals

- Every one of the 18 pillar milestone steps (8 targets) has at least one
  lesson whose ending produces evidence for every student present.
- Every pillar HQ activity is taught to the group before the end of term.
- Jay can open any lesson for any step from one page.

## Non goals

- English and Maths: they stay in the HQs.
- Changing the HQ activities themselves. They stay in folders and the library,
  and the "missed it" folder drop still works.
- Per student milestone wording anywhere on the site (privacy rule): only
  target titles and step numbers.

## Anti goals (a failure even if it works)

- Together lessons that are just the HQ quiz on a big screen: students already
  find those boring and drift in soft board lessons.
- Anything on a student device, or note taking.
- A student's name shown next to a result in red.

## The 14 Together lessons

| Activity | Target, step | Timetable |
|---|---|---|
| What makes it stand? | ac-arch 1 | Mon 7 Dec, Aesthetic |
| Draw like an architect | ac-arch 2 | Mon 14 Dec, Aesthetic |
| Design an expedition | pw-adventure 1 | Tue 8 Dec, Physical World |
| Adventure day | pw-adventure 2 | Tue 15 Dec, Physical World |
| Move, balance, control | pw-balance 1 | Thu 17 Dec, CC slot (Week 7 has no CC theme) |
| What helps me move | pw-balance 2 | Week 7 PHSE, Mon, Thu and Fri (no Relational week 7) |
| Getting around | pfa-transport 1 | Fri 11 Dec, PFA |
| Read the signs | pfa-transport 2 | Fri 18 Dec, CC slot |
| Careers fair scout | pfa-careers 1 | Fri 18 Dec, PFA |
| Career explorer | pfa-careers 2 | bank only (the upgraded careers 2 on Fri 4 Dec covers it) |
| Myths then and now | hs-myths 1 | Mon 14 Dec, CC slot |
| Hidden messages | hs-myths 2 | Tue 15 Dec, CC slot |
| What is it made of? | se-earth 1 to 3 | bank only (upgraded se-earth 1 to 3 on Thursdays cover it) |
| My yes, my no | rel-assert 1 to 3 | bank only (upgraded rel-week-6 covers it) |

**Dropped from the timetable** (they stay in the bank and the library):
pw-balance-2, pw-balance-3, pfa-transport-3, pfa-careers-3. Each repeats a
step that its Together lesson now covers.

**Unchanged:** Thu 3, 10 and 17 Dec (se-earth 1, 2 and 3, upgraded),
Fri 4 Dec (pfa-careers-2, upgraded), Week 6 PHSE (rel-week-6, upgraded),
Week 6 CC (STEAM for Good).

Length: each Together lesson is sized to the slot it is planned for (45, 30,
or three 15 minute parts). When opened from the bank, it runs at its own length.

## Shape of a Together lesson

The same presenter engine and the same running order as other lessons (cover,
warm up, hot take opener, hook, explore, explain, finish), following the
16 Nov rework rules: something to do on every slide, harder questions with
tempting wrong answers, full bleed scenes, bold colour and motion, and Jay sets
the pace. Content comes from the HQ activity (its learn cards, questions,
real world moment and make), redrawn for the board and turned into group
moves:

- activity multiple choice questions become predict and vote slides with reveals
- sort, order and match questions become board sorts
- written questions become "say it" slides: hands or cards, then a model answer revealed
- the activity's widget (for example the build or route planner) becomes a board version the group drives together
- the make becomes the new **Make it together** ending (below)

Each Together lesson is clearly labelled as the activity done together. The
HQ activity stays in folders as an optional extra.

## The new ending: Make it together

A new slide type in the engine. It is the activity's make, done on the board:

- a card in the activity's own look with the activity's make fields
- one row per student who was there (from the existing "who was here" list),
  initials only; each student gives their own answer out loud or by pointing,
  and Jay taps or types it in; "pass" is always an option and shows as a calm
  dash, never in red
- the finished card goes into the board snapshot (S) and into the Send to
  Buddy evidence, with the lesson's step linked for each student present

## The upgrade to existing lessons

Every pillar lesson with a drop gets a short Make it together ending, taken
from the task in its activity that matches the lesson's step (around 5 to 8
minutes, taken from the explain section's time so slot lengths stay the same).
Order of work: lessons still to be taught this term first (se-earth 1 to 3,
pfa-careers-2, rel-week-6), then the rest for the bank and next year.

## The lesson bank page

`/lessons/bank.html`, staff look (calm, very little text), linked from the
Lessons page, the staff room and the No Jay day page.

- grouped by pillar target, then Step 1, Step 2, Step 3 (titles from the Targets tab, never milestone wording)
- under each step: its lead in lessons and its Together lesson, each with
  taught or not taught, sent to Buddy or not, Open and Preview
- a filter for "steps with no evidence sent yet" so gaps stand out

## Plan file changes (/lessons/plan.js)

- a new series per target for the Together lessons (or a together:true flag
  on lessons in the existing series), each with drop and step(s)
- the swaps above via slot order lists, plus Week 7 entries in the CC and PHSE
  slots (byWeek, dated 14 to 18 Dec)
- B5LESSONS_V bumped so boards fetch new files

## Build order

Built in teaching order, earliest first: upgraded se-earth-1 (Thu 3 Dec) and
pfa-careers-2 (Fri 4 Dec), then the Make it together slide type and the bank
page, then the Together lessons by date, then the remaining upgrades.

## Calls Claude made (Jay to check)

- The swap table above, including using the empty Week 7 CC and PHSE slots.
- The Make it together card as a row per student present, filled in by Jay.
- Bank only for Career explorer, What is it made of? and My yes, my no, because upgraded lessons already cover them on the timetable.
- Upgrades come from the explain section's time, so slots keep their length.

## Left to the builder

Slide by slide content, art, and how each activity's widget becomes a board version.
