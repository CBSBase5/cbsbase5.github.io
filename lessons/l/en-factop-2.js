/* ==========================================================
   Base 5 Lessons - English: Fact or opinion?, step 2
   Says who?. Lesson bank (2 Dec 2026): taught together on the
   board, with three levels on the working slides. Built by
   lessons/_build/make_em.py from em_specs/en_factop.py: edit the spec,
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

/* two bins: things you can check, things someone thinks */
function bins(items, build){
  var g = '<rect width="1300" height="560" fill="#f2e4f6"/>';
  g += '<rect x="60" y="60" width="540" height="440" rx="26" fill="#e0f3ea" stroke="' + INK + '" stroke-width="4"/>' + T(330, 120, "FACT: you can check it", 30, { a: "middle", f: 1, c: GREEN });
  g += '<rect x="700" y="60" width="540" height="440" rx="26" fill="#fbe3ea" stroke="' + INK + '" stroke-width="4"/>' + T(970, 120, "OPINION: someone thinks", 30, { a: "middle", f: 1, c: PINK });
  items.forEach(function(it, i){ var side = it[1], k = items.slice(0, i).filter(function(x){ return x[1] === side; }).length;
    g += '<g' + (build ? ' data-s="' + (i + 1) + '"' : "") + '>' + E.note(side ? 740 : 100, 160 + k * 110, 460, 90, it[0], side ? HL3 : HL2, (i % 2) * 2 - 1) + '</g>'; });
  return S("0 0 1300 560", g);
}
/* four ways to check a fact */
function checks(){
  var g = '<rect width="1300" height="380" fill="#f2e4f6"/>', w = [["Count it", "star"], ["Measure it", "map"], ["Look it up", "book"], ["See it", "globe"]];
  w.forEach(function(x, i){ var cx = 170 + i * 320; g += '<rect x="' + (cx - 140) + '" y="30" width="280" height="300" rx="24" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="4"/>' + I(x[1], cx, 200, 1.4) + T(cx, 290, x[0], 32, { a: "middle", f: 1 }); });
  return S("0 0 1300 380", g);
}

