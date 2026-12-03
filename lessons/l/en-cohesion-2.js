/* ==========================================================
   Base 5 Lessons - English: How texts hang together, step 2
   Link words. Lesson bank (2 Dec 2026): taught together on the
   board, with three levels on the working slides. Built by
   lessons/_build/make_em.py from em_specs/en_cohesion.py: edit the spec,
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

/* socks: sentences that belong together, pegged in pairs */
function socks(build){
  var g = '<rect width="1300" height="560" fill="#f2e4f6"/><path d="M40 80Q650 140 1260 80" stroke="' + INK + '" stroke-width="5" fill="none"/>';
  var s = [["Dogs need walks every day.", HL2, 0], ["A long walk keeps them calm.", HL2, 0], ["Pizza was first made in Naples.", HL3, 1], ["Margherita is named after a queen.", HL3, 1]];
  s.forEach(function(x, i){ var cx = 80 + i * 300; g += '<g' + (build && i > 1 ? ' data-s="' + (i - 1) + '"' : "") + '>' + E.note(cx, 110 + (i % 2) * 20, 260, 260, x[0], x[1], (i % 2) ? 3 : -3, 30) + '<rect x="' + (cx + 110) + '" y="66" width="22" height="60" rx="6" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="3"/></g>'; });
  g += T(650, 520, "Same idea, same paragraph.", 34, { a: "middle", f: 1, c: PURPLE });
  return S("0 0 1300 560", g);
}
/* link words as chain links */
function chain(words){
  var g = '<rect width="1300" height="300" fill="#f2e4f6"/>';
  words.forEach(function(w, i){ var cx = 130 + i * 260; g += '<ellipse cx="' + cx + '" cy="150" rx="120" ry="70" fill="none" stroke="' + [TEAL, ORANGE, PURPLE, PINK, GREEN][i % 5] + '" stroke-width="18"/>' + T(cx, 162, w, 36, { a: "middle", f: 1 }); });
  return S("0 0 1300 300", g);
}
/* a text skeleton: heading, topic sentences, paragraphs as bars */
function skeleton(build){
  var g = '<rect width="1000" height="600" fill="#f2e4f6"/><rect x="200" y="30" width="600" height="540" rx="20" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="4"/>';
  g += '<g' + (build ? ' data-s="1"' : "") + '><rect x="240" y="60" width="520" height="50" rx="8" fill="' + PURPLE + '"/>' + T(500, 96, "HEADING", 30, { a: "middle", f: 1, c: CREAM }) + '</g>';
  for(var p = 0; p < 3; p++){ var y = 140 + p * 140;
    g += '<g' + (build ? ' data-s="2"' : "") + '><rect x="240" y="' + y + '" width="520" height="28" rx="6" fill="' + ORANGE + '"/></g>';
    for(var l = 1; l < 4; l++) g += '<rect x="240" y="' + (y + l * 30) + '" width="' + (520 - l * 40) + '" height="18" rx="6" fill="#c9c1b3"/>'; }
  g += '<g' + (build ? ' data-s="2"' : "") + '>' + A.card(880, 160, 220, 54, "Topic sentence", 24, YELLOW, 4) + '</g>';
  return S("0 0 1000 600", g);
}

