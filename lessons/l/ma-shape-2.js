/* ==========================================================
   Base 5 Lessons - Maths: Shape, space and measure, step 2
   Hot or not. Lesson bank (2 Dec 2026): taught together on the
   board, with three levels on the working slides. Built by
   lessons/_build/make_em.py from em_specs/ma_shape.py: edit the spec,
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

/* an L shaped room on squared paper, split into two rectangles (u px per metre) */
function lroom(split){
  var u = 60, g = E.grid(900, 560, u);
  var d = "M120 60H480V300H720V480H120Z";
  g += '<path d="' + d + '" fill="#cdeefa" stroke="' + INK + '" stroke-width="6"/>';
  if(split) g += '<path d="M120 300H480" stroke="' + ORANGE + '" stroke-width="6" stroke-dasharray="14 10"/>' + T(300, 190, "A", 50, { a: "middle", f: 1, c: ORANGE }) + T(420, 400, "B", 50, { a: "middle", f: 1, c: ORANGE });
  g += T(300, 45, "6 m", 30, { a: "middle", b: 1 }) + T(80, 280, "7 m", 30, { a: "middle", b: 1 }) + T(420, 520, "10 m", 30, { a: "middle", b: 1 }) + T(760, 395, "3 m", 30, { b: 1 }) + T(500, 285, "4 m", 26, { b: 1 }) + T(600, 285, "", 26, {});
  return S("0 0 900 560", g);
}
/* a measuring jug filled to a level */
function jug(ml){
  var g = '<rect width="500" height="520" rx="24" fill="#e0ecf8"/><path d="M120 60H360V460Q360 480 340 480H140Q120 480 120 460Z" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="5"/>';
  var y = 460 - ml / 1000 * 380;
  g += '<path d="M124 ' + y + 'H356V460Q356 476 340 476H140Q124 476 124 460Z" fill="#7fc8e0" opacity=".8"/>';
  for(var v = 0; v <= 1000; v += 100){ var yy = 460 - v / 1000 * 380; g += '<path d="M360 ' + yy + 'h' + (v % 500 === 0 ? 40 : 24) + '" stroke="' + INK + '" stroke-width="3"/>' + (v % 200 === 0 ? T(410, yy + 9, v + " ml", 24, { b: 1 }) : ""); }
  return S("0 0 500 520", g);
}
/* a simple map with a scale bar */
function scalemap(){
  var g = '<rect width="1100" height="520" fill="#f3ecd6"/>' + E.grid(1100, 520, 100).replace('fill="#f4f8fd"', 'fill="none"');
  g += '<circle cx="200" cy="380" r="26" fill="' + TEAL + '" stroke="' + INK + '" stroke-width="4"/>' + T(200, 390, "A", 28, { a: "middle", f: 1, c: CREAM });
  g += '<circle cx="800" cy="380" r="26" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="4"/>' + T(800, 390, "B", 28, { a: "middle", f: 1, c: CREAM });
  g += '<path class="dash" d="M226 380H774" stroke="' + PINK + '" stroke-width="8"/>';
  g += '<rect x="760" y="440" width="320" height="60" rx="10" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="3"/><path d="M780 470h100" stroke="' + INK + '" stroke-width="8"/>' + T(900, 480, "1 cm : 2 km", 26, { b: 1 });
  return S("0 0 1100 520", g);
}
/* a speed, distance, time triangle */
function sdt(){
  var g = '<rect width="600" height="520" rx="24" fill="#e0ecf8"/><path d="M300 60L540 460H60Z" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="6"/><path d="M160 290H440M300 290V460" stroke="' + INK + '" stroke-width="5"/>';
  g += T(300, 230, "D", 80, { a: "middle", f: 1, c: BLUE }) + T(200, 410, "S", 70, { a: "middle", f: 1, c: ORANGE }) + T(400, 410, "T", 70, { a: "middle", f: 1, c: GREEN });
  return S("0 0 600 520", g);
}

