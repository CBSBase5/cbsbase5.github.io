/* ==========================================================
   Base 5 Lessons - English: Punctuation, step 2
   Marks that change the meaning. Lesson bank (2 Dec 2026): taught together on the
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
  "id": "en-punct-2",
  "title": "Marks that change the meaning",
  "mins": 35,
  "levels": [
    "Comma",
    "Colon",
    "Semicolon"
  ],
  "cover": {
    "line": "Question marks, exclamation marks, commas and apostrophes. Tiny marks, big changes.",
    "art": roadsigns(false)
  },
  "words": [
    {
      "w": "Question mark",
      "d": "ends a question"
    },
    {
      "w": "Exclamation mark",
      "d": "shows strong feeling or volume"
    },
    {
      "w": "Apostrophe",
      "d": "shows belonging (Jay's) or a missing letter (don't)"
    }
  ],
  "warm": {
    "wordle": {
      "word": "COMMA",
      "hint": "A pause in a sentence.",
      "say": "Five letters."
    },
    "wyr": {
      "a": "Every sentence you say ends with !",
      "b": "Every sentence you say ends with ?",
      "twist": "Exclamation marks everywhere sounds like shouting; question marks everywhere sounds like you are never sure. A few, used well, work best.",
      "say": "Hands up?!",
      "artA": opt('<g class="float">' + I("speech", 0, 0, 1.4) + '</g>'),
      "artB": opt('<g class="sway">' + I("heart", 0, 0, 1.4) + '</g>')
    }
  },
  "opener": [
    {
      "take": "Let's eat Grandma and Let's eat, Grandma mean the same thing.",
      "flip": "One comma saves Grandma's life. Punctuation changes meaning, not just how it looks."
    }
  ],
  "objective": {
    "formal": "use question marks, exclamation marks, commas and apostrophes accurately.",
    "mission": "Learn what each mark does, then spot how one tiny mark can change the whole meaning.",
    "success": [
      "Pick ? or !",
      "Use commas in a list",
      "Use an apostrophe for belonging or missing letters"
    ],
    "say": "Three levels on the working slides."
  },
  "sections": [
    {
      "kind": "hook",
      "title": "One mark, new meaning.",
      "mins": 8,
      "slides": [
        {
          "title": "Save Grandma",
          "art": E.page(1100, 360, { paras: ["Let's eat Grandma!", "Let's eat, Grandma!"], hl: { 1: HL2 }, font: 56 }),
          "stack": true,
          "artWidth": 1000,
          "do": {
            "how": "shout",
            "ask": "What is the difference?",
            "a": "The first one eats Grandma. The comma turns her into the person being spoken to."
          }
        }
      ],
      "check": {
        "q": "A question ends with...",
        "opts": [
          "?",
          "!",
          "."
        ],
        "a": 0,
        "why": "A question mark."
      }
    },
    {
      "kind": "explore",
      "title": "Pick the mark.",
      "mins": 13,
      "slides": [
        {
          "type": "tiers",
          "title": "Which mark?",
          "tiers": [
            {
              "q": "Where is my bag___ (? or !)",
              "a": "?"
            },
            {
              "q": "Add the commas: I packed water crisps a coat and a map.",
              "a": "I packed water, crisps, a coat and a map."
            },
            {
              "q": "Write 'the bike that belongs to Jay' and 'do not' with apostrophes.",
              "a": "Jay's bike. Don't."
            }
          ],
          "do": "Hold up 1, 2 or 3 fingers for your level, then have a go in your head. Thumbs up when you have it."
        },
        {
          "type": "tiers",
          "title": "Spot the mistake",
          "tiers": [
            {
              "q": "\"What time is it.\" What should the last mark be?",
              "a": "A question mark: What time is it?"
            },
            {
              "q": "\"Bonnies ball is under the sofa.\" Fix it.",
              "a": "Bonnie's ball (it belongs to Bonnie)."
            },
            {
              "q": "\"The dogs bowls were empty.\" There are two dogs. Where does the apostrophe go, and why?",
              "a": "The dogs' bowls: the apostrophe goes after the s because the bowls belong to more than one dog."
            }
          ],
          "do": "Pick a level, whisper your answer to the person next to you, then Jay picks someone to share."
        },
        {
          "type": "hot",
          "take": "Use lots of exclamation marks to make writing exciting!!!",
          "flip": "One makes a point; three makes it shout. In exams and emails, one at a time, and not often."
        }
      ],
      "check": {
        "q": "\"Jay's coat\" means...",
        "opts": [
          "The coat belongs to Jay",
          "Lots of Jays",
          "Jay is a coat"
        ],
        "a": 0,
        "why": "Belonging."
      }
    },
    {
      "kind": "explain",
      "title": "Tiny marks, big jobs.",
      "mins": 6,
      "slides": [
        {
          "title": "The four jobs",
          "pts": [
            "? asks",
            "! shouts or surprises",
            ", lists or pauses",
            "' belongs, or a letter is missing"
          ],
          "build": true,
          "ptsFrom": 1,
          "art": roadsigns(false),
          "do": {
            "how": "think",
            "ask": "Which mark do you use most in messages?",
            "a": "Probably ? or !, maybe too many."
          }
        }
      ]
    }
  ],
  "make": {
    "title": "Mark card",
    "intro": "Everyone picks a mark and writes a short line that uses it properly.",
    "fields": [
      {
        "id": "mark",
        "label": "My mark",
        "ph": "?",
        "opts": [
          "? question mark",
          "! exclamation mark",
          ", comma",
          "' apostrophe"
        ]
      },
      {
        "id": "line",
        "label": "My line",
        "ph": "Where is Bonnie?",
        "opts": [
          "Where is Bonnie?",
          "Watch out!",
          "Chips, beans and a drink.",
          "Jay's binoculars",
          "I can't wait."
        ]
      },
      {
        "id": "job",
        "label": "Its job here",
        "ph": "Asking",
        "opts": [
          "Asking",
          "Shouting",
          "A list",
          "Belonging",
          "A missing letter"
        ]
      }
    ],
    "say": "Go round. Passing is fine."
  },
  "realworld": {
    "title": "Where you'd use this",
    "text": "Signs, menus and adverts get apostrophes wrong all the time. Spotting them is a superpower, and a good laugh.",
    "art": S("0 0 560 420", '<rect width="560" height="420" fill="#f2e4f6"/>' + A.card(280, 210, 420, 120, "Chip's 2 pounds", 44, CREAM, -4)),
    "do": {
      "how": "think",
      "ask": "What is wrong with the sign?",
      "a": "Chips is just plural: no apostrophe needed."
    }
  },
  "exit": [
    {
      "q": "\"don't\" is short for...",
      "opts": [
        "do not",
        "done it",
        "do nought"
      ],
      "a": 0,
      "why": "The apostrophe replaces the o."
    },
    {
      "q": "Commas in a list go...",
      "opts": [
        "Between the items",
        "At the start",
        "After every word"
      ],
      "a": 0,
      "why": "Between items."
    }
  ],
  "driving": {
    "angle": "If we could time travel, should we go back and fix every wrong apostrophe on old signs?",
    "opts": [
      "Yes, all of them",
      "No, they are history",
      "It depends"
    ],
    "say": "The greengrocer's apostrophe has been around for centuries."
  }
};
})();
