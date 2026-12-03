/* ==========================================================
   Base 5 Lessons - Maths: Number and calculation, step 2
   Which calculation?. Lesson bank (2 Dec 2026): taught together on the
   board, with three levels on the working slides. Built by
   lessons/_build/make_em.py from em_specs/ma_number.py: edit the spec,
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

/* an array of dots: r rows of c */
function arr(r, c, label){
  var g = '<rect width="900" height="520" rx="24" fill="#e0ecf8"/>', s = Math.min(70, 700 / c, 380 / r);
  for(var i = 0; i < r; i++) for(var j = 0; j < c; j++) g += '<circle cx="' + (450 - (c - 1) * s / 2 + j * s) + '" cy="' + (220 - (r - 1) * s / 2 + i * s) + '" r="' + (s * 0.34) + '" fill="' + (i % 2 ? ORANGE : BLUE) + '" stroke="' + INK + '" stroke-width="2"/>';
  if(label) g += A.card(450, 470, 360, 60, label, 32, YELLOW, -2);
  return S("0 0 900 520", g);
}
/* a grid method box */
function gridm(a, b){
  var at = Math.floor(a / 10) * 10, ao = a % 10, bt = Math.floor(b / 10) * 10, bo = b % 10, g = '<rect width="900" height="460" rx="24" fill="#e0ecf8"/>';
  var cells = [[at * bt, at * bo], [ao * bt, ao * bo]];
  g += T(330, 70, String(bt), 40, { a: "middle", f: 1, c: BLUE }) + T(570, 70, String(bo), 40, { a: "middle", f: 1, c: BLUE }) + T(140, 200, String(at), 40, { a: "middle", f: 1, c: ORANGE }) + T(140, 340, String(ao), 40, { a: "middle", f: 1, c: ORANGE });
  for(var i = 0; i < 2; i++) for(var j = 0; j < 2; j++) g += '<g data-s="' + (i * 2 + j + 1) + '"><rect x="' + (210 + j * 240) + '" y="' + (100 + i * 140) + '" width="240" height="140" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="4"/>' + T(330 + j * 240, 185 + i * 140, String(cells[i][j]), 44, { a: "middle", f: 1 }) + '</g>';
  g += '<g data-s="5">' + A.card(780, 240, 200, 70, "= " + (a * b), 40, YELLOW, 3) + '</g>';
  return S("0 0 900 460", g);
}

