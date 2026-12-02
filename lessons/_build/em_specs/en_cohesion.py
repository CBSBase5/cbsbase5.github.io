# How texts hang together (eng-cohesion), steps 1 to 3. ASCII only.
SUBJECT = "English"
SERIES = "How texts hang together"
LEVELS = ["Paper plane", "Glider", "Jet"]

HELPERS = r'''
/* socks: sentences that belong together, pegged in pairs */
function socks(build){
  var g = '<rect width="1300" height="560" fill="#f2e4f6"/><path d="M40 80Q650 140 1260 80" stroke="' + INK + '" stroke-width="5" fill="none"/>';
  var s = [["Dogs need walks every day.", HL2, 0], ["A long walk keeps them calm.", HL2, 0], ["Pizza was first made in Naples.", HL3, 1], ["Margherita is named after a queen.", HL3, 1]];
  s.forEach(function(x, i){ var cx = 80 + i * 300; g += '<g' + (build && i > 1 ? ' data-s="' + (i - 1) + '"' : "") + '>' + E.note(cx, 110 + (i % 2) * 20, 260, 260, x[0], x[1], (i % 2) ? 3 : -3, 30) + '<rect x="' + (cx + 110) + '" y="66" width="22" height="60" rx="6" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="3"/></g>'; });
  g += T(650, 520, "Same idea, same paragraph.", 34, { a: "middle", f: 1, c: PURPLE });
  return S("0 0 1300 560", g);
}
/* link words as chain links */
function chain(words){
  var g = '<rect width="1300" height="300" fill="#f2e4f6"/>';
  words.forEach(function(w, i){ var cx = 130 + i * 260; g += '<ellipse cx="' + cx + '" cy="150" rx="120" ry="70" fill="none" stroke="' + [TEAL, ORANGE, PURPLE, PINK, GREEN][i % 5] + '" stroke-width="18"/>' + T(cx, 162, w, 36, { a: "middle", f: 1 }); });
  return S("0 0 1300 300", g);
}
/* a text skeleton: heading, topic sentences, paragraphs as bars */
function skeleton(build){
  var g = '<rect width="1000" height="600" fill="#f2e4f6"/><rect x="200" y="30" width="600" height="540" rx="20" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="4"/>';
  g += '<g' + (build ? ' data-s="1"' : "") + '><rect x="240" y="60" width="520" height="50" rx="8" fill="' + PURPLE + '"/>' + T(500, 96, "HEADING", 30, { a: "middle", f: 1, c: CREAM }) + '</g>';
  for(var p = 0; p < 3; p++){ var y = 140 + p * 140;
    g += '<g' + (build ? ' data-s="2"' : "") + '><rect x="240" y="' + y + '" width="520" height="28" rx="6" fill="' + ORANGE + '"/></g>';
    for(var l = 1; l < 4; l++) g += '<rect x="240" y="' + (y + l * 30) + '" width="' + (520 - l * 40) + '" height="18" rx="6" fill="#c9c1b3"/>'; }
  g += '<g' + (build ? ' data-s="2"' : "") + '>' + A.card(880, 160, 220, 54, "Topic sentence", 24, YELLOW, 4) + '</g>';
  return S("0 0 1000 600", g);
}
'''

