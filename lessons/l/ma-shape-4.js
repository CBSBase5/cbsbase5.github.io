/* ==========================================================
   Base 5 Lessons - Maths: Shape, space and measure, step 3
   Read the scale. Lesson bank (2 Dec 2026): taught together on the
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
  "id": "ma-shape-4",
  "title": "Read the scale",
  "mins": 35,
  "levels": [
    "Pebble",
    "Boulder",
    "Mountain"
  ],
  "cover": {
    "line": "Rulers, jugs, kitchen scales and maps: every scale has a secret step size. Find it, and you can read anything.",
    "art": jug(600)
  },
  "words": [
    {
      "w": "Scale",
      "d": "the numbered marks on a measuring tool"
    },
    {
      "w": "Interval",
      "d": "how much each small mark is worth"
    },
    {
      "w": "Map scale",
      "d": "how far 1 cm on the map is for real"
    }
  ],
  "warm": {
    "wordle": {
      "word": "SCALE",
      "hint": "Marks on a jug, or the size of a map.",
      "say": "Five letters."
    },
    "wyr": {
      "a": "Bake a cake with no measuring jug",
      "b": "Walk somewhere new with no map scale",
      "twist": "Both go wrong fast. Guessing 300 ml instead of 200 ml, or 2 km instead of 20.",
      "say": "Hands up.",
      "artA": opt('<g class="float">' + I("book", 0, 0, 1.4) + '</g>'),
      "artB": opt('<g class="sway">' + I("walk", 0, 0, 1.4) + '</g>')
    }
  },
  "opener": [
    {
      "take": "Every small mark on a scale is worth 1.",
      "flip": "On this jug each small mark is 100 ml. On kitchen scales it might be 20 g. Always work out the step size first."
    }
  ],
  "objective": {
    "formal": "read scales with different intervals, and use a map scale to find real distances.",
    "mission": "Crack the step size on any scale, then use a map scale to find real distances.",
    "success": [
      "Find the interval",
      "Read between numbered marks",
      "Use a map scale"
    ],
    "say": "Three levels on the working slides."
  },
  "sections": [
    {
      "kind": "hook",
      "title": "Find the step.",
      "mins": 8,
      "slides": [
        {
          "title": "How much water?",
          "art": jug(600),
          "artWidth": 460,
          "text": "The numbered marks go up in 200s. How many small steps between them?",
          "do": {
            "how": "shout",
            "ask": "How much water?",
            "a": "600 ml. Each small mark is 100 ml."
          }
        }
      ],
      "check": {
        "q": "From 0 to 200 in 2 steps, each step is...",
        "opts": [
          "100",
          "2",
          "200"
        ],
        "a": 0,
        "why": "200 / 2."
      }
    },
    {
      "kind": "explore",
      "title": "Scales and maps.",
      "mins": 13,
      "slides": [
        {
          "type": "tiers",
          "title": "Read it",
          "tiers": [
            {
              "q": "A ruler: 0, 1, 2 cm with 10 marks between each. What is one small mark?",
              "a": "1 mm (0.1 cm)."
            },
            {
              "q": "Kitchen scales: 0 to 100 g has 5 steps. The arrow is 3 steps past 200 g. Reading?",
              "a": "Each step is 20 g: 200 + 60 = 260 g."
            },
            {
              "q": "A scale goes 0 to 1 kg in 4 steps. The arrow is halfway between the 2nd and 3rd step. Reading?",
              "a": "Steps are 250 g: between 500 and 750, so 625 g."
            }
          ],
          "do": "Hold up 1, 2 or 3 fingers for your level, then have a go in your head. Thumbs up when you have it."
        },
        {
          "title": "The map scale",
          "art": scalemap(),
          "artWidth": 1000,
          "stack": true,
          "do": {
            "how": "shout",
            "ask": "A to B is 6 cm on the map. Scale 1 cm : 2 km. Real distance?",
            "a": "6 x 2 = 12 km."
          }
        },
        {
          "type": "tiers",
          "title": "Map maths",
          "tiers": [
            {
              "q": "Scale 1 cm : 1 km. 4 cm on the map. Real?",
              "a": "4 km."
            },
            {
              "q": "Scale 1 cm : 500 m. 7 cm on the map. Real, in km?",
              "a": "3,500 m = 3.5 km."
            },
            {
              "q": "Scale 1 : 25,000. 8 cm on the map. Real distance in km?",
              "a": "8 x 25,000 = 200,000 cm = 2 km."
            }
          ],
          "do": "Pick a level, whisper your answer to the person next to you, then Jay picks someone to share."
        }
      ],
      "check": {
        "q": "1 cm : 2 km, 3 cm on the map is...",
        "opts": [
          "6 km",
          "5 km",
          "3 km"
        ],
        "a": 0,
        "why": "3 x 2."
      }
    },
    {
      "kind": "explain",
      "title": "Step size first.",
      "mins": 6,
      "slides": [
        {
          "title": "Any scale",
          "pts": [
            "Find two numbered marks",
            "Count the steps between",
            "Divide: that is one step",
            "Count on to the arrow"
          ],
          "build": true,
          "ptsFrom": 1,
          "art": jug(300),
          "artWidth": 400,
          "do": {
            "how": "shout",
            "ask": "Read the jug now.",
            "a": "300 ml."
          }
        }
      ]
    }
  ],
  "make": {
    "title": "Scale card",
    "intro": "Everyone picks a tool and reads a value off it.",
    "fields": [
      {
        "id": "tool",
        "label": "Tool",
        "ph": "Jug",
        "opts": [
          "Ruler",
          "Jug",
          "Kitchen scales",
          "Map"
        ]
      },
      {
        "id": "step",
        "label": "One step is worth",
        "ph": "100 ml",
        "opts": [
          "1 mm",
          "100 ml",
          "20 g",
          "250 g",
          "2 km"
        ]
      },
      {
        "id": "read",
        "label": "My reading",
        "ph": "600 ml",
        "opts": [
          "600 ml",
          "260 g",
          "12 km",
          "7.5 cm"
        ]
      }
    ],
    "say": "Go round. Passing is fine."
  },
  "realworld": {
    "title": "Where you'd use this",
    "text": "Cooking, medicine spoons, petrol gauges, and walking routes: reading the scale right keeps things safe.",
    "art": rw("map"),
    "do": {
      "how": "think",
      "ask": "Where would a wrong reading be dangerous?",
      "a": "Medicine doses, petrol, speed."
    }
  },
  "exit": [
    {
      "q": "0 to 50 in 5 steps: one step is...",
      "opts": [
        "10",
        "5",
        "50"
      ],
      "a": 0,
      "why": "50 / 5."
    },
    {
      "q": "1 cm : 3 km, 4 cm is...",
      "opts": [
        "12 km",
        "7 km",
        "4 km"
      ],
      "a": 0,
      "why": "4 x 3."
    }
  ],
  "driving": {
    "angle": "If we could time travel, should we bring a map of today's roads to 1800?",
    "opts": [
      "Yes",
      "No",
      "It depends"
    ],
    "say": "The scale would still work; the roads would not."
  }
};
})();
