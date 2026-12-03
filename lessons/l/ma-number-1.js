/* ==========================================================
   Base 5 Lessons - Maths: Number and calculation, step 1
   Fact factory. Lesson bank (2 Dec 2026): taught together on the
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
  "id": "ma-number-1",
  "title": "Fact factory",
  "mins": 35,
  "levels": [
    "Mild",
    "Medium",
    "Spicy"
  ],
  "cover": {
    "line": "Times tables as arrays, and a written method that never lets you down.",
    "art": arr(6, 7, "6 rows of 7")
  },
  "words": [
    {
      "w": "Array",
      "d": "objects in rows and columns"
    },
    {
      "w": "Product",
      "d": "the answer to a multiplication"
    },
    {
      "w": "Partition",
      "d": "split a number into tens and ones"
    }
  ],
  "warm": {
    "wordle": {
      "word": "TIMES",
      "hint": "The x in 6 x 7.",
      "say": "Five letters."
    },
    "wyr": {
      "a": "Know every times table up to 12",
      "b": "Have a calculator glued to your hand",
      "twist": "The calculator wins on hard sums, but times tables let you spot when a calculator answer is clearly wrong.",
      "say": "Hands up.",
      "artA": opt('<g class="float">' + I("clock", 0, 0, 1.4) + '</g>'),
      "artB": opt('<g class="sway">' + I("calc", 0, 0, 1.4) + '</g>')
    }
  },
  "opener": [
    {
      "take": "If you do not know a times table fact, you are stuck.",
      "flip": "Facts can be built from ones you know: 7 x 8 is 7 x 4 doubled, or 7 x 10 take away 7 x 2. Working out is not cheating."
    }
  ],
  "objective": {
    "formal": "recall and derive multiplication facts and use a written method.",
    "mission": "Build times table facts from ones you know, then crack a big multiplication with the grid method.",
    "success": [
      "Use an array",
      "Build a fact from one you know",
      "Use a written method"
    ],
    "say": "Three levels on the working slides."
  },
  "sections": [
    {
      "kind": "hook",
      "title": "Arrays.",
      "mins": 8,
      "slides": [
        {
          "title": "6 rows of 7",
          "art": arr(6, 7, "6 x 7 = ?"),
          "artWidth": 820,
          "text": "Count rows, count columns, multiply.",
          "do": {
            "how": "shout",
            "ask": "How many dots? Can you do it without counting every one?",
            "a": "42. 6 x 7, or 3 x 7 = 21 doubled."
          }
        },
        {
          "type": "predict",
          "title": "Build it",
          "q": "You know 7 x 10 = 70. How could you get 7 x 9?",
          "opts": [
            "70 take away 7",
            "70 take away 9",
            "70 add 7"
          ],
          "a": 0,
          "why": "7 x 9 is one 7 less than 7 x 10: 70 - 7 = 63. Taking away 9 is the tempting slip."
        }
      ],
      "check": {
        "q": "4 x 8 is the same as...",
        "opts": [
          "8 x 4",
          "4 + 8",
          "48"
        ],
        "a": 0,
        "why": "Times works both ways."
      }
    },
    {
      "kind": "explore",
      "title": "Facts and methods.",
      "mins": 13,
      "slides": [
        {
          "type": "tiers",
          "title": "Work it out",
          "tiers": [
            {
              "q": "5 x 6",
              "a": "30"
            },
            {
              "q": "8 x 7 (try 8 x 5 add 8 x 2)",
              "a": "40 + 16 = 56"
            },
            {
              "q": "12 x 9 (try 12 x 10 take away 12)",
              "a": "120 - 12 = 108"
            }
          ],
          "do": "Pick a level, whisper your answer to the person next to you, then Jay picks someone to share."
        },
        {
          "title": "The grid method: 23 x 14",
          "art": gridm(23, 14),
          "artWidth": 820,
          "do": {
            "how": "shout",
            "ask": "Before each click: what goes in this box?",
            "a": "200, 80, 30, 12. Add them: 322."
          }
        },
        {
          "type": "tiers",
          "title": "Your turn",
          "tiers": [
            {
              "q": "14 x 3 (split 14 into 10 and 4)",
              "a": "30 + 12 = 42"
            },
            {
              "q": "26 x 4",
              "a": "80 + 24 = 104"
            },
            {
              "q": "47 x 26",
              "a": "800 + 140 + 240 + 42 = 1222"
            }
          ],
          "do": "Have a go on paper or a mini whiteboard. Hold it up when Jay counts down from 3."
        },
        {
          "type": "hot",
          "take": "The grid method is for babies; real mathematicians do it in their head.",
          "flip": "Mathematicians write things down all the time. A method that is right every time beats a fast guess."
        }
      ],
      "check": {
        "q": "In 23 x 14, the 20 x 10 box is...",
        "opts": [
          "200",
          "30",
          "2,000"
        ],
        "a": 0,
        "why": "20 x 10 = 200."
      }
    },
    {
      "kind": "explain",
      "title": "Check it.",
      "mins": 6,
      "slides": [
        {
          "title": "Does it make sense?",
          "pts": [
            "23 x 14 is about 20 x 15",
            "20 x 15 = 300",
            "322 is close: good sign"
          ],
          "build": true,
          "ptsFrom": 1,
          "art": S("0 0 600 460", '<rect width="600" height="460" rx="30" fill="#e0ecf8"/>' + A.jay(300, 340, 1.8, "happy")),
          "do": {
            "how": "think",
            "ask": "Someone got 23 x 14 = 3,220. What went wrong?",
            "a": "Too big by ten times: a rough check shows it straight away."
          }
        }
      ]
    }
  ],
  "make": {
    "title": "Fact card",
    "intro": "Everyone picks a tricky fact and the trick that builds it.",
    "fields": [
      {
        "id": "fact",
        "label": "My tricky fact",
        "ph": "7 x 8",
        "opts": [
          "7 x 8",
          "6 x 9",
          "8 x 6",
          "12 x 7",
          "9 x 9"
        ]
      },
      {
        "id": "trick",
        "label": "My trick",
        "ph": "Double, then double again",
        "opts": [
          "Use the 10s, then take away",
          "Double a fact I know",
          "Times works both ways",
          "Count in jumps"
        ]
      },
      {
        "id": "answer",
        "label": "Answer",
        "ph": "56",
        "opts": [
          "56",
          "54",
          "48",
          "84",
          "81"
        ]
      }
    ],
    "say": "Go round. Passing is fine."
  },
  "realworld": {
    "title": "Where you'd use this",
    "text": "Multipacks, rows of seats, wages per hour, cooking for more people: multiplying is everywhere.",
    "art": rw("coin"),
    "do": {
      "how": "think",
      "ask": "6 packs of 4 cans. How many cans?",
      "a": "24."
    }
  },
  "exit": [
    {
      "q": "9 x 6 =",
      "opts": [
        "54",
        "56",
        "63"
      ],
      "a": 0,
      "why": "9 x 6 = 54."
    },
    {
      "q": "Best quick check for 23 x 14?",
      "opts": [
        "About 20 x 15 = 300",
        "About 2 x 1",
        "Ask someone"
      ],
      "a": 0,
      "why": "Round and check."
    }
  ],
  "driving": {
    "angle": "If we could time travel, should we give the Romans our numbers? Their numbers had no zero.",
    "opts": [
      "Yes",
      "No",
      "It depends"
    ],
    "say": "Try XXIII x XIV."
  }
};
})();
