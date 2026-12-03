/* ==========================================================
   Base 5 Lessons - Maths: Shape, space and measure, step 5
   Convert it. Lesson bank (2 Dec 2026): taught together on the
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
  "id": "ma-shape-6",
  "title": "Convert it",
  "mins": 35,
  "levels": [
    "Pebble",
    "Boulder",
    "Mountain"
  ],
  "cover": {
    "line": "Change units without panic, and use speed, distance and time to plan a journey.",
    "art": sdt()
  },
  "words": [
    {
      "w": "Convert",
      "d": "change from one unit to another"
    },
    {
      "w": "Speed",
      "d": "distance divided by time"
    },
    {
      "w": "km/h",
      "d": "kilometres per hour"
    }
  ],
  "warm": {
    "wordle": {
      "word": "SPEED",
      "hint": "Distance over time.",
      "say": "Five letters."
    },
    "wyr": {
      "a": "Walk 5 km",
      "b": "Cycle 15 km",
      "twist": "At about 5 km/h walking and 15 km/h cycling, both take about an hour.",
      "say": "Hands up.",
      "artA": opt('<g class="float">' + I("walk", 0, 0, 1.4) + '</g>'),
      "artB": opt('<g class="sway">' + I("bike", 0, 0, 1.4) + '</g>')
    }
  },
  "opener": [
    {
      "take": "1.5 hours is 1 hour 50 minutes.",
      "flip": "Time is in 60s, not 100s: 0.5 of an hour is 30 minutes, so 1.5 hours is 1 hour 30. This trips up loads of people in exams."
    }
  ],
  "objective": {
    "formal": "convert between metric units and use speed = distance / time.",
    "mission": "Convert units like a pro and use the speed triangle to plan a journey.",
    "success": [
      "Convert metric units",
      "Convert hours and minutes",
      "Use speed, distance and time"
    ],
    "say": "Three levels on the working slides."
  },
  "sections": [
    {
      "kind": "hook",
      "title": "The triangle.",
      "mins": 8,
      "slides": [
        {
          "title": "Speed, distance, time",
          "art": sdt(),
          "artWidth": 520,
          "text": "Cover the one you want: D = S x T, S = D / T, T = D / S.",
          "do": {
            "how": "shout",
            "ask": "A bus goes 30 km in 1 hour. Speed?",
            "a": "30 km/h."
          }
        }
      ],
      "check": {
        "q": "Speed =",
        "opts": [
          "Distance / time",
          "Distance x time",
          "Time / distance"
        ],
        "a": 0,
        "why": "Cover S."
      }
    },
    {
      "kind": "explore",
      "title": "Convert and calculate.",
      "mins": 13,
      "slides": [
        {
          "type": "tiers",
          "title": "Convert",
          "tiers": [
            {
              "q": "3 km in metres?",
              "a": "3,000 m."
            },
            {
              "q": "2.5 hours in hours and minutes?",
              "a": "2 hours 30 minutes."
            },
            {
              "q": "1,250 ml in litres, and 45 minutes as a decimal of an hour?",
              "a": "1.25 litres; 0.75 hours."
            }
          ],
          "do": "Hold up 1, 2 or 3 fingers for your level, then have a go in your head. Thumbs up when you have it."
        },
        {
          "type": "tiers",
          "title": "Speed, distance, time",
          "tiers": [
            {
              "q": "A car drives at 60 km/h for 2 hours. Distance?",
              "a": "120 km."
            },
            {
              "q": "You walk 6 km in 1.5 hours. Speed?",
              "a": "4 km/h."
            },
            {
              "q": "A train goes 180 km at 120 km/h. How long, in hours and minutes?",
              "a": "1.5 hours = 1 hour 30 minutes."
            }
          ],
          "do": "Pick a level, whisper your answer to the person next to you, then Jay picks someone to share."
        },
        {
          "type": "hot",
          "take": "Faster always means getting there sooner.",
          "flip": "Not if the fast route is longer, or has a 40 minute wait to change trains. Time = distance / speed, plus the waiting."
        }
      ],
      "check": {
        "q": "45 minutes is ___ of an hour.",
        "opts": [
          "0.75",
          "0.45",
          "0.5"
        ],
        "a": 0,
        "why": "45 / 60."
      }
    },
    {
      "kind": "explain",
      "title": "Watch the units.",
      "mins": 6,
      "slides": [
        {
          "title": "Unit check",
          "pts": [
            "Same units before you start",
            "Minutes to hours: divide by 60",
            "Write the unit on the answer"
          ],
          "build": true,
          "ptsFrom": 1,
          "art": sdt(),
          "artWidth": 480,
          "do": {
            "how": "think",
            "ask": "A cyclist does 12 km in 40 minutes. Speed in km/h?",
            "a": "40 minutes = 2/3 hour. 12 / (2/3) = 18 km/h."
          }
        }
      ]
    }
  ],
  "make": {
    "title": "Journey card",
    "intro": "Everyone picks a way to travel, a distance, and works out the time.",
    "fields": [
      {
        "id": "how",
        "label": "Travel by",
        "ph": "Bike at 15 km/h",
        "opts": [
          "Walk at 5 km/h",
          "Bike at 15 km/h",
          "Bus at 30 km/h",
          "Train at 120 km/h"
        ]
      },
      {
        "id": "dist",
        "label": "Distance",
        "ph": "30 km",
        "opts": [
          "10 km",
          "30 km",
          "60 km",
          "120 km"
        ]
      },
      {
        "id": "time",
        "label": "Time",
        "ph": "2 hours",
        "opts": [
          "20 minutes",
          "1 hour",
          "2 hours",
          "4 hours",
          "6 hours"
        ]
      }
    ],
    "say": "Go round. Passing is fine."
  },
  "realworld": {
    "title": "Where you'd use this",
    "text": "Sat navs, running apps, delivery drivers and anyone catching a train use speed, distance and time.",
    "art": rw("map"),
    "do": {
      "how": "think",
      "ask": "How fast do you walk?",
      "a": "About 5 km/h for most people."
    }
  },
  "exit": [
    {
      "q": "2,000 m =",
      "opts": [
        "2 km",
        "20 km",
        "0.2 km"
      ],
      "a": 0,
      "why": "1,000 m in a km."
    },
    {
      "q": "30 km at 10 km/h takes...",
      "opts": [
        "3 hours",
        "300 hours",
        "20 hours"
      ],
      "a": 0,
      "why": "30 / 10."
    }
  ],
  "driving": {
    "angle": "A time machine covers 1,000 years in 10 seconds. If we could time travel, how fast is that in years per second?",
    "opts": [
      "100",
      "10",
      "1,000"
    ],
    "say": "1,000 / 10 = 100 years a second."
  }
};
})();
