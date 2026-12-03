/* ==========================================================
   Base 5 Lessons - English, Reading detective, step 2
   Between the lines: clue plus what you know equals an idea.
   Lesson bank (2 Dec 2026), three levels on the working slides
   (HQ activities: Between the lines, Detail detectives, Join the
   dots). About 35 minutes. ASCII only.
   ========================================================== */
(function(){
var A = window.LART, E = window.EMART, S = A.svg, T = A.T, P = A.person, INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", PURPLE = "#8a3fa0", CREAM = "#fffdf8", HL = "#ffe58a";

/* clue + what I know = idea, as three cards */
function sum(clue, know, idea, build){
  var b = function(n){ return build ? ' data-s="' + n + '"' : ""; }, g = '<rect width="1400" height="420" fill="#f2e4f6"/>';
  g += E.note(40, 110, 360, 200, '<b>Clue</b><br>' + clue, HL, -2);
  g += '<g' + b(1) + '>' + T(450, 230, "+", 90, { a: "middle", f: 1, c: PURPLE }) + E.note(500, 110, 360, 200, '<b>What I know</b><br>' + know, "#cdeefa", 2) + '</g>';
  g += '<g' + b(2) + '>' + T(910, 230, "=", 90, { a: "middle", f: 1, c: PURPLE }) + E.note(960, 110, 400, 200, '<b>So...</b><br>' + idea, "#f9d2dd", -1) + '</g>';
  return S("0 0 1400 420", g);
}
function opt(inner, vb){ return S(vb || "-110 -120 220 150", inner); }

window.B5LESSON = {
  id: "en-infer-2",
  title: "Between the lines",
  mins: 35,
  levels: ["Rookie", "Detective", "Inspector"],
  cover: { line: "Writers do not tell you everything. A clue plus what you already know adds up to an idea.", art: sum("Jay's coat is soaking and his umbrella is inside out.", "Umbrellas flip in strong wind.", "It is wild and wet out there.", false) },

  words: [
    { w: "Infer", d: "work something out from clues" },
    { w: "Clue", d: "a small detail that points to something" },
    { w: "Suggests", d: "hints at, without saying it straight" }
  ],

  warm: {
    wordle: { word: "HINTS", hint: "What a good quiz host gives when you are stuck.", say: "Five letters." },
    wyr: {
      a: "Always know what people really mean", b: "Always know what happens next",
      artA: opt('<circle cx="0" cy="-50" r="50" fill="' + PURPLE + '" stroke="' + INK + '" stroke-width="4"/><path d="M-20 -60q20 -20 40 0" stroke="' + CREAM + '" stroke-width="6" fill="none"/>'),
      artB: opt('<path d="M-60 -50h100l-20 -20M40 -50l-20 20" stroke="' + TEAL + '" stroke-width="10" fill="none" stroke-linecap="round"/>'),
      twist: "Reading between the lines is the closest thing to the first one. People who are good at it notice the clues others skip.",
      say: "Hands up for a side."
    }
  },

  opener: [
    { take: "If the text does not say it, you cannot know it.", flip: "Detectives do it all the time. 'Her eyes were red and she held a tissue' never says she was crying, but you know." }
  ],

  objective: {
    formal: "infer ideas from clues in a text and explain them.",
    mission: "Read between the lines: find the clue, add what you know, and say what it suggests.",
    success: ["Find a clue", "Add what you know", "Say what it suggests"],
    say: "Three levels on the working slides. Everyone picks their own."
  },

  sections: [
    {
      kind: "hook", title: "Clue plus what you know.", mins: 8,
      slides: [
        { title: "The recipe", art: sum("Jay's coat is soaking and his umbrella is inside out.", "Umbrellas flip in strong wind.", "It is wild and wet out there.", true), stack: true, artWidth: 1300,
          do: { how: "shout", ask: "Before the last click: what is the weather like? The text never says.", a: "Wild and wet: windy and raining." } },
        { title: "Who is it?", art: E.page(1200, 440, { paras: ["She has curly brown fur, no tail, and four very small paws.", "Every time the fridge opens, she appears from nowhere.", "She is not allowed on the sofa. She is on the sofa."] }), stack: true, artWidth: 1050,
          do: { how: "shout", ask: "Who is it, and which clue gave it away?", a: "Bonnie. No tail and curly brown fur are the big clues; the fridge and the sofa just confirm it." } }
      ]
    },
    {
      kind: "explore", title: "Read between the lines.", mins: 13,
      slides: [
        { type: "tiers", do: "Have a go on paper or a mini whiteboard. Hold it up when Jay counts down from 3.", title: "What does it suggest?", tiers: [
            { q: "Sam slammed the door and threw his bag on the floor. How is Sam feeling?", a: "Angry or upset. Slamming and throwing are the clues." },
            { q: "The shop was empty. Dust sat on the shelves and the sign said Closing Down. What has happened to the shop?", a: "It has lost its customers and is shutting for good." },
            { q: "\"Lovely,\" said Mia, pushing the plate away with one finger. What does Mia really think of the food, and which two clues tell you?", a: "She does not like it. Pushing it away, and only using one finger, say the opposite of 'lovely'." }
          ],
          say: "Push for the clue every time: 'how do you know?'" },
        { type: "tiers", do: "Hold up 1, 2 or 3 fingers for your level, then have a go in your head. Thumbs up when you have it.", title: "Join the dots", tiers: [
            { q: "The bins were full. A fox was in the garden. What happened in the night?", a: "The fox went through the bins." },
            { q: "Line 1: Leo had been training every morning for months. Line 5: he crossed the line first and burst into tears. What do the two lines add up to?", a: "His hard work paid off and he is happy (happy tears)." },
            { q: "Early on: the captain checks the lifeboats twice. Later: the ship's lights flicker. What is the writer setting up, and what will you predict?", a: "Danger: the ship is in trouble, and the lifeboats will be needed." }
          ] },
        { type: "hot", take: "Inferring is just guessing.", flip: "A guess has no reason. An inference has a clue behind it, and you can point to it. 'Because she pushed the plate away' turns a guess into an inference." }
      ],
      check: { q: "An inference needs...", opts: ["A clue from the text", "A lucky guess", "The last sentence"], a: 0, why: "Clue plus what you know." }
    },
    {
      kind: "explain", title: "Say it like a detective.", mins: 6,
      slides: [
        { title: "Sentence starters", pts: ["This suggests that...", "The clue is...", "I think this because..."], build: true, ptsFrom: 1,
          art: S("0 0 600 460", '<rect width="600" height="460" rx="30" fill="#f2e4f6"/>' + A.bonnie(300, 330, 1.6, "happy")),
          do: { how: "pair", ask: "Use one starter to explain what we worked out about Bonnie.", a: "\"The clue is no tail. This suggests it is Bonnie, because she has no tail.\"" } }
      ]
    }
  ],

  make: {
    title: "Inference card",
    intro: "Mia said \"Lovely\" and pushed the plate away. Everyone gives their inference and the clue behind it.",
    fields: [
      { id: "think", label: "Mia really thinks", ph: "She hates it", opts: ["She does not like it", "She is full", "She feels sick", "She is being polite"] },
      { id: "clue", label: "The clue", ph: "She pushed it away", opts: ["She pushed it away", "One finger", "She said lovely but...", "No clue, just a guess"] },
      { id: "starter", label: "My starter", ph: "This suggests that", opts: ["This suggests that...", "The clue is...", "I think this because..."] }
    ],
    say: "Go round, passing is fine. 'Being polite' is a great answer if they can back it up."
  },

  realworld: {
    title: "Where you'd use this",
    text: "Messages with no emojis, a mate who says 'fine', an advert that hints you will be cooler: reading between the lines is how you work out what people really mean.",
    art: S("0 0 560 420", '<rect width="560" height="420" fill="#f2e4f6"/>' + A.icon("phone", 280, 330, 2.6) + A.card(280, 150, 160, 60, "fine.", 30, CREAM, -4)),
    do: { how: "think", ask: "\"fine.\" with a full stop. What might it suggest?", a: "Possibly not fine at all. Clues matter, even in texts." }
  },

  exit: [
    { q: "\"He shivered and pulled his hat down.\" It is probably...", opts: ["Cold", "Hot", "Lunchtime"], a: 0, why: "Shivering and the hat are clues." },
    { q: "An inference is...", opts: ["An idea worked out from clues", "A word you look up", "The title"], a: 0, why: "Clue plus what you know." }
  ],

  driving: {
    angle: "Archaeologists infer how people lived from clues in the ground. If we could time travel, would we still need them?",
    opts: ["No, just go and look", "Yes, still useful", "It depends"],
    say: "Inference is time travel for people without a time machine."
  },

  surprise: { at: "sections.0.slides.1", kind: "bird", x: 1460, y: 170, say: "Clue: this bird is looking at the fridge too." }
};
})();
