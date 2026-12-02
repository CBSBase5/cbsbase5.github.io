/* ==========================================================
   Base 5 Lessons - Human and Social
   Myths and legends, Together: Hidden messages.
   The HQ activity, done as a group on the board (2 Dec 2026):
   moral, warning or value; the boy who shouted wolf; Icarus;
   King Midas in a modern world; then a hidden message card.
   30 minutes (Cultural Calendar slot, Tue 15 Dec). Step 2. ASCII only.
   ========================================================== */
(function(){
var A = window.LART, S = A.svg, T = A.T, P = A.person, I = A.icon, INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", GREEN = "#1e9e5a", PURPLE = "#7b4b8f", CREAM = "#fffdf8", GOLD = "#e0b020";

/* three panels: the boy shouts, the boy shouts again, nobody comes */
function wolf(){
  var g = '<rect width="1400" height="560" fill="#f6f0fa"/>';
  [0, 1, 2].forEach(function(i){
    var x = 30 + i * 460, gy = 470;
    g += '<g data-s="' + (i + 1) + '"><rect x="' + x + '" y="30" width="420" height="500" rx="24" fill="' + (i === 2 ? "#d9dde7" : "#e6f6fb") + '" stroke="' + INK + '" stroke-width="4"/>' +
      '<rect x="' + x + '" y="' + gy + '" width="420" height="60" fill="#a9cf8a"/>';
    for(var k = 0; k < 3; k++) g += '<ellipse cx="' + (x + 250 + k * 50) + '" cy="' + (gy - 10) + '" rx="26" ry="18" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="3"/>';
    g += P(x + 110, gy, 1.5, { pose: i === 2 ? "up" : "out", top: ORANGE, mood: i === 2 ? "worried" : "wow" });
    if(i < 2){
      g += '<rect x="' + (x + 30) + '" y="60" width="230" height="70" rx="16" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="3"/>' + T(x + 145, 106, "WOLF!", 36, { a: "middle", f: 1, c: PINK });
      g += P(x + 340, gy - 90, 0.9, { pose: "walk", top: TEAL, flip: true }) + P(x + 390, gy - 90, 0.9, { pose: "walk", top: GREEN, flip: true, skin: A.skins[2] });
      g += T(x + 210, 180, i === 0 ? "Day 1: a joke" : "Day 2: again", 28, { a: "middle", f: 1 });
    } else {
      g += '<path d="M' + (x + 330) + ' ' + (gy - 40) + 'q20 -50 60 -40q30 10 20 40z" fill="#6c7a80" stroke="' + INK + '" stroke-width="3"/><circle cx="' + (x + 380) + '" cy="' + (gy - 62) + '" r="4" fill="' + YELLOW + '"/>';
      g += T(x + 210, 180, "Day 3: a real wolf.", 28, { a: "middle", f: 1 }) + T(x + 210, 220, "Nobody comes.", 28, { a: "middle", f: 1, c: PURPLE });
    }
    g += '</g>';
  });
  return S("0 0 1400 560", g);
}
/* Icarus over the sea, the sun, falling feathers */
function icarus(w, h){
  var g = '<defs><linearGradient id="icsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd27a"/><stop offset="1" stop-color="#bfe6ef"/></linearGradient></defs><rect width="' + w + '" height="' + h + '" fill="url(#icsky)"/>';
  g += '<circle cx="' + (w * 0.8) + '" cy="' + (h * 0.2) + '" r="140" fill="#fff3b0" opacity=".6"/><circle cx="' + (w * 0.8) + '" cy="' + (h * 0.2) + '" r="90" fill="' + YELLOW + '"/>';
  g += '<rect y="' + (h * 0.78) + '" width="' + w + '" height="' + (h * 0.22) + '" fill="#3d8fb0"/><path d="M0 ' + (h * 0.78) + 'q80 -14 160 0t160 0t160 0t160 0t160 0t160 0t160 0t160 0t160 0t160 0" stroke="' + CREAM + '" stroke-width="5" fill="none"/>';
  g += '<g class="float" transform="translate(' + (w * 0.58) + ' ' + (h * 0.42) + ')"><path d="M0 0q-120 -60 -200 -10q80 0 200 30zM0 0q120 -60 200 -10q-80 0 -200 30z" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="4"/>' + P(0, 70, 1, { pose: "up", top: PINK, noShadow: true, mood: "happy" }) + '</g>';
  for(var k = 0; k < 6; k++) g += '<path class="float" style="animation-delay:' + k * 0.3 + 's" d="M' + (w * 0.5 + k * 40) + ' ' + (h * 0.55 + k * 30) + 'q14 -20 28 0q-14 10 -28 0z" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="2"/>';
  return g;
}
function midas(){
  var g = '<rect width="900" height="560" fill="#fbf3d6"/>';
  g += P(300, 500, 2.2, { pose: "out", top: PURPLE, mood: "worried", hat: "cap", hatCol: GOLD });
  g += '<g transform="translate(560 380)"><rect x="-120" y="0" width="240" height="20" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="3"/><circle cx="-60" cy="-30" r="34" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="3"/><path d="M20 -60h40v60h-40z" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="3"/>' + T(0, 80, "dinner (gold)", 26, { a: "middle", b: 1 }) + '</g>';
  g += '<path class="pulse" d="M640 120l10 26l26 4l-20 18l6 26l-22 -14l-22 14l6 -26l-20 -18l26 -4z" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="3"/>';
  return S("0 0 900 560", g);
}
function opt(inner, vb){ return S(vb || "-110 -120 220 150", inner); }

window.B5LESSON = {
  id: "hs-tog-2",
  title: "Hidden messages",
  mins: 30,
  cover: { line: "The HQ activity, done together. Every old story has a secret job. Find it, then decide if it is still true.", art: S("0 0 1000 640", icarus(1000, 640)) },

  words: [
    { w: "Moral", d: "how to behave" },
    { w: "Warning", d: "what to watch out for" },
    { w: "Value", d: "what a group cares about" },
    { w: "Fable", d: "a short story, often with animals, with a moral" }
  ],

  warm: {
    wordle: { word: "MORAL", hint: "The lesson at the end of a fable.", say: "Five letters." },
    wyr: {
      a: "Everything you touch turns to gold", b: "Everything you say comes true",
      artA: opt('<circle cx="0" cy="-50" r="50" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="4"/>' + T(0, -36, "AU", 34, { a: "middle", f: 1 })),
      artB: opt('<rect x="-80" y="-100" width="160" height="80" rx="20" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="4"/>' + T(0, -50, "WISH", 34, { a: "middle", f: 1, c: PURPLE })),
      twist: "There is a myth about the gold one. It does not end well: King Midas could not eat his dinner. We meet him later.",
      say: "Ask for the first thing they would turn to gold, or say."
    }
  },

  opener: [
    { take: "Old myths are just stories: they cannot teach you anything real.", flip: "A story can be made up and still be true about people. Lying costs trust and greed costs what matters: those messages have lasted three thousand years because they keep being true." }
  ],

  objective: {
    formal: "find the hidden message in a myth, legend or fable, and say whether it still applies today.",
    mission: "Crack the secret job of three famous stories, then everyone picks a story and its message.",
    success: ["Sort a message: moral, warning or value", "Find the clue that shows the message", "Say if it is still true today"],
    say: "This is the HQ activity, done together. Nobody has to have opened it."
  },

  sections: [
    {
      kind: "hook", title: "Every story has a secret job.", mins: 8,
      slides: [
        {
          type: "sort", title: "Moral, warning or value?", q: "Sort these hidden messages.",
          bins: ["Moral: how to behave", "Warning: watch out", "Value: what matters"],
          cards: [
            { t: "Share what you have", b: 0 }, { t: "Help people who need it", b: 0 },
            { t: "Do not swim in the deep pool", b: 1 }, { t: "Stay out of the dark forest", b: 1 },
            { t: "Family matters most", b: 2 }, { t: "Bravery is admired", b: 2 }
          ],
          why: "Sharing and helping are how to behave. The pool and the forest are dangers. Family and bravery are what people care about.",
          say: "Some will put 'stay out of the forest' as a moral. Both can be argued."
        },
        { title: "The boy who shouted wolf", art: wolf(), stack: true, artWidth: 1300,
          do: { how: "shout", ask: "Three clicks. Then: what is the hidden message?", a: "If you tell lies, people stop believing you, even when you tell the truth." } }
      ],
      check: { q: "Where does the message show most clearly in the wolf story?", opts: ["On day 3, when nobody comes", "When he is looking after sheep", "When he first shouts"], a: 0, why: "Storytellers put the message where the consequence lands." }
    },
    {
      kind: "explore", title: "Find the clue.", mins: 8,
      slides: [
        { title: "Icarus", bleed: true, kicker: "A Greek myth", text: "His father made wings of feathers and wax, and warned him: do not fly too high.", pts: ["Icarus got carried away", "Higher, and higher..."], build: true, ptsFrom: 1,
          art: S("0 0 1600 900", icarus(1600, 900)),
          do: { how: "think", ask: "What happens next? Look at the feathers.", a: "The sun melts the wax, the wings fall apart and he falls into the sea." } },
        {
          type: "predict", title: "The message",
          q: "What is the hidden message in Icarus?",
          opts: ["Listen to good advice, even when you are having fun", "Never try anything new", "The sun is very hot", "Do not trust your dad"],
          a: 0,
          why: "He forgot the warning when he got carried away, and it cost him everything. 'Never try anything new' is tempting, but his dad built the wings himself.",
          say: "Let someone argue for 'never try anything new' first."
        }
      ],
      check: { q: "Which detail is the biggest clue?", opts: ["His father warns him not to fly too high", "The wings are made of feathers", "They live on an island"], a: 0, why: "The warning, and the choice to ignore it." }
    },
    {
      kind: "explain", title: "Still true today?", mins: 7,
      slides: [
        { title: "The golden touch", art: midas(), artWidth: 800,
          text: "King Midas wished that everything he touched would turn to gold. Then he sat down to eat.",
          do: { how: "shout", ask: "What is the hidden message?", a: "Wanting more and more can cost you the things that really matter." } },
        {
          type: "sort", title: "Same message, new place", q: "Which old story has the same message as each modern one?",
          bins: ["The boy who shouted wolf", "Icarus", "King Midas"],
          cards: [
            { t: "Someone keeps faking being ill, so nobody believes them when they really are", b: 0 },
            { t: "Someone ignores the lifeguard because they are having too much fun", b: 1 },
            { t: "Someone spends all their money on a game and cannot afford food", b: 2 }
          ],
          why: "Lies lose trust. Ignoring advice when you are carried away is dangerous. Greed costs what matters. Same messages, new places.",
          say: "Quick one."
        }
      ]
    }
  ],

  make: {
    title: "Hidden message card",
    intro: "Everyone picks a story, film or song and its hidden message. Is it still true today?",
    fields: [
      { id: "story", label: "The story", ph: "The boy who shouted wolf", opts: ["The boy who shouted wolf", "Icarus", "King Midas", "The Lambton Worm", "A film I know", "A song I know"] },
      { id: "kind", label: "Moral, warning or value?", ph: "Moral", opts: ["Moral", "Warning", "Value"] },
      { id: "today", label: "Still true today?", ph: "Yes", opts: ["Yes, totally", "Yes, but differently", "Not really", "Not sure"] }
    ],
    say: "Go round, passing is fine. If someone picks a film or song, ask what its message is."
  },

  realworld: {
    title: "Hidden messages are everywhere",
    text: "Films, songs, adverts and road safety campaigns all carry hidden messages. Spotting them means you get to decide whether you agree.",
    art: S("0 0 560 420", '<rect width="560" height="420" fill="#f6f0fa"/><rect x="120" y="70" width="320" height="220" rx="20" fill="' + INK + '"/><rect x="140" y="90" width="280" height="180" rx="10" fill="#bfe6ef"/>' + T(280, 190, "AD", 60, { a: "middle", f: 1, c: PINK }) + '<path d="M240 290l-30 60M320 290l30 60" stroke="' + INK + '" stroke-width="8"/>'),
    do: { how: "think", ask: "What is the hidden message in an advert you have seen this week?", a: "Usually: buy this and you will be happier." }
  },

  exit: [
    { q: "\"Do not swim in the deep pool\" is a...", opts: ["Warning", "Value", "Moral"], a: 0, why: "A warning." },
    { q: "King Midas is about...", opts: ["Greed", "Bravery", "Flying"], a: 0, why: "Greed." }
  ],

  driving: {
    angle: "Old myths are messages from the past. If we could time travel, should we go and ask the storytellers what they really meant?",
    opts: ["Yes, ask them", "No, work it out ourselves", "It depends"],
    say: "Would their answer change what the story means to us now?"
  },

  surprise: { at: "sections.1.slides.0", kind: "bird", x: 1460, y: 180, say: "Birds watched Icarus and said nothing. In fairness, nobody asked them." }
};
})();
