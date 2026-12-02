# Writing a travelogue (eng-organise), steps 1 to 3. ASCII only.
SUBJECT = "English"
SERIES = "Writing a travelogue"
LEVELS = ["Day trip", "Road trip", "Round the world"]

HELPERS = r'''
/* four formats as four pieces of paper */
function formats(build){
  var g = '<rect width="1300" height="460" fill="#f2e4f6"/>', f = [["Letter", "Dear Gran,", TEAL], ["Diary", "Monday 7th", ORANGE], ["Instructions", "1. 2. 3.", GREEN], ["Travelogue", "Day 1: the coast", PURPLE]];
  f.forEach(function(x, i){ var cx = 170 + i * 320;
    g += '<g' + (build ? ' data-s="' + (i + 1) + '"' : "") + ' transform="rotate(' + ((i % 2) * 4 - 2) + ' ' + cx + ' 230)"><rect x="' + (cx - 130) + '" y="40" width="260" height="340" rx="14" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="4"/><rect x="' + (cx - 130) + '" y="40" width="260" height="60" rx="14" fill="' + x[2] + '"/>' + T(cx, 82, x[0], 28, { a: "middle", f: 1, c: CREAM }) + T(cx - 100, 150, x[1], 24, { b: 1 });
    for(var l = 0; l < 5; l++) g += '<rect x="' + (cx - 100) + '" y="' + (180 + l * 34) + '" width="' + (200 - (l % 2) * 40) + '" height="14" rx="5" fill="#c9c1b3"/>';
    g += '</g>'; });
  return S("0 0 1300 460", g);
}
/* a journey with stops, one paragraph per stop */
function journey(build){
  var g = '<rect width="1300" height="420" fill="#f2e4f6"/><path class="dash" d="M80 300Q330 120 600 260T1220 160" stroke="' + PINK + '" stroke-width="10" fill="none"/>';
  [[80, 300, "Leaving home"], [420, 190, "The train"], [760, 270, "The beach"], [1220, 160, "Home again"]].forEach(function(s, i){
    g += '<g' + (build ? ' data-s="' + (i + 1) + '"' : "") + '><circle cx="' + s[0] + '" cy="' + s[1] + '" r="30" fill="' + YELLOW + '" stroke="' + INK + '" stroke-width="4"/>' + T(s[0], s[1] + 11, String(i + 1), 30, { a: "middle", f: 1 }) + A.card(Math.min(1130, Math.max(170, s[0])), s[1] + 80, 260, 54, s[2], 26, CREAM, (i % 2) * 4 - 2) + '</g>'; });
  return S("0 0 1300 420", g);
}
'''

