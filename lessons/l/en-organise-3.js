/* ==========================================================
   Base 5 Lessons - English: Writing a travelogue, step 3
   My travelogue. Lesson bank (2 Dec 2026): taught together on the
   board, with three levels on the working slides. Built by
   lessons/_build/make_em.py from em_specs/en_organise.py: edit the spec,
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

/* four formats as four pieces of paper */
function formats(build){
  var g = '<rect width="1300" height="460" fill="#f2e4f6"/>', f = [["Letter", "Dear Gran,", TEAL], ["Diary", "Monday 7th", ORANGE], ["Instructions", "1. 2. 3.", GREEN], ["Travelogue", "Day 1: the coast", PURPLE]];
  f.forEach(function(x, i){ var cx = 170 + i * 320;
    g += '<g' + (build ? ' data-s="' + (i + 1) + '"' : "") + ' transform="rotate(' + ((i % 2) * 4 - 2) + ' ' + cx + ' 230)"><rect x="' + (cx - 130) + '" y="40" width="260" height="340" rx="14" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="4"/><rect x="' + (cx - 130) + '" y="40" width="260" height="60" rx="14" fill="' + x[2] + '"/>' + T(cx, 82, x[0], 28, { a: "middle", f: 1, c: CREAM }) + T(cx - 100, 150, x[1], 24, { b: 1 });
    for(var l = 0; l < 5; l++) g += '<rect x="' + (cx - 100) + '" y="' + (180 + l * 34) + '" width="' + (200 - (l % 2) * 40) + '" height="14" rx="5" fill="#c9c1b3"/>';
    g += '</g>'; });
  return S("0 0 1300 460", g);
}
/* a journey with stops, one paragraph per stop */
function journey(build){
  var g = '<rect width="1300" height="420" fill="#f2e4f6"/><path class="dash" d="M80 300Q330 120 600 260T1220 160" stroke="' + PINK + '" stroke-width="10" fill="none"/>';
  [[80, 300, "Leaving home"], [420, 190, "The train"], [760, 270, "The beach"], [1220, 160, "Home again"]].forEach(function(s, i){
    g += '<g' + (build ? ' data-s="' + (i + 1) + '"' : "") + '><circle cx="' + s[0] + '" cy="' + s[1] + '" r="30" fill="' + YELLOW + '" stroke="' + INK + '" stroke-width="4"/>' + T(s[0], s[1] + 11, String(i + 1), 30, { a: "middle", f: 1 }) + A.card(Math.min(1130, Math.max(170, s[0])), s[1] + 80, 260, 54, s[2], 26, CREAM, (i % 2) * 4 - 2) + '</g>'; });
  return S("0 0 1300 420", g);
}