LESSONS = [
 {
  "id": "en-cohesion-1", "step": 1, "title": "Belong together",
  "cover": {"line": "Sentences about the same idea belong together, like a pair of socks. A group of them is a paragraph.", "art": J("socks(false)")},
  "words": [{"w": "Paragraph", "d": "a group of sentences about one idea"}, {"w": "Topic", "d": "what a paragraph is about"}, {"w": "New paragraph", "d": "starts when the idea changes"}],
  "warm": {"wordle": {"word": "SOCKS", "hint": "They come in pairs and the washing machine eats one.", "say": "Five letters."},
           "wyr": {"a": "Read a book with no paragraphs", "b": "Read a book where every sentence is a new paragraph", "twist": "Both are hard work. Paragraphs are a reader's breathing space, and they show where one idea ends.", "say": "Hands up."}},
  "opener": [{"take": "Paragraphs are just there to make writing look neat.", "flip": "They do a job: each one holds one idea, so the reader always knows what this bit is about. Without them, ideas run together like muddled washing."}],
  "objective": {"formal": "group sentences about the same idea and recognise when a new paragraph is needed.", "mission": "Pair up the sentences that belong together, and spot where a text should start a new paragraph.", "success": ["Group sentences about one idea", "Spot the odd one out", "Say where a new paragraph starts"], "say": "Three levels on the working slides."},
  "hook": {"title": "Pair the socks.", "slides": [
    {"title": "Which belong together?", "art": J("socks(true)"), "stack": True, "artWidth": 1200,
     "do": {"how": "point", "ask": "Before the click: which sentences are a pair?", "a": "The two about dogs, and the two about pizza. Same idea, same paragraph."}}],
    "check": {"q": "A paragraph holds...", "opts": ["One idea", "Exactly five sentences", "Every idea in the text"], "a": 0, "why": "One idea at a time."}},
  "explore": {"title": "Odd one out.", "slides": [
    {"type": "tiers", "title": "Which sentence does not belong?", "tiers": [
      {"q": "A: Bonnie loves her ball. B: She chases it all day. C: The bus was late. Which is the odd one out?", "a": "C. It is not about Bonnie's ball."},
      {"q": "A: Recycling saves energy. B: It cuts the rubbish sent to landfill. C: My favourite colour is green. D: It protects wildlife. Odd one out?", "a": "C. The others are reasons recycling helps."},
      {"q": "A paragraph about why the trip was cancelled has a sentence about what we ate on the coach last year. Why should it go?", "a": "It is a different idea and time, so it confuses the reader. It belongs in its own paragraph, or not at all."}]},
    {"type": "tiers", "title": "Where does the new paragraph start?", "q": "\"We arrived at the zoo at ten. The penguins were first. They waddled about. After lunch, it started to pour. We hid in the reptile house.\"", "tiers": [
      {"q": "Which sentence starts something new?", "a": "\"After lunch, it started to pour.\""},
      {"q": "What changes at that point: time, place, person or topic?", "a": "Time (after lunch), and the weather changes the day."},
      {"q": "Name two signals that a new paragraph is due, and find one here.", "a": "A change of time, place, person or topic. Here: 'After lunch' is a time change."}]},
    {"type": "hot", "take": "A paragraph must be at least five sentences.", "flip": "No rule says so. A paragraph can be one sentence for impact. It is about one idea, not a number."}],
    "check": {"q": "Start a new paragraph when...", "opts": ["The idea changes", "You run out of ink", "Every two lines"], "a": 0, "why": "New idea, new paragraph."}},
  "explain": {"title": "Same idea, same place.", "slides": [
    {"title": "TiPToP", "pts": ["Ti: new time", "P: new place", "To: new topic", "P: new person"], "build": True, "ptsFrom": 1,
     "art": J('S("0 0 600 460", \'<rect width="600" height="460" rx="30" fill="#f2e4f6"/>\' + A.jay(300, 340, 1.8, "happy"))'),
     "do": {"how": "think", "ask": "Which of the four happened at the zoo?", "a": "Time: after lunch."}}]},
  "make": {"title": "Paragraph plan", "intro": "Everyone plans two paragraphs about a day out: what each one is about.",
    "fields": [{"id": "p1", "label": "Paragraph 1 is about", "ph": "Getting there", "opts": ["Getting there", "Arriving", "The morning", "The best bit"]},
               {"id": "p2", "label": "Paragraph 2 is about", "ph": "The best bit", "opts": ["The best bit", "Lunch", "The afternoon", "Going home"]},
               {"id": "why", "label": "New paragraph because", "ph": "New time", "opts": ["New time", "New place", "New topic", "New person"]}]},
  "realworld": {"title": "Where you'd use this", "text": "Emails, college applications and messages that need to be read properly. A paragraph per idea makes people actually read to the end.", "art": J('S("0 0 560 420", \'<rect width="560" height="420" fill="#f2e4f6"/>\' + I("book", 280, 330, 2.6))'), "do": {"how": "think", "ask": "Would you read a message that is one giant block?", "a": "Most people skip it."}},
  "exit": [{"q": "TiPToP stands for...", "opts": ["Time, place, topic, person", "Top tips", "Title, picture, topic, page"], "a": 0, "why": "When to start a new paragraph."}, {"q": "A paragraph is about...", "opts": ["One idea", "Anything", "Two ideas"], "a": 0, "why": "One idea."}],
  "driving": {"angle": "If we could time travel, the past would need a new paragraph in history. Which moment would you write it about?", "opts": ["The dinosaurs", "The Romans", "The future", "Somewhere else"], "say": "New time, new paragraph."},
 },
 {
  "id": "en-cohesion-2", "step": 2, "title": "Link words",
  "cover": {"line": "The little words that hold ideas together: and, but, because, then, however, so.", "art": J('chain(["and", "but", "because", "then", "so"])')},
  "words": [{"w": "Link word", "d": "a word that joins ideas: and, but, because"}, {"w": "However", "d": "shows a change of direction"}, {"w": "Therefore", "d": "shows a result, like so"}],
  "warm": {"wordle": {"word": "BECAUSE", "hint": "The word that gives a reason.", "say": "Seven letters."},
           "wyr": {"a": "Only ever use the word and", "b": "Never use the word and", "twist": "And then and then and then... gets dull fast. Different link words show different jobs: adding, contrasting, explaining.", "say": "Hands up."}},
  "opener": [{"take": "Link words are tiny, so they do not matter much.", "flip": "Swap 'because' for 'but' and the whole meaning flips. 'I was late because the bus broke' and 'I was late but the bus broke' say different things."}],
  "objective": {"formal": "use link words to join ideas and show how they connect.", "mission": "Learn what each link word does, then pick the right one to join two ideas.", "success": ["Find link words", "Say what job each does", "Choose the right one"], "say": "Three levels on the working slides."},
  "hook": {"title": "What job does it do?", "slides": [
    {"type": "sort", "title": "Sort the link words", "q": "Adding, changing direction, or giving a reason?", "bins": ["Adding", "Changing direction", "Reason or result"],
     "cards": [{"t": "and", "b": 0}, {"t": "also", "b": 0}, {"t": "but", "b": 1}, {"t": "however", "b": 1}, {"t": "because", "b": 2}, {"t": "so", "b": 2}, {"t": "therefore", "b": 2}],
     "why": "Each link word has a job. Pick the job first, then the word.", "say": "Therefore is the fancy one."}],
    "check": {"q": "Which word gives a reason?", "opts": ["Because", "And", "Then"], "a": 0, "why": "Because."}},
  "explore": {"title": "Pick the right link.", "slides": [
    {"type": "tiers", "title": "Fill the gap", "tiers": [
      {"q": "I wanted chips ___ the shop was shut. (and / but)", "a": "but"},
      {"q": "Jay took an umbrella ___ the forecast said rain. (so / because / but)", "a": "because"},
      {"q": "The tickets were cheap. ___, the seats were terrible. Pick a fancy link word and say its job.", "a": "However: it changes direction."}]},
    {"type": "tiers", "title": "Does it make sense?", "tiers": [
      {"q": "\"I was hungry so I ate a sandwich.\" Does the link word fit?", "a": "Yes: so shows the result."},
      {"q": "\"It was sunny because we went to the beach.\" What is wrong?", "a": "Back to front: we went to the beach because it was sunny."},
      {"q": "Join with a link word that shows contrast: The film was long. Everyone loved it.", "a": "The film was long, but everyone loved it. (Or: although, however.)"}]},
    {"type": "hot", "take": "You should never start a sentence with And or But.", "flip": "Good writers do it all the time for effect. But not every sentence. That one was on purpose."}],
    "check": {"q": "\"However\" shows...", "opts": ["A change of direction", "Adding more", "A reason"], "a": 0, "why": "Like but."}},
  "explain": {"title": "Words that point back.", "slides": [
    {"title": "Pointing back", "art": J('E.page(1200, 400, { paras: ["Bonnie found a ball in the park.", "<b>She</b> carried <b>it</b> home proudly. <b>This</b> made Jay laugh."], hl: { 1: HL } })'), "stack": True, "artWidth": 1050,
     "do": {"how": "shout", "ask": "Who is she? What is it? What does this point back to?", "a": "She is Bonnie, it is the ball, this is Bonnie carrying it home. Pointing back words save repeating."}}]},
  "make": {"title": "Link word card", "intro": "Everyone picks a link word, its job, and a sentence that uses it.",
    "fields": [{"id": "word", "label": "My link word", "ph": "because", "opts": ["and", "but", "because", "so", "however", "although"]},
               {"id": "job", "label": "Its job", "ph": "Gives a reason", "opts": ["Adds", "Changes direction", "Gives a reason", "Shows a result"]},
               {"id": "eg", "label": "My sentence starts", "ph": "I stayed in because", "opts": ["I stayed in because...", "I like it, but...", "It rained, so...", "However, ..."]}]},
  "realworld": {"title": "Where you'd use this", "text": "Explaining why you were late, making a complaint or arguing your case: link words make your reasons clear.", "art": J('S("0 0 560 420", \'<rect width="560" height="420" fill="#f2e4f6"/>\' + I("phone", 280, 330, 2.6))'), "do": {"how": "think", "ask": "Finish: I like Fridays because...", "a": "Any reason!"}},
  "exit": [{"q": "\"I was cold ___ I put a coat on.\"", "opts": ["so", "but", "however"], "a": 0, "why": "A result."}, {"q": "\"She\" and \"it\" are words that...", "opts": ["Point back", "Add ideas", "End sentences"], "a": 0, "why": "They point back to something earlier."}],
  "driving": {"angle": "If we could time travel, should we? Answer with because, but or however.", "opts": ["Yes, because...", "No, because...", "Yes, however..."], "say": "Push for the link word."},
 },
 {
  "id": "en-cohesion-3", "step": 3, "title": "What is it about?",
  "cover": {"line": "Every paragraph has a focus. Headings, topic sentences and scene changes are the bones that hold a text up.", "art": J("skeleton(false)")},
  "words": [{"w": "Focus", "d": "the one thing a paragraph is about"}, {"w": "Topic sentence", "d": "the sentence that says what the paragraph is about"}, {"w": "Structure", "d": "how a whole text is put together"}],
  "warm": {"wordle": {"word": "FOCUS", "hint": "What a camera does to make things sharp.", "say": "Five letters."},
           "wyr": {"a": "Read only the first sentence of every paragraph", "b": "Read only the last sentence", "twist": "First sentences usually win: writers often put the topic sentence first. Skim readers do exactly this.", "say": "Hands up."}},
  "opener": [{"take": "You have to read every word to know what a text is about.", "flip": "Headings and topic sentences give you the skeleton in seconds. Good readers skim the bones first, then read the bits they need."}],
  "objective": {"formal": "identify the focus of a paragraph and explain how a text's structure helps the reader.", "mission": "Find each paragraph's focus, and see how the bones of a text guide the reader.", "success": ["Say what a paragraph focuses on", "Find a topic sentence", "Explain how structure helps"], "say": "Three levels on the working slides."},
  "hook": {"title": "The skeleton.", "slides": [
    {"title": "The bones of a text", "art": J("skeleton(true)"), "stack": True, "artWidth": 900,
     "do": {"how": "shout", "ask": "Before each click: what does this part do for the reader?", "a": "The heading says what the whole text is about. Each topic sentence says what its paragraph is about."}}],
    "check": {"q": "A topic sentence usually comes...", "opts": ["At the start of a paragraph", "At the very end of the text", "In the title"], "a": 0, "why": "Usually first."}},
  "explore": {"title": "Find the focus.", "slides": [
    {"type": "tiers", "title": "What is it about?", "q": "\"Foxes live in towns as well as the countryside. They eat from bins, gardens and parks. Some even sleep under sheds.\"", "tiers": [
      {"q": "What is this paragraph about, in a few words?", "a": "Foxes living in towns."},
      {"q": "Which sentence is the topic sentence?", "a": "The first: \"Foxes live in towns as well as the countryside.\""},
      {"q": "Write a heading for this paragraph that would help a skim reader.", "a": "Something like: \"City foxes\" or \"Foxes next door\"."}]},
    {"type": "tiers", "title": "Why does the writer do it?", "tiers": [
      {"q": "Why do leaflets use headings?", "a": "So you can find the bit you need fast."},
      {"q": "A story starts a new paragraph when a new person arrives. How does that help the reader?", "a": "It signals a change, so the reader knows to pay attention to the new person."},
      {"q": "A writer ends a scary story with a one sentence paragraph: 'The door was open.' What is the effect?", "a": "It stands out on its own, so it feels sudden and makes the reader stop and worry."}]},
    {"type": "hot", "take": "Headings are only for non fiction.", "flip": "Chapter titles are headings too. Some novels use them to tease what is coming."}],
    "check": {"q": "A one sentence paragraph is often used for...", "opts": ["Impact", "Mistakes", "Lists"], "a": 0, "why": "It stands out."}},
  "explain": {"title": "Skim like a pro.", "slides": [
    {"title": "Skim first, then read", "pts": ["Read the heading", "Read each first sentence", "Pick the bit you need, and read it properly"], "build": True, "ptsFrom": 1,
     "art": J('S("0 0 600 460", \'<rect width="600" height="460" rx="30" fill="#f2e4f6"/>\' + A.bonnie(300, 330, 1.6, "happy"))'),
     "do": {"how": "think", "ask": "When would skimming save you time this week?", "a": "Menus, timetables, long messages, instructions."}}]},
  "make": {"title": "Text skeleton", "intro": "Everyone plans the bones of a leaflet about Base 5: a heading and what two paragraphs focus on.",
    "fields": [{"id": "head", "label": "Heading", "ph": "Welcome to Base 5", "opts": ["Welcome to Base 5", "A day in Base 5", "Why Base 5 is different", "Meet Bonnie"]},
               {"id": "p1", "label": "Paragraph 1 focus", "ph": "Our timetable", "opts": ["Our timetable", "Who is here", "Brain games", "Our HQs"]},
               {"id": "p2", "label": "Paragraph 2 focus", "ph": "Trips", "opts": ["Trips", "Projects", "Lunch", "Bonnie and Bambi"]}]},
  "realworld": {"title": "Where you'd use this", "text": "Leaflets, websites, letters and reports all use headings and topic sentences. In an exam, skimming the bones first saves minutes.", "art": J('S("0 0 560 420", \'<rect width="560" height="420" fill="#f2e4f6"/>\' + I("book", 280, 330, 2.6))'), "do": {"how": "think", "ask": "Which website do you skim the most?", "a": "Anything counts."}},
  "exit": [{"q": "The focus of a paragraph is...", "opts": ["The one thing it is about", "Its longest word", "Its first letter"], "a": 0, "why": "One thing."}, {"q": "Headings help readers...", "opts": ["Find what they need fast", "Spell", "Count words"], "a": 0, "why": "Skim and find."}],
  "driving": {"angle": "If we could time travel, what would the headings be in a leaflet called 'Visiting 3026'?", "opts": ["Food", "Travel", "Safety", "Something else"], "say": "Push for the focus of each."},
 },
]
