/* ==========================================================
   Base 5 Lessons - English, Reading detective, step 1
   The big idea: main ideas and the details that hold them up.
   Lesson bank (2 Dec 2026), taught together on the board, with
   three levels on the working slides (HQ activities: The big
   idea, Detail detectives). About 35 minutes. ASCII only.
   ========================================================== */
(function(){
var A = window.LART, E = window.EMART, S = A.svg, T = A.T, P = A.person, INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", PURPLE = "#8a3fa0", CREAM = "#fffdf8", HL = "#ffe58a", HL2 = "#cdeefa";

/* an umbrella: the big idea on top, details sheltering underneath */
function umbrella(main, details, build){
  var g = '<rect width="1300" height="620" fill="#f2e4f6"/>';
  g += '<path d="M150 300Q650 -40 1150 300Z" fill="' + PURPLE + '" stroke="' + INK + '" stroke-width="5"/><path d="M150 300q125 -40 250 0q125 -40 250 0q125 -40 250 0q125 -40 250 0" fill="' + PURPLE + '" stroke="' + INK + '" stroke-width="5"/>';
  g += '<path d="M650 120V560q0 40 -40 40" stroke="' + INK + '" stroke-width="10" fill="none" stroke-linecap="round"/>';
  g += E.fo(320, 150, 660, 110, '<div style="text-align:center;color:#fff;font-weight:700">' + main + '</div>', 34);
  details.forEach(function(d, i){ g += '<g' + (build ? ' data-s="' + (i + 1) + '"' : "") + '>' + E.note(110 + i * 380, 370, 320, 140, d, [HL, HL2, "#f9d2dd"][i % 3], (i - 1) * 2) + '</g>'; });
  return S("0 0 1300 620", g);
}
function opt(inner, vb){ return S(vb || "-110 -120 220 150", inner); }

window.B5LESSON = {
  id: "en-infer-1",
  title: "The big idea",
  mins: 35,
  levels: ["Rookie", "Detective", "Inspector"],
  cover: { line: "Every text is mostly about one thing. Find it, then find the details holding it up.", art: umbrella("Dogs make brilliant pets", ["They are loyal", "They get you out walking", "They are funny"], false) },

  words: [
    { w: "Main idea", d: "what a whole text is mostly about" },
    { w: "Detail", d: "a smaller fact that explains or backs up the main idea" },
    { w: "Evidence", d: "the part of the text that proves it" }
  ],

  warm: {
    wordle: { word: "CLUES", hint: "What every detective collects.", say: "Five letters." },
    wyr: {
      a: "Read a book with no title", b: "Read a book with no ending",
      artA: opt('<rect x="-60" y="-110" width="120" height="150" rx="8" fill="' + PURPLE + '" stroke="' + INK + '" stroke-width="4"/>' + T(0, -30, "?", 60, { a: "middle", f: 1, c: CREAM })),
      artB: opt('<rect x="-60" y="-110" width="120" height="150" rx="8" fill="' + TEAL + '" stroke="' + INK + '" stroke-width="4"/><path d="M-40 10h80" stroke="' + CREAM + '" stroke-width="6" stroke-dasharray="10 8"/>'),
      twist: "A title is usually a giant clue to the main idea. Without one, you have to work it out from the details. That is today.",
      say: "Hands up for a side."
    }
  },

  opener: [
    { take: "The first sentence always tells you the main idea.", flip: "Often, but not always. Some writers save it for the end, and some never say it at all: you have to add the details up yourself." }
  ],

  objective: {
    formal: "identify the main idea of a text and the details that support it.",
    mission: "Crack what a text is mostly about, then pick out the details that prove it.",
    success: ["Say what a text is mostly about", "Find a detail that backs it up", "Tell a main idea from a detail"],
    say: "Three levels on the working slides. Everyone picks their own, and can switch any time."
  },

  sections: [
    {
      kind: "hook", title: "Mostly about...", mins: 8,
      slides: [
        { title: "The umbrella", art: umbrella("Dogs make brilliant pets", ["They are loyal and stick by you", "They get you out walking every day", "They do very silly things"], true), stack: true, artWidth: 1200,
          do: { how: "shout", ask: "Before each click: shout a detail that would fit under this umbrella.", a: "Anything that backs up 'dogs make brilliant pets'. Bonnie would like her name on one." } },
        { title: "Mystery text", art: E.page(1200, 520, { title: "No title", paras: ["The tide was out, so we walked for ages across wet sand to reach the rock pools.", "Jay found a crab the size of a biscuit and refused to stop talking about it.", "We ate chips on the sea wall while a seagull watched every single bite.", "By home time our shoes were full of sand and nobody minded at all."] }), stack: true, artWidth: 1100,
          do: { how: "shout", ask: "What is this mostly about? Shout a title.", a: "A great day at the seaside. The crab, the chips and the sand are all details." } }
      ],
      check: { q: "\"Jay found a crab the size of a biscuit\" is...", opts: ["A detail", "The main idea", "The title"], a: 0, why: "It backs up the main idea: a great day at the seaside." }
    },
    {
      kind: "explore", title: "Find the big idea.", mins: 12,
      slides: [
        { type: "tiers", do: "Have a go on paper or a mini whiteboard. Hold it up when Jay counts down from 3.", title: "What is it mostly about?", tiers: [
            { q: "Cats sleep for up to 16 hours a day. They nap in boxes, on laps and in the sun. Some even sleep standing up. What is it mostly about?", a: "Cats sleep a lot." },
            { q: "School uniform saves time in the morning. It stops arguments about clothes. It also means nobody is judged for what they wear. What is the main idea?", a: "School uniform has good points (or: helps pupils)." },
            { q: "The new skate park opened on Saturday. Within an hour the ramps were packed, the queue for the bowl went past the gate, and the council has already asked for a second one. Sum up the main idea in under 10 words.", a: "The new skate park is a huge success." }
          ],
          say: "Give a minute. Ask one person from each level to share." },
        { type: "tiers", do: "Hold up 1, 2 or 3 fingers for your level, then have a go in your head. Thumbs up when you have it.", title: "Which detail proves it?", tiers: [
            { q: "Main idea: Bonnie loves food. Which detail proves it? A: She has curly hair. B: She sits by the fridge every evening.", a: "B. Curly hair is true, but it does not prove anything about food." },
            { q: "Main idea: The trip was a disaster. Pick the detail that proves it best: the coach was blue / the coach broke down / we sang songs.", a: "The coach broke down." },
            { q: "Main idea: The shop is struggling. Which detail is the strongest proof, and why? A: Its sign is old. B: It has lost half its customers this year. C: The owner is tired.", a: "B. It is a number about the business itself. A and C could be true of a busy shop too." }
          ],
          say: "The tempting answers are true but do not prove the point." },
        { type: "hot", take: "Every detail in a text matters equally.", flip: "Some details are just colour (the coach was blue). Detectives sort the details that prove the case from the ones that are just there." }
      ],
      check: { q: "A main idea is...", opts: ["What the whole text is mostly about", "The longest sentence", "The first word"], a: 0, why: "The whole text, not one bit of it." }
    },
    {
      kind: "explain", title: "Big idea, then proof.", mins: 6,
      slides: [
        { title: "The detective's two questions", pts: ["What is this mostly about?", "Which details prove it?"], build: true, ptsFrom: 1,
          art: S("0 0 700 480", '<rect width="700" height="480" rx="30" fill="#f2e4f6"/>' + A.jay(250, 300, 1.6, "happy") + '<g transform="translate(470 200) rotate(-20)"><circle r="70" fill="' + HL2 + '" fill-opacity=".6" stroke="' + INK + '" stroke-width="12"/><path d="M50 50l80 80" stroke="' + INK + '" stroke-width="18" stroke-linecap="round"/></g>'),
          do: { how: "think", ask: "Where would you use these two questions outside English?", a: "Reading a message, the news, a review, instructions." } }
      ]
    }
  ],

  make: {
    title: "Detective's notebook",
    intro: "Back to the seaside text. Everyone gives a title for it, and the detail that proves it best.",
    fields: [
      { id: "title", label: "My title", ph: "The best day at the beach", opts: ["A day at the seaside", "The best day out", "Crabs, chips and sand", "Beach trip"] },
      { id: "detail", label: "The detail that proves it", ph: "Nobody minded the sand", opts: ["Nobody minded the sand", "Jay's giant crab", "Chips on the sea wall", "Walking to the rock pools"] },
      { id: "clue", label: "The word that gave it away", ph: "Rock pools", opts: ["Tide", "Sand", "Rock pools", "Sea wall", "Seagull", "Chips"] }
    ],
    say: "Go round. Passing is fine."
  },

  realworld: {
    title: "Where you'd use this",
    text: "Skimming a long message, picking which news story to read, checking a review before you buy: finding the main idea fast saves you time.",
    art: S("0 0 560 420", '<rect width="560" height="420" fill="#f2e4f6"/>' + A.icon("phone", 280, 330, 2.6)),
    do: { how: "think", ask: "What was the main idea of the last message you got?", a: "No need to share!" }
  },

  exit: [
    { q: "\"Penguins cannot fly, but they swim brilliantly and dive deep.\" Mostly about...", opts: ["What penguins are good at", "Flying", "Diving only"], a: 0, why: "The whole sentence, not one bit." },
    { q: "A detail...", opts: ["Backs up the main idea", "Is always the first sentence", "Is the title"], a: 0, why: "It holds up the main idea." }
  ],

  driving: {
    angle: "If we could time travel, what would be the main idea of today, as written by a historian in 3026?",
    opts: ["Phones everywhere", "Everyone online", "Weird food", "Something else"],
    say: "Ask for the details that would prove it."
  },

  surprise: { at: "sections.0.slides.1", kind: "bird", x: 1460, y: 160, say: "The seagull would like it noted that it was a detail, not the main idea. Rude." }
};
})();
