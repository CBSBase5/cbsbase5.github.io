/* ==========================================================
   Base 5 Lessons - Maths: Number and calculation, step 4
   Estimate first. Lesson bank (2 Dec 2026): taught together on the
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
  "id": "ma-number-4",
  "title": "Estimate first",
  "mins": 35,
  "levels": [
    "Mild",
    "Medium",
    "Spicy"
  ],
  "cover": {
    "line": "Rough answers that catch mistakes: rounding to one significant figure, then checking.",
    "art": E.line(0, 1, { step: 0.1, marks: [[0.47, "0.47", ORANGE]] })
  },
  "words": [
    {
      "w": "Significant figure",
      "d": "the first digit that is not zero"
    },
    {
      "w": "Estimate",
      "d": "a rough answer from rounded numbers"
    },
    {
      "w": "Inverse",
      "d": "the opposite operation, used to check"
    }
  ],
  "warm": {
    "wordle": {
      "word": "GUESS",
      "hint": "An estimate's less careful cousin.",
      "say": "Five letters."
    },
    "wyr": {
      "a": "Be roughly right every time",
      "b": "Be exactly right half the time",
      "twist": "Engineers and shoppers mostly pick the first. Exactly right half the time means you never know which half.",
      "say": "Hands up.",
      "artA": opt('<g class="float">' + I("clock", 0, 0, 1.4) + '</g>'),
      "artB": opt('<g class="sway">' + I("star", 0, 0, 1.4) + '</g>')
    }
  },
  "opener": [
    {
      "take": "An estimate and a guess are the same thing.",
      "flip": "A guess has no method. An estimate rounds the real numbers and does the real sum. That is why it catches mistakes."
    }
  ],
  "objective": {
    "formal": "estimate answers by rounding to one significant figure and use inverse operations to check.",
    "mission": "Round to one significant figure, estimate, and check answers like an exam marker.",
    "success": [
      "Round to 1 significant figure",
      "Estimate a calculation",
      "Check with the inverse"
    ],
    "say": "Three levels on the working slides."
  },
  "sections": [
    {
      "kind": "hook",
      "title": "One significant figure.",
      "mins": 8,
      "slides": [
        {
          "type": "sort",
          "title": "Round to 1 s.f.",
          "q": "Sort by what they round to.",
          "bins": [
            "About 400",
            "About 0.5",
            "About 3,000"
          ],
          "cards": [
            {
              "t": "387",
              "b": 0
            },
            {
              "t": "412",
              "b": 0
            },
            {
              "t": "0.47",
              "b": 1
            },
            {
              "t": "0.53",
              "b": 1
            },
            {
              "t": "2,950",
              "b": 2
            },
            {
              "t": "3,410",
              "b": 2
            }
          ],
          "why": "Look at the first digit that is not zero, then round it. Zeros at the front never count.",
          "say": "0.47 catches people out."
        }
      ],
      "check": {
        "q": "6,840 to 1 s.f. is...",
        "opts": [
          "7,000",
          "6,800",
          "6,000"
        ],
        "a": 0,
        "why": "First digit 6, next is 8: round up."
      }
    },
    {
      "kind": "explore",
      "title": "Estimate and check.",
      "mins": 13,
      "slides": [
        {
          "type": "tiers",
          "title": "Estimate",
          "tiers": [
            {
              "q": "Estimate 52 x 19.",
              "a": "50 x 20 = 1,000."
            },
            {
              "q": "Estimate 4.12 x 9.87 / 2.1.",
              "a": "4 x 10 / 2 = 20."
            },
            {
              "q": "Estimate 0.48 x 612 / 0.29.",
              "a": "0.5 x 600 / 0.3 = 300 / 0.3 = 1,000."
            }
          ],
          "do": "Pick a level, whisper your answer to the person next to you, then Jay picks someone to share."
        },
        {
          "type": "tiers",
          "title": "Check it",
          "tiers": [
            {
              "q": "Check 84 / 4 = 21 with the inverse.",
              "a": "21 x 4 = 84. Correct."
            },
            {
              "q": "Someone says 38 x 52 = 976. Is it likely? Why?",
              "a": "No: 40 x 50 = 2,000, so 976 is far too small."
            },
            {
              "q": "A bill says 7 meals at 12.85 cost 189.95. Check it two ways.",
              "a": "Estimate 7 x 13 = 91, so 189.95 is about double: wrong. Exact: 7 x 12.85 = 89.95."
            }
          ],
          "do": "Have a go on paper or a mini whiteboard. Hold it up when Jay counts down from 3."
        },
        {
          "type": "hot",
          "take": "If the calculator says it, it must be right.",
          "flip": "Calculators do exactly what you type. One wrong key and the answer is confidently wrong. Estimates catch typos."
        }
      ],
      "check": {
        "q": "The inverse of multiplying is...",
        "opts": [
          "Dividing",
          "Adding",
          "Rounding"
        ],
        "a": 0,
        "why": "Divide to check."
      }
    },
    {
      "kind": "explain",
      "title": "The marker's routine.",
      "mins": 6,
      "slides": [
        {
          "title": "Every answer, every time",
          "pts": [
            "Round each number to 1 s.f.",
            "Estimate",
            "Calculate",
            "Compare, then check with the inverse"
          ],
          "build": true,
          "ptsFrom": 1,
          "art": S("0 0 600 460", '<rect width="600" height="460" rx="30" fill="#e0ecf8"/>' + A.jay(300, 340, 1.8, "happy")),
          "do": {
            "how": "think",
            "ask": "Which step do most people skip?",
            "a": "Comparing: they estimate, then ignore it."
          }
        }
      ]
    }
  ],
  "make": {
    "title": "Estimate card",
    "intro": "Everyone picks a calculation, writes the estimate, and says how they would check.",
    "fields": [
      {
        "id": "calc",
        "label": "Calculation",
        "ph": "52 x 19",
        "opts": [
          "52 x 19",
          "4.12 x 9.87",
          "612 / 0.29",
          "7 x 12.85"
        ]
      },
      {
        "id": "est",
        "label": "My estimate",
        "ph": "1,000",
        "opts": [
          "1,000",
          "40",
          "2,000",
          "91"
        ]
      },
      {
        "id": "check",
        "label": "How I would check",
        "ph": "Inverse",
        "opts": [
          "Inverse",
          "Compare to the estimate",
          "Both"
        ]
      }
    ],
    "say": "Go round. Passing is fine."
  },
  "realworld": {
    "title": "Where you'd use this",
    "text": "GCSE and Functional Skills papers give marks for estimates, and every till receipt and bank statement deserves a quick estimate.",
    "art": rw("coin"),
    "do": {
      "how": "think",
      "ask": "When did you last check a receipt?",
      "a": "No wrong answer."
    }
  },
  "exit": [
    {
      "q": "0.38 to 1 s.f.",
      "opts": [
        "0.4",
        "0.3",
        "0"
      ],
      "a": 0,
      "why": "First digit 3, next 8: round up."
    },
    {
      "q": "Estimate 29 x 31.",
      "opts": [
        "900",
        "60",
        "9,000"
      ],
      "a": 0,
      "why": "30 x 30."
    }
  ],
  "driving": {
    "angle": "If we could time travel, should mathematicians in the past have trusted machines to do sums for them?",
    "opts": [
      "Yes",
      "No",
      "It depends"
    ],
    "say": "Who checks the machine?"
  }
};
})();
