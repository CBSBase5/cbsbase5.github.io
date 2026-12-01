/* ==========================================================
   Type Rex - words to race, spell and write with
   races: real extracts from 19th century fiction (public domain,
   never a GCSE Literature set text) like Paper 1's source, plus
   "Type Rex" passages: Paper 2 style non-fiction, and passages each
   built around one SPaG focus. Every race has a focus label. Speech marks
   are double quotes throughout. Tags are worked out from the text.
   ASCII only.
   ========================================================== */
(function(root){
"use strict";
var TM = "H. G. Wells, The Time Machine (1895)", WW = "H. G. Wells, The War of the Worlds (1898)",
  SH = "Arthur Conan Doyle, The Adventures of Sherlock Holmes (1892)", TI = "Robert Louis Stevenson, Treasure Island (1883)",
  KD = "Robert Louis Stevenson, Kidnapped (1886)", JB = "Rudyard Kipling, The Jungle Book (1894)",
  AW = "Jules Verne, Around the World in Eighty Days (1873)", TR = "Type Rex";

var R = [
  /* ---------- Sunday drive (mild): capitals, full stops, ? and ! ---------- */
  ["m01", "mild", WW, "I opened the door of the coal cellar, and stood there in the darkness staring at the faintly lit doorway into the kitchen, and listening. Had the Martian seen me?"],
  ["m02", "mild", AW, "In the midst of his gaiety, however, one thought troubled the worthy servant. What would Mr. Fogg do with the elephant when he got to Allahabad?"],
  ["m03", "mild", JB, "Give me black bones to eat! Roll me into the hives of the wild bees that I may be stung to death, and bury me with the Hyaena, for I am most miserable of bears!"],
  ["m04", "mild", KD, "Was this the palace I had been coming to? Was it within these walls that I was to seek new friends and begin great fortunes?"],
  ["m05", "mild", TM, "A sudden thought came to me. Could this Thing have vanished down the shaft? I lit a match, and, looking down, I saw a small, white, moving creature, with large bright eyes which regarded me steadfastly as it retreated."],
  ["m06", "mild", SH, "How could she, a young and timid woman, make her way into such a place and pluck her husband out from among the ruffians who surrounded him?"],
  ["m07", "mild", JB, "He shall become a great tracker. He shall become greater than I, even I, Machua Appa! He shall follow the new trail, and the stale trail, and the mixed trail, with a clear eye!"],
  ["m08", "mild", AW, "Mr. Fogg persisted, offering the excessive sum of ten pounds an hour for the loan of the beast to Allahabad. Refused. Twenty pounds? Refused also."],
  ["m09", "mild", SH, "For two streets he shuffled along with a bent back and an uncertain foot. Then, glancing quickly round, he straightened himself out and burst into a hearty fit of laughter."],
  ["m10", "mild", WW, "It slammed again. The curtains of my study fluttered out of the open window from which I and the artilleryman had watched the dawn. No one had closed it since."],
  ["m11", "mild", TM, "The thing the Time Traveller held in his hand was a glittering metallic framework, scarcely larger than a small clock, and very delicately made. There was ivory in it, and some transparent crystalline substance."],
  ["m12", "mild", TI, "Little had been left besides the framework of the house, but in one corner there was a stone slab laid down by way of hearth and an old rusty iron basket to contain the fire."],
  ["m13", "mild", AW, "The commander of the fort was anxious, though he tried to conceal his apprehensions. As night approached, the snow fell less plentifully, but it became intensely cold. Absolute silence rested on the plains."],
  ["m14", "mild", WW, "Sunday night was the end of the organised opposition to their movements. After that no body of men would stand against them, so hopeless was the enterprise."],
  ["m15", "mild", SH, "Opening it hurriedly, out there jumped five little dried orange pips, which pattered down upon his plate. I began to laugh at this, but the laugh was struck from my lips at the sight of his face."],

  /* Sunday drive: GCSE work, one SPaG focus each, plus Paper 2 style non-fiction */
  ["m16", "mild", TR, "On Monday, Priya and Sam caught the train from London to Bristol. The River Avon looked grey. They visited the SS Great Britain. Then they bought chips by the harbour. It rained all afternoon.", "capitals"],
  ["m17", "mild", TR, "Have you ever seen a storm roll in from the sea? The sky turns black in seconds! Waves crash over the wall. Should you run? Definitely! Find somewhere safe immediately and stay there until it passes.", "endmarks"],
  ["m18", "mild", TR, "It's my brother's bike, but he's let me borrow it. Its chain is loose, so I can't go far. Mum's friend said she'd fix it tomorrow, if it doesn't rain first.", "apostrophes"],
  ["m19", "mild", TR, "For the trip, we packed a map, a torch, two jumpers, a flask of soup and a beautiful old compass. We forgot the tent, the matches and, worst of all, the biscuits!", "listcommas"],
  ["m20", "mild", TR, "Their dog ran over there, and they're both chasing it now! You're quite sure it's your dog? Where were you when it got off its lead? It's too quiet without it.", "homophones"],
  ["m21", "mild", TR, "Is it necessary to practise every day? I believe a little practice is better than none. Even ten minutes on a Wednesday will have an effect, and you will see a noticeable change by February.", "spellings"],
  ["m22", "mild", TR, "Should phones be banned in schools? Some people believe they are a distraction. Others say they keep students safe. The truth is probably somewhere in the middle, and the argument is not going away.", "nonfiction2"],
  ["m23", "mild", TR, "Our town library is beginning to disappear. Opening hours have been cut, and the shelves are half empty. Is this the kind of place we want our children to grow up in? I do not think so.", "nonfiction2"],

  /* ---------- Rush hour (medium): adds commas, apostrophes, speech marks ---------- */
  ["d01", "medium", TM, "He hesitated. His eye wandered about the room. \"I only want half an hour,\" he said. \"I know why you came, and it's awfully good of you. There's some magazines here. If you'll stop to lunch I'll prove you this time travelling up to the hilt, specimen and all. If you'll forgive my leaving you now?\""],
  ["d02", "medium", JB, "But his wife was a sensible bird, and she knew that cobra's eggs meant young cobras later on. So she flew off from the nest, and left Darzee to keep the babies warm, and continue his song about the death of Nag. Darzee was very like a man in some ways."],
  ["d03", "medium", TI, "Would not the first of them who saw me wring my neck like a snipe's? Would not my absence itself be an evidence to them of my alarm, and therefore of my fatal knowledge? It was all over, I thought."],
  ["d04", "medium", SH, "Her jacket was black, with black beads sewn upon it, and a fringe of little black jet ornaments. Her dress was brown, rather darker than coffee colour, with a little purple plush at the neck and sleeves. Her gloves were greyish and were worn through at the right forefinger. Her boots I didn't observe."],
  ["d05", "medium", WW, "Behind the main body was a huge mass of white metal like a gigantic fisherman's basket, and puffs of green smoke squirted out from the joints of the limbs as the monster swept by me. And in an instant it was gone."],
  ["d06", "medium", TM, "With that I looked for Weena, but she was gone. The hissing and crackling behind me, the explosive thud as each fresh tree burst into flame, left little time for reflection. My iron bar still gripped, I followed in the Morlocks' path."],
  ["d07", "medium", JB, "He must have been the one that flopped into my tent, for he called to the mule, \"What shall I do? Where shall I go? I have fought with a white thing that waved, and it took a stick and hit me on the neck.\""],
  ["d08", "medium", SH, "That, however, was out of the question. The man's business was a small one, and there was nothing in his house which could account for such elaborate preparations, and such an expenditure as they were at. It must, then, be something out of the house. What could it be?"],
  ["d09", "medium", KD, "But another disappointment, such as yesterday's, was more than I could bear. I turned my back, accordingly, upon the sea, and did not look again till I had counted many hundreds. The boat was still heading for the island. The next time I counted the full thousand, as slowly as I could, my heart beating so as to hurt me."],
  ["d10", "medium", TI, "Every here and there, one of a different species rose forty or fifty feet clear above its neighbours, and which of these was the particular \"tall tree\" of Captain Flint could only be decided on the spot, and by the readings of the compass."],
  ["d11", "medium", AW, "Benares was Sir Francis Cromarty's destination, the troops he was rejoining being encamped some miles northward of the city. He bade adieu to Phileas Fogg, wishing him all success, and expressing the hope that he would come that way again in a less original but more profitable fashion."],
  ["d12", "medium", WW, "I hid from the night and the silence, until long after midnight, in a cabmen's shelter in Harrow Road. But before the dawn my courage returned, and while the stars were still in the sky I turned once more towards Regent's Park."],

  ["d13", "medium", TR, "\"Where are you going?\" asked the guard. \"To the coast,\" I replied, \"if the train ever leaves.\" He laughed and pointed at the clock. \"You will be waiting until Wednesday,\" he said, \"so I recommend the bus.\" Ten minutes later, to our surprise, the train finally moved.", "speech"],
  ["d14", "medium", TR, "However hard I tried, the argument would not stop. Meanwhile, the rain grew heavier. Eventually, my neighbour opened her window and shouted at us both. Finally, we laughed, shook hands and agreed to separate before it got any worse. In the end, nobody could remember how it started.", "openers"],
  ["d15", "medium", TR, "The children's coats were piled on the teachers' table. James's bag had fallen behind the radiator, and the class's guinea pig was asleep in its cage. Nobody's lunch had survived the morning, which was a disappointment to everyone, especially the head's dog.", "apostrophes"],
  ["d16", "medium", TR, "There was an argument at the ticket office. \"I will not receive a refund until Wednesday?\" shouted a man in a tall hat. \"That is a disappointment!\" The clerk smiled calmly. \"I did not want to disappoint you, sir, but those are the rules.\"", "spellings"],
  ["d17", "medium", TR, "The government has promised to protect the environment, but promises are cheap. Last year, the river near my house turned a weird shade of green. Local businesses blamed the factory. The factory blamed the weather, and the council blamed everyone else. Somebody has to take responsibility, and I believe it should be the people in charge.", "nonfiction2"],
  ["d18", "medium", TR, "Dear Councillor Patel, I am writing to complain about the closure of the youth club. It was the only quiet place where young people could meet. Your decision will affect hundreds of families and every business on the high street, and I would like to persuade you to think again. As a worried neighbour, I sincerely hope you will.", "nonfiction2"],

  /* ---------- Full throttle (spicy): adds semicolons, colons and dashes ---------- */
  ["s01", "spicy", TI, "I turned hither and thither among the trees. Here and there were flowering plants, unknown to me; here and there I saw snakes, and one raised his head from a ledge of rock and hissed at me with a noise not unlike the spinning of a top. Little did I suppose that he was a deadly enemy and that the noise was the famous rattle."],
  ["s02", "spicy", TM, "Rare white flakes ever and again came eddying down. To the north-eastward, the glare of snow lay under the starlight of the sable sky and I could see an undulating crest of hillocks pinkish white. There were fringes of ice along the sea margin, with drifting masses further out; but the main expanse of that salt ocean, all bloody under the eternal sunset, was still unfrozen."],
  ["s03", "spicy", TM, "The Time Traveller was not there. I seemed to see a ghostly, indistinct figure sitting in a whirling mass of black and brass for a moment - a figure so transparent that the bench behind with its sheets of drawings was absolutely distinct; but this phantasm vanished as I rubbed my eyes. The Time Machine had gone. Save for a subsiding stir of dust, the further end of the laboratory was empty."],
  ["s04", "spicy", TI, "My eyes turned instinctively in that direction, and I saw a figure leap with great rapidity behind the trunk of a pine. What it was, whether bear or man or monkey, I could in no wise tell. It seemed dark and shaggy; more I knew not. But the terror of this new apparition brought me to a stand."],
  ["s05", "spicy", TM, "All the time I ran I was saying to myself: \"They have moved it a little, pushed it under the bushes out of the way.\" Nevertheless, I ran with all my might. All the time, with the certainty that sometimes comes with excessive dread, I knew that such assurance was folly, knew instinctively that the machine was removed out of my reach. My breath came with pain."],
  ["s06", "spicy", TI, "There were several additions of a later date, but above all, three crosses of red ink - two on the north part of the island, one in the southwest - and beside this last, in the same red ink, and in a small, neat hand, very different from the captain's tottery characters, these words: \"Bulk of treasure here.\""],
  ["s07", "spicy", KD, "My head was nearly turned with fear and shame; and at what I saw, when I looked out around me on the moor, my heart was like dying in my body. For sure enough, a body of horse-soldiers had come down during my sleep, and were drawing near to us from the south-east, spread out in the shape of a fan and riding their horses to and fro in the deep parts of the heather."],
  ["s08", "spicy", WW, "I drank a great deal of it and, moved by an impulse, gnawed some fronds of red weed; but they were watery, and had a sickly, metallic taste. I found the water was sufficiently shallow for me to wade securely, although the red weed impeded my feet a little; but the flood evidently got deeper towards the river, and I turned back to Mortlake."],
  ["s09", "spicy", KD, "The room was as cold as a well, and the bed, when I had found my way to it, as damp as a peat-hag; but by good fortune I had caught up my bundle and my plaid, and rolling myself in the latter, I lay down upon the floor under lee of the big bedstead, and fell speedily asleep."],
  ["s10", "spicy", KD, "At first I proposed I should give him for a signal the \"Bonnie House of Airlie,\" which was a favourite of mine; but he objected that as the piece was very commonly known, any ploughman might whistle it by accident; and taught me instead a little fragment of a Highland air, which has run in my head from that day to this, and will likely run in my head when I lie dying."],
  ["s11", "spicy", AW, "Chance, however, appeared really to have abandoned the man it had hitherto served so well. For three hours Phileas Fogg wandered about the docks, with the determination, if necessary, to charter a vessel to carry him to Yokohama; but he could only find vessels which were loading or unloading, and which could not therefore set sail. Fix began to hope again."],
  ["s12", "spicy", KD, "The night had begun to fall as I got close; and in three of the lower windows, which were very high up and narrow, and well barred, the changing light of a little fire began to glimmer. Was this the palace I had been coming to? Was it within these walls that I was to seek new friends and begin great fortunes?"],
  ["s13", "spicy", TM, "It is usual to assume that the sun will go on cooling steadily in the future. But people, unfamiliar with such speculations as those of the younger Darwin, forget that the planets must ultimately fall back one by one into the parent body. As these catastrophes occur, the sun will blaze with renewed energy; and it may be that some inner planet had suffered this fate."],
  ["s14", "spicy", SH, "In the case of the Darlington substitution scandal it was of use to me, and also in the Arnsworth Castle business. A married woman grabs at her baby; an unmarried one reaches for her jewel-box. Now it was clear to me that our lady of to-day had nothing in the house more precious to her than what we are in quest of. She would rush to secure it."],
  ["s15", "spicy", TR, "The storm arrived at midnight; by morning, the beach had changed completely. Fences had collapsed; boats lay on their sides. Some people were quite frightened; others were fascinated. My grandmother, who had lived there for sixty years, simply shrugged; she had seen worse, she said, back in February 1953. Nobody argued with her; nobody ever did.", "semicolons"],
  ["s16", "spicy", TR, "The beginning of the term was quiet; the end of it was anything but. Exams were coming, and everyone had the same plan: practise a little, rest a little, and never let the nerves win. \"It's not about being perfect,\" Jay said, offering his biscuits around. \"It's about keeping going - even when it feels really weird.\"", "dashes"],
  ["s17", "spicy", TR, "Three things are necessary for a long journey: a good map, a warm coat and a friend who knows the way. I had the first two. The third was a surprise: my foreign exchange partner, Luca, who claimed he could find north using only the moss on trees. He definitely could not. We were lost until lunchtime.", "colons"],
  ["s18", "spicy", TR, "Ladies and gentlemen, the rhythm of modern life is exhausting: we wake to alarms, we eat at our desks and we lose sleep to screens. I am not asking you to throw your phone away - I am asking you to switch it off, occasionally, and remember what quiet feels like. Is that really too much to ask?", "nonfiction2"],
  ["s19", "spicy", TR, "Tourism brings money to a town; it also brings traffic, litter and noise. Visitors want beautiful beaches and quiet lanes, yet their cars fill both. The solution is not to close the gates - it is to manage them wisely. Other countries already do this: why not accommodate visitors on our own terms? Nobody wants to embarrass the tourists who keep our shops open.", "nonfiction2"],
  ["s20", "spicy", TR, "Fashion is a strange business: we wear clothes we do not need, bought with money we do not have, to impress people we do not know. Being conscious of this is the beginning of change - and change, for once, could be a success story for the planet. So before you buy another hoodie, ask yourself one question: do I really need it?", "spellings"]
];

var TAGRE = { stop: /\./, q: /\?/, excl: /!/, comma: /,/, apos: /'/, speech: /"/, semi: /;/, colon: /:/, dash: / - / };
function tagsFor(text){
  var t = ["caps"];
  Object.keys(TAGRE).forEach(function(k){ if(TAGRE[k].test(text)) t.push(k); });
  return t;
}

/* every race is GCSE work: a reading passage, or one spelling, punctuation and grammar focus */
var LABELS = { fiction1: "Reading: 19th century fiction (Paper 1)", nonfiction2: "Reading: non-fiction viewpoint (Paper 2)",
  capitals: "SPaG: capital letters and full stops", endmarks: "SPaG: question and exclamation marks", apostrophes: "SPaG: apostrophes",
  listcommas: "SPaG: commas in lists", homophones: "SPaG: words that sound the same", spellings: "SPaG: tricky spellings",
  speech: "SPaG: speech punctuation", openers: "SPaG: commas after openers", semicolons: "SPaG: semicolons", colons: "SPaG: colons", dashes: "SPaG: dashes" };
function focusOf(key){ key = key || "fiction1"; return { key: key, type: /^(fiction1|nonfiction2)$/.test(key) ? "reading" : "spag", label: LABELS[key] }; }
var races = R.map(function(r){ return { id: r[0], lv: r[1], src: r[2], text: r[3], tags: tagsFor(r[3]), focus: focusOf(r[4]) }; });

var bank = {
  necessary: "one c, double s: a shirt has one collar and two sleeves",
  definitely: "finite is in the middle: de-fin-ite-ly",
  separate: "there is a rat in sep-a-rate",
  beginning: "double n before the -ing",
  believe: "i before e: never believe a lie",
  receive: "e before i after c: re-c-ei-ve",
  government: "there is an n before the m: govern + ment",
  environment: "iron is in the middle: envIRONment",
  embarrass: "double r, double s: really red, so shy",
  occasionally: "double c, one s, double l",
  rhythm: "rhythm helps your two hips move",
  accommodate: "double c, double m: room for two of each",
  argument: "argue loses its e: argument",
  beautiful: "big elephants are useful: b-e-a-u",
  business: "bus in business: bus-i-ness",
  conscious: "con, then science sound: con-sci-ous",
  disappear: "one s, double p: dis + appear",
  disappoint: "one s, double p: dis + appoint",
  february: "the r after Feb is easy to lose: Feb-ru-ary",
  foreign: "e before i in foreign: f-o-r-e-i-g-n",
  immediately: "double m, then -ately",
  library: "the r after b: li-brar-y",
  neighbour: "e before i, and British -our",
  noticeable: "keep the e so the c stays soft: notice + able",
  persuade: "u before a: per-su-ade",
  recommend: "one c, double m",
  sincerely: "sincere keeps its e: sincere + ly",
  surprise: "the r after su is easy to lose: sur-prise",
  tomorrow: "one m, double r",
  weird: "weird breaks the rule: e before i",
  wednesday: "a silent d: Wed-nes-day",
  which: "which starts with wh",
  until: "only one l at the end",
  success: "double c, double s"
};

var homophones = [
  { words: ["their", "there", "they're"], note: "their owns something, there is a place, they're means they are" },
  { words: ["your", "you're"], note: "your owns something, you're means you are" },
  { words: ["its", "it's"], note: "its owns something, it's means it is" },
  { words: ["where", "were", "wear"], note: "where is a place, were is past tense, wear is clothes" },
  { words: ["to", "too", "two"], note: "to is a direction, too means also or very, two is 2" },
  { words: ["affect", "effect"], note: "affect is the action, effect is the result" },
  { words: ["practice", "practise"], note: "practice is the noun, practise is the verb (British)" },
  { words: ["lose", "loose"], note: "lose is to misplace, loose is not tight" },
  { words: ["quiet", "quite"], note: "quiet is not loud, quite means fairly" },
  { words: ["of", "off"], note: "of joins words, off is the opposite of on" }
];

var prompts = [
  { id: "p1a", paper: 1, task: "Describe a railway station at night.", chips: ["lamps", "steam", "a lonely bench", "footsteps"] },
  { id: "p1b", paper: 1, task: "Write a story that begins: The machine was not where I had left it.", chips: ["dust", "a strange sound", "a choice", "the clock"] },
  { id: "p1c", paper: 1, task: "Describe a busy market in a time long ago.", chips: ["shouting", "smells", "colours", "coins"] },
  { id: "p1d", paper: 1, task: "Write a story about a journey that goes wrong.", chips: ["storm", "map", "a stranger", "home"] },
  { id: "p1e", paper: 1, task: "Describe a place where something enormous used to live.", chips: ["footprints", "silence", "bones", "wind"] },
  { id: "p1f", paper: 1, task: "Write a story about a race that matters.", chips: ["the start line", "breathing", "a rival", "the finish"] },
  { id: "p1g", paper: 1, task: "Describe waking up a hundred years in the future.", chips: ["light", "machines", "people", "sounds"] },
  { id: "p2a", paper: 2, task: "Write a letter to your local council arguing that young people need more places to go.", chips: ["Dear", "safety", "ideas", "Yours sincerely"] },
  { id: "p2b", paper: 2, task: "Write an article for a magazine: Time travel should never be invented.", chips: ["headline", "danger", "history", "a question"] },
  { id: "p2c", paper: 2, task: "Write a speech persuading your school to try a four day week.", chips: ["rest", "learning", "fairness", "a strong ending"] },
  { id: "p2d", paper: 2, task: "Write a review of a game, film or place you know well.", chips: ["best bit", "worst bit", "who for", "score"] },
  { id: "p2e", paper: 2, task: "Write an article explaining why typing is a skill everyone should learn.", chips: ["speed", "jobs", "confidence", "practice"] },
  { id: "p2f", paper: 2, task: "Write a letter to a museum asking it to put on a dinosaur exhibition.", chips: ["Dear", "families", "learning", "Yours faithfully"] },
  { id: "p2g", paper: 2, task: "Write a speech arguing that phones should be allowed in lessons.", chips: ["trust", "research", "safety", "rules"] }
];

var links = ["First", "Firstly", "Secondly", "Next", "Then", "Meanwhile", "However", "Although", "Despite this",
  "Because", "Therefore", "As a result", "Furthermore", "In addition", "For example", "For instance",
  "On the other hand", "Suddenly", "Eventually", "Finally", "In conclusion", "Overall", "Later", "Before long"];

var TYPEREX_TEXTS = { races: races, labels: LABELS, bank: bank, homophones: homophones, prompts: prompts, links: links, tagsFor: tagsFor };
if(typeof module !== "undefined" && module.exports) module.exports = TYPEREX_TEXTS;
else root.TYPEREX_TEXTS = TYPEREX_TEXTS;
})(this);