window.B5LESSON = {
  "id": "en-factop-2",
  "title": "Says who?",
  "mins": 35,
  "levels": [
    "Rookie",
    "Detective",
    "Inspector"
  ],
  "cover": {
    "line": "Clue words give an opinion away, and a source tells you who said it. Then ask: whose side are they on?",
    "art": S("0 0 1200 520", '<rect width="1200" height="520" fill="#f2e4f6"/>' + E.note(80, 80, 480, 200, "<b>I think</b> the new park is <b>brilliant</b>.", HL3, -3) + E.note(640, 120, 480, 200, "The park cost <b>2 million pounds</b>, says the council.", HL2, 2) + A.jay(600, 500, 1.2, "happy"))
  },
  "words": [
    {
      "w": "Clue word",
      "d": "a word that gives an opinion away: best, should, I think"
    },
    {
      "w": "Source",
      "d": "who said it, or where it came from"
    },
    {
      "w": "Side",
      "d": "what the writer wants you to think"
    }
  ],
  "warm": {
    "wordle": {
      "word": "SOURCE",
      "hint": "Where a fact came from.",
      "say": "Six letters."
    },
    "wyr": {
      "a": "Trust everything a mate tells you",
      "b": "Trust everything a website tells you",
      "twist": "Neither, really. The best move is: who said it, and how do they know?",
      "say": "Hands up for a side.",
      "artA": opt('<g class="float">' + I("book", 0, 0, 1.4) + '</g>'),
      "artB": opt('<g class="sway">' + I("star", 0, 0, 1.4) + '</g>')
    }
  },
  "opener": [
    {
      "take": "If it is on a website, it is a fact.",
      "flip": "Anyone can make a website. The source matters: a hospital website about health beats a random blog."
    }
  ],
  "objective": {
    "formal": "use clue words and sources to tell facts from opinions, and say whose side a writer is on.",
    "mission": "Spot the clue words that give opinions away, then ask: says who?",
    "success": [
      "Spot opinion clue words",
      "Name the source",
      "Say whose side they are on"
    ],
    "say": "Three levels on the working slides."
  },
  "sections": [
    {
      "kind": "hook",
      "title": "Clue words.",
      "mins": 8,
      "slides": [
        {
          "type": "sort",
          "title": "Clue word or not?",
          "q": "Which words give an opinion away?",
          "bins": [
            "Opinion clue word",
            "Not a clue word"
          ],
          "cards": [
            {
              "t": "best",
              "b": 0
            },
            {
              "t": "should",
              "b": 0
            },
            {
              "t": "I think",
              "b": 0
            },
            {
              "t": "terrible",
              "b": 0
            },
            {
              "t": "2019",
              "b": 1
            },
            {
              "t": "metres",
              "b": 1
            },
            {
              "t": "Tuesday",
              "b": 1
            }
          ],
          "why": "Best, should, I think and terrible tell you someone is giving their view. Dates and measurements can be checked.",
          "say": "Quick one."
        }
      ],
      "check": {
        "q": "Which sentence is an opinion?",
        "opts": [
          "Everyone should try skateboarding",
          "The skate park opens at 9am",
          "It has three ramps"
        ],
        "a": 0,
        "why": "'Should' gives it away."
      }
    },
    {
      "kind": "explore",
      "title": "Says who, and whose side?",
      "mins": 13,
      "slides": [
        {
          "type": "tiers",
          "title": "Says who?",
          "tiers": [
            {
              "q": "\"Doctors say we should drink water every day.\" Who said it?",
              "a": "Doctors."
            },
            {
              "q": "\"A study by a sweet company found sweets make you happier.\" Why might you doubt it?",
              "a": "The sweet company wants you to buy sweets. Check a source with nothing to sell."
            },
            {
              "q": "Two sources: a council report says the park cost 2 million; a resident says it was a waste of money. Which is fact, which is opinion, and is either biased?",
              "a": "The cost is a checkable fact. 'Waste of money' is opinion. The resident may be biased; the council might want it to sound good too."
            }
          ],
          "do": "Pick a level, whisper your answer to the person next to you, then Jay picks someone to share."
        },
        {
          "type": "tiers",
          "title": "Whose side?",
          "q": "\"The new phone ban is unfair. Students need phones to stay safe, and teachers are just being controlling.\"",
          "tiers": [
            {
              "q": "Is the writer for the phone ban or against it?",
              "a": "Against it."
            },
            {
              "q": "Find one opinion clue word.",
              "a": "Unfair (or controlling, or need)."
            },
            {
              "q": "What would the other side say? Give one point.",
              "a": "Phones distract from learning (or cause online arguments in school)."
            }
          ],
          "do": "Have a go on paper or a mini whiteboard. Hold it up when Jay counts down from 3."
        },
        {
          "type": "hot",
          "take": "A writer who uses facts must be fair.",
          "flip": "Writers pick the facts that suit their side and leave out the rest. Real facts can still tell half a story."
        }
      ],
      "check": {
        "q": "\"Says who?\" means...",
        "opts": [
          "Where did this come from?",
          "Speak louder",
          "Who is speaking next?"
        ],
        "a": 0,
        "why": "The source."
      }
    },
    {
      "kind": "explain",
      "title": "Three questions.",
      "mins": 6,
      "slides": [
        {
          "title": "Before you believe it",
          "pts": [
            "Fact or opinion?",
            "Says who?",
            "Whose side are they on?"
          ],
          "build": true,
          "ptsFrom": 1,
          "art": S("0 0 600 460", '<rect width="600" height="460" rx="30" fill="#f2e4f6"/>' + A.bonnie(300, 330, 1.6, "happy")),
          "do": {
            "how": "pair",
            "ask": "Use all three on: 'Bonnie says walks are the best part of any day.'",
            "a": "Opinion (best). Says Bonnie. Bonnie's side: pro walks, obviously."
          }
        }
      ]
    }
  ],
  "make": {
    "title": "Source check card",
    "intro": "Everyone picks a claim, says who said it, and whose side they are on.",
    "fields": [
      {
        "id": "claim",
        "label": "The claim",
        "ph": "Sweets make you happy",
        "opts": [
          "Sweets make you happy",
          "The park was a waste of money",
          "Phones should be banned",
          "Water is good for you"
        ]
      },
      {
        "id": "who",
        "label": "Says who?",
        "ph": "A sweet company",
        "opts": [
          "A sweet company",
          "A resident",
          "Teachers",
          "Doctors"
        ]
      },
      {
        "id": "side",
        "label": "Trust it?",
        "ph": "Not really",
        "opts": [
          "Yes, no reason to lie",
          "Not really, they want something",
          "Check it somewhere else"
        ]
      }
    ],
    "say": "Go round. Passing is fine."
  },
  "realworld": {
    "title": "Where you'd use this",
    "text": "News, adverts, influencers and reviews. 'Says who?' is the question that stops you being sold something.",
    "art": rw("phone"),
    "do": {
      "how": "think",
      "ask": "An influencer says a drink is amazing. What do you ask?",
      "a": "Are they being paid? Says who?"
    }
  },
  "exit": [
    {
      "q": "Which is an opinion clue word?",
      "opts": [
        "Should",
        "Metres",
        "1990"
      ],
      "a": 0,
      "why": "Should."
    },
    {
      "q": "A sweet company says sweets are healthy. The problem is...",
      "opts": [
        "They want you to buy sweets",
        "It is a fact",
        "Nothing"
      ],
      "a": 0,
      "why": "They have a side."
    }
  ],
  "driving": {
    "angle": "If we could time travel, should we bring back a 'source' from the past, like a Roman, to settle arguments about history?",
    "opts": [
      "Yes",
      "No, they would be biased too",
      "It depends"
    ],
    "say": "Even eye witnesses have a side."
  }
};
})();