LESSONS = [
 {
  "id": "en-organise-1", "step": 1, "title": "Pick the format",
  "cover": {"line": "Letter, diary, instructions or travelogue? Every writing job has a shape that fits it.", "art": J("formats(false)")},
  "words": [{"w": "Format", "d": "the shape a piece of writing takes"}, {"w": "Audience", "d": "who it is for"}, {"w": "Purpose", "d": "what it is for"}],
  "warm": {"wordle": {"word": "LETTER", "hint": "Dear somebody, yours sincerely.", "say": "Six letters (ha)."},
           "wyr": {"a": "Write a postcard from the Moon", "b": "Write a diary from the bottom of the sea", "twist": "Either way, the format would be the same as on Earth: a postcard is short and chatty, a diary has dates and feelings.", "say": "Hands up."}},
  "opener": [{"take": "As long as the words are good, the format does not matter.", "flip": "Instructions written like a diary would be useless: 'Today I felt like adding the flour.' The format tells the reader how to use the words."}],
  "objective": {"formal": "choose a format to suit the audience and purpose of a piece of writing.", "mission": "Match each writing job to the format that fits, then pick the shape for our travelogue.", "success": ["Name four formats", "Match a format to a job", "Plan a travelogue's shape"], "say": "Three levels on the working slides."},
  "hook": {"title": "Four shapes.", "slides": [
    {"title": "Spot the format", "art": J("formats(true)"), "stack": True, "artWidth": 1200,
     "do": {"how": "shout", "ask": "Before each click: what gives each format away?", "a": "Dear... for a letter, a date for a diary, numbers for instructions, places and days for a travelogue."}}],
    "check": {"q": "Numbered steps are a sign of...", "opts": ["Instructions", "A diary", "A letter"], "a": 0, "why": "Steps in order."}},
  "explore": {"title": "The right shape for the job.", "slides": [
    {"type": "tiers", "title": "Which format?", "tiers": [
      {"q": "You want to tell Gran about your holiday. Letter or instructions?", "a": "A letter (or postcard)."},
      {"q": "You want to show someone how to make toast. Which format, and why?", "a": "Instructions: numbered steps in order are easiest to follow."},
      {"q": "You want strangers online to know what a city is like to visit, day by day. Which format, and name two features it needs.", "a": "A travelogue (or travel blog): place headings or days, and descriptions of what you saw and did."}]},
    {"type": "tiers", "title": "Audience and purpose", "tiers": [
      {"q": "Who is the audience for a birthday card to your best mate?", "a": "Your best mate."},
      {"q": "A complaint to a bus company: who is it for, and what is it for?", "a": "The bus company; to get them to fix a problem (or give a refund)."},
      {"q": "How would a travelogue for your mates sound different from one for a tourist website?", "a": "Mates: chatty, jokes, slang. Website: clearer, more facts, still friendly but tidier."}]},
    {"type": "hot", "take": "A text message is not real writing.", "flip": "It has a format too: short, informal, sometimes emojis. Knowing when to use it, and when a proper email is needed, is the skill."}],
    "check": {"q": "Purpose means...", "opts": ["What the writing is for", "Who it is for", "How long it is"], "a": 0, "why": "What it is for."}},
  "explain": {"title": "Our travelogue.", "slides": [
    {"title": "Pick the look", "pts": ["Diary: one entry per day", "Blog: headings and pictures", "Story: sections with a beginning, middle and end"], "build": True, "ptsFrom": 1,
     "art": J('S("0 0 600 460", \'<rect width="600" height="460" rx="30" fill="#f2e4f6"/>\' + I("map", 300, 360, 2.6))'),
     "do": {"how": "think", "ask": "Which look would suit you?", "a": "Any of them: the format just has to fit the journey."}}]},
  "make": {"title": "My travelogue plan", "intro": "Everyone picks a journey to write about, the format, and who it is for.",
    "fields": [{"id": "trip", "label": "My journey", "ph": "A trip to the seaside", "opts": ["A school trip", "A day at the seaside", "A journey back in time", "A trip I would love to take", "The walk to school"]},
               {"id": "format", "label": "Format", "ph": "Blog", "opts": ["Diary", "Blog", "Story", "Postcards"]},
               {"id": "aud", "label": "Who it is for", "ph": "My mates", "opts": ["My mates", "My family", "Strangers online", "Future me"]}]},
  "realworld": {"title": "Where you'd use this", "text": "Emails to college, a CV, a complaint, a review: picking the right format is half the job.", "art": J('S("0 0 560 420", \'<rect width="560" height="420" fill="#f2e4f6"/>\' + I("phone", 280, 330, 2.6))'), "do": {"how": "think", "ask": "Which format would you use to ask for a refund?", "a": "An email or letter: polite, clear, with the details."}},
  "exit": [{"q": "Dear... and Yours sincerely belong in a...", "opts": ["Letter", "Diary", "Recipe"], "a": 0, "why": "A letter."}, {"q": "Audience means...", "opts": ["Who it is for", "What it is for", "How it looks"], "a": 0, "why": "Who."}],
  "driving": {"angle": "If we could time travel, which format would you use to tell people in 1900 about today?", "opts": ["Letter", "Diary", "Instructions", "Travelogue"], "say": "Who is the audience, and what is the purpose?"},
 },
 {
  "id": "en-organise-2", "step": 2, "title": "One stop, one paragraph",
  "cover": {"line": "A travelogue is a journey on paper. Every new stop gets a new paragraph, with a signpost to show the way.", "art": J("journey(false)")},
  "words": [{"w": "Signpost", "d": "a heading or phrase that shows where you are in a text"}, {"w": "Stage", "d": "one part of the journey"}, {"w": "Order", "d": "the sequence things happened in"}],
  "warm": {"wordle": {"word": "JOURNEY", "hint": "Getting from A to B, the long way.", "say": "Seven letters."},
           "wyr": {"a": "A road trip with no map", "b": "A road trip with no snacks", "twist": "Writers say a text with no signposts is like a road trip with no map: you get lost.", "say": "Hands up."}},
  "opener": [{"take": "In a travelogue, you can write the stops in any order.", "flip": "Readers follow the journey with you. Jump from the beach to leaving home and back again and they get lost. Time order is your map."}],
  "objective": {"formal": "organise a travelogue into paragraphs for each stage, with headings and signpost phrases.", "mission": "Plan a journey on paper: one paragraph per stop, with signposts so the reader never gets lost.", "success": ["One paragraph per stage", "Use headings or signpost phrases", "Keep it in time order"], "say": "Three levels on the working slides."},
  "hook": {"title": "The journey.", "slides": [
    {"title": "Four stops, four paragraphs", "art": J("journey(true)"), "stack": True, "artWidth": 1200,
     "do": {"how": "shout", "ask": "Before each click: what would that paragraph be about?", "a": "Leaving home, the train, the beach, home again. New stop, new paragraph."}}],
    "check": {"q": "In a travelogue, a new paragraph starts when...", "opts": ["The journey moves on", "You get bored", "Every line"], "a": 0, "why": "New stop, new paragraph."}},
  "explore": {"title": "Signposts.", "slides": [
    {"type": "sort", "title": "Signpost phrases", "q": "Which ones show where you are in the journey?", "bins": ["Signpost", "Not a signpost"],
     "cards": [{"t": "First of all,", "b": 0}, {"t": "When we reached the beach,", "b": 0}, {"t": "Later that afternoon,", "b": 0}, {"t": "Finally,", "b": 0}, {"t": "The sea was blue.", "b": 1}, {"t": "I like chips.", "b": 1}],
     "why": "Signposts tell the reader where and when they are. Descriptions fill in the paragraph."},
    {"type": "tiers", "title": "Put it in order", "tiers": [
      {"q": "Order these: We got home. We packed the car. We arrived at the zoo.", "a": "We packed the car. We arrived at the zoo. We got home."},
      {"q": "Give a signpost phrase to start the paragraph about lunch.", "a": "For example: 'At lunchtime,' or 'After a long morning,'"},
      {"q": "Write a heading AND a signpost opener for the last paragraph of a trip to London.", "a": "Heading: 'Heading home'. Opener: 'As the train pulled out of London,'"}]},
    {"type": "hot", "take": "Headings make writing look childish.", "flip": "Travel websites, magazines and blogs all use them. Headings help readers jump to the bit they want, like 'Where to eat'."}],
    "check": {"q": "\"Later that afternoon,\" is a...", "opts": ["Signpost", "Heading", "Full stop"], "a": 0, "why": "It shows when."}},
  "explain": {"title": "Build a paragraph.", "slides": [
    {"title": "Inside one stop", "pts": ["Signpost: where or when", "What you saw, heard and did", "How it felt"], "build": True, "ptsFrom": 1,
     "art": J('E.page(1100, 420, { paras: ["<b>When we reached the beach,</b> the wind nearly stole Jay\'s hat.", "Seagulls screamed above us and the sand was freezing.", "It was the best kind of cold."], hl: { 0: HL } })'),
     "do": {"how": "think", "ask": "Spot the signpost, the details and the feeling.", "a": "Signpost: 'When we reached the beach'. Details: wind, seagulls, sand. Feeling: the best kind of cold."}}]},
  "make": {"title": "Journey plan", "intro": "Everyone plans their travelogue: three stops, in order.",
    "fields": [{"id": "s1", "label": "Stop 1", "ph": "Leaving home", "opts": ["Leaving home", "The bus stop", "The time machine", "The airport"]},
               {"id": "s2", "label": "Stop 2", "ph": "The beach", "opts": ["The beach", "A castle", "The city", "1066", "A theme park"]},
               {"id": "s3", "label": "Stop 3", "ph": "Home again", "opts": ["Home again", "The best bit", "Lunch", "Back to the present"]}]},
  "realworld": {"title": "Where you'd use this", "text": "Travel blogs, YouTube vlogs and holiday reviews all follow the journey stop by stop. So do incident reports and accident forms at work.", "art": J('S("0 0 560 420", \'<rect width="560" height="420" fill="#f2e4f6"/>\' + I("map", 280, 330, 2.6))'), "do": {"how": "think", "ask": "Which vlogger tells a journey well?", "a": "Any answer."}},
  "exit": [{"q": "Travelogue paragraphs usually go in...", "opts": ["Time order", "Alphabetical order", "Any order"], "a": 0, "why": "Time order."}, {"q": "\"Finally,\" signals...", "opts": ["The last stage", "The first stage", "A list"], "a": 0, "why": "The end."}],
  "driving": {"angle": "If we could time travel, what would the four stops of your travelogue be?", "opts": ["Dinosaurs first", "Romans first", "Future first", "Something else"], "say": "Push for time order... in a time machine."},
 },
 {
  "id": "en-organise-3", "step": 3, "title": "My travelogue",
  "cover": {"line": "Glue words keep a journey flowing, so a reader can follow it from start to finish.", "art": J("journey(false)")},
  "words": [{"w": "Glue words", "d": "words that link one part to the next: then, meanwhile, after that"}, {"w": "First person", "d": "writing as I and we"}, {"w": "Flow", "d": "how smoothly a text reads"}],
  "warm": {"wordle": {"word": "AFTER", "hint": "The opposite of before.", "say": "Five letters."},
           "wyr": {"a": "Read a travelogue by a pirate", "b": "Read a travelogue by Bonnie", "twist": "Both would be written in the first person: I and we. That is what makes a travelogue feel like you were there.", "say": "Hands up."}},
  "opener": [{"take": "'And then... and then... and then...' is fine as long as it is in order.", "flip": "In order, yes, but readers switch off. Swapping in meanwhile, soon, after that and eventually makes the same journey flow."}],
  "objective": {"formal": "write a travelogue in the first person, in time order, linked with glue words.", "mission": "Write the opening of a travelogue together, then plan your own with glue words that keep it flowing.", "success": ["Write in the first person", "Keep it in time order", "Use a range of glue words"], "say": "Three levels on the working slides."},
  "hook": {"title": "Glue words.", "slides": [
    {"type": "sort", "title": "When does it happen?", "q": "Sort the glue words.", "bins": ["Start", "Middle", "End"],
     "cards": [{"t": "To begin with,", "b": 0}, {"t": "First,", "b": 0}, {"t": "Meanwhile,", "b": 1}, {"t": "After that,", "b": 1}, {"t": "Soon,", "b": 1}, {"t": "Eventually,", "b": 2}, {"t": "Finally,", "b": 2}],
     "why": "Glue words do more than 'then': they show where in the journey you are."}],
    "check": {"q": "A travelogue is usually written as...", "opts": ["I and we", "He and she", "You"], "a": 0, "why": "First person."}},
  "explore": {"title": "Make it flow.", "slides": [
    {"type": "tiers", "title": "Fix the flow", "tiers": [
      {"q": "\"We got on the bus. And then we got off. And then we saw the castle.\" Swap one 'and then' for a better glue word.", "a": "For example: 'After that, we saw the castle.'"},
      {"q": "Rewrite in the first person: \"Jay walked to the cliff and looked at the sea.\"", "a": "\"I walked to the cliff and looked at the sea.\""},
      {"q": "Two things happen at once: Jay buys chips; Bonnie steals a sandwich. Join them with a glue word that shows they are at the same time.", "a": "\"While Jay bought chips, Bonnie stole a sandwich.\" (or Meanwhile,)"}]},
    {"type": "tiers", "title": "Write the opening line", "tiers": [
      {"q": "Finish: \"To begin with, we...\"", "a": "Any good start: 'To begin with, we packed our bags and set off.'"},
      {"q": "Write an opening line with a signpost and a feeling.", "a": "'As the train pulled away, I could not stop grinning.'"},
      {"q": "Write an opening line that drops the reader straight into the action.", "a": "'The time machine coughed, shook, and spat us out in 1066.'"}]},
    {"type": "hot", "take": "A good travelogue needs to be long.", "flip": "The best travel writing picks the moments worth telling. Three good stops beat ten dull ones."}],
    "check": {"q": "\"Meanwhile\" means...", "opts": ["At the same time", "At the end", "Before"], "a": 0, "why": "Same time."}},
  "explain": {"title": "Write it together.", "slides": [
    {"title": "Our travelogue: 1066", "art": J('E.page(1100, 440, { title: "Day 1: 1066", paras: ["<b>To begin with,</b> the time machine landed in a muddy field.", "<b>Soon</b> we heard horses...", "..."], hl: { 0: HL } })'),
     "do": {"how": "shout", "ask": "Build the next two sentences together. Start each with a glue word.", "a": "Anything that flows: 'Meanwhile, Bonnie had found a Norman sandwich. Eventually...'"}}]},
  "make": {"title": "My travelogue card", "intro": "Everyone picks a journey, a glue word for each part, and a feeling for the end.",
    "fields": [{"id": "trip", "label": "My journey", "ph": "1066", "opts": ["1066", "The seaside", "A big city", "Space", "The walk to school"]},
               {"id": "glue", "label": "My glue words", "ph": "First, meanwhile, finally", "opts": ["First, after that, finally", "To begin with, soon, eventually", "Meanwhile, later, at last"]},
               {"id": "feel", "label": "How it ends", "ph": "Tired but happy", "opts": ["Tired but happy", "Glad to be home", "Wanting to go back", "Never again"]}]},
  "realworld": {"title": "Where you'd use this", "text": "Holiday reviews, college personal statements and stories of what happened: writing that flows gets read.", "art": J('S("0 0 560 420", \'<rect width="560" height="420" fill="#f2e4f6"/>\' + I("book", 280, 330, 2.6))'), "do": {"how": "think", "ask": "What is a journey you could write about tonight?", "a": "Even the walk home counts."}},
  "exit": [{"q": "Which is a glue word?", "opts": ["Eventually", "Sandwich", "Blue"], "a": 0, "why": "Eventually."}, {"q": "\"I\" and \"we\" are...", "opts": ["First person", "Third person", "Glue words"], "a": 0, "why": "First person."}],
  "driving": {"angle": "If we could time travel, should travelogues from the past be rewritten by people who really went?", "opts": ["Yes", "No", "It depends"], "say": "Whose story is it?"},
 },
]
