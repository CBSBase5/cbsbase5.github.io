# Number and calculation (maths-number), steps 1 to 4. ASCII only.
SUBJECT = "Maths"
SERIES = "Number and calculation"
LEVELS = ["Mild", "Medium", "Spicy"]

HELPERS = r'''
/* an array of dots: r rows of c */
function arr(r, c, label){
  var g = '<rect width="900" height="520" rx="24" fill="#e0ecf8"/>', s = Math.min(70, 700 / c, 380 / r);
  for(var i = 0; i < r; i++) for(var j = 0; j < c; j++) g += '<circle cx="' + (450 - (c - 1) * s / 2 + j * s) + '" cy="' + (220 - (r - 1) * s / 2 + i * s) + '" r="' + (s * 0.34) + '" fill="' + (i % 2 ? ORANGE : BLUE) + '" stroke="' + INK + '" stroke-width="2"/>';
  if(label) g += A.card(450, 470, 360, 60, label, 32, YELLOW, -2);
  return S("0 0 900 520", g);
}
/* a grid method box */
function gridm(a, b){
  var at = Math.floor(a / 10) * 10, ao = a % 10, bt = Math.floor(b / 10) * 10, bo = b % 10, g = '<rect width="900" height="460" rx="24" fill="#e0ecf8"/>';
  var cells = [[at * bt, at * bo], [ao * bt, ao * bo]];
  g += T(330, 70, String(bt), 40, { a: "middle", f: 1, c: BLUE }) + T(570, 70, String(bo), 40, { a: "middle", f: 1, c: BLUE }) + T(140, 200, String(at), 40, { a: "middle", f: 1, c: ORANGE }) + T(140, 340, String(ao), 40, { a: "middle", f: 1, c: ORANGE });
  for(var i = 0; i < 2; i++) for(var j = 0; j < 2; j++) g += '<g data-s="' + (i * 2 + j + 1) + '"><rect x="' + (210 + j * 240) + '" y="' + (100 + i * 140) + '" width="240" height="140" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="4"/>' + T(330 + j * 240, 185 + i * 140, String(cells[i][j]), 44, { a: "middle", f: 1 }) + '</g>';
  g += '<g data-s="5">' + A.card(780, 240, 200, 70, "= " + (a * b), 40, YELLOW, 3) + '</g>';
  return S("0 0 900 460", g);
}
'''

