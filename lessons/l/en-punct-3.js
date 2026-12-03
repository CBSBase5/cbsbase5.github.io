/* ==========================================================
   Base 5 Lessons - English: Punctuation, step 3
   Proofreading patrol. Lesson bank (2 Dec 2026): taught together on the
   board, with three levels on the working slides. Built by
   lessons/_build/make_em.py from em_specs/en_punct.py: edit the spec,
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

/* punctuation as road signs: full stop = stop sign, comma = give way, ? and ! */
function roadsigns(build){
  var g = '<rect width="1300" height="460" fill="#f2e4f6"/>', s = [[".", "Full stop: STOP", "#c8323c"], [",", "Comma: pause", "#f0a80f"], ["?", "Question mark: asking", TEAL], ["!", "Exclamation: loud!", ORANGE]];
  s.forEach(function(x, i){ var cx = 170 + i * 320;
    g += '<g' + (build ? ' data-s="' + (i + 1) + '"' : "") + '><path d="M' + cx + ' 400V250" stroke="' + INK + '" stroke-width="10"/><circle cx="' + cx + '" cy="160" r="110" fill="' + x[2] + '" stroke="' + INK + '" stroke-width="6"/>' + T(cx, 220, x[0], 150, { a: "middle", f: 1, c: CREAM }) + A.card(cx, 420, 290, 54, x[1], 24, CREAM, (i % 2) * 4 - 2) + '</g>'; });
  return S("0 0 1300 460", g);
}
/* a red pen proofreading a line */
function redpen(){
  var g = '<rect width="1200" height="360" fill="#f2e4f6"/>' + E.fo(60, 60, 1080, 240, "on saturday jay and bonnie went to the park<span style='color:#ef7724;font-weight:900'> .</span> did bonnie find a ball<span style='color:#ef7724;font-weight:900'> ?</span>", 44);
  g += '<path d="M60 140q40 20 80 0" stroke="' + ORANGE + '" stroke-width="6" fill="none"/>';
  return S("0 0 1200 360", g);
}