window.B5LESSON = {
  "id": "en-organise-3",
  "title": "My travelogue",
  "mins": 35,
  "levels": [
    "Day trip",
    "Road trip",
    "Round the world"
  ],
  "cover": {
    "line": "Glue words keep a journey flowing, so a reader can follow it from start to finish.",
    "art": journey(false)
  },
  "words": [
    {
      "w": "Glue words",
      "d": "words that link one part to the next: then, meanwhile, after that"
    },
    {
      "w": "First person",
      "d": "writing as I and we"
    },
    {
      "w": "Flow",
      "d": "how smoothly a text reads"
    }
  ],
  "warm": {
    "wordle": {
      "word": "AFTER",
      "hint": "The opposite of before.",
      "say": "Five letters."
    },
    "wyr": {
      "a": "Read a travelogue by a pirate",
      "b": "Read a travelogue by Bonnie",
      "twist": "Both would be written in the first person: I and we. That is what makes a travelogue feel like you were there.",
      "say": "Hands up.",
      "artA": opt('<g class="float">' + I("book", 0, 0, 1.4) + '</g>'),
      "artB": opt('<g class="sway">' + I("heart", 0, 0, 1.4) + '</g>')
    }
  },
  "opener": [
    {
      "take": "'And then... and then... and then...' is fine as long as it is in order.",
      "flip": "In order, yes, but readers switch off. Swapping in meanwhile, soon, after that and eventually makes the same journey flow."
    }
  ],
  "objective": {
    "formal": "write a travelogue in the first person, in time order, linked with glue words.",
    "mission": "Write the opening of a travelogue together, then plan your own with glue words that keep it flowing.",
    "success": [
      "Write in the first person",
      "Keep it in time order",
      "Use a range of glue words"
    ],
    "say": "Three levels on the working slides."
  },
  "sections": [
    {
      "kind": "hook",
      "title": "Glue words.",
      "mins": 8,
      "slides": [
        {
          "type": "sort",
          "title": "When does it happen?",
          "q": "Sort the glue words.",
          "bins": [
            "Start",
            "Middle",
            "End"
          ],
          "cards": [
            {
              "t": "To begin with,",
              "b": 0
            },
            {
              "t": "First,",
              "b": 0
            },
            {
              "t": "Meanwhile,",
              "b": 1
            },
            {
              "t": "After that,",
              "b": 1
            },
            {
              "t": "Soon,",
              "b": 1
            },
            {
              "t": "Eventually,",
              "b": 2
            },
            {
              "t": "Finally,",
              "b": 2
            }
          ],
          "why": "Glue words do more than 'then': they show where in the journey you are."
        }
      ],
      "check": {
        "q": "A travelogue is usually written as...",
        "opts": [
          "I and we",
          "He and she",
          "You"
        ],
        "a": 0,
        "why": "First person."
      }
    },
    {
      "kind": "explore",
      "title": "Make it flow.",
      "mins": 13,
      "slides": [
        {
          "type": "tiers",
          "title": "Fix the flow",
          "tiers": [
            {
              "q": "\"We got on the bus. And then we got off. And then we saw the castle.\" Swap one 'and then' for a better glue word.",
              "a": "For example: 'After that, we saw the castle.'"
            },
            {
              "q": "Rewrite in the first person: \"Jay walked to the cliff and looked at the sea.\"",
              "a": "\"I walked to the cliff and looked at the sea.\""
            },
            {
              "q": "Two things happen at once: Jay buys chips; Bonnie steals a sandwich. Join them with a glue word that shows they are at the same time.",
              "a": "\"While Jay bought chips, Bonnie stole a sandwich.\" (or Meanwhile,)"
            }
          ],
          "do": "Point at your level. First person to stand up with an answer gets to say it."
        },
        {
          "type": "tiers",
          "title": "Write the opening line",
          "tiers": [
            {
              "q": "Finish: \"To begin with, we...\"",
              "a": "Any good start: 'To begin with, we packed our bags and set off.'"
            },
            {
              "q": "Write an opening line with a signpost and a feeling.",
              "a": "'As the train pulled away, I could not stop grinning.'"
            },
            {
              "q": "Write an opening line that drops the reader straight into the action.",
              "a": "'The time machine coughed, shook, and spat us out in 1066.'"
            }
          ],
          "do": "Pick a level and say your answer out loud together when Jay says go. Then switch level and try another."
        },
        {
          "type": "hot",
          "take": "A good travelogue needs to be long.",
          "flip": "The best travel writing picks the moments worth telling. Three good stops beat ten dull ones."
        }
      ],
      "check": {
        "q": "\"Meanwhile\" means...",
        "opts": [
          "At the same time",
          "At the end",
          "Before"
        ],
        "a": 0,
        "why": "Same time."
      }
    },
    {
      "kind": "explain",
      "title": "Write it together.",
      "mins": 6,
      "slides": [
        {
          "title": "Our travelogue: 1066",
          "art": E.page(1100, 440, { title: "Day 1: 1066", paras: ["<b>To begin with,</b> the time machine landed in a muddy field.", "<b>Soon</b> we heard horses...", "..."], hl: { 0: HL } }),
          "do": {
            "how": "shout",
            "ask": "Build the next two sentences together. Start each with a glue word.",
            "a": "Anything that flows: 'Meanwhile, Bonnie had found a Norman sandwich. Eventually...'"
          }
        }
      ]
    }
  ],
  "make": {
    "title": "My travelogue card",
    "intro": "Everyone picks a journey, a glue word for each part, and a feeling for the end.",
    "fields": [
      {
        "id": "trip",
        "label": "My journey",
        "ph": "1066",
        "opts": [
          "1066",
          "The seaside",
          "A big city",
          "Space",
          "The walk to school"
        ]
      },
      {
        "id": "glue",
        "label": "My glue words",
        "ph": "First, meanwhile, finally",
        "opts": [
          "First, after that, finally",
          "To begin with, soon, eventually",
          "Meanwhile, later, at last"
        ]
      },
      {
        "id": "feel",
        "label": "How it ends",
        "ph": "Tired but happy",
        "opts": [
          "Tired but happy",
          "Glad to be home",
          "Wanting to go back",
          "Never again"
        ]
      }
    ],
    "say": "Go round. Passing is fine."
  },
  "realworld": {
    "title": "Where you'd use this",
    "text": "Holiday reviews, college personal statements and stories of what happened: writing that flows gets read.",
    "art": rw("book"),
    "do": {
      "how": "think",
      "ask": "What is a journey you could write about tonight?",
      "a": "Even the walk home counts."
    }
  },
  "exit": [
    {
      "q": "Which is a glue word?",
      "opts": [
        "Eventually",
        "Sandwich",
        "Blue"
      ],
      "a": 0,
      "why": "Eventually."
    },
    {
      "q": "\"I\" and \"we\" are...",
      "opts": [
        "First person",
        "Third person",
        "Glue words"
      ],
      "a": 0,
      "why": "First person."
    }
  ],
  "driving": {
    "angle": "If we could time travel, should travelogues from the past be rewritten by people who really went?",
    "opts": [
      "Yes",
      "No",
      "It depends"
    ],
    "say": "Whose story is it?"
  }
};
})();
