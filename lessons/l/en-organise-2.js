/* ==========================================================
   Base 5 Lessons - English: Writing a travelogue, step 2
   One stop, one paragraph. Lesson bank (2 Dec 2026): taught together on the
   board, with three levels on the working slides. Built by
   lessons/_build/make_em.py from em_specs/en_organise.py: edit the spec,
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

window.B5LESSON = {
  "id": "en-organise-2",
  "title": "One stop, one paragraph",
  "mins": 35,
  "levels": [
    "Day trip",
    "Road trip",
    "Round the world"
  ],
  "cover": {
    "line": "A travelogue is a journey on paper. Every new stop gets a new paragraph, with a signpost to show the way.",
    "art": journey(false)
  },
  "words": [
    {
      "w": "Signpost",
      "d": "a heading or phrase that shows where you are in a text"
    },
    {
      "w": "Stage",
      "d": "one part of the journey"
    },
    {
      "w": "Order",
      "d": "the sequence things happened in"
    }
  ],
  "warm": {
    "wordle": {
      "word": "JOURNEY",
      "hint": "Getting from A to B, the long way.",
      "say": "Seven letters."
    },
    "wyr": {
      "a": "A road trip with no map",
      "b": "A road trip with no snacks",
      "twist": "Writers say a text with no signposts is like a road trip with no map: you get lost.",
      "say": "Hands up.",
      "artA": opt('<g class="float">' + I("map", 0, 0, 1.4) + '</g>'),
      "artB": opt('<g class="sway">' + I("globe", 0, 0, 1.4) + '</g>')
    }
  },
  "opener": [
    {
      "take": "In a travelogue, you can write the stops in any order.",
      "flip": "Readers follow the journey with you. Jump from the beach to leaving home and back again and they get lost. Time order is your map."
    }
  ],
  "objective": {
    "formal": "organise a travelogue into paragraphs for each stage, with headings and signpost phrases.",
    "mission": "Plan a journey on paper: one paragraph per stop, with signposts so the reader never gets lost.",
    "success": [
      "One paragraph per stage",
      "Use headings or signpost phrases",
      "Keep it in time order"
    ],
    "say": "Three levels on the working slides."
  },
  "sections": [
    {
      "kind": "hook",
      "title": "The journey.",
      "mins": 8,
      "slides": [
        {
          "title": "Four stops, four paragraphs",
          "art": journey(true),
          "stack": true,
          "artWidth": 1200,
          "do": {
            "how": "shout",
            "ask": "Before each click: what would that paragraph be about?",
            "a": "Leaving home, the train, the beach, home again. New stop, new paragraph."
          }
        }
      ],
      "check": {
        "q": "In a travelogue, a new paragraph starts when...",
        "opts": [
          "The journey moves on",
          "You get bored",
          "Every line"
        ],
        "a": 0,
        "why": "New stop, new paragraph."
      }
    },
    {
      "kind": "explore",
      "title": "Signposts.",
      "mins": 13,
      "slides": [
        {
          "type": "sort",
          "title": "Signpost phrases",
          "q": "Which ones show where you are in the journey?",
          "bins": [
            "Signpost",
            "Not a signpost"
          ],
          "cards": [
            {
              "t": "First of all,",
              "b": 0
            },
            {
              "t": "When we reached the beach,",
              "b": 0
            },
            {
              "t": "Later that afternoon,",
              "b": 0
            },
            {
              "t": "Finally,",
              "b": 0
            },
            {
              "t": "The sea was blue.",
              "b": 1
            },
            {
              "t": "I like chips.",
              "b": 1
            }
          ],
          "why": "Signposts tell the reader where and when they are. Descriptions fill in the paragraph."
        },
        {
          "type": "tiers",
          "title": "Put it in order",
          "tiers": [
            {
              "q": "Order these: We got home. We packed the car. We arrived at the zoo.",
              "a": "We packed the car. We arrived at the zoo. We got home."
            },
            {
              "q": "Give a signpost phrase to start the paragraph about lunch.",
              "a": "For example: 'At lunchtime,' or 'After a long morning,'"
            },
            {
              "q": "Write a heading AND a signpost opener for the last paragraph of a trip to London.",
              "a": "Heading: 'Heading home'. Opener: 'As the train pulled out of London,'"
            }
          ],
          "do": "Point at your level. First person to stand up with an answer gets to say it."
        },
        {
          "type": "hot",
          "take": "Headings make writing look childish.",
          "flip": "Travel websites, magazines and blogs all use them. Headings help readers jump to the bit they want, like 'Where to eat'."
        }
      ],
      "check": {
        "q": "\"Later that afternoon,\" is a...",
        "opts": [
          "Signpost",
          "Heading",
          "Full stop"
        ],
        "a": 0,
        "why": "It shows when."
      }
    },
    {
      "kind": "explain",
      "title": "Build a paragraph.",
      "mins": 6,
      "slides": [
        {
          "title": "Inside one stop",
          "pts": [
            "Signpost: where or when",
            "What you saw, heard and did",
            "How it felt"
          ],
          "build": true,
          "ptsFrom": 1,
          "art": E.page(1100, 420, { paras: ["<b>When we reached the beach,</b> the wind nearly stole Jay's hat.", "Seagulls screamed above us and the sand was freezing.", "It was the best kind of cold."], hl: { 0: HL } }),
          "do": {
            "how": "think",
            "ask": "Spot the signpost, the details and the feeling.",
            "a": "Signpost: 'When we reached the beach'. Details: wind, seagulls, sand. Feeling: the best kind of cold."
          }
        }
      ]
    }
  ],
  "make": {
    "title": "Journey plan",
    "intro": "Everyone plans their travelogue: three stops, in order.",
    "fields": [
      {
        "id": "s1",
        "label": "Stop 1",
        "ph": "Leaving home",
        "opts": [
          "Leaving home",
          "The bus stop",
          "The time machine",
          "The airport"
        ]
      },
      {
        "id": "s2",
        "label": "Stop 2",
        "ph": "The beach",
        "opts": [
          "The beach",
          "A castle",
          "The city",
          "1066",
          "A theme park"
        ]
      },
      {
        "id": "s3",
        "label": "Stop 3",
        "ph": "Home again",
        "opts": [
          "Home again",
          "The best bit",
          "Lunch",
          "Back to the present"
        ]
      }
    ],
    "say": "Go round. Passing is fine."
  },
  "realworld": {
    "title": "Where you'd use this",
    "text": "Travel blogs, YouTube vlogs and holiday reviews all follow the journey stop by stop. So do incident reports and accident forms at work.",
    "art": rw("map"),
    "do": {
      "how": "think",
      "ask": "Which vlogger tells a journey well?",
      "a": "Any answer."
    }
  },
  "exit": [
    {
      "q": "Travelogue paragraphs usually go in...",
      "opts": [
        "Time order",
        "Alphabetical order",
        "Any order"
      ],
      "a": 0,
      "why": "Time order."
    },
    {
      "q": "\"Finally,\" signals...",
      "opts": [
        "The last stage",
        "The first stage",
        "A list"
      ],
      "a": 0,
      "why": "The end."
    }
  ],
  "driving": {
    "angle": "If we could time travel, what would the four stops of your travelogue be?",
    "opts": [
      "Dinosaurs first",
      "Romans first",
      "Future first",
      "Something else"
    ],
    "say": "Push for time order... in a time machine."
  }
};
})();
