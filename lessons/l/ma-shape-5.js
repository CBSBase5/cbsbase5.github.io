/* ==========================================================
   Base 5 Lessons - Maths: Shape, space and measure, step 4
   Draw it to scale. Lesson bank (2 Dec 2026): taught together on the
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
  "id": "ma-shape-5",
  "title": "Draw it to scale",
  "mins": 35,
  "levels": [
    "Pebble",
    "Boulder",
    "Mountain"
  ],
  "cover": {
    "line": "Scale drawings: shrink every length by the same amount, then use the scale to find the real thing.",
    "art": lroom(false)
  },
  "words": [
    {
      "w": "Scale drawing",
      "d": "a drawing where every length is shrunk by the same amount"
    },
    {
      "w": "Ratio",
      "d": "1 : 50 means 1 on the drawing is 50 for real"
    },
    {
      "w": "Scale factor",
      "d": "how many times bigger or smaller"
    }
  ],
  "warm": {
    "wordle": {
      "word": "RATIO",
      "hint": "1 : 50.",
      "say": "Five letters."
    },
    "wyr": {
      "a": "Live in a 1 : 10 scale model house",
      "b": "Live in a 10 : 1 scale giant house",
      "twist": "The model house would make you 10 times too big for it. The giant one: a sofa 9 metres tall.",
      "say": "Hands up.",
      "artA": opt('<g class="float">' + I("house", 0, 0, 1.4) + '</g>'),
      "artB": opt('<g class="sway">' + I("heart", 0, 0, 1.4) + '</g>')
    }
  },
  "opener": [
    {
      "take": "In a scale drawing, only the long sides need shrinking.",
      "flip": "Every length shrinks by the same amount, or the shape goes wrong: a square room becomes a corridor."
    }
  ],
  "objective": {
    "formal": "make and use scale drawings with scales written as ratios.",
    "mission": "Shrink a room onto paper at a set scale, then use a drawing to find real sizes.",
    "success": [
      "Use a scale like 1 : 50",
      "Draw lengths to scale",
      "Find real sizes from a drawing"
    ],
    "say": "Three levels on the working slides."
  },
  "sections": [
    {
      "kind": "hook",
      "title": "Shrink it.",
      "mins": 8,
      "slides": [
        {
          "type": "predict",
          "title": "The bedroom",
          "q": "A bedroom is 4 m long. Scale 1 cm : 1 m. How long on the drawing?",
          "opts": [
            "4 cm",
            "40 cm",
            "1 cm",
            "400 cm"
          ],
          "a": 0,
          "why": "Every metre becomes 1 cm. 400 cm is the real size."
        }
      ],
      "check": {
        "q": "1 : 50 means...",
        "opts": [
          "1 cm on paper is 50 cm for real",
          "50 cm on paper is 1 cm for real",
          "Divide by 1"
        ],
        "a": 0,
        "why": "Drawing first, real second."
      }
    },
    {
      "kind": "explore",
      "title": "Both ways.",
      "mins": 13,
      "slides": [
        {
          "type": "tiers",
          "title": "Real to drawing",
          "tiers": [
            {
              "q": "Scale 1 cm : 1 m. A wall is 6 m. Drawing?",
              "a": "6 cm."
            },
            {
              "q": "Scale 1 : 50. A wall is 3 m (300 cm). Drawing?",
              "a": "300 / 50 = 6 cm."
            },
            {
              "q": "Scale 1 : 50. A room is 4.5 m by 3.2 m. Drawing size?",
              "a": "9 cm by 6.4 cm."
            }
          ],
          "do": "Hold up 1, 2 or 3 fingers for your level, then have a go in your head. Thumbs up when you have it."
        },
        {
          "type": "tiers",
          "title": "Drawing to real",
          "tiers": [
            {
              "q": "Scale 1 cm : 2 m. A line is 5 cm. Real?",
              "a": "10 m."
            },
            {
              "q": "Scale 1 : 100. A door is 0.9 cm wide on the plan. Real width?",
              "a": "90 cm."
            },
            {
              "q": "On a 1 : 200 plan a garden is 7.5 cm by 4 cm. Real area in square metres?",
              "a": "15 m by 8 m = 120 square metres."
            }
          ],
          "do": "Pick a level, whisper your answer to the person next to you, then Jay picks someone to share."
        },
        {
          "type": "hot",
          "take": "If the lengths are 50 times smaller, the area is 50 times smaller too.",
          "flip": "Area shrinks by 50 x 50 = 2,500 times. Lengths and areas do not scale the same way."
        }
      ],
      "check": {
        "q": "1 : 100, 3 cm on the plan is...",
        "opts": [
          "3 m",
          "30 m",
          "300 m"
        ],
        "a": 0,
        "why": "300 cm = 3 m."
      }
    },
    {
      "kind": "explain",
      "title": "Check it.",
      "mins": 6,
      "slides": [
        {
          "title": "The checklist",
          "pts": [
            "Same units first (m to cm)",
            "Divide to shrink, multiply to grow",
            "Every length, same scale",
            "Label the scale"
          ],
          "build": true,
          "ptsFrom": 1,
          "art": lroom(true),
          "artWidth": 700,
          "do": {
            "how": "shout",
            "ask": "Draw the 10 m wall of this room at 1 cm : 2 m. How long?",
            "a": "5 cm."
          }
        }
      ]
    }
  ],
  "make": {
    "title": "Scale plan card",
    "intro": "Everyone picks a room, a scale, and the drawn length of its longest wall.",
    "fields": [
      {
        "id": "room",
        "label": "Room",
        "ph": "Bedroom (4 m)",
        "opts": [
          "Bedroom (4 m)",
          "Base 5 (8 m)",
          "A garden (15 m)",
          "The hall (10 m)"
        ]
      },
      {
        "id": "scale",
        "label": "Scale",
        "ph": "1 cm : 1 m",
        "opts": [
          "1 cm : 1 m",
          "1 cm : 2 m",
          "1 : 50",
          "1 : 100"
        ]
      },
      {
        "id": "drawn",
        "label": "Longest wall on paper",
        "ph": "4 cm",
        "opts": [
          "4 cm",
          "5 cm",
          "8 cm",
          "7.5 cm"
        ]
      }
    ],
    "say": "Go round. Passing is fine."
  },
  "realworld": {
    "title": "Where you'd use this",
    "text": "Architects, kitchen fitters, game level designers and estate agents all use scale drawings.",
    "art": rw("map"),
    "do": {
      "how": "think",
      "ask": "Which job would you use this in?",
      "a": "Any answer."
    }
  },
  "exit": [
    {
      "q": "1 : 50, a 2 m wall drawn is...",
      "opts": [
        "4 cm",
        "100 cm",
        "25 cm"
      ],
      "a": 0,
      "why": "200 / 50."
    },
    {
      "q": "1 cm : 5 m, 3 cm is...",
      "opts": [
        "15 m",
        "8 m",
        "3 m"
      ],
      "a": 0,
      "why": "3 x 5."
    }
  ],
  "driving": {
    "angle": "If we could time travel, should we bring Roman engineers a scale drawing of a skyscraper?",
    "opts": [
      "Yes",
      "No",
      "It depends"
    ],
    "say": "Could they build it?"
  }
};
})();