LESSONS = [
 {
  "id": "ma-number-1", "step": 1, "title": "Fact factory",
  "cover": {"line": "Times tables as arrays, and a written method that never lets you down.", "art": J('arr(6, 7, "6 rows of 7")')},
  "words": [{"w": "Array", "d": "objects in rows and columns"}, {"w": "Product", "d": "the answer to a multiplication"}, {"w": "Partition", "d": "split a number into tens and ones"}],
  "warm": {"wordle": {"word": "TIMES", "hint": "The x in 6 x 7.", "say": "Five letters."},
           "wyr": {"a": "Know every times table up to 12", "b": "Have a calculator glued to your hand", "twist": "The calculator wins on hard sums, but times tables let you spot when a calculator answer is clearly wrong.", "say": "Hands up."}},
  "opener": [{"take": "If you do not know a times table fact, you are stuck.", "flip": "Facts can be built from ones you know: 7 x 8 is 7 x 4 doubled, or 7 x 10 take away 7 x 2. Working out is not cheating."}],
  "objective": {"formal": "recall and derive multiplication facts and use a written method.", "mission": "Build times table facts from ones you know, then crack a big multiplication with the grid method.", "success": ["Use an array", "Build a fact from one you know", "Use a written method"], "say": "Three levels on the working slides."},
  "hook": {"title": "Arrays.", "slides": [
    {"title": "6 rows of 7", "art": J('arr(6, 7, "6 x 7 = ?")'), "artWidth": 820,
     "text": "Count rows, count columns, multiply.", "do": {"how": "shout", "ask": "How many dots? Can you do it without counting every one?", "a": "42. 6 x 7, or 3 x 7 = 21 doubled."}},
    {"type": "predict", "title": "Build it", "q": "You know 7 x 10 = 70. How could you get 7 x 9?", "opts": ["70 take away 7", "70 take away 9", "70 add 7"], "a": 0, "why": "7 x 9 is one 7 less than 7 x 10: 70 - 7 = 63. Taking away 9 is the tempting slip."}],
    "check": {"q": "4 x 8 is the same as...", "opts": ["8 x 4", "4 + 8", "48"], "a": 0, "why": "Times works both ways."}},
  "explore": {"title": "Facts and methods.", "slides": [
    {"type": "tiers", "title": "Work it out", "tiers": [
      {"q": "5 x 6", "a": "30"},
      {"q": "8 x 7 (try 8 x 5 add 8 x 2)", "a": "40 + 16 = 56"},
      {"q": "12 x 9 (try 12 x 10 take away 12)", "a": "120 - 12 = 108"}]},
    {"title": "The grid method: 23 x 14", "art": J("gridm(23, 14)"), "artWidth": 820,
     "do": {"how": "shout", "ask": "Before each click: what goes in this box?", "a": "200, 80, 30, 12. Add them: 322."}},
    {"type": "tiers", "title": "Your turn", "tiers": [
      {"q": "14 x 3 (split 14 into 10 and 4)", "a": "30 + 12 = 42"},
      {"q": "26 x 4", "a": "80 + 24 = 104"},
      {"q": "47 x 26", "a": "800 + 140 + 240 + 42 = 1222"}]},
    {"type": "hot", "take": "The grid method is for babies; real mathematicians do it in their head.", "flip": "Mathematicians write things down all the time. A method that is right every time beats a fast guess."}],
    "check": {"q": "In 23 x 14, the 20 x 10 box is...", "opts": ["200", "30", "2,000"], "a": 0, "why": "20 x 10 = 200."}},
  "explain": {"title": "Check it.", "slides": [
    {"title": "Does it make sense?", "pts": ["23 x 14 is about 20 x 15", "20 x 15 = 300", "322 is close: good sign"], "build": True, "ptsFrom": 1,
     "art": J('S("0 0 600 460", \'<rect width="600" height="460" rx="30" fill="#e0ecf8"/>\' + A.jay(300, 340, 1.8, "happy"))'),
     "do": {"how": "think", "ask": "Someone got 23 x 14 = 3,220. What went wrong?", "a": "Too big by ten times: a rough check shows it straight away."}}]},
  "make": {"title": "Fact card", "intro": "Everyone picks a tricky fact and the trick that builds it.",
    "fields": [{"id": "fact", "label": "My tricky fact", "ph": "7 x 8", "opts": ["7 x 8", "6 x 9", "8 x 6", "12 x 7", "9 x 9"]},
               {"id": "trick", "label": "My trick", "ph": "Double, then double again", "opts": ["Use the 10s, then take away", "Double a fact I know", "Times works both ways", "Count in jumps"]},
               {"id": "answer", "label": "Answer", "ph": "56", "opts": ["56", "54", "48", "84", "81"]}]},
  "realworld": {"title": "Where you'd use this", "text": "Multipacks, rows of seats, wages per hour, cooking for more people: multiplying is everywhere.", "art": J('S("0 0 560 420", \'<rect width="560" height="420" fill="#e0ecf8"/>\' + I("coin", 280, 330, 2.6))'), "do": {"how": "think", "ask": "6 packs of 4 cans. How many cans?", "a": "24."}},
  "exit": [{"q": "9 x 6 =", "opts": ["54", "56", "63"], "a": 0, "why": "9 x 6 = 54."}, {"q": "Best quick check for 23 x 14?", "opts": ["About 20 x 15 = 300", "About 2 x 1", "Ask someone"], "a": 0, "why": "Round and check."}],
  "driving": {"angle": "If we could time travel, should we give the Romans our numbers? Their numbers had no zero.", "opts": ["Yes", "No", "It depends"], "say": "Try XXIII x XIV."},
 },
 {
  "id": "ma-number-2", "step": 2, "title": "Which calculation?",
  "cover": {"line": "Multiply or divide? Head or paper? And quick tricks for spotting what divides by 2, 5 or 10.", "art": J('arr(4, 6, "24 shared into 4 rows")')},
  "words": [{"w": "Divide", "d": "share into equal groups"}, {"w": "Divisible", "d": "divides exactly, no remainder"}, {"w": "Mental", "d": "worked out in your head"}],
  "warm": {"wordle": {"word": "SHARE", "hint": "What dividing really means.", "say": "Five letters."},
           "wyr": {"a": "Share 13 sweets between 4 people", "b": "Share 12 sweets between 5 people", "twist": "Both leave remainders: 13 / 4 is 3 r1, 12 / 5 is 2 r2. Who gets the leftovers is the real argument.", "say": "Hands up."}},
  "opener": [{"take": "Big numbers always need a calculator.", "flip": "40 x 3 or 500 / 5 are quicker in your head than finding the calculator. The skill is knowing which ones."}],
  "objective": {"formal": "choose multiplication or division and a mental or written method for a problem.", "mission": "Decide what calculation a problem needs, and whether to do it in your head or on paper.", "success": ["Spot multiply or divide", "Use divisibility tricks", "Choose head or paper"], "say": "Three levels on the working slides."},
  "hook": {"title": "Divisibility tricks.", "slides": [
    {"type": "sort", "title": "Does it divide by 5?", "q": "Divides exactly by 5, or not?", "bins": ["Divides by 5", "Does not"],
     "cards": [{"t": "35", "b": 0}, {"t": "120", "b": 0}, {"t": "905", "b": 0}, {"t": "52", "b": 1}, {"t": "113", "b": 1}, {"t": "501", "b": 1}],
     "why": "Ends in 0 or 5: divides by 5. Ends in 0: divides by 10. Even: divides by 2.", "say": "Ask for the trick before checking."}],
    "check": {"q": "Which divides exactly by 2?", "opts": ["58", "57", "35"], "a": 0, "why": "Even numbers."}},
  "explore": {"title": "Multiply or divide?", "slides": [
    {"type": "tiers", "title": "Which calculation?", "tiers": [
      {"q": "4 friends share 20 sweets. Multiply or divide?", "a": "Divide: 20 / 4 = 5 each."},
      {"q": "A ticket is 3 pounds. 7 people go. What is the calculation and the answer?", "a": "Multiply: 3 x 7 = 21 pounds."},
      {"q": "96 chairs go in rows of 8. How many rows? Head or paper?", "a": "96 / 8 = 12 rows. Head works: 8 x 12 = 96."}]},
    {"type": "tiers", "title": "Head or paper?", "tiers": [
      {"q": "40 x 3: head or paper?", "a": "Head: 4 x 3 = 12, so 120."},
      {"q": "357 / 3: head or paper? Answer it.", "a": "Paper (or chunking): 119."},
      {"q": "Pick the quickest way for 25 x 16, and say why.", "a": "25 x 4 = 100, so 25 x 16 = 400. Spotting the 4s makes it a head job."}]},
    {"type": "hot", "take": "Dividing always makes a number smaller.", "flip": "Usually, but divide by a half and it doubles: 10 / 0.5 = 20. Maths has plot twists."}],
    "check": {"q": "\"How many groups of 6 in 42?\" is...", "opts": ["42 / 6", "42 x 6", "42 - 6"], "a": 0, "why": "Divide."}},
  "explain": {"title": "Read the clue words.", "slides": [
    {"title": "Clue words", "pts": ["each, every, per, times: often multiply", "share, split, per person, how many groups: often divide", "Then: is it small enough for my head?"], "build": True, "ptsFrom": 1,
     "art": J('S("0 0 600 460", \'<rect width="600" height="460" rx="30" fill="#e0ecf8"/>\' + A.bonnie(300, 330, 1.6, "happy"))'),
     "do": {"how": "think", "ask": "\"Bonnie eats 3 treats a day. How many in a week?\" Which clue word?", "a": "'a day' over a week: 3 x 7 = 21."}}]},
  "make": {"title": "Calculation card", "intro": "Everyone picks a real problem, the calculation, and head or paper.",
    "fields": [{"id": "prob", "label": "The problem", "ph": "Sharing a pizza bill", "opts": ["Sharing a pizza bill", "Tickets for a group", "Packing boxes", "Bonnie's treats for a week"]},
               {"id": "calc", "label": "Calculation", "ph": "Divide", "opts": ["Multiply", "Divide"]},
               {"id": "how", "label": "Head or paper?", "ph": "Head", "opts": ["Head", "Paper", "Calculator, then check"]}]},
  "realworld": {"title": "Where you'd use this", "text": "Splitting a bill, working out pay per hour, buying for a group: choosing the right calculation is the hard bit.", "art": J('S("0 0 560 420", \'<rect width="560" height="420" fill="#e0ecf8"/>\' + I("coin", 280, 330, 2.6))'), "do": {"how": "think", "ask": "A 24 pound bill, 4 people. Each pays?", "a": "6 pounds."}},
  "exit": [{"q": "Does 135 divide by 5?", "opts": ["Yes", "No"], "a": 0, "why": "Ends in 5."}, {"q": "3 bags, 8 apples in each. Total?", "opts": ["24", "11", "38"], "a": 0, "why": "3 x 8."}],
  "driving": {"angle": "If we could time travel, should we bring calculators to people in 1500?", "opts": ["Yes", "No", "It depends"], "say": "What would happen to their own skills?"},
 },
 {
  "id": "ma-number-3", "step": 3, "title": "Number sense",
  "cover": {"line": "Factors and multiples, rounding, and estimating: the tools that tell you if an answer makes sense.", "art": J('E.line(0, 100, { step: 10, marks: [[47, "47", ORANGE], [50, "50", BLUE]] })')},
  "words": [{"w": "Factor", "d": "a number that divides exactly into another"}, {"w": "Multiple", "d": "a number in another's times table"}, {"w": "Round", "d": "change to a nearby, simpler number"}],
  "warm": {"wordle": {"word": "ROUND", "hint": "47 to the nearest ten.", "say": "Five letters."},
           "wyr": {"a": "Always round up your wages", "b": "Always round down your bills", "twist": "Either way you win. Shops love 9.99 because our brains round it down to 9.", "say": "Hands up."}},
  "opener": [{"take": "Rounding is just making the answer wrong on purpose.", "flip": "It is making it simpler on purpose. 'About 50 people' is more useful at a glance than '47 people' when you are ordering pizza."}],
  "objective": {"formal": "find factors and multiples, round numbers and estimate answers.", "mission": "Use factors, rounding and estimating to get a feel for numbers before you calculate.", "success": ["Find factors or multiples", "Round to the nearest 10 or 100", "Estimate an answer"], "say": "Three levels on the working slides."},
  "hook": {"title": "Nearest ten.", "slides": [
    {"title": "47 on the line", "art": J('E.line(0, 100, { step: 10, marks: [[47, "47", ORANGE]] })'), "stack": True, "artWidth": 1200,
     "do": {"how": "point", "ask": "Is 47 closer to 40 or 50?", "a": "50. It is 3 away from 50 and 7 away from 40."}}],
    "check": {"q": "65 rounded to the nearest 10 is...", "opts": ["70", "60", "65"], "a": 0, "why": "5 rounds up."}},
  "explore": {"title": "Three tools.", "slides": [
    {"type": "tiers", "title": "Factors, rounding, estimating", "tiers": [
      {"q": "Factors: which numbers divide exactly into 12?", "a": "1, 2, 3, 4, 6, 12."},
      {"q": "Round 3,462 to the nearest 100.", "a": "3,500."},
      {"q": "Estimate 4.9 x 61 by rounding first.", "a": "5 x 60 = 300 (exact is 298.9)."}]},
    {"type": "tiers", "title": "Multiples and real life", "tiers": [
      {"q": "List the first five multiples of 6.", "a": "6, 12, 18, 24, 30."},
      {"q": "Round 18.7 kg to the nearest kilogram.", "a": "19 kg."},
      {"q": "A shop sells 198 tickets at 4.95 each. Estimate the takings, and say if it is too high or too low.", "a": "200 x 5 = 1,000 pounds. Slightly too high, because both numbers were rounded up."}]},
    {"type": "hot", "take": "1 is a factor of every whole number.", "flip": "True! Every whole number divides by 1. Hot takes can be right too."}],
    "check": {"q": "A multiple of 4 is...", "opts": ["28", "30", "18"], "a": 0, "why": "4 x 7 = 28."}},
  "explain": {"title": "Estimate first.", "slides": [
    {"title": "The sense check", "pts": ["Round the numbers", "Do the easy sum", "Compare with your real answer"], "build": True, "ptsFrom": 1,
     "art": J('S("0 0 600 460", \'<rect width="600" height="460" rx="30" fill="#e0ecf8"/>\' + A.jay(300, 340, 1.8, "happy"))'),
     "do": {"how": "think", "ask": "Jay says 31 x 19 = 5,890. Estimate: is he right?", "a": "30 x 20 = 600. 5,890 is ten times too big. Jay needs a sense check."}}]},
  "make": {"title": "Number sense card", "intro": "Everyone picks a tool and a real number to use it on.",
    "fields": [{"id": "tool", "label": "My tool", "ph": "Rounding", "opts": ["Factors", "Multiples", "Rounding", "Estimating"]},
               {"id": "num", "label": "The number", "ph": "47", "opts": ["47", "3,462", "18.7", "12", "198 x 4.95"]},
               {"id": "result", "label": "My result", "ph": "About 50", "opts": ["About 50", "3,500", "19", "1, 2, 3, 4, 6, 12", "About 1,000"]}]},
  "realworld": {"title": "Where you'd use this", "text": "Checking a till receipt, guessing the total in a trolley, spotting a price that looks wrong: estimating catches mistakes before they cost you.", "art": J('S("0 0 560 420", \'<rect width="560" height="420" fill="#e0ecf8"/>\' + I("coin", 280, 330, 2.6))'), "do": {"how": "think", "ask": "3 items at 1.99 each. About how much?", "a": "About 6 pounds."}},
  "exit": [{"q": "Round 82 to the nearest 10.", "opts": ["80", "90", "100"], "a": 0, "why": "82 is closer to 80."}, {"q": "Estimate 19 x 5.", "opts": ["About 100", "About 10", "About 1,000"], "a": 0, "why": "20 x 5."}],
  "driving": {"angle": "If we could time travel 1,000 years, roughly how many birthdays would that be? Estimate first.", "opts": ["About 100", "About 1,000", "About 10,000"], "say": "One a year: 1,000."},
 },
 {
  "id": "ma-number-4", "step": 4, "title": "Estimate first",
  "cover": {"line": "Rough answers that catch mistakes: rounding to one significant figure, then checking.", "art": J('E.line(0, 1, { step: 0.1, marks: [[0.47, "0.47", ORANGE]] })')},
  "words": [{"w": "Significant figure", "d": "the first digit that is not zero"}, {"w": "Estimate", "d": "a rough answer from rounded numbers"}, {"w": "Inverse", "d": "the opposite operation, used to check"}],
  "warm": {"wordle": {"word": "GUESS", "hint": "An estimate's less careful cousin.", "say": "Five letters."},
           "wyr": {"a": "Be roughly right every time", "b": "Be exactly right half the time", "twist": "Engineers and shoppers mostly pick the first. Exactly right half the time means you never know which half.", "say": "Hands up."}},
  "opener": [{"take": "An estimate and a guess are the same thing.", "flip": "A guess has no method. An estimate rounds the real numbers and does the real sum. That is why it catches mistakes."}],
  "objective": {"formal": "estimate answers by rounding to one significant figure and use inverse operations to check.", "mission": "Round to one significant figure, estimate, and check answers like an exam marker.", "success": ["Round to 1 significant figure", "Estimate a calculation", "Check with the inverse"], "say": "Three levels on the working slides."},
  "hook": {"title": "One significant figure.", "slides": [
    {"type": "sort", "title": "Round to 1 s.f.", "q": "Sort by what they round to.", "bins": ["About 400", "About 0.5", "About 3,000"],
     "cards": [{"t": "387", "b": 0}, {"t": "412", "b": 0}, {"t": "0.47", "b": 1}, {"t": "0.53", "b": 1}, {"t": "2,950", "b": 2}, {"t": "3,410", "b": 2}],
     "why": "Look at the first digit that is not zero, then round it. Zeros at the front never count.", "say": "0.47 catches people out."}],
    "check": {"q": "6,840 to 1 s.f. is...", "opts": ["7,000", "6,800", "6,000"], "a": 0, "why": "First digit 6, next is 8: round up."}},
  "explore": {"title": "Estimate and check.", "slides": [
    {"type": "tiers", "title": "Estimate", "tiers": [
      {"q": "Estimate 52 x 19.", "a": "50 x 20 = 1,000."},
      {"q": "Estimate 4.12 x 9.87 / 2.1.", "a": "4 x 10 / 2 = 20."},
      {"q": "Estimate 0.48 x 612 / 0.29.", "a": "0.5 x 600 / 0.3 = 300 / 0.3 = 1,000."}]},
    {"type": "tiers", "title": "Check it", "tiers": [
      {"q": "Check 84 / 4 = 21 with the inverse.", "a": "21 x 4 = 84. Correct."},
      {"q": "Someone says 38 x 52 = 976. Is it likely? Why?", "a": "No: 40 x 50 = 2,000, so 976 is far too small."},
      {"q": "A bill says 7 meals at 12.85 cost 189.95. Check it two ways.", "a": "Estimate 7 x 13 = 91, so 189.95 is about double: wrong. Exact: 7 x 12.85 = 89.95."}]},
    {"type": "hot", "take": "If the calculator says it, it must be right.", "flip": "Calculators do exactly what you type. One wrong key and the answer is confidently wrong. Estimates catch typos."}],
    "check": {"q": "The inverse of multiplying is...", "opts": ["Dividing", "Adding", "Rounding"], "a": 0, "why": "Divide to check."}},
  "explain": {"title": "The marker's routine.", "slides": [
    {"title": "Every answer, every time", "pts": ["Round each number to 1 s.f.", "Estimate", "Calculate", "Compare, then check with the inverse"], "build": True, "ptsFrom": 1,
     "art": J('S("0 0 600 460", \'<rect width="600" height="460" rx="30" fill="#e0ecf8"/>\' + A.jay(300, 340, 1.8, "happy"))'),
     "do": {"how": "think", "ask": "Which step do most people skip?", "a": "Comparing: they estimate, then ignore it."}}]},
  "make": {"title": "Estimate card", "intro": "Everyone picks a calculation, writes the estimate, and says how they would check.",
    "fields": [{"id": "calc", "label": "Calculation", "ph": "52 x 19", "opts": ["52 x 19", "4.12 x 9.87", "612 / 0.29", "7 x 12.85"]},
               {"id": "est", "label": "My estimate", "ph": "1,000", "opts": ["1,000", "40", "2,000", "91"]},
               {"id": "check", "label": "How I would check", "ph": "Inverse", "opts": ["Inverse", "Compare to the estimate", "Both"]}]},
  "realworld": {"title": "Where you'd use this", "text": "GCSE and Functional Skills papers give marks for estimates, and every till receipt and bank statement deserves a quick estimate.", "art": J('S("0 0 560 420", \'<rect width="560" height="420" fill="#e0ecf8"/>\' + I("coin", 280, 330, 2.6))'), "do": {"how": "think", "ask": "When did you last check a receipt?", "a": "No wrong answer."}},
  "exit": [{"q": "0.38 to 1 s.f.", "opts": ["0.4", "0.3", "0"], "a": 0, "why": "First digit 3, next 8: round up."}, {"q": "Estimate 29 x 31.", "opts": ["900", "60", "9,000"], "a": 0, "why": "30 x 30."}],
  "driving": {"angle": "If we could time travel, should mathematicians in the past have trusted machines to do sums for them?", "opts": ["Yes", "No", "It depends"], "say": "Who checks the machine?"},
 },
]
