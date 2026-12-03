/* ==========================================================
   Base 5 Lessons - English: Fact or opinion?, step 1
   Can you check it?. Lesson bank (2 Dec 2026): taught together on the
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
  "id": "en-factop-1",
  "title": "Can you check it?",
  "mins": 35,
  "levels": [
    "Rookie",
    "Detective",
    "Inspector"
  ],
  "cover": {
    "line": "A fact is something you could check. An opinion is what someone thinks. Spot the difference.",
    "art": bins([["Bonnie is a poodle", 0], ["Bonnie is the best dog", 1]], false)
  },
  "words": [
    {
      "w": "Fact",
      "d": "something you can check is true"
    },
    {
      "w": "Opinion",
      "d": "what someone thinks or feels"
    },
    {
      "w": "Check",
      "d": "count it, measure it, look it up, see it"
    }
  ],
  "warm": {
    "wordle": {
      "word": "TRUTH",
      "hint": "The opposite of a lie.",
      "say": "Five letters."
    },
    "wyr": {
      "a": "Only ever hear facts",
      "b": "Only ever hear opinions",
      "twist": "Facts with no opinions would be very boring: no reviews, no arguments about films. Opinions with no facts would be chaos.",
      "say": "Hands up for a side.",
      "artA": opt('<g class="float">' + I("globe", 0, 0, 1.4) + '</g>'),
      "artB": opt('<g class="sway">' + I("clock", 0, 0, 1.4) + '</g>')
    }
  },
  "opener": [
    {
      "take": "If lots of people say it, it is a fact.",
      "flip": "Millions of people say pineapple on pizza is wrong. It is still an opinion. A fact is about whether you can check it, not how many people agree."
    }
  ],
  "objective": {
    "formal": "tell facts from opinions and say how a fact could be checked.",
    "mission": "Sort facts from opinions, and say exactly how you would check each fact.",
    "success": [
      "Spot a fact",
      "Spot an opinion",
      "Say how to check a fact"
    ],
    "say": "Three levels on the working slides."
  },
  "sections": [
    {
      "kind": "hook",
      "title": "Check it or think it?",
      "mins": 8,
      "slides": [
        {
          "title": "Sort the Bonnie files",
          "art": bins([["Bonnie is a toy poodle", 0], ["Bonnie is the cutest dog ever", 1], ["Bonnie has no tail", 0], ["Bonnie is a bit annoying", 1]], true),
          "stack": true,
          "artWidth": 1200,
          "do": {
            "how": "shout",
            "ask": "Before each click: fact or opinion?",
            "a": "Poodle and no tail can be checked. Cutest and annoying are what someone thinks."
          }
        },
        {
          "title": "Four ways to check",
          "art": checks(),
          "stack": true,
          "artWidth": 1200,
          "do": {
            "how": "shout",
            "ask": "Bonnie weighs 3 kg. How would you check it?",
            "a": "Measure it: pop her on the scales. Good luck keeping her still."
          }
        }
      ],
      "check": {
        "q": "\"The bus costs 2 pounds\" is...",
        "opts": [
          "A fact: you can check it",
          "An opinion",
          "Neither"
        ],
        "a": 0,
        "why": "Look it up or ask the driver."
      }
    },
    {
      "kind": "explore",
      "title": "Sort and say why.",
      "mins": 13,
      "slides": [
        {
          "type": "tiers",
          "title": "Fact or opinion?",
          "tiers": [
            {
              "q": "A: Football is the best sport. B: A football match lasts 90 minutes. Which is the fact?",
              "a": "B. You can time it."
            },
            {
              "q": "\"Pizza was invented in Italy and it is the tastiest food.\" Which part is fact and which is opinion?",
              "a": "Invented in Italy: fact. Tastiest food: opinion."
            },
            {
              "q": "\"Most people say the new film is boring.\" Fact or opinion? Careful.",
              "a": "It is a fact that people said it (you could survey them), but 'boring' is their opinion."
            }
          ],
          "do": "Pick a level, whisper your answer to the person next to you, then Jay picks someone to share."
        },
        {
          "type": "tiers",
          "title": "How would you check it?",
          "tiers": [
            {
              "q": "Base 5 has six students. How would you check?",
              "a": "Count them."
            },
            {
              "q": "The board is 2 metres wide. How would you check?",
              "a": "Measure it with a tape."
            },
            {
              "q": "The first bus ran in Britain in 1824. How would you check, and which source would you trust?",
              "a": "Look it up: a museum or history site is more trustworthy than a random post."
            }
          ],
          "do": "Have a go on paper or a mini whiteboard. Hold it up when Jay counts down from 3."
        },
        {
          "type": "hot",
          "take": "Opinions are worse than facts.",
          "flip": "Not at all. Reviews, advice and recommendations are opinions, and they are really useful. The trick is knowing which one you are reading."
        }
      ],
      "check": {
        "q": "\"Jay is the funniest teacher\" is...",
        "opts": [
          "An opinion",
          "A fact",
          "A lie"
        ],
        "a": 0,
        "why": "An opinion. Possibly a correct one."
      }
    },
    {
      "kind": "explain",
      "title": "The checking question.",
      "mins": 6,
      "slides": [
        {
          "title": "One question sorts it",
          "pts": [
            "Could I check this?",
            "Yes: it is a fact (true or false)",
            "No: it is an opinion"
          ],
          "build": true,
          "ptsFrom": 1,
          "art": S("0 0 600 460", '<rect width="600" height="460" rx="30" fill="#f2e4f6"/>' + A.jay(300, 340, 1.8, "happy")),
          "do": {
            "how": "think",
            "ask": "\"Chips are 3 pounds.\" Could you check it?",
            "a": "Yes, so it is a fact: true or false, you can find out."
          }
        }
      ]
    }
  ],
  "make": {
    "title": "Fact and opinion card",
    "intro": "Everyone writes one fact and one opinion about Base 5, and how to check the fact.",
    "fields": [
      {
        "id": "fact",
        "label": "A fact",
        "ph": "We have six students",
        "opts": [
          "Base 5 has six students",
          "We start at 9:30",
          "Jay has two dogs",
          "Lunch is at 12"
        ]
      },
      {
        "id": "op",
        "label": "An opinion",
        "ph": "Brain games are the best bit",
        "opts": [
          "Brain games are the best bit",
          "Fridays are the best day",
          "Bonnie is the boss",
          "Lunch is too short"
        ]
      },
      {
        "id": "check",
        "label": "How to check the fact",
        "ph": "Count",
        "opts": [
          "Count it",
          "Measure it",
          "Look it up",
          "See it"
        ]
      }
    ],
    "say": "Go round. Passing is fine."
  },
  "realworld": {
    "title": "Where you'd use this",
    "text": "Adverts, reviews, the news and online posts mix facts and opinions all the time. Knowing which is which means nobody can fool you.",
    "art": rw("phone"),
    "do": {
      "how": "think",
      "ask": "An advert says 'the best trainers ever made'. Fact or opinion?",
      "a": "Opinion, dressed up to sound like a fact."
    }
  },
  "exit": [
    {
      "q": "A fact is something you can...",
      "opts": [
        "Check",
        "Feel",
        "Like"
      ],
      "a": 0,
      "why": "Check."
    },
    {
      "q": "\"The film is 2 hours long and amazing.\" Which part is opinion?",
      "opts": [
        "Amazing",
        "2 hours long",
        "Film"
      ],
      "a": 0,
      "why": "Amazing."
    }
  ],
  "driving": {
    "angle": "If we could time travel, we could check every 'fact' in old history books. Should we?",
    "opts": [
      "Yes, check them",
      "No, leave history alone",
      "It depends"
    ],
    "say": "Some 'facts' might turn out to be opinions."
  }
};
})();
