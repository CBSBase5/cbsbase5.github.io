/* ==========================================================
   Base 5 Lessons - English: How texts hang together, step 3
   What is it about?. Lesson bank (2 Dec 2026): taught together on the
   board, with three levels on the working slides. Built by
   lessons/_build/make_em.py from em_specs/en_cohesion.py: edit the spec,
   not this file. ASCII only.
   ========================================================== */
(function(){
var A = window.LART, E = window.EMART, S = A.svg, T = A.T, P = A.person, I = A.icon;
var INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", PURPLE = "#8a3fa0", BLUE = "#1f6fb8", GREEN = "#1e9e5a", CREAM = "#fffdf8", HL = "#ffe58a", HL2 = "#cdeefa", HL3 = "#f9d2dd";
function opt(inner, vb){ return S(vb || "-110 -120 220 150", inner); }
/* a real world scene: a street, someone using it, Bonnie, and the thing itself on a big tile */
function rw(ic){
  var g = A.scene(560, 420, { ground: 360, time: "day", sun: [490, 70] });
  g += '<g class="float"><circle cx="360" cy="190" r="96" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="5"/>' + I(ic, 360, 250, 1.5) + '</g>';
  g += P(150, 370, 1.35, { pose: "point", top: ORANGE, hat: "cap", hatCol: TEAL, mood: "happy" }) + A.bonnie(250, 366, 0.5, "happy");
  return S("0 0 560 420", g);
}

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

window.B5LESSON = {
  "id": "en-cohesion-3",
  "title": "What is it about?",
  "mins": 35,
  "levels": [
    "Paper plane",
    "Glider",
    "Jet"
  ],
  "cover": {
    "line": "Every paragraph has a focus. Headings, topic sentences and scene changes are the bones that hold a text up.",
    "art": skeleton(false)
  },
  "words": [
    {
      "w": "Focus",
      "d": "the one thing a paragraph is about"
    },
    {
      "w": "Topic sentence",
      "d": "the sentence that says what the paragraph is about"
    },
    {
      "w": "Structure",
      "d": "how a whole text is put together"
    }
  ],
  "warm": {
    "wordle": {
      "word": "FOCUS",
      "hint": "What a camera does to make things sharp.",
      "say": "Five letters."
    },
    "wyr": {
      "a": "Read only the first sentence of every paragraph",
      "b": "Read only the last sentence",
      "twist": "First sentences usually win: writers often put the topic sentence first. Skim readers do exactly this.",
      "say": "Hands up.",
      "artA": opt('<g class="float">' + I("book", 0, 0, 1.4) + '</g>'),
      "artB": opt('<g class="sway">' + I("heart", 0, 0, 1.4) + '</g>')
    }
  },
  "opener": [
    {
      "take": "You have to read every word to know what a text is about.",
      "flip": "Headings and topic sentences give you the skeleton in seconds. Good readers skim the bones first, then read the bits they need."
    }
  ],
  "objective": {
    "formal": "identify the focus of a paragraph and explain how a text's structure helps the reader.",
    "mission": "Find each paragraph's focus, and see how the bones of a text guide the reader.",
    "success": [
      "Say what a paragraph focuses on",
      "Find a topic sentence",
      "Explain how structure helps"
    ],
    "say": "Three levels on the working slides."
  },
  "sections": [
    {
      "kind": "hook",
      "title": "The skeleton.",
      "mins": 8,
      "slides": [
        {
          "title": "The bones of a text",
          "art": skeleton(true),
          "stack": true,
          "artWidth": 900,
          "do": {
            "how": "shout",
            "ask": "Before each click: what does this part do for the reader?",
            "a": "The heading says what the whole text is about. Each topic sentence says what its paragraph is about."
          }
        }
      ],
      "check": {
        "q": "A topic sentence usually comes...",
        "opts": [
          "At the start of a paragraph",
          "At the very end of the text",
          "In the title"
        ],
        "a": 0,
        "why": "Usually first."
      }
    },
    {
      "kind": "explore",
      "title": "Find the focus.",
      "mins": 13,
      "slides": [
        {
          "type": "tiers",
          "title": "What is it about?",
          "q": "\"Foxes live in towns as well as the countryside. They eat from bins, gardens and parks. Some even sleep under sheds.\"",
          "tiers": [
            {
              "q": "What is this paragraph about, in a few words?",
              "a": "Foxes living in towns."
            },
            {
              "q": "Which sentence is the topic sentence?",
              "a": "The first: \"Foxes live in towns as well as the countryside.\""
            },
            {
              "q": "Write a heading for this paragraph that would help a skim reader.",
              "a": "Something like: \"City foxes\" or \"Foxes next door\"."
            }
          ],
          "do": "Point at your level. First person to stand up with an answer gets to say it."
        },
        {
          "type": "tiers",
          "title": "Why does the writer do it?",
          "tiers": [
            {
              "q": "Why do leaflets use headings?",
              "a": "So you can find the bit you need fast."
            },
            {
              "q": "A story starts a new paragraph when a new person arrives. How does that help the reader?",
              "a": "It signals a change, so the reader knows to pay attention to the new person."
            },
            {
              "q": "A writer ends a scary story with a one sentence paragraph: 'The door was open.' What is the effect?",
              "a": "It stands out on its own, so it feels sudden and makes the reader stop and worry."
            }
          ],
          "do": "Pick a level and say your answer out loud together when Jay says go. Then switch level and try another."
        },
        {
          "type": "hot",
          "take": "Headings are only for non fiction.",
          "flip": "Chapter titles are headings too. Some novels use them to tease what is coming."
        }
      ],
      "check": {
        "q": "A one sentence paragraph is often used for...",
        "opts": [
          "Impact",
          "Mistakes",
          "Lists"
        ],
        "a": 0,
        "why": "It stands out."
      }
    },
    {
      "kind": "explain",
      "title": "Skim like a pro.",
      "mins": 6,
      "slides": [
        {
          "title": "Skim first, then read",
          "pts": [
            "Read the heading",
            "Read each first sentence",
            "Pick the bit you need, and read it properly"
          ],
          "build": true,
          "ptsFrom": 1,
          "art": S("0 0 600 460", '<rect width="600" height="460" rx="30" fill="#f2e4f6"/>' + A.bonnie(300, 330, 1.6, "happy")),
          "do": {
            "how": "think",
            "ask": "When would skimming save you time this week?",
            "a": "Menus, timetables, long messages, instructions."
          }
        }
      ]
    }
  ],
  "make": {
    "title": "Text skeleton",
    "intro": "Everyone plans the bones of a leaflet about Base 5: a heading and what two paragraphs focus on.",
    "fields": [
      {
        "id": "head",
        "label": "Heading",
        "ph": "Welcome to Base 5",
        "opts": [
          "Welcome to Base 5",
          "A day in Base 5",
          "Why Base 5 is different",
          "Meet Bonnie"
        ]
      },
      {
        "id": "p1",
        "label": "Paragraph 1 focus",
        "ph": "Our timetable",
        "opts": [
          "Our timetable",
          "Who is here",
          "Brain games",
          "Our HQs"
        ]
      },
      {
        "id": "p2",
        "label": "Paragraph 2 focus",
        "ph": "Trips",
        "opts": [
          "Trips",
          "Projects",
          "Lunch",
          "Bonnie and Bambi"
        ]
      }
    ],
    "say": "Go round. Passing is fine."
  },
  "realworld": {
    "title": "Where you'd use this",
    "text": "Leaflets, websites, letters and reports all use headings and topic sentences. In an exam, skimming the bones first saves minutes.",
    "art": rw("book"),
    "do": {
      "how": "think",
      "ask": "Which website do you skim the most?",
      "a": "Anything counts."
    }
  },
  "exit": [
    {
      "q": "The focus of a paragraph is...",
      "opts": [
        "The one thing it is about",
        "Its longest word",
        "Its first letter"
      ],
      "a": 0,
      "why": "One thing."
    },
    {
      "q": "Headings help readers...",
      "opts": [
        "Find what they need fast",
        "Spell",
        "Count words"
      ],
      "a": 0,
      "why": "Skim and find."
    }
  ],
  "driving": {
    "angle": "If we could time travel, what would the headings be in a leaflet called 'Visiting 3026'?",
    "opts": [
      "Food",
      "Travel",
      "Safety",
      "Something else"
    ],
    "say": "Push for the focus of each."
  }
};
})();