window.B5LESSON = {
  "id": "ma-shape-2",
  "title": "Hot or not",
  "mins": 35,
  "levels": [
    "Pebble",
    "Boulder",
    "Mountain"
  ],
  "cover": {
    "line": "Reading thermometers, comparing temperatures, and what minus numbers really mean.",
    "art": E.thermo(18)
  },
  "words": [
    {
      "w": "Temperature",
      "d": "how hot or cold something is"
    },
    {
      "w": "Degrees Celsius",
      "d": "the unit: C"
    },
    {
      "w": "Below zero",
      "d": "colder than freezing: minus numbers"
    }
  ],
  "warm": {
    "wordle": {
      "word": "FROST",
      "hint": "White and crunchy on a winter morning.",
      "say": "Five letters."
    },
    "wyr": {
      "a": "Live where it is always 35 C",
      "b": "Live where it is always -5 C",
      "twist": "People live in both: Dubai often tops 40 C; parts of Russia drop below -40 C in winter.",
      "say": "Hands up.",
      "artA": opt('<g class="float">' + I("heart", 0, 0, 1.4) + '</g>'),
      "artB": opt('<g class="sway">' + I("clock", 0, 0, 1.4) + '</g>')
    }
  },
  "opener": [
    {
      "take": "-10 C is warmer than -2 C, because 10 is bigger.",
      "flip": "Below zero it flips: -10 is further below freezing, so it is colder. Think of a thermometer: further down means colder."
    }
  ],
  "objective": {
    "formal": "read temperatures from a thermometer, including below zero, and compare them.",
    "mission": "Read any thermometer, and say which is warmer, colder and by how much.",
    "success": [
      "Read a thermometer",
      "Compare two temperatures",
      "Work out the difference"
    ],
    "say": "Three levels on the working slides."
  },
  "sections": [
    {
      "kind": "hook",
      "title": "Read it.",
      "mins": 8,
      "slides": [
        {
          "title": "What does it say?",
          "art": E.thermo(18),
          "artWidth": 360,
          "text": "Find the top of the red line, then the nearest number.",
          "do": {
            "how": "shout",
            "ask": "What temperature?",
            "a": "About 18 C: between 15 and 20, nearer 20."
          }
        },
        {
          "type": "sort",
          "title": "Hot or not?",
          "q": "Sort the temperatures.",
          "bins": [
            "Freezing (0 or below)",
            "Cool",
            "Hot"
          ],
          "cards": [
            {
              "t": "-5 C",
              "b": 0
            },
            {
              "t": "0 C",
              "b": 0
            },
            {
              "t": "10 C",
              "b": 1
            },
            {
              "t": "15 C",
              "b": 1
            },
            {
              "t": "30 C",
              "b": 2
            },
            {
              "t": "38 C",
              "b": 2
            }
          ],
          "why": "Water freezes at 0 C. Body temperature is about 37 C."
        }
      ],
      "check": {
        "q": "Water freezes at...",
        "opts": [
          "0 C",
          "10 C",
          "100 C"
        ],
        "a": 0,
        "why": "0 C."
      }
    },
    {
      "kind": "explore",
      "title": "Compare.",
      "mins": 13,
      "slides": [
        {
          "type": "tiers",
          "title": "Which is colder?",
          "tiers": [
            {
              "q": "5 C or 12 C?",
              "a": "5 C."
            },
            {
              "q": "-3 C or 2 C? By how much?",
              "a": "-3 C is colder by 5 degrees."
            },
            {
              "q": "Oslo is -8 C, London is 6 C. Difference?",
              "a": "14 degrees (8 below zero plus 6 above)."
            }
          ],
          "do": "Hold up 1, 2 or 3 fingers for your level, then have a go in your head. Thumbs up when you have it."
        },
        {
          "type": "tiers",
          "title": "Changes",
          "tiers": [
            {
              "q": "It is 4 C and gets 3 degrees warmer. New temperature?",
              "a": "7 C."
            },
            {
              "q": "It is 2 C and drops 5 degrees overnight. New temperature?",
              "a": "-3 C."
            },
            {
              "q": "At dawn it is -6 C. By noon it is 9 C. How much did it rise?",
              "a": "15 degrees."
            }
          ],
          "do": "Pick a level, whisper your answer to the person next to you, then Jay picks someone to share."
        },
        {
          "type": "hot",
          "take": "A temperature can never be colder than -100 C.",
          "flip": "Antarctica has hit about -89 C. Space gets near -270 C. There is a limit, absolute zero, at -273 C."
        }
      ],
      "check": {
        "q": "Which is warmest?",
        "opts": [
          "3 C",
          "-1 C",
          "-7 C"
        ],
        "a": 0,
        "why": "3 C is above zero."
      }
    },
    {
      "kind": "explain",
      "title": "Count across zero.",
      "mins": 6,
      "slides": [
        {
          "title": "The zero trick",
          "pts": [
            "Count from the cold one up to zero",
            "Then from zero up to the warm one",
            "Add the two"
          ],
          "build": true,
          "ptsFrom": 1,
          "art": E.line(-10, 10, { step: 2, marks: [[-4, "-4", BLUE], [6, "6", ORANGE]] }),
          "do": {
            "how": "shout",
            "ask": "Difference between -4 C and 6 C?",
            "a": "4 up to zero, 6 more: 10 degrees."
          }
        }
      ]
    }
  ],
  "make": {
    "title": "Weather card",
    "intro": "Everyone picks a place, its temperature today, and whether they would want to be there.",
    "fields": [
      {
        "id": "place",
        "label": "Place",
        "ph": "Iceland",
        "opts": [
          "Iceland",
          "Spain",
          "Here",
          "Antarctica",
          "Egypt"
        ]
      },
      {
        "id": "temp",
        "label": "Temperature",
        "ph": "-2 C",
        "opts": [
          "-10 C",
          "-2 C",
          "8 C",
          "18 C",
          "32 C"
        ]
      },
      {
        "id": "go",
        "label": "Would I go?",
        "ph": "Yes",
        "opts": [
          "Yes",
          "No",
          "Only with a coat",
          "Only with sun cream"
        ]
      }
    ],
    "say": "Go round. Passing is fine."
  },
  "realworld": {
    "title": "Where you'd use this",
    "text": "Weather forecasts, cooking, fridges and freezers, and knowing when it is icy outside.",
    "art": rw("cloud"),
    "do": {
      "how": "think",
      "ask": "What temperature is a fridge?",
      "a": "About 4 C. A freezer is about -18 C."
    }
  },
  "exit": [
    {
      "q": "Colder: -9 C or -2 C?",
      "opts": [
        "-9 C",
        "-2 C"
      ],
      "a": 0,
      "why": "Further below zero.",
      "fixed": true
    },
    {
      "q": "From -3 C to 5 C is a rise of...",
      "opts": [
        "8 degrees",
        "2 degrees",
        "5 degrees"
      ],
      "a": 0,
      "why": "3 + 5."
    }
  ],
  "driving": {
    "angle": "If we could time travel to the Ice Age, about -10 C on average, should we?",
    "opts": [
      "Yes, with a coat",
      "No chance",
      "It depends"
    ],
    "say": "What would you pack?"
  }
};
})();
