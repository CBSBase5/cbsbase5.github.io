/* ==========================================================
   Base 5 Lessons - English: Writing a travelogue, step 1
   Pick the format. Lesson bank (2 Dec 2026): taught together on the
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
  "id": "en-organise-1",
  "title": "Pick the format",
  "mins": 35,
  "levels": [
    "Day trip",
    "Road trip",
    "Round the world"
  ],
  "cover": {
    "line": "Letter, diary, instructions or travelogue? Every writing job has a shape that fits it.",
    "art": formats(false)
  },
  "words": [
    {
      "w": "Format",
      "d": "the shape a piece of writing takes"
    },
    {
      "w": "Audience",
      "d": "who it is for"
    },
    {
      "w": "Purpose",
      "d": "what it is for"
    }
  ],
  "warm": {
    "wordle": {
      "word": "LETTER",
      "hint": "Dear somebody, yours sincerely.",
      "say": "Six letters (ha)."
    },
    "wyr": {
      "a": "Write a postcard from the Moon",
      "b": "Write a diary from the bottom of the sea",
      "twist": "Either way, the format would be the same as on Earth: a postcard is short and chatty, a diary has dates and feelings.",
      "say": "Hands up.",
      "artA": opt('<g class="float">' + I("pencil", 0, 0, 1.4) + '</g>'),
      "artB": opt('<g class="sway">' + I("boat", 0, 0, 1.4) + '</g>')
    }
  },
  "opener": [
    {
      "take": "As long as the words are good, the format does not matter.",
      "flip": "Instructions written like a diary would be useless: 'Today I felt like adding the flour.' The format tells the reader how to use the words."
    }
  ],
  "objective": {
    "formal": "choose a format to suit the audience and purpose of a piece of writing.",
    "mission": "Match each writing job to the format that fits, then pick the shape for our travelogue.",
    "success": [
      "Name four formats",
      "Match a format to a job",
      "Plan a travelogue's shape"
    ],
    "say": "Three levels on the working slides."
  },
  "sections": [
    {
      "kind": "hook",
      "title": "Four shapes.",
      "mins": 8,
      "slides": [
        {
          "title": "Spot the format",
          "art": formats(true),
          "stack": true,
          "artWidth": 1200,
          "do": {
            "how": "shout",
            "ask": "Before each click: what gives each format away?",
            "a": "Dear... for a letter, a date for a diary, numbers for instructions, places and days for a travelogue."
          }
        }
      ],
      "check": {
        "q": "Numbered steps are a sign of...",
        "opts": [
          "Instructions",
          "A diary",
          "A letter"
        ],
        "a": 0,
        "why": "Steps in order."
      }
    },
    {
      "kind": "explore",
      "title": "The right shape for the job.",
      "mins": 13,
      "slides": [
        {
          "type": "tiers",
          "title": "Which format?",
          "tiers": [
            {
              "q": "You want to tell Gran about your holiday. Letter or instructions?",
              "a": "A letter (or postcard)."
            },
            {
              "q": "You want to show someone how to make toast. Which format, and why?",
              "a": "Instructions: numbered steps in order are easiest to follow."
            },
            {
              "q": "You want strangers online to know what a city is like to visit, day by day. Which format, and name two features it needs.",
              "a": "A travelogue (or travel blog): place headings or days, and descriptions of what you saw and did."
            }
          ],
          "do": "Point at your level. First person to stand up with an answer gets to say it."
        },
        {
          "type": "tiers",
          "title": "Audience and purpose",
          "tiers": [
            {
              "q": "Who is the audience for a birthday card to your best mate?",
              "a": "Your best mate."
            },
            {
              "q": "A complaint to a bus company: who is it for, and what is it for?",
              "a": "The bus company; to get them to fix a problem (or give a refund)."
            },
            {
              "q": "How would a travelogue for your mates sound different from one for a tourist website?",
              "a": "Mates: chatty, jokes, slang. Website: clearer, more facts, still friendly but tidier."
            }
          ],
          "do": "Pick a level and say your answer out loud together when Jay says go. Then switch level and try another."
        },
        {
          "type": "hot",
          "take": "A text message is not real writing.",
          "flip": "It has a format too: short, informal, sometimes emojis. Knowing when to use it, and when a proper email is needed, is the skill."
        }
      ],
      "check": {
        "q": "Purpose means...",
        "opts": [
          "What the writing is for",
          "Who it is for",
          "How long it is"
        ],
        "a": 0,
        "why": "What it is for."
      }
    },
    {
      "kind": "explain",
      "title": "Our travelogue.",
      "mins": 6,
      "slides": [
        {
          "title": "Pick the look",
          "pts": [
            "Diary: one entry per day",
            "Blog: headings and pictures",
            "Story: sections with a beginning, middle and end"
          ],
          "build": true,
          "ptsFrom": 1,
          "art": S("0 0 600 460", '<rect width="600" height="460" rx="30" fill="#f2e4f6"/>' + I("map", 300, 360, 2.6)),
          "do": {
            "how": "think",
            "ask": "Which look would suit you?",
            "a": "Any of them: the format just has to fit the journey."
          }
        }
      ]
    }
  ],
  "make": {
    "title": "My travelogue plan",
    "intro": "Everyone picks a journey to write about, the format, and who it is for.",
    "fields": [
      {
        "id": "trip",
        "label": "My journey",
        "ph": "A trip to the seaside",
        "opts": [
          "A school trip",
          "A day at the seaside",
          "A journey back in time",
          "A trip I would love to take",
          "The walk to school"
        ]
      },
      {
        "id": "format",
        "label": "Format",
        "ph": "Blog",
        "opts": [
          "Diary",
          "Blog",
          "Story",
          "Postcards"
        ]
      },
      {
        "id": "aud",
        "label": "Who it is for",
        "ph": "My mates",
        "opts": [
          "My mates",
          "My family",
          "Strangers online",
          "Future me"
        ]
      }
    ],
    "say": "Go round. Passing is fine."
  },
  "realworld": {
    "title": "Where you'd use this",
    "text": "Emails to college, a CV, a complaint, a review: picking the right format is half the job.",
    "art": rw("phone"),
    "do": {
      "how": "think",
      "ask": "Which format would you use to ask for a refund?",
      "a": "An email or letter: polite, clear, with the details."
    }
  },
  "exit": [
    {
      "q": "Dear... and Yours sincerely belong in a...",
      "opts": [
        "Letter",
        "Diary",
        "Recipe"
      ],
      "a": 0,
      "why": "A letter."
    },
    {
      "q": "Audience means...",
      "opts": [
        "Who it is for",
        "What it is for",
        "How it looks"
      ],
      "a": 0,
      "why": "Who."
    }
  ],
  "driving": {
    "angle": "If we could time travel, which format would you use to tell people in 1900 about today?",
    "opts": [
      "Letter",
      "Diary",
      "Instructions",
      "Travelogue"
    ],
    "say": "Who is the audience, and what is the purpose?"
  }
};
})();
