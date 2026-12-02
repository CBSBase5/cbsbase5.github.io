# Punctuation (eng-punct), steps 1 to 3. ASCII only.
SUBJECT = "English"
SERIES = "Punctuation"
LEVELS = ["Comma", "Colon", "Semicolon"]

HELPERS = r'''
/* punctuation as road signs: full stop = stop sign, comma = give way, ? and ! */
function roadsigns(build){
  var g = '<rect width="1300" height="460" fill="#f2e4f6"/>', s = [[".", "Full stop: STOP", "#c8323c"], [",", "Comma: pause", "#f0a80f"], ["?", "Question mark: asking", TEAL], ["!", "Exclamation: loud!", ORANGE]];
  s.forEach(function(x, i){ var cx = 170 + i * 320;
    g += '<g' + (build ? ' data-s="' + (i + 1) + '"' : "") + '><path d="M' + cx + ' 400V250" stroke="' + INK + '" stroke-width="10"/><circle cx="' + cx + '" cy="160" r="110" fill="' + x[2] + '" stroke="' + INK + '" stroke-width="6"/>' + T(cx, 220, x[0], 150, { a: "middle", f: 1, c: CREAM }) + A.card(cx, 420, 290, 54, x[1], 24, CREAM, (i % 2) * 4 - 2) + '</g>'; });
  return S("0 0 1300 460", g);
}
/* a red pen proofreading a line */
function redpen(){
  var g = '<rect width="1200" height="360" fill="#f2e4f6"/>' + E.fo(60, 60, 1080, 240, "on saturday jay and bonnie went to the park<span style='color:#ef7724;font-weight:900'> .</span> did bonnie find a ball<span style='color:#ef7724;font-weight:900'> ?</span>", 44);
  g += '<path d="M60 140q40 20 80 0" stroke="' + ORANGE + '" stroke-width="6" fill="none"/>';
  return S("0 0 1200 360", g);
}
'''