window.B5LESSON = {
  "id": "en-cohesion-2",
  "title": "Link words",
  "mins": 35,
  "levels": [
    "Paper plane",
    "Glider",
    "Jet"
  ],
  "cover": {
    "line": "The little words that hold ideas together: and, but, because, then, however, so.",
    "art": chain(["and", "but", "because", "then", "so"])
  },
  "words": [
    {
      "w": "Link word",
      "d": "a word that joins ideas: and, but, because"
    },
    {
      "w": "However",
      "d": "shows a change of direction"
    },
    {
      "w": "Therefore",
      "d": "shows a result, like so"
    }
  ],
  "warm": {
    "wordle": {
      "word": "BECAUSE",
      "hint": "The word that gives a reason.",
      "say": "Seven letters."
    },
    "wyr": {
      "a": "Only ever use the word and",
      "b": "Never use the word and",
      "twist": "And then and then and then... gets dull fast. Different link words show different jobs: adding, contrasting, explaining.",
      "say": "Hands up.",
      "artA": opt('<g class="float">' + I("globe", 0, 0, 1.4) + '</g>'),
      "artB": opt('<g class="sway">' + I("heart", 0, 0, 1.4) + '</g>')
    }
  },
  "opener": [
    {
      "take": "Link words are tiny, so they do not matter much.",
      "flip": "Swap 'because' for 'but' and the whole meaning flips. 'I was late because the bus broke' and 'I was late but the bus broke' say different things."
    }
  ],
  "objective": {
    "formal": "use link words to join ideas and show how they connect.",
    "mission": "Learn what each link word does, then pick the right one to join two ideas.",
    "success": [
      "Find link words",
      "Say what job each does",
      "Choose the right one"
    ],
    "say": "Three levels on the working slides."
  },
  "sections": [
    {
      "kind": "hook",
      "title": "What job does it do?",
      "mins": 8,
      "slides": [
        {
          "type": "sort",
          "title": "Sort the link words",
          "q": "Adding, changing direction, or giving a reason?",
          "bins": [
            "Adding",
            "Changing direction",
            "Reason or result"
          ],
          "cards": [
            {
              "t": "and",
              "b": 0
            },
            {
              "t": "also",
              "b": 0
            },
            {
              "t": "but",
              "b": 1
            },
            {
              "t": "however",
              "b": 1
            },
            {
              "t": "because",
              "b": 2
            },
            {
              "t": "so",
              "b": 2
            },
            {
              "t": "therefore",
              "b": 2
            }
          ],
          "why": "Each link word has a job. Pick the job first, then the word.",
          "say": "Therefore is the fancy one."
        }
      ],
      "check": {
        "q": "Which word gives a reason?",
        "opts": [
          "Because",
          "And",
          "Then"
        ],
        "a": 0,
        "why": "Because."
      }
    },
    {
      "kind": "explore",
      "title": "Pick the right link.",
      "mins": 13,
      "slides": [
        {
          "type": "tiers",
          "title": "Fill the gap",
          "tiers": [
            {
              "q": "I wanted chips ___ the shop was shut. (and / but)",
              "a": "but"
            },
            {
              "q": "Jay took an umbrella ___ the forecast said rain. (so / because / but)",
              "a": "because"
            },
            {
              "q": "The tickets were cheap. ___, the seats were terrible. Pick a fancy link word and say its job.",
              "a": "However: it changes direction."
            }
          ],
          "do": "Point at your level. First person to stand up with an answer gets to say it."
        },
        {
          "type": "tiers",
          "title": "Does it make sense?",
          "tiers": [
            {
              "q": "\"I was hungry so I ate a sandwich.\" Does the link word fit?",
              "a": "Yes: so shows the result."
            },
            {
              "q": "\"It was sunny because we went to the beach.\" What is wrong?",
              "a": "Back to front: we went to the beach because it was sunny."
            },
            {
              "q": "Join with a link word that shows contrast: The film was long. Everyone loved it.",
              "a": "The film was long, but everyone loved it. (Or: although, however.)"
            }
          ],
          "do": "Pick a level and say your answer out loud together when Jay says go. Then switch level and try another."
        },
        {
          "type": "hot",
          "take": "You should never start a sentence with And or But.",
          "flip": "Good writers do it all the time for effect. But not every sentence. That one was on purpose."
        }
      ],
      "check": {
        "q": "\"However\" shows...",
        "opts": [
          "A change of direction",
          "Adding more",
          "A reason"
        ],
        "a": 0,
        "why": "Like but."
      }
    },
    {
      "kind": "explain",
      "title": "Words that point back.",
      "mins": 6,
      "slides": [
        {
          "title": "Pointing back",
          "art": E.page(1200, 400, { paras: ["Bonnie found a ball in the park.", "<b>She</b> carried <b>it</b> home proudly. <b>This</b> made Jay laugh."], hl: { 1: HL } }),
          "stack": true,
          "artWidth": 1050,
          "do": {
            "how": "shout",
            "ask": "Who is she? What is it? What does this point back to?",
            "a": "She is Bonnie, it is the ball, this is Bonnie carrying it home. Pointing back words save repeating."
          }
        }
      ]
    }
  ],
  "make": {
    "title": "Link word card",
    "intro": "Everyone picks a link word, its job, and a sentence that uses it.",
    "fields": [
      {
        "id": "word",
        "label": "My link word",
        "ph": "because",
        "opts": [
          "and",
          "but",
          "because",
          "so",
          "however",
          "although"
        ]
      },
      {
        "id": "job",
        "label": "Its job",
        "ph": "Gives a reason",
        "opts": [
          "Adds",
          "Changes direction",
          "Gives a reason",
          "Shows a result"
        ]
      },
      {
        "id": "eg",
        "label": "My sentence starts",
        "ph": "I stayed in because",
        "opts": [
          "I stayed in because...",
          "I like it, but...",
          "It rained, so...",
          "However, ..."
        ]
      }
    ],
    "say": "Go round. Passing is fine."
  },
  "realworld": {
    "title": "Where you'd use this",
    "text": "Explaining why you were late, making a complaint or arguing your case: link words make your reasons clear.",
    "art": rw("phone"),
    "do": {
      "how": "think",
      "ask": "Finish: I like Fridays because...",
      "a": "Any reason!"
    }
  },
  "exit": [
    {
      "q": "\"I was cold ___ I put a coat on.\"",
      "opts": [
        "so",
        "but",
        "however"
      ],
      "a": 0,
      "why": "A result."
    },
    {
      "q": "\"She\" and \"it\" are words that...",
      "opts": [
        "Point back",
        "Add ideas",
        "End sentences"
      ],
      "a": 0,
      "why": "They point back to something earlier."
    }
  ],
  "driving": {
    "angle": "If we could time travel, should we? Answer with because, but or however.",
    "opts": [
      "Yes, because...",
      "No, because...",
      "Yes, however..."
    ],
    "say": "Push for the link word."
  }
};
})();
