/* ==========================================================
   Base 5 Lessons - Maths: Shape, space and measure, step 1
   Measure it. Lesson bank (2 Dec 2026): taught together on the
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
  "id": "ma-shape-1",
  "title": "Measure it",
  "mins": 35,
  "levels": [
    "Pebble",
    "Boulder",
    "Mountain"
  ],
  "cover": {
    "line": "Rulers, tape measures and room plans: measure from zero, read the right unit, and write it down.",
    "art": E.ruler(10, { obj: 7.5, label: "7.5 cm" })
  },
  "words": [
    {
      "w": "Unit",
      "d": "what you measure in: mm, cm, m"
    },
    {
      "w": "Length",
      "d": "how long something is"
    },
    {
      "w": "Area",
      "d": "how much flat space something covers"
    }
  ],
  "warm": {
    "wordle": {
      "word": "METRE",
      "hint": "100 centimetres.",
      "say": "Five letters."
    },
    "wyr": {
      "a": "Measure everything with a ruler",
      "b": "Measure everything in footsteps",
      "twist": "Footsteps were a real unit: the foot! But everyone's feet are different, which is why we have rulers.",
      "say": "Hands up.",
      "artA": opt('<g class="float">' + I("ruler", 0, 0, 1.4) + '</g>'),
      "artB": opt('<g class="sway">' + I("bolt", 0, 0, 1.4) + '</g>')
    }
  },
  "opener": [
    {
      "take": "You measure from the end of the ruler.",
      "flip": "Lots of rulers have a gap before the 0. Line up the 0 mark, not the end, or every measurement is wrong by a few millimetres."
    }
  ],
  "objective": {
    "formal": "measure lengths accurately in suitable units and find the area of a rectangle.",
    "mission": "Measure like a builder: start at zero, pick the unit, and work out how much floor a room has.",
    "success": [
      "Measure from zero",
      "Choose mm, cm or m",
      "Find the area of a rectangle"
    ],
    "say": "Three levels on the working slides."
  },
  "sections": [
    {
      "kind": "hook",
      "title": "Read the ruler.",
      "mins": 8,
      "slides": [
        {
          "title": "How long?",
          "art": E.ruler(10, { obj: 7.5, label: "?" }),
          "stack": true,
          "artWidth": 1100,
          "do": {
            "how": "shout",
            "ask": "How long is the orange bar?",
            "a": "7.5 cm, or 75 mm. It starts at zero."
          }
        },
        {
          "type": "sort",
          "title": "Which unit?",
          "q": "Best unit to measure each one?",
          "bins": [
            "mm",
            "cm",
            "m"
          ],
          "cards": [
            {
              "t": "A grain of rice",
              "b": 0
            },
            {
              "t": "A phone screen",
              "b": 1
            },
            {
              "t": "A pencil",
              "b": 1
            },
            {
              "t": "A football pitch",
              "b": 2
            },
            {
              "t": "The classroom",
              "b": 2
            }
          ],
          "why": "Small things in mm, hand sized in cm, rooms and pitches in m."
        }
      ],
      "check": {
        "q": "A ruler starts measuring at...",
        "opts": [
          "The 0 mark",
          "The very end",
          "1"
        ],
        "a": 0,
        "why": "The 0 mark."
      }
    },
    {
      "kind": "explore",
      "title": "Lengths and floors.",
      "mins": 13,
      "slides": [
        {
          "type": "tiers",
          "title": "Measure and convert",
          "tiers": [
            {
              "q": "A pencil is 15 cm. How many mm?",
              "a": "150 mm."
            },
            {
              "q": "A room is 4 m by 3 m. What is the perimeter?",
              "a": "4 + 3 + 4 + 3 = 14 m."
            },
            {
              "q": "A room is 4 m by 3 m. Carpet costs 12 pounds a square metre. Cost?",
              "a": "Area 12 square metres, x 12 = 144 pounds."
            }
          ],
          "do": "Hold up 1, 2 or 3 fingers for your level, then have a go in your head. Thumbs up when you have it."
        },
        {
          "type": "tiers",
          "title": "Area",
          "tiers": [
            {
              "q": "Count the squares: a rectangle 5 squares long and 2 squares wide. Area?",
              "a": "10 squares."
            },
            {
              "q": "A bedroom is 3.5 m by 3 m. Area?",
              "a": "10.5 square metres."
            },
            {
              "q": "A room is 6 m by 4 m with a 2 m by 1 m cupboard you do not carpet. How much carpet?",
              "a": "24 - 2 = 22 square metres."
            }
          ],
          "do": "Pick a level, whisper your answer to the person next to you, then Jay picks someone to share."
        },
        {
          "type": "hot",
          "take": "Perimeter and area are the same thing.",
          "flip": "Perimeter is the distance around the edge (a fence); area is the space inside (a carpet). A 4 by 3 room: perimeter 14 m, area 12 square metres."
        }
      ],
      "check": {
        "q": "Area of a 5 m by 2 m room?",
        "opts": [
          "10 square metres",
          "7 m",
          "14 m"
        ],
        "a": 0,
        "why": "5 x 2."
      }
    },
    {
      "kind": "explain",
      "title": "Measure like a builder.",
      "mins": 6,
      "slides": [
        {
          "title": "Three rules",
          "pts": [
            "Start at zero",
            "Pick the unit, and write it",
            "Measure twice"
          ],
          "build": true,
          "ptsFrom": 1,
          "art": S("0 0 600 460", '<rect width="600" height="460" rx="30" fill="#e0ecf8"/>' + P(300, 420, 1.8, { pose: "point", top: ORANGE, hat: "helmet" })),
          "do": {
            "how": "think",
            "ask": "Why do builders say measure twice, cut once?",
            "a": "A wrong cut wastes wood and money; a second measure is free."
          }
        }
      ]
    }
  ],
  "make": {
    "title": "Measurement card",
    "intro": "Everyone picks something in the room, a unit, and a guess. Measure for real if there is a ruler handy.",
    "fields": [
      {
        "id": "thing",
        "label": "What I would measure",
        "ph": "The table",
        "opts": [
          "The table",
          "A pencil",
          "The board",
          "The door",
          "My hand"
        ]
      },
      {
        "id": "unit",
        "label": "Unit",
        "ph": "cm",
        "opts": [
          "mm",
          "cm",
          "m"
        ]
      },
      {
        "id": "guess",
        "label": "My guess",
        "ph": "120 cm",
        "opts": [
          "About 15 cm",
          "About 1 m",
          "About 2 m",
          "About 20 cm"
        ]
      }
    ],
    "say": "Go round. Passing is fine."
  },
  "realworld": {
    "title": "Where you'd use this",
    "text": "Buying a TV that fits, carpet for a room, a sofa through a door: measuring saves money and arguments.",
    "art": rw("map"),
    "do": {
      "how": "think",
      "ask": "What would you measure before buying?",
      "a": "Anything that has to fit."
    }
  },
  "exit": [
    {
      "q": "1 m = ___ cm",
      "opts": [
        "100",
        "10",
        "1,000"
      ],
      "a": 0,
      "why": "100 cm."
    },
    {
      "q": "Area of a 3 by 4 rectangle?",
      "opts": [
        "12",
        "7",
        "14"
      ],
      "a": 0,
      "why": "3 x 4."
    }
  ],
  "driving": {
    "angle": "Old units were based on bodies: feet, hands, thumbs. If we could time travel, should we tell them about centimetres?",
    "opts": [
      "Yes",
      "No",
      "It depends"
    ],
    "say": "Horses are still measured in hands."
  }
};
})();
