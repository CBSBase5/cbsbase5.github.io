/* ==========================================================
   Base 5 Lessons - Maths: Shape, space and measure, step 6
   Plan the trip. Lesson bank (2 Dec 2026): taught together on the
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
  "id": "ma-shape-7",
  "title": "Plan the trip",
  "mins": 35,
  "levels": [
    "Pebble",
    "Boulder",
    "Mountain"
  ],
  "cover": {
    "line": "Routes, timetables, waits and changes: put the maths together to get somewhere on time.",
    "art": scalemap()
  },
  "words": [
    {
      "w": "Route",
      "d": "the way you go"
    },
    {
      "w": "Change",
      "d": "swapping from one bus or train to another"
    },
    {
      "w": "Arrival time",
      "d": "when you get there"
    }
  ],
  "warm": {
    "wordle": {
      "word": "ROUTE",
      "hint": "The way you go.",
      "say": "Five letters."
    },
    "wyr": {
      "a": "A quick route with two changes",
      "b": "A slow route with no changes",
      "twist": "Every change is a chance to miss a connection. Lots of people pick the slower route for less stress.",
      "say": "Hands up.",
      "artA": opt('<g class="float">' + I("star", 0, 0, 1.4) + '</g>'),
      "artB": opt('<g class="sway">' + I("heart", 0, 0, 1.4) + '</g>')
    }
  },
  "opener": [
    {
      "take": "If the journey takes 50 minutes, leave 50 minutes before.",
      "flip": "Add the walk to the stop, the wait, and a buffer for delays. Real trips take longer than the timetable."
    }
  ],
  "objective": {
    "formal": "plan a journey using distances, speeds, timetables, waits and changes.",
    "mission": "Plan a real trip end to end: route, travel time, waits, and when to leave.",
    "success": [
      "Add up journey times with waits",
      "Work backwards from an arrival time",
      "Compare two routes"
    ],
    "say": "Three levels on the working slides."
  },
  "sections": [
    {
      "kind": "hook",
      "title": "Work backwards.",
      "mins": 8,
      "slides": [
        {
          "type": "predict",
          "title": "When to leave?",
          "q": "You must arrive at 2:00pm. Walk 10 minutes, bus 35 minutes, wait about 5 minutes. Leave by...",
          "opts": [
            "1:10pm",
            "1:25pm",
            "1:50pm"
          ],
          "a": 0,
          "why": "10 + 35 + 5 = 50 minutes before 2:00 is 1:10pm. 1:25 forgets the walk and the wait."
        }
      ],
      "check": {
        "q": "Planning backwards means starting from...",
        "opts": [
          "The arrival time",
          "The weather",
          "Your house"
        ],
        "a": 0,
        "why": "When you need to be there."
      }
    },
    {
      "kind": "explore",
      "title": "Two routes.",
      "mins": 13,
      "slides": [
        {
          "type": "tiers",
          "title": "Add it up",
          "tiers": [
            {
              "q": "Bus 25 minutes, walk 10 minutes. Total?",
              "a": "35 minutes."
            },
            {
              "q": "Train leaves 10:14, arrives 11:02. Change, wait 12 minutes, then a 20 minute bus. Arrival?",
              "a": "11:02 + 12 = 11:14, + 20 = 11:34."
            },
            {
              "q": "Route A: 60 km by train at 80 km/h plus a 15 minute change. Route B: 50 km by coach at 50 km/h, no change. Which is quicker?",
              "a": "A: 45 + 15 = 60 minutes. B: 60 minutes. A tie: pick on cost or comfort."
            }
          ],
          "do": "Hold up 1, 2 or 3 fingers for your level, then have a go in your head. Thumbs up when you have it."
        },
        {
          "type": "tiers",
          "title": "Budget too",
          "tiers": [
            {
              "q": "Return ticket 6 pounds. You have 10. Left over?",
              "a": "4 pounds."
            },
            {
              "q": "Train 14.60 each way, or a return for 21.50. Saving?",
              "a": "29.20 - 21.50 = 7.70 pounds."
            },
            {
              "q": "Two people, a 3 day trip, day tickets 7.40 each per day, plus a 12 pound railcard that saves a third. Worth it?",
              "a": "Tickets 44.40; a third off saves 14.80, minus 12 for the card: saves 2.80. Just about."
            }
          ],
          "do": "Pick a level, whisper your answer to the person next to you, then Jay picks someone to share."
        },
        {
          "type": "hot",
          "take": "A trip plan only needs times.",
          "flip": "Times, money, and a plan B. The best plan says what you will do if the bus does not come."
        }
      ],
      "check": {
        "q": "11:50 plus 25 minutes is...",
        "opts": [
          "12:15",
          "11:75",
          "12:25"
        ],
        "a": 0,
        "why": "Time works in 60s."
      }
    },
    {
      "kind": "explain",
      "title": "The full plan.",
      "mins": 6,
      "slides": [
        {
          "title": "Plan the trip",
          "pts": [
            "Where, and arrive by when",
            "Route and travel times",
            "Add the walks, waits and changes",
            "Work back to a leaving time, plus a buffer",
            "Cost, and plan B"
          ],
          "build": true,
          "ptsFrom": 1,
          "art": scalemap(),
          "artWidth": 760,
          "do": {
            "how": "think",
            "ask": "What would your plan B be if the train was cancelled?",
            "a": "Next train, a bus, or let someone know."
          }
        }
      ]
    }
  ],
  "make": {
    "title": "Trip plan card",
    "intro": "Everyone plans a real trip: where, leave by when, and plan B.",
    "fields": [
      {
        "id": "where",
        "label": "Where to",
        "ph": "London",
        "opts": [
          "London",
          "The coast",
          "A football ground",
          "A college open day",
          "A concert"
        ]
      },
      {
        "id": "leave",
        "label": "Leave by",
        "ph": "8:30am",
        "opts": [
          "7:30am",
          "8:30am",
          "9:15am",
          "1:10pm"
        ]
      },
      {
        "id": "planb",
        "label": "Plan B",
        "ph": "Next train",
        "opts": [
          "Next train",
          "A bus instead",
          "Tell someone and wait",
          "Taxi, if I can afford it"
        ]
      }
    ],
    "say": "Go round. Passing is fine."
  },
  "realworld": {
    "title": "Where you'd use this",
    "text": "College, work, interviews and gigs: getting there on time is a skill employers notice.",
    "art": rw("map"),
    "do": {
      "how": "think",
      "ask": "Where would you most like to travel to on your own?",
      "a": "Any answer."
    }
  },
  "exit": [
    {
      "q": "Arrive 9:00, journey 40 minutes, 10 minute buffer. Leave by...",
      "opts": [
        "8:10",
        "8:20",
        "8:50"
      ],
      "a": 0,
      "why": "50 minutes before."
    },
    {
      "q": "A trip plan should include...",
      "opts": [
        "A plan B",
        "Only the bus number",
        "Nothing"
      ],
      "a": 0,
      "why": "Plan B."
    }
  ],
  "driving": {
    "angle": "If we could time travel, would you need a trip plan for 1066? What would be on it?",
    "opts": [
      "Yes, a full plan",
      "No, just go",
      "It depends"
    ],
    "say": "No buses, no timetables, no plan B."
  }
};
})();
