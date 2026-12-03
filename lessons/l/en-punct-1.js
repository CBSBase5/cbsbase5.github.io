/* ==========================================================
   Base 5 Lessons - English: Punctuation, step 1
   Capitals and full stops. Lesson bank (2 Dec 2026): taught together on the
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
  "id": "en-punct-1",
  "title": "Capitals and full stops",
  "mins": 35,
  "levels": [
    "Comma",
    "Colon",
    "Semicolon"
  ],
  "cover": {
    "line": "Where sentences start and stop. Capital letters switch a sentence on, full stops switch it off.",
    "art": roadsigns(false)
  },
  "words": [
    {
      "w": "Capital letter",
      "d": "starts a sentence, and names like Jay or Monday"
    },
    {
      "w": "Full stop",
      "d": "ends a sentence"
    },
    {
      "w": "Sentence",
      "d": "a complete idea that makes sense on its own"
    }
  ],
  "warm": {
    "wordle": {
      "word": "STOPS",
      "hint": "What buses do, and what full stops do.",
      "say": "Five letters."
    },
    "wyr": {
      "a": "Read a menu with no full stops",
      "b": "Read a menu IN CAPITALS ONLY",
      "twist": "Capitals everywhere feels like shouting. No full stops feels like someone talking without breathing. Both are tiring.",
      "say": "Hands up.",
      "artA": opt('<g class="float">' + I("book", 0, 0, 1.4) + '</g>'),
      "artB": opt('<g class="sway">' + I("heart", 0, 0, 1.4) + '</g>')
    }
  },
  "opener": [
    {
      "take": "Texting has killed the full stop, so it does not matter.",
      "flip": "In a text, a full stop can even sound grumpy ('fine.'). In emails, forms and exams it still matters a lot: it shows where one idea ends."
    }
  ],
  "objective": {
    "formal": "use capital letters and full stops to mark sentences, and capitals for names.",
    "mission": "Switch sentences on and off properly, and spot every name that needs a capital.",
    "success": [
      "Start sentences with a capital",
      "End them with a full stop",
      "Capitals for names, days and places"
    ],
    "say": "Three levels on the working slides."
  },
  "sections": [
    {
      "kind": "hook",
      "title": "Road signs for readers.",
      "mins": 8,
      "slides": [
        {
          "title": "Punctuation is a road sign",
          "art": roadsigns(true),
          "stack": true,
          "artWidth": 1200,
          "do": {
            "how": "shout",
            "ask": "Before each click: what does this sign tell the reader to do?",
            "a": "Stop. Pause. Ask. Shout."
          }
        },
        {
          "type": "sort",
          "title": "Capital or not?",
          "q": "Which words always need a capital letter?",
          "bins": [
            "Always a capital",
            "Only at the start of a sentence"
          ],
          "cards": [
            {
              "t": "jay",
              "b": 0
            },
            {
              "t": "monday",
              "b": 0
            },
            {
              "t": "london",
              "b": 0
            },
            {
              "t": "bonnie",
              "b": 0
            },
            {
              "t": "dog",
              "b": 1
            },
            {
              "t": "park",
              "b": 1
            },
            {
              "t": "sandwich",
              "b": 1
            }
          ],
          "why": "Names of people, days and places always get a capital. Ordinary things only get one at the start of a sentence."
        }
      ],
      "check": {
        "q": "A sentence starts with...",
        "opts": [
          "A capital letter",
          "A full stop",
          "A comma"
        ],
        "a": 0,
        "why": "A capital."
      }
    },
    {
      "kind": "explore",
      "title": "Switch on, switch off.",
      "mins": 13,
      "slides": [
        {
          "type": "tiers",
          "title": "Fix it",
          "tiers": [
            {
              "q": "the bus was late",
              "a": "The bus was late."
            },
            {
              "q": "on friday jay took bonnie to the park",
              "a": "On Friday Jay took Bonnie to the park."
            },
            {
              "q": "we went to cardiff it rained all day bonnie did not care",
              "a": "We went to Cardiff. It rained all day. Bonnie did not care."
            }
          ],
          "do": "Hold up 1, 2 or 3 fingers for your level, then have a go in your head. Thumbs up when you have it."
        },
        {
          "type": "tiers",
          "title": "How many sentences?",
          "tiers": [
            {
              "q": "\"I like pizza. Jay likes chips.\" How many sentences?",
              "a": "Two."
            },
            {
              "q": "\"The film started late it was really good everyone clapped\" Where do the full stops go?",
              "a": "The film started late. It was really good. Everyone clapped."
            },
            {
              "q": "\"Bonnie ran, she grabbed the ball, she ran home.\" What is wrong, and fix it.",
              "a": "Commas are joining full sentences (a comma splice). Bonnie ran. She grabbed the ball. She ran home. (Or use and.)"
            }
          ],
          "do": "Pick a level, whisper your answer to the person next to you, then Jay picks someone to share."
        },
        {
          "type": "hot",
          "take": "\"I\" only needs a capital at the start of a sentence.",
          "flip": "'I' is always a capital, wherever it is: 'Jay and I went'. It is one of English's odd rules."
        }
      ],
      "check": {
        "q": "Which needs fixing?",
        "opts": [
          "we went to leeds.",
          "We went to Leeds.",
          "Leeds was fun."
        ],
        "a": 0,
        "why": "We and Leeds need capitals."
      }
    },
    {
      "kind": "explain",
      "title": "Read it aloud.",
      "mins": 6,
      "slides": [
        {
          "title": "The breath test",
          "pts": [
            "Read it aloud",
            "Where you stop for breath, ask: is that the end of an idea?",
            "If yes: full stop, then a capital"
          ],
          "build": true,
          "ptsFrom": 1,
          "art": S("0 0 600 460", '<rect width="600" height="460" rx="30" fill="#f2e4f6"/>' + A.jay(300, 340, 1.8, "happy")),
          "do": {
            "how": "pair",
            "ask": "Read the Cardiff sentence aloud without stopping. Where did you run out of breath?",
            "a": "After Cardiff and after day: that is where the full stops go."
          }
        }
      ]
    }
  ],
  "make": {
    "title": "Fix it card",
    "intro": "Everyone picks a name that needs a capital and writes a two sentence line about it.",
    "fields": [
      {
        "id": "name",
        "label": "A name that needs a capital",
        "ph": "Bonnie",
        "opts": [
          "Bonnie",
          "Monday",
          "London",
          "Jay",
          "Chilton Bridge"
        ]
      },
      {
        "id": "s1",
        "label": "Sentence 1",
        "ph": "Bonnie loves the park.",
        "opts": [
          "Bonnie loves the park.",
          "Monday is brain games day.",
          "London is busy.",
          "Jay likes birds."
        ]
      },
      {
        "id": "s2",
        "label": "Sentence 2",
        "ph": "She runs everywhere.",
        "opts": [
          "She runs everywhere.",
          "It starts at 9:45.",
          "It never sleeps.",
          "He has binoculars."
        ]
      }
    ],
    "say": "Go round. Passing is fine."
  },
  "realworld": {
    "title": "Where you'd use this",
    "text": "Forms, job applications and emails to college: capitals and full stops are the first thing people notice.",
    "art": rw("briefcase"),
    "do": {
      "how": "think",
      "ask": "Where do you need perfect capitals this year?",
      "a": "Forms, applications, your name on anything official."
    }
  },
  "exit": [
    {
      "q": "Which needs a capital?",
      "opts": [
        "tuesday",
        "chair",
        "shoe"
      ],
      "a": 0,
      "why": "Days of the week."
    },
    {
      "q": "A full stop...",
      "opts": [
        "Ends a sentence",
        "Starts a sentence",
        "Asks a question"
      ],
      "a": 0,
      "why": "Ends it."
    }
  ],
  "driving": {
    "angle": "Ancient Romans wrote with no spaces and no full stops at all. If we could time travel, should we teach them punctuation?",
    "opts": [
      "Yes, please",
      "No, leave them",
      "It depends"
    ],
    "say": "Imagine reading ITWASREALLYHARDTOREAD."
  }
};
})();
