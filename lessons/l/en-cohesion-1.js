/* ==========================================================
   Base 5 Lessons - English: How texts hang together, step 1
   Belong together. Lesson bank (2 Dec 2026): taught together on the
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
  "id": "en-cohesion-1",
  "title": "Belong together",
  "mins": 35,
  "levels": [
    "Paper plane",
    "Glider",
    "Jet"
  ],
  "cover": {
    "line": "Sentences about the same idea belong together, like a pair of socks. A group of them is a paragraph.",
    "art": socks(false)
  },
  "words": [
    {
      "w": "Paragraph",
      "d": "a group of sentences about one idea"
    },
    {
      "w": "Topic",
      "d": "what a paragraph is about"
    },
    {
      "w": "New paragraph",
      "d": "starts when the idea changes"
    }
  ],
  "warm": {
    "wordle": {
      "word": "SOCKS",
      "hint": "They come in pairs and the washing machine eats one.",
      "say": "Five letters."
    },
    "wyr": {
      "a": "Read a book with no paragraphs",
      "b": "Read a book where every sentence is a new paragraph",
      "twist": "Both are hard work. Paragraphs are a reader's breathing space, and they show where one idea ends.",
      "say": "Hands up.",
      "artA": opt('<g class="float">' + I("book", 0, 0, 1.4) + '</g>'),
      "artB": opt('<g class="sway">' + I("pencil", 0, 0, 1.4) + '</g>')
    }
  },
  "opener": [
    {
      "take": "Paragraphs are just there to make writing look neat.",
      "flip": "They do a job: each one holds one idea, so the reader always knows what this bit is about. Without them, ideas run together like muddled washing."
    }
  ],
  "objective": {
    "formal": "group sentences about the same idea and recognise when a new paragraph is needed.",
    "mission": "Pair up the sentences that belong together, and spot where a text should start a new paragraph.",
    "success": [
      "Group sentences about one idea",
      "Spot the odd one out",
      "Say where a new paragraph starts"
    ],
    "say": "Three levels on the working slides."
  },
  "sections": [
    {
      "kind": "hook",
      "title": "Pair the socks.",
      "mins": 8,
      "slides": [
        {
          "title": "Which belong together?",
          "art": socks(true),
          "stack": true,
          "artWidth": 1200,
          "do": {
            "how": "point",
            "ask": "Before the click: which sentences are a pair?",
            "a": "The two about dogs, and the two about pizza. Same idea, same paragraph."
          }
        }
      ],
      "check": {
        "q": "A paragraph holds...",
        "opts": [
          "One idea",
          "Exactly five sentences",
          "Every idea in the text"
        ],
        "a": 0,
        "why": "One idea at a time."
      }
    },
    {
      "kind": "explore",
      "title": "Odd one out.",
      "mins": 13,
      "slides": [
        {
          "type": "tiers",
          "title": "Which sentence does not belong?",
          "tiers": [
            {
              "q": "A: Bonnie loves her ball. B: She chases it all day. C: The bus was late. Which is the odd one out?",
              "a": "C. It is not about Bonnie's ball."
            },
            {
              "q": "A: Recycling saves energy. B: It cuts the rubbish sent to landfill. C: My favourite colour is green. D: It protects wildlife. Odd one out?",
              "a": "C. The others are reasons recycling helps."
            },
            {
              "q": "A paragraph about why the trip was cancelled has a sentence about what we ate on the coach last year. Why should it go?",
              "a": "It is a different idea and time, so it confuses the reader. It belongs in its own paragraph, or not at all."
            }
          ],
          "do": "Point at your level. First person to stand up with an answer gets to say it."
        },
        {
          "type": "tiers",
          "title": "Where does the new paragraph start?",
          "q": "\"We arrived at the zoo at ten. The penguins were first. They waddled about. After lunch, it started to pour. We hid in the reptile house.\"",
          "tiers": [
            {
              "q": "Which sentence starts something new?",
              "a": "\"After lunch, it started to pour.\""
            },
            {
              "q": "What changes at that point: time, place, person or topic?",
              "a": "Time (after lunch), and the weather changes the day."
            },
            {
              "q": "Name two signals that a new paragraph is due, and find one here.",
              "a": "A change of time, place, person or topic. Here: 'After lunch' is a time change."
            }
          ],
          "do": "Pick a level and say your answer out loud together when Jay says go. Then switch level and try another."
        },
        {
          "type": "hot",
          "take": "A paragraph must be at least five sentences.",
          "flip": "No rule says so. A paragraph can be one sentence for impact. It is about one idea, not a number."
        }
      ],
      "check": {
        "q": "Start a new paragraph when...",
        "opts": [
          "The idea changes",
          "You run out of ink",
          "Every two lines"
        ],
        "a": 0,
        "why": "New idea, new paragraph."
      }
    },
    {
      "kind": "explain",
      "title": "Same idea, same place.",
      "mins": 6,
      "slides": [
        {
          "title": "TiPToP",
          "pts": [
            "Ti: new time",
            "P: new place",
            "To: new topic",
            "P: new person"
          ],
          "build": true,
          "ptsFrom": 1,
          "art": S("0 0 600 460", '<rect width="600" height="460" rx="30" fill="#f2e4f6"/>' + A.jay(300, 340, 1.8, "happy")),
          "do": {
            "how": "think",
            "ask": "Which of the four happened at the zoo?",
            "a": "Time: after lunch."
          }
        }
      ]
    }
  ],
  "make": {
    "title": "Paragraph plan",
    "intro": "Everyone plans two paragraphs about a day out: what each one is about.",
    "fields": [
      {
        "id": "p1",
        "label": "Paragraph 1 is about",
        "ph": "Getting there",
        "opts": [
          "Getting there",
          "Arriving",
          "The morning",
          "The best bit"
        ]
      },
      {
        "id": "p2",
        "label": "Paragraph 2 is about",
        "ph": "The best bit",
        "opts": [
          "The best bit",
          "Lunch",
          "The afternoon",
          "Going home"
        ]
      },
      {
        "id": "why",
        "label": "New paragraph because",
        "ph": "New time",
        "opts": [
          "New time",
          "New place",
          "New topic",
          "New person"
        ]
      }
    ],
    "say": "Go round. Passing is fine."
  },
  "realworld": {
    "title": "Where you'd use this",
    "text": "Emails, college applications and messages that need to be read properly. A paragraph per idea makes people actually read to the end.",
    "art": rw("book"),
    "do": {
      "how": "think",
      "ask": "Would you read a message that is one giant block?",
      "a": "Most people skip it."
    }
  },
  "exit": [
    {
      "q": "TiPToP stands for...",
      "opts": [
        "Time, place, topic, person",
        "Top tips",
        "Title, picture, topic, page"
      ],
      "a": 0,
      "why": "When to start a new paragraph."
    },
    {
      "q": "A paragraph is about...",
      "opts": [
        "One idea",
        "Anything",
        "Two ideas"
      ],
      "a": 0,
      "why": "One idea."
    }
  ],
  "driving": {
    "angle": "If we could time travel, the past would need a new paragraph in history. Which moment would you write it about?",
    "opts": [
      "The dinosaurs",
      "The Romans",
      "The future",
      "Somewhere else"
    ],
    "say": "New time, new paragraph."
  }
};
})();