window.B5LESSON = {
  "id": "ma-number-2",
  "title": "Which calculation?",
  "mins": 35,
  "levels": [
    "Mild",
    "Medium",
    "Spicy"
  ],
  "cover": {
    "line": "Multiply or divide? Head or paper? And quick tricks for spotting what divides by 2, 5 or 10.",
    "art": arr(4, 6, "24 shared into 4 rows")
  },
  "words": [
    {
      "w": "Divide",
      "d": "share into equal groups"
    },
    {
      "w": "Divisible",
      "d": "divides exactly, no remainder"
    },
    {
      "w": "Mental",
      "d": "worked out in your head"
    }
  ],
  "warm": {
    "wordle": {
      "word": "SHARE",
      "hint": "What dividing really means.",
      "say": "Five letters."
    },
    "wyr": {
      "a": "Share 13 sweets between 4 people",
      "b": "Share 12 sweets between 5 people",
      "twist": "Both leave remainders: 13 / 4 is 3 r1, 12 / 5 is 2 r2. Who gets the leftovers is the real argument.",
      "say": "Hands up.",
      "artA": opt('<g class="float">' + I("globe", 0, 0, 1.4) + '</g>'),
      "artB": opt('<g class="sway">' + I("book", 0, 0, 1.4) + '</g>')
    }
  },
  "opener": [
    {
      "take": "Big numbers always need a calculator.",
      "flip": "40 x 3 or 500 / 5 are quicker in your head than finding the calculator. The skill is knowing which ones."
    }
  ],
  "objective": {
    "formal": "choose multiplication or division and a mental or written method for a problem.",
    "mission": "Decide what calculation a problem needs, and whether to do it in your head or on paper.",
    "success": [
      "Spot multiply or divide",
      "Use divisibility tricks",
      "Choose head or paper"
    ],
    "say": "Three levels on the working slides."
  },
  "sections": [
    {
      "kind": "hook",
      "title": "Divisibility tricks.",
      "mins": 8,
      "slides": [
        {
          "type": "sort",
          "title": "Does it divide by 5?",
          "q": "Divides exactly by 5, or not?",
          "bins": [
            "Divides by 5",
            "Does not"
          ],
          "cards": [
            {
              "t": "35",
              "b": 0
            },
            {
              "t": "120",
              "b": 0
            },
            {
              "t": "905",
              "b": 0
            },
            {
              "t": "52",
              "b": 1
            },
            {
              "t": "113",
              "b": 1
            },
            {
              "t": "501",
              "b": 1
            }
          ],
          "why": "Ends in 0 or 5: divides by 5. Ends in 0: divides by 10. Even: divides by 2.",
          "say": "Ask for the trick before checking."
        }
      ],
      "check": {
        "q": "Which divides exactly by 2?",
        "opts": [
          "58",
          "57",
          "35"
        ],
        "a": 0,
        "why": "Even numbers."
      }
    },
    {
      "kind": "explore",
      "title": "Multiply or divide?",
      "mins": 13,
      "slides": [
        {
          "type": "tiers",
          "title": "Which calculation?",
          "tiers": [
            {
              "q": "4 friends share 20 sweets. Multiply or divide?",
              "a": "Divide: 20 / 4 = 5 each."
            },
            {
              "q": "A ticket is 3 pounds. 7 people go. What is the calculation and the answer?",
              "a": "Multiply: 3 x 7 = 21 pounds."
            },
            {
              "q": "96 chairs go in rows of 8. How many rows? Head or paper?",
              "a": "96 / 8 = 12 rows. Head works: 8 x 12 = 96."
            }
          ],
          "do": "Pick a level, whisper your answer to the person next to you, then Jay picks someone to share."
        },
        {
          "type": "tiers",
          "title": "Head or paper?",
          "tiers": [
            {
              "q": "40 x 3: head or paper?",
              "a": "Head: 4 x 3 = 12, so 120."
            },
            {
              "q": "357 / 3: head or paper? Answer it.",
              "a": "Paper (or chunking): 119."
            },
            {
              "q": "Pick the quickest way for 25 x 16, and say why.",
              "a": "25 x 4 = 100, so 25 x 16 = 400. Spotting the 4s makes it a head job."
            }
          ],
          "do": "Have a go on paper or a mini whiteboard. Hold it up when Jay counts down from 3."
        },
        {
          "type": "hot",
          "take": "Dividing always makes a number smaller.",
          "flip": "Usually, but divide by a half and it doubles: 10 / 0.5 = 20. Maths has plot twists."
        }
      ],
      "check": {
        "q": "\"How many groups of 6 in 42?\" is...",
        "opts": [
          "42 / 6",
          "42 x 6",
          "42 - 6"
        ],
        "a": 0,
        "why": "Divide."
      }
    },
    {
      "kind": "explain",
      "title": "Read the clue words.",
      "mins": 6,
      "slides": [
        {
          "title": "Clue words",
          "pts": [
            "each, every, per, times: often multiply",
            "share, split, per person, how many groups: often divide",
            "Then: is it small enough for my head?"
          ],
          "build": true,
          "ptsFrom": 1,
          "art": S("0 0 600 460", '<rect width="600" height="460" rx="30" fill="#e0ecf8"/>' + A.bonnie(300, 330, 1.6, "happy")),
          "do": {
            "how": "think",
            "ask": "\"Bonnie eats 3 treats a day. How many in a week?\" Which clue word?",
            "a": "'a day' over a week: 3 x 7 = 21."
          }
        }
      ]
    }
  ],
  "make": {
    "title": "Calculation card",
    "intro": "Everyone picks a real problem, the calculation, and head or paper.",
    "fields": [
      {
        "id": "prob",
        "label": "The problem",
        "ph": "Sharing a pizza bill",
        "opts": [
          "Sharing a pizza bill",
          "Tickets for a group",
          "Packing boxes",
          "Bonnie's treats for a week"
        ]
      },
      {
        "id": "calc",
        "label": "Calculation",
        "ph": "Divide",
        "opts": [
          "Multiply",
          "Divide"
        ]
      },
      {
        "id": "how",
        "label": "Head or paper?",
        "ph": "Head",
        "opts": [
          "Head",
          "Paper",
          "Calculator, then check"
        ]
      }
    ],
    "say": "Go round. Passing is fine."
  },
  "realworld": {
    "title": "Where you'd use this",
    "text": "Splitting a bill, working out pay per hour, buying for a group: choosing the right calculation is the hard bit.",
    "art": rw("coin"),
    "do": {
      "how": "think",
      "ask": "A 24 pound bill, 4 people. Each pays?",
      "a": "6 pounds."
    }
  },
  "exit": [
    {
      "q": "Does 135 divide by 5?",
      "opts": [
        "Yes",
        "No"
      ],
      "a": 0,
      "why": "Ends in 5."
    },
    {
      "q": "3 bags, 8 apples in each. Total?",
      "opts": [
        "24",
        "11",
        "38"
      ],
      "a": 0,
      "why": "3 x 8."
    }
  ],
  "driving": {
    "angle": "If we could time travel, should we bring calculators to people in 1500?",
    "opts": [
      "Yes",
      "No",
      "It depends"
    ],
    "say": "What would happen to their own skills?"
  }
};
})();