LESSONS = [
 {
  "id": "en-punct-1", "step": 1, "title": "Capitals and full stops",
  "cover": {"line": "Where sentences start and stop. Capital letters switch a sentence on, full stops switch it off.", "art": J("roadsigns(false)")},
  "words": [{"w": "Capital letter", "d": "starts a sentence, and names like Jay or Monday"}, {"w": "Full stop", "d": "ends a sentence"}, {"w": "Sentence", "d": "a complete idea that makes sense on its own"}],
  "warm": {"wordle": {"word": "STOPS", "hint": "What buses do, and what full stops do.", "say": "Five letters."},
           "wyr": {"a": "Read a menu with no full stops", "b": "Read a menu IN CAPITALS ONLY", "twist": "Capitals everywhere feels like shouting. No full stops feels like someone talking without breathing. Both are tiring.", "say": "Hands up."}},
  "opener": [{"take": "Texting has killed the full stop, so it does not matter.", "flip": "In a text, a full stop can even sound grumpy ('fine.'). In emails, forms and exams it still matters a lot: it shows where one idea ends."}],
  "objective": {"formal": "use capital letters and full stops to mark sentences, and capitals for names.", "mission": "Switch sentences on and off properly, and spot every name that needs a capital.", "success": ["Start sentences with a capital", "End them with a full stop", "Capitals for names, days and places"], "say": "Three levels on the working slides."},
  "hook": {"title": "Road signs for readers.", "slides": [
    {"title": "Punctuation is a road sign", "art": J("roadsigns(true)"), "stack": True, "artWidth": 1200,
     "do": {"how": "shout", "ask": "Before each click: what does this sign tell the reader to do?", "a": "Stop. Pause. Ask. Shout."}},
    {"type": "sort", "title": "Capital or not?", "q": "Which words always need a capital letter?", "bins": ["Always a capital", "Only at the start of a sentence"],
     "cards": [{"t": "jay", "b": 0}, {"t": "monday", "b": 0}, {"t": "london", "b": 0}, {"t": "bonnie", "b": 0}, {"t": "dog", "b": 1}, {"t": "park", "b": 1}, {"t": "sandwich", "b": 1}],
     "why": "Names of people, days and places always get a capital. Ordinary things only get one at the start of a sentence."}],
    "check": {"q": "A sentence starts with...", "opts": ["A capital letter", "A full stop", "A comma"], "a": 0, "why": "A capital."}},
  "explore": {"title": "Switch on, switch off.", "slides": [
    {"type": "tiers", "title": "Fix it", "tiers": [
      {"q": "the bus was late", "a": "The bus was late."},
      {"q": "on friday jay took bonnie to the park", "a": "On Friday Jay took Bonnie to the park."},
      {"q": "we went to cardiff it rained all day bonnie did not care", "a": "We went to Cardiff. It rained all day. Bonnie did not care."}]},
    {"type": "tiers", "title": "How many sentences?", "tiers": [
      {"q": "\"I like pizza. Jay likes chips.\" How many sentences?", "a": "Two."},
      {"q": "\"The film started late it was really good everyone clapped\" Where do the full stops go?", "a": "The film started late. It was really good. Everyone clapped."},
      {"q": "\"Bonnie ran, she grabbed the ball, she ran home.\" What is wrong, and fix it.", "a": "Commas are joining full sentences (a comma splice). Bonnie ran. She grabbed the ball. She ran home. (Or use and.)"}]},
    {"type": "hot", "take": "\"I\" only needs a capital at the start of a sentence.", "flip": "'I' is always a capital, wherever it is: 'Jay and I went'. It is one of English's odd rules."}],
    "check": {"q": "Which needs fixing?", "opts": ["we went to leeds.", "We went to Leeds.", "Leeds was fun."], "a": 0, "why": "We and Leeds need capitals."}},
  "explain": {"title": "Read it aloud.", "slides": [
    {"title": "The breath test", "pts": ["Read it aloud", "Where you stop for breath, ask: is that the end of an idea?", "If yes: full stop, then a capital"], "build": True, "ptsFrom": 1,
     "art": J('S("0 0 600 460", \'<rect width="600" height="460" rx="30" fill="#f2e4f6"/>\' + A.jay(300, 340, 1.8, "happy"))'),
     "do": {"how": "pair", "ask": "Read the Cardiff sentence aloud without stopping. Where did you run out of breath?", "a": "After Cardiff and after day: that is where the full stops go."}}]},
  "make": {"title": "Fix it card", "intro": "Everyone picks a name that needs a capital and writes a two sentence line about it.",
    "fields": [{"id": "name", "label": "A name that needs a capital", "ph": "Bonnie", "opts": ["Bonnie", "Monday", "London", "Jay", "Chilton Bridge"]},
               {"id": "s1", "label": "Sentence 1", "ph": "Bonnie loves the park.", "opts": ["Bonnie loves the park.", "Monday is brain games day.", "London is busy.", "Jay likes birds."]},
               {"id": "s2", "label": "Sentence 2", "ph": "She runs everywhere.", "opts": ["She runs everywhere.", "It starts at 9:45.", "It never sleeps.", "He has binoculars."]}]},
  "realworld": {"title": "Where you'd use this", "text": "Forms, job applications and emails to college: capitals and full stops are the first thing people notice.", "art": J('S("0 0 560 420", \'<rect width="560" height="420" fill="#f2e4f6"/>\' + I("briefcase", 280, 330, 2.6))'), "do": {"how": "think", "ask": "Where do you need perfect capitals this year?", "a": "Forms, applications, your name on anything official."}},
  "exit": [{"q": "Which needs a capital?", "opts": ["tuesday", "chair", "shoe"], "a": 0, "why": "Days of the week."}, {"q": "A full stop...", "opts": ["Ends a sentence", "Starts a sentence", "Asks a question"], "a": 0, "why": "Ends it."}],
  "driving": {"angle": "Ancient Romans wrote with no spaces and no full stops at all. If we could time travel, should we teach them punctuation?", "opts": ["Yes, please", "No, leave them", "It depends"], "say": "Imagine reading ITWASREALLYHARDTOREAD."},
 },
 {
  "id": "en-punct-2", "step": 2, "title": "Marks that change the meaning",
  "cover": {"line": "Question marks, exclamation marks, commas and apostrophes. Tiny marks, big changes.", "art": J("roadsigns(false)")},
  "words": [{"w": "Question mark", "d": "ends a question"}, {"w": "Exclamation mark", "d": "shows strong feeling or volume"}, {"w": "Apostrophe", "d": "shows belonging (Jay's) or a missing letter (don't)"}],
  "warm": {"wordle": {"word": "COMMA", "hint": "A pause in a sentence.", "say": "Five letters."},
           "wyr": {"a": "Every sentence you say ends with !", "b": "Every sentence you say ends with ?", "twist": "Exclamation marks everywhere sounds like shouting; question marks everywhere sounds like you are never sure. A few, used well, work best.", "say": "Hands up?!"}},
  "opener": [{"take": "Let's eat Grandma and Let's eat, Grandma mean the same thing.", "flip": "One comma saves Grandma's life. Punctuation changes meaning, not just how it looks."}],
  "objective": {"formal": "use question marks, exclamation marks, commas and apostrophes accurately.", "mission": "Learn what each mark does, then spot how one tiny mark can change the whole meaning.", "success": ["Pick ? or !", "Use commas in a list", "Use an apostrophe for belonging or missing letters"], "say": "Three levels on the working slides."},
  "hook": {"title": "One mark, new meaning.", "slides": [
    {"title": "Save Grandma", "art": J('E.page(1100, 360, { paras: ["Let\'s eat Grandma!", "Let\'s eat, Grandma!"], hl: { 1: HL2 }, font: 56 })'), "stack": True, "artWidth": 1000,
     "do": {"how": "shout", "ask": "What is the difference?", "a": "The first one eats Grandma. The comma turns her into the person being spoken to."}}],
    "check": {"q": "A question ends with...", "opts": ["?", "!", "."], "a": 0, "why": "A question mark."}},
  "explore": {"title": "Pick the mark.", "slides": [
    {"type": "tiers", "title": "Which mark?", "tiers": [
      {"q": "Where is my bag___ (? or !)", "a": "?"},
      {"q": "Add the commas: I packed water crisps a coat and a map.", "a": "I packed water, crisps, a coat and a map."},
      {"q": "Write 'the bike that belongs to Jay' and 'do not' with apostrophes.", "a": "Jay's bike. Don't."}]},
    {"type": "tiers", "title": "Spot the mistake", "tiers": [
      {"q": "\"What time is it.\" What should the last mark be?", "a": "A question mark: What time is it?"},
      {"q": "\"Bonnies ball is under the sofa.\" Fix it.", "a": "Bonnie's ball (it belongs to Bonnie)."},
      {"q": "\"The dogs bowls were empty.\" There are two dogs. Where does the apostrophe go, and why?", "a": "The dogs' bowls: the apostrophe goes after the s because the bowls belong to more than one dog."}]},
    {"type": "hot", "take": "Use lots of exclamation marks to make writing exciting!!!", "flip": "One makes a point; three makes it shout. In exams and emails, one at a time, and not often."}],
    "check": {"q": "\"Jay's coat\" means...", "opts": ["The coat belongs to Jay", "Lots of Jays", "Jay is a coat"], "a": 0, "why": "Belonging."}},
  "explain": {"title": "Tiny marks, big jobs.", "slides": [
    {"title": "The four jobs", "pts": ["? asks", "! shouts or surprises", ", lists or pauses", "' belongs, or a letter is missing"], "build": True, "ptsFrom": 1,
     "art": J("roadsigns(false)"),
     "do": {"how": "think", "ask": "Which mark do you use most in messages?", "a": "Probably ? or !, maybe too many."}}]},
  "make": {"title": "Mark card", "intro": "Everyone picks a mark and writes a short line that uses it properly.",
    "fields": [{"id": "mark", "label": "My mark", "ph": "?", "opts": ["? question mark", "! exclamation mark", ", comma", "' apostrophe"]},
               {"id": "line", "label": "My line", "ph": "Where is Bonnie?", "opts": ["Where is Bonnie?", "Watch out!", "Chips, beans and a drink.", "Jay's binoculars", "I can't wait."]},
               {"id": "job", "label": "Its job here", "ph": "Asking", "opts": ["Asking", "Shouting", "A list", "Belonging", "A missing letter"]}]},
  "realworld": {"title": "Where you'd use this", "text": "Signs, menus and adverts get apostrophes wrong all the time. Spotting them is a superpower, and a good laugh.", "art": J('S("0 0 560 420", \'<rect width="560" height="420" fill="#f2e4f6"/>\' + A.card(280, 210, 420, 120, "Chip\'s 2 pounds", 44, CREAM, -4))'), "do": {"how": "think", "ask": "What is wrong with the sign?", "a": "Chips is just plural: no apostrophe needed."}},
  "exit": [{"q": "\"don't\" is short for...", "opts": ["do not", "done it", "do nought"], "a": 0, "why": "The apostrophe replaces the o."}, {"q": "Commas in a list go...", "opts": ["Between the items", "At the start", "After every word"], "a": 0, "why": "Between items."}],
  "driving": {"angle": "If we could time travel, should we go back and fix every wrong apostrophe on old signs?", "opts": ["Yes, all of them", "No, they are history", "It depends"], "say": "The greengrocer's apostrophe has been around for centuries."},
 },
 {
  "id": "en-punct-3", "step": 3, "title": "Proofreading patrol",
  "cover": {"line": "Spot it, fix it, and use punctuation on purpose to change how writing sounds.", "art": J("redpen()")},
  "words": [{"w": "Proofread", "d": "check writing carefully for mistakes"}, {"w": "Semicolon", "d": "; joins two linked sentences"}, {"w": "Colon", "d": ": introduces a list or an explanation"}],
  "warm": {"wordle": {"word": "CHECK", "hint": "What you do before you hit send.", "say": "Five letters."},
           "wyr": {"a": "Send an email with one spelling mistake to your boss", "b": "Send a text with ten mistakes to your mate", "twist": "Most people pick the mate. Who it is for decides how carefully you check.", "say": "Hands up."}},
  "opener": [{"take": "Spellcheck catches all the mistakes, so proofreading is pointless.", "flip": "Spellcheck misses there/their, missing full stops and words that are real but wrong. A word that is real but wrong sails straight through."}],
  "objective": {"formal": "proofread writing for punctuation errors and use punctuation for effect.", "mission": "Go on proofreading patrol, then use punctuation on purpose to make a line hit harder.", "success": ["Find and fix mistakes", "Use a colon or semicolon", "Choose punctuation for effect"], "say": "Three levels on the working slides."},
  "hook": {"title": "On patrol.", "slides": [
    {"title": "Spot it", "art": J("redpen()"), "stack": True, "artWidth": 1150,
     "do": {"how": "point", "ask": "Point to every mistake you can find.", "a": "On, Saturday, Jay and Bonnie need capitals; full stop after park; Did needs a capital; question mark after ball."}}],
    "check": {"q": "Proofreading means...", "opts": ["Checking carefully for mistakes", "Writing fast", "Reading only the title"], "a": 0, "why": "Careful checking."}},
  "explore": {"title": "Fix it, then use it.", "slides": [
    {"type": "tiers", "title": "Proofread", "tiers": [
      {"q": "Fix: \"where are you going\" asked jay", "a": "\"Where are you going?\" asked Jay."},
      {"q": "Fix: its raining so bonnie wont go outside", "a": "It's raining, so Bonnie won't go outside."},
      {"q": "Fix: you will need three things a map water and a charged phone", "a": "You will need three things: a map, water and a charged phone."}]},
    {"type": "tiers", "title": "Punctuation on purpose", "tiers": [
      {"q": "Which sounds more surprised? A: The door opened. B: The door opened!", "a": "B. The exclamation mark adds surprise."},
      {"q": "Join with a semicolon: It was late. The streets were empty.", "a": "It was late; the streets were empty."},
      {"q": "Make this line more dramatic using punctuation only: there was one thing left in the fridge Bonnie's dinner", "a": "There was one thing left in the fridge: Bonnie's dinner. (The colon builds up to the reveal.)"}]},
    {"type": "hot", "take": "Semicolons are only for posh writers.", "flip": "They are just a tool: stronger than a comma, softer than a full stop. Plenty of brilliant writers never use them, and plenty of texters do; it is a choice."}],
    "check": {"q": "A colon can introduce...", "opts": ["A list", "A question", "A name"], "a": 0, "why": "A list or an explanation."}},
  "explain": {"title": "The patrol routine.", "slides": [
    {"title": "Before you send", "pts": ["Capitals: start, names, I", "Ends: . ? or !", "Apostrophes: belonging or missing letters", "Read it aloud once"], "build": True, "ptsFrom": 1,
     "art": J('S("0 0 600 460", \'<rect width="600" height="460" rx="30" fill="#f2e4f6"/>\' + A.bonnie(300, 330, 1.6, "happy"))'),
     "do": {"how": "think", "ask": "Which check do you skip most?", "a": "Reading aloud catches the most."}}]},
  "make": {"title": "Patrol card", "intro": "Everyone picks the mistake they would catch first and the routine step that catches it.",
    "fields": [{"id": "mistake", "label": "The mistake I catch", "ph": "Missing capitals", "opts": ["Missing capitals", "Missing full stops", "its and it's", "No question mark", "Too many !!!"]},
               {"id": "step", "label": "The check that catches it", "ph": "Read it aloud", "opts": ["Read it aloud", "Check the starts", "Check the ends", "Check apostrophes"]},
               {"id": "purpose", "label": "Mark I would use for drama", "ph": "A colon", "opts": ["! exclamation", ": colon", "; semicolon", "... dots", "A one word sentence."]}]},
  "realworld": {"title": "Where you'd use this", "text": "Proofreaders, editors and anyone writing a CV or an important email. One read aloud before sending saves a lot of cringing.", "art": J('S("0 0 560 420", \'<rect width="560" height="420" fill="#f2e4f6"/>\' + I("phone", 280, 330, 2.6))'), "do": {"how": "think", "ask": "Ever sent a message you wish you had checked?", "a": "Everyone has. No need to share."}},
  "exit": [{"q": "\"its\" or \"it's\": ___ raining.", "opts": ["It's", "Its"], "a": 0, "why": "It's = it is."}, {"q": "Which joins two linked sentences?", "opts": ["Semicolon", "Question mark", "Capital letter"], "a": 0, "why": "Semicolon."}],
  "driving": {"angle": "If we could time travel, should we proofread the past: fix the mistakes in famous old letters?", "opts": ["Yes", "No, the mistakes are history", "It depends"], "say": "Mistakes tell us about the writer too."},
 },
]
