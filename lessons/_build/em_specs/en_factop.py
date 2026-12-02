# Fact or opinion? (eng-factop), steps 1 to 3. ASCII only.
SUBJECT = "English"
SERIES = "Fact or opinion?"
LEVELS = ["Rookie", "Detective", "Inspector"]

HELPERS = r'''
/* two bins: things you can check, things someone thinks */
function bins(items, build){
  var g = '<rect width="1300" height="560" fill="#f2e4f6"/>';
  g += '<rect x="60" y="60" width="540" height="440" rx="26" fill="#e0f3ea" stroke="' + INK + '" stroke-width="4"/>' + T(330, 120, "FACT: you can check it", 30, { a: "middle", f: 1, c: GREEN });
  g += '<rect x="700" y="60" width="540" height="440" rx="26" fill="#fbe3ea" stroke="' + INK + '" stroke-width="4"/>' + T(970, 120, "OPINION: someone thinks", 30, { a: "middle", f: 1, c: PINK });
  items.forEach(function(it, i){ var side = it[1], k = items.slice(0, i).filter(function(x){ return x[1] === side; }).length;
    g += '<g' + (build ? ' data-s="' + (i + 1) + '"' : "") + '>' + E.note(side ? 740 : 100, 160 + k * 110, 460, 90, it[0], side ? HL3 : HL2, (i % 2) * 2 - 1) + '</g>'; });
  return S("0 0 1300 560", g);
}
/* four ways to check a fact */
function checks(){
  var g = '<rect width="1300" height="380" fill="#f2e4f6"/>', w = [["Count it", "star"], ["Measure it", "map"], ["Look it up", "book"], ["See it", "globe"]];
  w.forEach(function(x, i){ var cx = 170 + i * 320; g += '<rect x="' + (cx - 140) + '" y="30" width="280" height="300" rx="24" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="4"/>' + I(x[1], cx, 200, 1.4) + T(cx, 290, x[0], 32, { a: "middle", f: 1 }); });
  return S("0 0 1300 380", g);
}
'''

