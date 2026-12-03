/* ==========================================================
   Base 5 Lessons - English: Fact or opinion?, step 3
   Argument tricks. Lesson bank (2 Dec 2026): taught together on the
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
  "id": "en-factop-3",
  "title": "Argument tricks",
  "mins": 35,
  "levels": [
    "Rookie",
    "Detective",
    "Inspector"
  ],
  "cover": {
    "line": "Writers mix facts and opinions to win you over. Learn the tricks, spot them, and say how they work.",
    "art": S("0 0 1200 520", '<rect width="1200" height="520" fill="#f2e4f6"/>' + E.note(80, 70, 500, 180, "<b>9 out of 10</b> people agree!", HL, -3) + E.note(620, 70, 500, 180, "Surely <b>nobody</b> wants this?", HL3, 2) + E.note(340, 290, 520, 180, "Act <b>now</b> before it is too late!", HL2, -1))
  },
  "words": [
    {
      "w": "Persuade",
      "d": "get someone to agree with you"
    },
    {
      "w": "Rhetorical question",
      "d": "a question that does not want an answer"
    },
    {
      "w": "Statistic",
      "d": "a number used as proof"
    }
  ],
  "warm": {
    "wordle": {
      "word": "CONVINCE",
      "hint": "Get someone to believe you.",
      "say": "Eight letters."
    },
    "wyr": {
      "a": "Win every argument",
      "b": "Always know when you are being tricked",
      "twist": "The second is a superpower. Advertisers spend billions on tricks; spotting them saves money and arguments.",
      "say": "Hands up.",
      "artA": opt('<g class="float">' + I("speech", 0, 0, 1.4) + '</g>'),
      "artB": opt('<g class="sway">' + I("glass", 0, 0, 1.4) + '</g>')
    }
  },
  "opener": [
    {
      "take": "Numbers cannot lie.",
      "flip": "'9 out of 10 people agree' sounds strong until you find out they asked 10 people, all at the company. Numbers can be true and still misleading."
    }
  ],
  "objective": {
    "formal": "identify how writers use facts and opinions to persuade, and explain the effect.",
    "mission": "Learn the argument tricks, spot them in the wild, and say how each one works on the reader.",
    "success": [
      "Name an argument trick",
      "Spot it in a text",
      "Explain how it persuades"
    ],
    "say": "Three levels on the working slides."
  },
  "sections": [
    {
      "kind": "hook",
      "title": "The trick shop.",
      "mins": 8,
      "slides": [
        {
          "type": "sort",
          "title": "Name the trick",
          "q": "Which trick is each one?",
          "bins": [
            "Number as proof",
            "Question with no answer",
            "Hurry up!"
          ],
          "cards": [
            {
              "t": "\"9 out of 10 cats prefer it\"",
              "b": 0
            },
            {
              "t": "\"Over a million sold\"",
              "b": 0
            },
            {
              "t": "\"Who would say no to that?\"",
              "b": 1
            },
            {
              "t": "\"Do you want to miss out?\"",
              "b": 1
            },
            {
              "t": "\"Only 3 left!\"",
              "b": 2
            },
            {
              "t": "\"Ends tonight!\"",
              "b": 2
            }
          ],
          "why": "Statistics, rhetorical questions and urgency: three of the oldest tricks there are.",
          "say": "Ask where they have seen each one this week."
        }
      ],
      "check": {
        "q": "\"Only 2 left in stock!\" is trying to make you...",
        "opts": [
          "Hurry",
          "Relax",
          "Think it over"
        ],
        "a": 0,
        "why": "Urgency stops you thinking."
      }
    },
    {
      "kind": "explore",
      "title": "Spot it, explain it.",
      "mins": 13,
      "slides": [
        {
          "type": "tiers",
          "title": "How does it work?",
          "q": "\"Are you really going to let your dog be bored? 8 out of 10 vets say WagBall is the best toy. Buy today!\"",
          "tiers": [
            {
              "q": "Find the number used as proof.",
              "a": "8 out of 10 vets."
            },
            {
              "q": "Find the question with no answer, and say what it makes you feel.",
              "a": "\"Are you really going to let your dog be bored?\" It makes you feel guilty."
            },
            {
              "q": "Pick two tricks and explain how each pushes the reader.",
              "a": "The question makes owners feel guilty; the vets statistic makes it sound expert and true; 'today' adds hurry."
            }
          ],
          "do": "Pick a level, whisper your answer to the person next to you, then Jay picks someone to share."
        },
        {
          "type": "tiers",
          "title": "Fact, opinion, or both?",
          "tiers": [
            {
              "q": "\"WagBall is the best toy.\" Fact or opinion?",
              "a": "Opinion (best)."
            },
            {
              "q": "\"8 out of 10 vets say WagBall is best.\" What is fact and what is opinion?",
              "a": "That 8 vets said it is a fact; 'best' is still their opinion."
            },
            {
              "q": "Why does mixing a statistic with an opinion make it more persuasive?",
              "a": "The number makes the opinion feel proven, even though it is still an opinion."
            }
          ],
          "do": "Have a go on paper or a mini whiteboard. Hold it up when Jay counts down from 3."
        },
        {
          "type": "hot",
          "take": "Persuasive writing is basically lying.",
          "flip": "Not always: charities and safety campaigns persuade for good reasons. The skill is spotting the tricks so you decide, not them."
        }
      ],
      "check": {
        "q": "A rhetorical question...",
        "opts": [
          "Does not want an answer",
          "Needs an answer",
          "Is always a fact"
        ],
        "a": 0,
        "why": "It is there to make you think a certain way."
      }
    },
    {
      "kind": "explain",
      "title": "Your turn to persuade.",
      "mins": 6,
      "slides": [
        {
          "title": "Sell Base 5 Brain games",
          "pts": [
            "A number as proof",
            "A question with no answer",
            "Hurry up!"
          ],
          "build": true,
          "ptsFrom": 1,
          "art": S("0 0 600 460", '<rect width="600" height="460" rx="30" fill="#f2e4f6"/>' + A.jay(300, 340, 1.8, "happy")),
          "do": {
            "how": "shout",
            "ask": "Shout one line for each trick to sell Brain games to a new student.",
            "a": "Anything goes: '6 out of 6 students agree!', 'Who doesn't love Wordle?', 'Only 15 minutes, so be quick!'"
          }
        }
      ]
    }
  ],
  "make": {
    "title": "Trick spotter card",
    "intro": "Everyone picks a trick they have seen, where they saw it, and what it wanted them to do.",
    "fields": [
      {
        "id": "trick",
        "label": "The trick",
        "ph": "Only 3 left!",
        "opts": [
          "A number as proof",
          "A question with no answer",
          "Hurry up!",
          "Famous person says so"
        ]
      },
      {
        "id": "where",
        "label": "Where I saw it",
        "ph": "A game shop",
        "opts": [
          "An advert",
          "A game shop",
          "Online",
          "A shop window",
          "TV"
        ]
      },
      {
        "id": "wanted",
        "label": "It wanted me to",
        "ph": "Buy it now",
        "opts": [
          "Buy it now",
          "Feel guilty",
          "Agree",
          "Sign up"
        ]
      }
    ],
    "say": "Go round. Passing is fine."
  },
  "realworld": {
    "title": "Where you'd use this",
    "text": "GCSE and Functional Skills papers ask you to explain how a writer persuades. Every advert, influencer and sale sign uses these tricks too.",
    "art": rw("coin"),
    "do": {
      "how": "think",
      "ask": "Which trick works on you most?",
      "a": "Hurry up gets almost everyone."
    }
  },
  "exit": [
    {
      "q": "\"Ends tonight!\" is the trick of...",
      "opts": [
        "Hurrying you",
        "Using a number",
        "A question"
      ],
      "a": 0,
      "why": "Urgency."
    },
    {
      "q": "\"8 out of 10 vets say it's best\" is...",
      "opts": [
        "A fact mixed with an opinion",
        "Only a fact",
        "Only an opinion"
      ],
      "a": 0,
      "why": "Both together."
    }
  ],
  "driving": {
    "angle": "If we could time travel, should we warn people in the past about adverts that tricked them?",
    "opts": [
      "Yes, warn them",
      "No, let them learn",
      "It depends"
    ],
    "say": "Old adverts claimed smoking was healthy. Should someone have warned them?"
  }
};
})();