window.B5LESSON = {
  "id": "en-punct-3",
  "title": "Proofreading patrol",
  "mins": 35,
  "levels": [
    "Comma",
    "Colon",
    "Semicolon"
  ],
  "cover": {
    "line": "Spot it, fix it, and use punctuation on purpose to change how writing sounds.",
    "art": redpen()
  },
  "words": [
    {
      "w": "Proofread",
      "d": "check writing carefully for mistakes"
    },
    {
      "w": "Semicolon",
      "d": "; joins two linked sentences"
    },
    {
      "w": "Colon",
      "d": ": introduces a list or an explanation"
    }
  ],
  "warm": {
    "wordle": {
      "word": "CHECK",
      "hint": "What you do before you hit send.",
      "say": "Five letters."
    },
    "wyr": {
      "a": "Send an email with one spelling mistake to your boss",
      "b": "Send a text with ten mistakes to your mate",
      "twist": "Most people pick the mate. Who it is for decides how carefully you check.",
      "say": "Hands up.",
      "artA": opt('<g class="float">' + I("heart", 0, 0, 1.4) + '</g>'),
      "artB": opt('<g class="sway">' + I("phone", 0, 0, 1.4) + '</g>')
    }
  },
  "opener": [
    {
      "take": "Spellcheck catches all the mistakes, so proofreading is pointless.",
      "flip": "Spellcheck misses there/their, missing full stops and words that are real but wrong. A word that is real but wrong sails straight through."
    }
  ],
  "objective": {
    "formal": "proofread writing for punctuation errors and use punctuation for effect.",
    "mission": "Go on proofreading patrol, then use punctuation on purpose to make a line hit harder.",
    "success": [
      "Find and fix mistakes",
      "Use a colon or semicolon",
      "Choose punctuation for effect"
    ],
    "say": "Three levels on the working slides."
  },
  "sections": [
    {
      "kind": "hook",
      "title": "On patrol.",
      "mins": 8,
      "slides": [
        {
          "title": "Spot it",
          "art": redpen(),
          "stack": true,
          "artWidth": 1150,
          "do": {
            "how": "point",
            "ask": "Point to every mistake you can find.",
            "a": "On, Saturday, Jay and Bonnie need capitals; full stop after park; Did needs a capital; question mark after ball."
          }
        }
      ],
      "check": {
        "q": "Proofreading means...",
        "opts": [
          "Checking carefully for mistakes",
          "Writing fast",
          "Reading only the title"
        ],
        "a": 0,
        "why": "Careful checking."
      }
    },
    {
      "kind": "explore",
      "title": "Fix it, then use it.",
      "mins": 13,
      "slides": [
        {
          "type": "tiers",
          "title": "Proofread",
          "tiers": [
            {
              "q": "Fix: \"where are you going\" asked jay",
              "a": "\"Where are you going?\" asked Jay."
            },
            {
              "q": "Fix: its raining so bonnie wont go outside",
              "a": "It's raining, so Bonnie won't go outside."
            },
            {
              "q": "Fix: you will need three things a map water and a charged phone",
              "a": "You will need three things: a map, water and a charged phone."
            }
          ],
          "do": "Hold up 1, 2 or 3 fingers for your level, then have a go in your head. Thumbs up when you have it."
        },
        {
          "type": "tiers",
          "title": "Punctuation on purpose",
          "tiers": [
            {
              "q": "Which sounds more surprised? A: The door opened. B: The door opened!",
              "a": "B. The exclamation mark adds surprise."
            },
            {
              "q": "Join with a semicolon: It was late. The streets were empty.",
              "a": "It was late; the streets were empty."
            },
            {
              "q": "Make this line more dramatic using punctuation only: there was one thing left in the fridge Bonnie's dinner",
              "a": "There was one thing left in the fridge: Bonnie's dinner. (The colon builds up to the reveal.)"
            }
          ],
          "do": "Pick a level, whisper your answer to the person next to you, then Jay picks someone to share."
        },
        {
          "type": "hot",
          "take": "Semicolons are only for posh writers.",
          "flip": "They are just a tool: stronger than a comma, softer than a full stop. Plenty of brilliant writers never use them, and plenty of texters do; it is a choice."
        }
      ],
      "check": {
        "q": "A colon can introduce...",
        "opts": [
          "A list",
          "A question",
          "A name"
        ],
        "a": 0,
        "why": "A list or an explanation."
      }
    },
    {
      "kind": "explain",
      "title": "The patrol routine.",
      "mins": 6,
      "slides": [
        {
          "title": "Before you send",
          "pts": [
            "Capitals: start, names, I",
            "Ends: . ? or !",
            "Apostrophes: belonging or missing letters",
            "Read it aloud once"
          ],
          "build": true,
          "ptsFrom": 1,
          "art": S("0 0 600 460", '<rect width="600" height="460" rx="30" fill="#f2e4f6"/>' + A.bonnie(300, 330, 1.6, "happy")),
          "do": {
            "how": "think",
            "ask": "Which check do you skip most?",
            "a": "Reading aloud catches the most."
          }
        }
      ]
    }
  ],
  "make": {
    "title": "Patrol card",
    "intro": "Everyone picks the mistake they would catch first and the routine step that catches it.",
    "fields": [
      {
        "id": "mistake",
        "label": "The mistake I catch",
        "ph": "Missing capitals",
        "opts": [
          "Missing capitals",
          "Missing full stops",
          "its and it's",
          "No question mark",
          "Too many !!!"
        ]
      },
      {
        "id": "step",
        "label": "The check that catches it",
        "ph": "Read it aloud",
        "opts": [
          "Read it aloud",
          "Check the starts",
          "Check the ends",
          "Check apostrophes"
        ]
      },
      {
        "id": "purpose",
        "label": "Mark I would use for drama",
        "ph": "A colon",
        "opts": [
          "! exclamation",
          ": colon",
          "; semicolon",
          "... dots",
          "A one word sentence."
        ]
      }
    ],
    "say": "Go round. Passing is fine."
  },
  "realworld": {
    "title": "Where you'd use this",
    "text": "Proofreaders, editors and anyone writing a CV or an important email. One read aloud before sending saves a lot of cringing.",
    "art": rw("phone"),
    "do": {
      "how": "think",
      "ask": "Ever sent a message you wish you had checked?",
      "a": "Everyone has. No need to share."
    }
  },
  "exit": [
    {
      "q": "\"its\" or \"it's\": ___ raining.",
      "opts": [
        "It's",
        "Its"
      ],
      "a": 0,
      "why": "It's = it is."
    },
    {
      "q": "Which joins two linked sentences?",
      "opts": [
        "Semicolon",
        "Question mark",
        "Capital letter"
      ],
      "a": 0,
      "why": "Semicolon."
    }
  ],
  "driving": {
    "angle": "If we could time travel, should we proofread the past: fix the mistakes in famous old letters?",
    "opts": [
      "Yes",
      "No, the mistakes are history",
      "It depends"
    ],
    "say": "Mistakes tell us about the writer too."
  }
};
})();