LESSONS = [
 {
  "id": "en-factop-1", "step": 1, "title": "Can you check it?",
  "cover": {"line": "A fact is something you could check. An opinion is what someone thinks. Spot the difference.", "art": J('bins([["Bonnie is a poodle", 0], ["Bonnie is the best dog", 1]], false)')},
  "words": [{"w": "Fact", "d": "something you can check is true"}, {"w": "Opinion", "d": "what someone thinks or feels"}, {"w": "Check", "d": "count it, measure it, look it up, see it"}],
  "warm": {"wordle": {"word": "TRUTH", "hint": "The opposite of a lie.", "say": "Five letters."},
           "wyr": {"a": "Only ever hear facts", "b": "Only ever hear opinions", "twist": "Facts with no opinions would be very boring: no reviews, no arguments about films. Opinions with no facts would be chaos.", "say": "Hands up for a side."}},
  "opener": [{"take": "If lots of people say it, it is a fact.", "flip": "Millions of people say pineapple on pizza is wrong. It is still an opinion. A fact is about whether you can check it, not how many people agree."}],
  "objective": {"formal": "tell facts from opinions and say how a fact could be checked.", "mission": "Sort facts from opinions, and say exactly how you would check each fact.", "success": ["Spot a fact", "Spot an opinion", "Say how to check a fact"], "say": "Three levels on the working slides."},
  "hook": {"title": "Check it or think it?", "slides": [
    {"title": "Sort the Bonnie files", "art": J('bins([["Bonnie is a toy poodle", 0], ["Bonnie is the cutest dog ever", 1], ["Bonnie has no tail", 0], ["Bonnie is a bit annoying", 1]], true)'), "stack": True, "artWidth": 1200,
     "do": {"how": "shout", "ask": "Before each click: fact or opinion?", "a": "Poodle and no tail can be checked. Cutest and annoying are what someone thinks."}},
    {"title": "Four ways to check", "art": J('checks()'), "stack": True, "artWidth": 1200,
     "do": {"how": "shout", "ask": "Bonnie weighs 3 kg. How would you check it?", "a": "Measure it: pop her on the scales. Good luck keeping her still."}}],
    "check": {"q": "\"The bus costs 2 pounds\" is...", "opts": ["A fact: you can check it", "An opinion", "Neither"], "a": 0, "why": "Look it up or ask the driver."}},
  "explore": {"title": "Sort and say why.", "slides": [
    {"type": "tiers", "title": "Fact or opinion?", "tiers": [
      {"q": "A: Football is the best sport. B: A football match lasts 90 minutes. Which is the fact?", "a": "B. You can time it."},
      {"q": "\"Pizza was invented in Italy and it is the tastiest food.\" Which part is fact and which is opinion?", "a": "Invented in Italy: fact. Tastiest food: opinion."},
      {"q": "\"Most people say the new film is boring.\" Fact or opinion? Careful.", "a": "It is a fact that people said it (you could survey them), but 'boring' is their opinion."}]},
    {"type": "tiers", "title": "How would you check it?", "tiers": [
      {"q": "Base 5 has six students. How would you check?", "a": "Count them."},
      {"q": "The board is 2 metres wide. How would you check?", "a": "Measure it with a tape."},
      {"q": "The first bus ran in Britain in 1824. How would you check, and which source would you trust?", "a": "Look it up: a museum or history site is more trustworthy than a random post."}]},
    {"type": "hot", "take": "Opinions are worse than facts.", "flip": "Not at all. Reviews, advice and recommendations are opinions, and they are really useful. The trick is knowing which one you are reading."}],
    "check": {"q": "\"Jay is the funniest teacher\" is...", "opts": ["An opinion", "A fact", "A lie"], "a": 0, "why": "An opinion. Possibly a correct one."}},
  "explain": {"title": "The checking question.", "slides": [
    {"title": "One question sorts it", "pts": ["Could I check this?", "Yes: it is a fact (true or false)", "No: it is an opinion"], "build": True, "ptsFrom": 1,
     "art": J('S("0 0 600 460", \'<rect width="600" height="460" rx="30" fill="#f2e4f6"/>\' + A.jay(300, 340, 1.8, "happy"))'),
     "do": {"how": "think", "ask": "\"Chips are 3 pounds.\" Could you check it?", "a": "Yes, so it is a fact: true or false, you can find out."}}]},
  "make": {"title": "Fact and opinion card", "intro": "Everyone writes one fact and one opinion about Base 5, and how to check the fact.",
    "fields": [{"id": "fact", "label": "A fact", "ph": "We have six students", "opts": ["Base 5 has six students", "We start at 9:30", "Jay has two dogs", "Lunch is at 12"]},
               {"id": "op", "label": "An opinion", "ph": "Brain games are the best bit", "opts": ["Brain games are the best bit", "Fridays are the best day", "Bonnie is the boss", "Lunch is too short"]},
               {"id": "check", "label": "How to check the fact", "ph": "Count", "opts": ["Count it", "Measure it", "Look it up", "See it"]}]},
  "realworld": {"title": "Where you'd use this", "text": "Adverts, reviews, the news and online posts mix facts and opinions all the time. Knowing which is which means nobody can fool you.", "art": J('S("0 0 560 420", \'<rect width="560" height="420" fill="#f2e4f6"/>\' + I("phone", 280, 330, 2.6))'),
    "do": {"how": "think", "ask": "An advert says 'the best trainers ever made'. Fact or opinion?", "a": "Opinion, dressed up to sound like a fact."}},
  "exit": [{"q": "A fact is something you can...", "opts": ["Check", "Feel", "Like"], "a": 0, "why": "Check."}, {"q": "\"The film is 2 hours long and amazing.\" Which part is opinion?", "opts": ["Amazing", "2 hours long", "Film"], "a": 0, "why": "Amazing."}],
  "driving": {"angle": "If we could time travel, we could check every 'fact' in old history books. Should we?", "opts": ["Yes, check them", "No, leave history alone", "It depends"], "say": "Some 'facts' might turn out to be opinions."},
 },
 {
  "id": "en-factop-2", "step": 2, "title": "Says who?",
  "cover": {"line": "Clue words give an opinion away, and a source tells you who said it. Then ask: whose side are they on?", "art": J('S("0 0 1200 520", \'<rect width="1200" height="520" fill="#f2e4f6"/>\' + E.note(80, 80, 480, 200, "<b>I think</b> the new park is <b>brilliant</b>.", HL3, -3) + E.note(640, 120, 480, 200, "The park cost <b>2 million pounds</b>, says the council.", HL2, 2) + A.jay(600, 500, 1.2, "happy"))')},
  "words": [{"w": "Clue word", "d": "a word that gives an opinion away: best, should, I think"}, {"w": "Source", "d": "who said it, or where it came from"}, {"w": "Side", "d": "what the writer wants you to think"}],
  "warm": {"wordle": {"word": "SOURCE", "hint": "Where a fact came from.", "say": "Six letters."},
           "wyr": {"a": "Trust everything a mate tells you", "b": "Trust everything a website tells you", "twist": "Neither, really. The best move is: who said it, and how do they know?", "say": "Hands up for a side."}},
  "opener": [{"take": "If it is on a website, it is a fact.", "flip": "Anyone can make a website. The source matters: a hospital website about health beats a random blog."}],
  "objective": {"formal": "use clue words and sources to tell facts from opinions, and say whose side a writer is on.", "mission": "Spot the clue words that give opinions away, then ask: says who?", "success": ["Spot opinion clue words", "Name the source", "Say whose side they are on"], "say": "Three levels on the working slides."},
  "hook": {"title": "Clue words.", "slides": [
    {"type": "sort", "title": "Clue word or not?", "q": "Which words give an opinion away?", "bins": ["Opinion clue word", "Not a clue word"],
     "cards": [{"t": "best", "b": 0}, {"t": "should", "b": 0}, {"t": "I think", "b": 0}, {"t": "terrible", "b": 0}, {"t": "2019", "b": 1}, {"t": "metres", "b": 1}, {"t": "Tuesday", "b": 1}],
     "why": "Best, should, I think and terrible tell you someone is giving their view. Dates and measurements can be checked.", "say": "Quick one."}],
    "check": {"q": "Which sentence is an opinion?", "opts": ["Everyone should try skateboarding", "The skate park opens at 9am", "It has three ramps"], "a": 0, "why": "'Should' gives it away."}},
  "explore": {"title": "Says who, and whose side?", "slides": [
    {"type": "tiers", "title": "Says who?", "tiers": [
      {"q": "\"Doctors say we should drink water every day.\" Who said it?", "a": "Doctors."},
      {"q": "\"A study by a sweet company found sweets make you happier.\" Why might you doubt it?", "a": "The sweet company wants you to buy sweets. Check a source with nothing to sell."},
      {"q": "Two sources: a council report says the park cost 2 million; a resident says it was a waste of money. Which is fact, which is opinion, and is either biased?", "a": "The cost is a checkable fact. 'Waste of money' is opinion. The resident may be biased; the council might want it to sound good too."}]},
    {"type": "tiers", "title": "Whose side?", "q": "\"The new phone ban is unfair. Students need phones to stay safe, and teachers are just being controlling.\"", "tiers": [
      {"q": "Is the writer for the phone ban or against it?", "a": "Against it."},
      {"q": "Find one opinion clue word.", "a": "Unfair (or controlling, or need)."},
      {"q": "What would the other side say? Give one point.", "a": "Phones distract from learning (or cause online arguments in school)."}]},
    {"type": "hot", "take": "A writer who uses facts must be fair.", "flip": "Writers pick the facts that suit their side and leave out the rest. Real facts can still tell half a story."}],
    "check": {"q": "\"Says who?\" means...", "opts": ["Where did this come from?", "Speak louder", "Who is speaking next?"], "a": 0, "why": "The source."}},
  "explain": {"title": "Three questions.", "slides": [
    {"title": "Before you believe it", "pts": ["Fact or opinion?", "Says who?", "Whose side are they on?"], "build": True, "ptsFrom": 1,
     "art": J('S("0 0 600 460", \'<rect width="600" height="460" rx="30" fill="#f2e4f6"/>\' + A.bonnie(300, 330, 1.6, "happy"))'),
     "do": {"how": "pair", "ask": "Use all three on: 'Bonnie says walks are the best part of any day.'", "a": "Opinion (best). Says Bonnie. Bonnie's side: pro walks, obviously."}}]},
  "make": {"title": "Source check card", "intro": "Everyone picks a claim, says who said it, and whose side they are on.",
    "fields": [{"id": "claim", "label": "The claim", "ph": "Sweets make you happy", "opts": ["Sweets make you happy", "The park was a waste of money", "Phones should be banned", "Water is good for you"]},
               {"id": "who", "label": "Says who?", "ph": "A sweet company", "opts": ["A sweet company", "A resident", "Teachers", "Doctors"]},
               {"id": "side", "label": "Trust it?", "ph": "Not really", "opts": ["Yes, no reason to lie", "Not really, they want something", "Check it somewhere else"]}]},
  "realworld": {"title": "Where you'd use this", "text": "News, adverts, influencers and reviews. 'Says who?' is the question that stops you being sold something.", "art": J('S("0 0 560 420", \'<rect width="560" height="420" fill="#f2e4f6"/>\' + I("phone", 280, 330, 2.6))'),
    "do": {"how": "think", "ask": "An influencer says a drink is amazing. What do you ask?", "a": "Are they being paid? Says who?"}},
  "exit": [{"q": "Which is an opinion clue word?", "opts": ["Should", "Metres", "1990"], "a": 0, "why": "Should."}, {"q": "A sweet company says sweets are healthy. The problem is...", "opts": ["They want you to buy sweets", "It is a fact", "Nothing"], "a": 0, "why": "They have a side."}],
  "driving": {"angle": "If we could time travel, should we bring back a 'source' from the past, like a Roman, to settle arguments about history?", "opts": ["Yes", "No, they would be biased too", "It depends"], "say": "Even eye witnesses have a side."},
 },
 {
  "id": "en-factop-3", "step": 3, "title": "Argument tricks",
  "cover": {"line": "Writers mix facts and opinions to win you over. Learn the tricks, spot them, and say how they work.", "art": J('S("0 0 1200 520", \'<rect width="1200" height="520" fill="#f2e4f6"/>\' + E.note(80, 70, 500, 180, "<b>9 out of 10</b> people agree!", HL, -3) + E.note(620, 70, 500, 180, "Surely <b>nobody</b> wants this?", HL3, 2) + E.note(340, 290, 520, 180, "Act <b>now</b> before it is too late!", HL2, -1))')},
  "words": [{"w": "Persuade", "d": "get someone to agree with you"}, {"w": "Rhetorical question", "d": "a question that does not want an answer"}, {"w": "Statistic", "d": "a number used as proof"}],
  "warm": {"wordle": {"word": "CONVINCE", "hint": "Get someone to believe you.", "say": "Eight letters."},
           "wyr": {"a": "Win every argument", "b": "Always know when you are being tricked", "twist": "The second is a superpower. Advertisers spend billions on tricks; spotting them saves money and arguments.", "say": "Hands up."}},
  "opener": [{"take": "Numbers cannot lie.", "flip": "'9 out of 10 people agree' sounds strong until you find out they asked 10 people, all at the company. Numbers can be true and still misleading."}],
  "objective": {"formal": "identify how writers use facts and opinions to persuade, and explain the effect.", "mission": "Learn the argument tricks, spot them in the wild, and say how each one works on the reader.", "success": ["Name an argument trick", "Spot it in a text", "Explain how it persuades"], "say": "Three levels on the working slides."},
  "hook": {"title": "The trick shop.", "slides": [
    {"type": "sort", "title": "Name the trick", "q": "Which trick is each one?", "bins": ["Number as proof", "Question with no answer", "Hurry up!"],
     "cards": [{"t": "\"9 out of 10 cats prefer it\"", "b": 0}, {"t": "\"Over a million sold\"", "b": 0}, {"t": "\"Who would say no to that?\"", "b": 1}, {"t": "\"Do you want to miss out?\"", "b": 1}, {"t": "\"Only 3 left!\"", "b": 2}, {"t": "\"Ends tonight!\"", "b": 2}],
     "why": "Statistics, rhetorical questions and urgency: three of the oldest tricks there are.", "say": "Ask where they have seen each one this week."}],
    "check": {"q": "\"Only 2 left in stock!\" is trying to make you...", "opts": ["Hurry", "Relax", "Think it over"], "a": 0, "why": "Urgency stops you thinking."}},
  "explore": {"title": "Spot it, explain it.", "slides": [
    {"type": "tiers", "title": "How does it work?", "q": "\"Are you really going to let your dog be bored? 8 out of 10 vets say WagBall is the best toy. Buy today!\"", "tiers": [
      {"q": "Find the number used as proof.", "a": "8 out of 10 vets."},
      {"q": "Find the question with no answer, and say what it makes you feel.", "a": "\"Are you really going to let your dog be bored?\" It makes you feel guilty."},
      {"q": "Pick two tricks and explain how each pushes the reader.", "a": "The question makes owners feel guilty; the vets statistic makes it sound expert and true; 'today' adds hurry."}]},
    {"type": "tiers", "title": "Fact, opinion, or both?", "tiers": [
      {"q": "\"WagBall is the best toy.\" Fact or opinion?", "a": "Opinion (best)."},
      {"q": "\"8 out of 10 vets say WagBall is best.\" What is fact and what is opinion?", "a": "That 8 vets said it is a fact; 'best' is still their opinion."},
      {"q": "Why does mixing a statistic with an opinion make it more persuasive?", "a": "The number makes the opinion feel proven, even though it is still an opinion."}]},
    {"type": "hot", "take": "Persuasive writing is basically lying.", "flip": "Not always: charities and safety campaigns persuade for good reasons. The skill is spotting the tricks so you decide, not them."}],
    "check": {"q": "A rhetorical question...", "opts": ["Does not want an answer", "Needs an answer", "Is always a fact"], "a": 0, "why": "It is there to make you think a certain way."}},
  "explain": {"title": "Your turn to persuade.", "slides": [
    {"title": "Sell Base 5 Brain games", "pts": ["A number as proof", "A question with no answer", "Hurry up!"], "build": True, "ptsFrom": 1,
     "art": J('S("0 0 600 460", \'<rect width="600" height="460" rx="30" fill="#f2e4f6"/>\' + A.jay(300, 340, 1.8, "happy"))'),
     "do": {"how": "shout", "ask": "Shout one line for each trick to sell Brain games to a new student.", "a": "Anything goes: '6 out of 6 students agree!', 'Who doesn't love Wordle?', 'Only 15 minutes, so be quick!'"}}]},
  "make": {"title": "Trick spotter card", "intro": "Everyone picks a trick they have seen, where they saw it, and what it wanted them to do.",
    "fields": [{"id": "trick", "label": "The trick", "ph": "Only 3 left!", "opts": ["A number as proof", "A question with no answer", "Hurry up!", "Famous person says so"]},
               {"id": "where", "label": "Where I saw it", "ph": "A game shop", "opts": ["An advert", "A game shop", "Online", "A shop window", "TV"]},
               {"id": "wanted", "label": "It wanted me to", "ph": "Buy it now", "opts": ["Buy it now", "Feel guilty", "Agree", "Sign up"]}]},
  "realworld": {"title": "Where you'd use this", "text": "GCSE and Functional Skills papers ask you to explain how a writer persuades. Every advert, influencer and sale sign uses these tricks too.", "art": J('S("0 0 560 420", \'<rect width="560" height="420" fill="#f2e4f6"/>\' + I("coin", 280, 330, 2.6))'),
    "do": {"how": "think", "ask": "Which trick works on you most?", "a": "Hurry up gets almost everyone."}},
  "exit": [{"q": "\"Ends tonight!\" is the trick of...", "opts": ["Hurrying you", "Using a number", "A question"], "a": 0, "why": "Urgency."}, {"q": "\"8 out of 10 vets say it's best\" is...", "opts": ["A fact mixed with an opinion", "Only a fact", "Only an opinion"], "a": 0, "why": "Both together."}],
  "driving": {"angle": "If we could time travel, should we warn people in the past about adverts that tricked them?", "opts": ["Yes, warn them", "No, let them learn", "It depends"], "say": "Old adverts claimed smoking was healthy. Should someone have warned them?"},
 },
]
