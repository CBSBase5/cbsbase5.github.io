/* ==========================================================
   Base 5 Lessons - Maths: Number and calculation, step 3
   Number sense. Lesson bank (2 Dec 2026): taught together on the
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
  "id": "ma-number-3",
  "title": "Number sense",
  "mins": 35,
  "levels": [
    "Mild",
    "Medium",
    "Spicy"
  ],
  "cover": {
    "line": "Factors and multiples, rounding, and estimating: the tools that tell you if an answer makes sense.",
    "art": E.line(0, 100, { step: 10, marks: [[47, "47", ORANGE], [50, "50", BLUE]] })
  },
  "words": [
    {
      "w": "Factor",
      "d": "a number that divides exactly into another"
    },
    {
      "w": "Multiple",
      "d": "a number in another's times table"
    },
    {
      "w": "Round",
      "d": "change to a nearby, simpler number"
    }
  ],
  "warm": {
    "wordle": {
      "word": "ROUND",
      "hint": "47 to the nearest ten.",
      "say": "Five letters."
    },
    "wyr": {
      "a": "Always round up your wages",
      "b": "Always round down your bills",
      "twist": "Either way you win. Shops love 9.99 because our brains round it down to 9.",
      "say": "Hands up.",
      "artA": opt('<g class="float">' + I("coin", 0, 0, 1.4) + '</g>'),
      "artB": opt('<g class="sway">' + I("heart", 0, 0, 1.4) + '</g>')
    }
  },
  "opener": [
    {
      "take": "Rounding is just making the answer wrong on purpose.",
      "flip": "It is making it simpler on purpose. 'About 50 people' is more useful at a glance than '47 people' when you are ordering pizza."
    }
  ],
  "objective": {
    "formal": "find factors and multiples, round numbers and estimate answers.",
    "mission": "Use factors, rounding and estimating to get a feel for numbers before you calculate.",
    "success": [
      "Find factors or multiples",
      "Round to the nearest 10 or 100",
      "Estimate an answer"
    ],
    "say": "Three levels on the working slides."
  },
  "sections": [
    {
      "kind": "hook",
      "title": "Nearest ten.",
      "mins": 8,
      "slides": [
        {
          "title": "47 on the line",
          "art": E.line(0, 100, { step: 10, marks: [[47, "47", ORANGE]] }),
          "stack": true,
          "artWidth": 1200,
          "do": {
            "how": "point",
            "ask": "Is 47 closer to 40 or 50?",
            "a": "50. It is 3 away from 50 and 7 away from 40."
          }
        }
      ],
      "check": {
        "q": "65 rounded to the nearest 10 is...",
        "opts": [
          "70",
          "60",
          "65"
        ],
        "a": 0,
        "why": "5 rounds up."
      }
    },
    {
      "kind": "explore",
      "title": "Three tools.",
      "mins": 13,
      "slides": [
        {
          "type": "tiers",
          "title": "Factors, rounding, estimating",
          "tiers": [
            {
              "q": "Factors: which numbers divide exactly into 12?",
              "a": "1, 2, 3, 4, 6, 12."
            },
            {
              "q": "Round 3,462 to the nearest 100.",
              "a": "3,500."
            },
            {
              "q": "Estimate 4.9 x 61 by rounding first.",
              "a": "5 x 60 = 300 (exact is 298.9)."
            }
          ],
          "do": "Pick a level, whisper your answer to the person next to you, then Jay picks someone to share."
        },
        {
          "type": "tiers",
          "title": "Multiples and real life",
          "tiers": [
            {
              "q": "List the first five multiples of 6.",
              "a": "6, 12, 18, 24, 30."
            },
            {
              "q": "Round 18.7 kg to the nearest kilogram.",
              "a": "19 kg."
            },
            {
              "q": "A shop sells 198 tickets at 4.95 each. Estimate the takings, and say if it is too high or too low.",
              "a": "200 x 5 = 1,000 pounds. Slightly too high, because both numbers were rounded up."
            }
          ],
          "do": "Have a go on paper or a mini whiteboard. Hold it up when Jay counts down from 3."
        },
        {
          "type": "hot",
          "take": "1 is a factor of every whole number.",
          "flip": "True! Every whole number divides by 1. Hot takes can be right too."
        }
      ],
      "check": {
        "q": "A multiple of 4 is...",
        "opts": [
          "28",
          "30",
          "18"
        ],
        "a": 0,
        "why": "4 x 7 = 28."
      }
    },
    {
      "kind": "explain",
      "title": "Estimate first.",
      "mins": 6,
      "slides": [
        {
          "title": "The sense check",
          "pts": [
            "Round the numbers",
            "Do the easy sum",
            "Compare with your real answer"
          ],
          "build": true,
          "ptsFrom": 1,
          "art": S("0 0 600 460", '<rect width="600" height="460" rx="30" fill="#e0ecf8"/>' + A.jay(300, 340, 1.8, "happy")),
          "do": {
            "how": "think",
            "ask": "Jay says 31 x 19 = 5,890. Estimate: is he right?",
            "a": "30 x 20 = 600. 5,890 is ten times too big. Jay needs a sense check."
          }
        }
      ]
    }
  ],
  "make": {
    "title": "Number sense card",
    "intro": "Everyone picks a tool and a real number to use it on.",
    "fields": [
      {
        "id": "tool",
        "label": "My tool",
        "ph": "Rounding",
        "opts": [
          "Factors",
          "Multiples",
          "Rounding",
          "Estimating"
        ]
      },
      {
        "id": "num",
        "label": "The number",
        "ph": "47",
        "opts": [
          "47",
          "3,462",
          "18.7",
          "12",
          "198 x 4.95"
        ]
      },
      {
        "id": "result",
        "label": "My result",
        "ph": "About 50",
        "opts": [
          "About 50",
          "3,500",
          "19",
          "1, 2, 3, 4, 6, 12",
          "About 1,000"
        ]
      }
    ],
    "say": "Go round. Passing is fine."
  },
  "realworld": {
    "title": "Where you'd use this",
    "text": "Checking a till receipt, guessing the total in a trolley, spotting a price that looks wrong: estimating catches mistakes before they cost you.",
    "art": rw("coin"),
    "do": {
      "how": "think",
      "ask": "3 items at 1.99 each. About how much?",
      "a": "About 6 pounds."
    }
  },
  "exit": [
    {
      "q": "Round 82 to the nearest 10.",
      "opts": [
        "80",
        "90",
        "100"
      ],
      "a": 0,
      "why": "82 is closer to 80."
    },
    {
      "q": "Estimate 19 x 5.",
      "opts": [
        "About 100",
        "About 10",
        "About 1,000"
      ],
      "a": 0,
      "why": "20 x 5."
    }
  ],
  "driving": {
    "angle": "If we could time travel 1,000 years, roughly how many birthdays would that be? Estimate first.",
    "opts": [
      "About 100",
      "About 1,000",
      "About 10,000"
    ],
    "say": "One a year: 1,000."
  }
};
})();
