/* ==========================================================
   Base 5 Lessons - Maths: Shape, space and measure, step 2
   Floors and kit. Lesson bank (2 Dec 2026): taught together on the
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
  "id": "ma-shape-3",
  "title": "Floors and kit",
  "mins": 35,
  "levels": [
    "Pebble",
    "Boulder",
    "Mountain"
  ],
  "cover": {
    "line": "Areas of L shaped rooms, and working out how much kit you need and what it costs.",
    "art": lroom(false)
  },
  "words": [
    {
      "w": "Compound shape",
      "d": "a shape made of simpler shapes"
    },
    {
      "w": "Area",
      "d": "flat space inside, in square units"
    },
    {
      "w": "Round up",
      "d": "buy whole packs, even if you need part of one"
    }
  ],
  "warm": {
    "wordle": {
      "word": "CARPET",
      "hint": "Sold by the square metre.",
      "say": "Six letters."
    },
    "wyr": {
      "a": "Carpet a whole house",
      "b": "Paint a whole house",
      "twist": "Both need area: carpet for floors, paint for walls. Painters subtract windows and doors.",
      "say": "Hands up.",
      "artA": opt('<g class="float">' + I("house", 0, 0, 1.4) + '</g>'),
      "artB": opt('<g class="sway">' + I("bolt", 0, 0, 1.4) + '</g>')
    }
  },
  "opener": [
    {
      "take": "If you need 2.1 tins of paint, buy 2.",
      "flip": "Then you run out on the last wall. You can only buy whole tins: always round up for kit."
    }
  ],
  "objective": {
    "formal": "find the area of compound shapes and calculate quantities and costs.",
    "mission": "Split an L shaped room into rectangles, find the floor area, then work out the kit and the cost.",
    "success": [
      "Split an L shape into rectangles",
      "Add the areas",
      "Work out packs and cost"
    ],
    "say": "Three levels on the working slides."
  },
  "sections": [
    {
      "kind": "hook",
      "title": "Split it.",
      "mins": 8,
      "slides": [
        {
          "title": "The L shaped room",
          "art": lroom(true),
          "artWidth": 820,
          "text": "Split it into two rectangles, find each area, add them.",
          "do": {
            "how": "shout",
            "ask": "Area of A? Area of B? Total?",
            "a": "A: 6 x 4 = 24. B: 10 x 3 = 30. Total 54 square metres."
          }
        }
      ],
      "check": {
        "q": "To find the area of an L shape...",
        "opts": [
          "Split it into rectangles and add",
          "Multiply all the sides",
          "Measure the diagonal"
        ],
        "a": 0,
        "why": "Split and add."
      }
    },
    {
      "kind": "explore",
      "title": "Area and kit.",
      "mins": 13,
      "slides": [
        {
          "type": "tiers",
          "title": "Compound areas",
          "tiers": [
            {
              "q": "Two rectangles: 4 x 3 and 2 x 2. Total area?",
              "a": "12 + 4 = 16 square metres."
            },
            {
              "q": "An L shape: 8 m x 5 m with a 3 m x 2 m corner cut out. Area?",
              "a": "40 - 6 = 34 square metres."
            },
            {
              "q": "Show two different ways to split the L shaped room into rectangles, and check both give 54.",
              "a": "Across: 6 x 4 + 10 x 3 = 54. Down: 6 x 7 + 4 x 3 = 42 + 12 = 54."
            }
          ],
          "do": "Hold up 1, 2 or 3 fingers for your level, then have a go in your head. Thumbs up when you have it."
        },
        {
          "type": "tiers",
          "title": "Packs and cost",
          "tiers": [
            {
              "q": "Flooring comes in packs that cover 2 square metres. A room is 12 square metres. How many packs?",
              "a": "6 packs."
            },
            {
              "q": "Packs cover 2.5 square metres. Room is 54 square metres. How many packs?",
              "a": "54 / 2.5 = 21.6, so 22 packs."
            },
            {
              "q": "22 packs at 18.50 each, plus 10% for waste rounded up to whole packs. Total cost?",
              "a": "22 + 2.2 = 24.2, round to 25 packs: 25 x 18.50 = 462.50 pounds."
            }
          ],
          "do": "Pick a level, whisper your answer to the person next to you, then Jay picks someone to share."
        },
        {
          "type": "hot",
          "take": "Shops round up their packs to cheat you.",
          "flip": "Packs are fixed sizes; rounding up is just maths. Builders even add extra for cuts and mistakes on purpose."
        }
      ],
      "check": {
        "q": "You need 3.2 packs. You buy...",
        "opts": [
          "4",
          "3",
          "3.2"
        ],
        "a": 0,
        "why": "Whole packs: round up."
      }
    },
    {
      "kind": "explain",
      "title": "The kit routine.",
      "mins": 6,
      "slides": [
        {
          "title": "Every job",
          "pts": [
            "Find the area",
            "Divide by what one pack covers",
            "Round up",
            "Times by the price"
          ],
          "build": true,
          "ptsFrom": 1,
          "art": S("0 0 600 460", '<rect width="600" height="460" rx="30" fill="#e0ecf8"/>' + I("briefcase", 300, 380, 2.4)),
          "do": {
            "how": "think",
            "ask": "Which step do people forget?",
            "a": "Rounding up."
          }
        }
      ]
    }
  ],
  "make": {
    "title": "Room makeover card",
    "intro": "Everyone picks a room, a kit, and how many packs for 54 square metres.",
    "fields": [
      {
        "id": "room",
        "label": "Room",
        "ph": "Bedroom",
        "opts": [
          "Bedroom",
          "Games room",
          "Base 5",
          "A den"
        ]
      },
      {
        "id": "kit",
        "label": "Kit",
        "ph": "Carpet",
        "opts": [
          "Carpet",
          "Laminate",
          "Tiles",
          "Paint"
        ]
      },
      {
        "id": "packs",
        "label": "Packs at 2.5 square metres each",
        "ph": "22",
        "opts": [
          "21",
          "21.6",
          "22",
          "25"
        ]
      }
    ],
    "say": "Go round. Passing is fine."
  },
  "realworld": {
    "title": "Where you'd use this",
    "text": "Decorating, flooring, turfing a garden, tiling a bathroom: every job starts with area and ends with a shopping list.",
    "art": rw("map"),
    "do": {
      "how": "think",
      "ask": "What would you redo in your room?",
      "a": "Anything goes."
    }
  },
  "exit": [
    {
      "q": "Area: 6 x 4 plus 10 x 3 =",
      "opts": [
        "54",
        "23",
        "240"
      ],
      "a": 0,
      "why": "24 + 30."
    },
    {
      "q": "21.6 packs means buy...",
      "opts": [
        "22",
        "21",
        "20"
      ],
      "a": 0,
      "why": "Round up."
    }
  ],
  "driving": {
    "angle": "If we could time travel, should we design rooms for 3026 now?",
    "opts": [
      "Yes",
      "No",
      "It depends"
    ],
    "say": "What would a 3026 floor be made of?"
  }
};
})();
