/* ==========================================================
   Base 5 Lessons - Preparation for Adulthood
   Careers for the future, lesson 3 of 3: What suits me?
   30 minutes (Friday PFA): one warm up. Leads into "Career explorer".
   Rebuilt 1 Dec 2026: grey areas, something to do on every slide.
   The 23 Nov rework is folded in. ASCII only.
   ========================================================== */
(function(){
var A = window.LART, S = A.svg, T = A.T, I = A.icon, P = A.person, INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", GREEN = "#1e9e5a", SLATE = "#3f6f8f";

function dial(x, y, left, right, pos, step){
  return '<g data-s="' + step + '" transform="translate(' + x + ' ' + y + ')"><rect x="0" y="-12" width="420" height="24" rx="12" fill="#e6dfd2" stroke="' + INK + '" stroke-width="3"/>' +
    '<circle class="pulse" cx="' + (pos * 420) + '" cy="0" r="20" fill="' + PINK + '" stroke="' + INK + '" stroke-width="4"/>' +
    T(-16, 8, left, 24, { a: "end", b: 1 }) + T(436, 8, right, 24, { b: 1 }) + '</g>';
}

/* one hobby, lots of roads: a person in the middle, jobs round the edge */
function roads(){
  var g = '<defs><radialGradient id="rg"><stop offset="0" stop-color="#fffdf8"/><stop offset="1" stop-color="#e1edf5"/></radialGradient></defs><rect width="1600" height="900" fill="url(#rg)"/>';
  var c = [1080, 610], jobs = [[760, 380, "Games tester"], [1400, 380, "Coder"], [760, 760, "Esports coach"], [1400, 760, "Streamer"]];
  jobs.forEach(function(j, i){ g += '<g data-s="' + (i + 1) + '"><path d="M' + c[0] + ' ' + (c[1] - 120) + 'L' + j[0] + ' ' + j[1] + '" stroke="' + ORANGE + '" stroke-width="8" stroke-dasharray="16 12" class="dash"/>' + A.card(j[0], j[1], 260, 64, j[2], 30, i % 2 ? YELLOW : "#fffdf8", i % 2 ? 3 : -3) + '</g>'; });
  g += P(c[0], c[1] + 120, 1.8, { pose: "stand", top: TEAL, mood: "happy" }) + '<rect x="' + (c[0] - 48) + '" y="' + (c[1] - 40) + '" width="96" height="44" rx="18" fill="' + INK + '"/><circle cx="' + (c[0] - 26) + '" cy="' + (c[1] - 18) + '" r="8" fill="' + ORANGE + '"/><circle cx="' + (c[0] + 26) + '" cy="' + (c[1] - 18) + '" r="8" fill="' + TEAL + '"/>';
  return g + A.card(c[0], c[1] + 200, 240, 60, "Loves gaming", 30, PINK, 0);
}

window.B5LESSON = {
  id: "pfa-careers-3",
  title: "What suits me?",
  mins: 30,
  startMins: 4,
  finishMins: 5,
  cc: [ { week: "Christmas Around the World", line: "Christmas runs on people who found a fit: bakers, delivery drivers, carers working on Christmas Day, and people making the lights work." } ],
  cover: { line: "Indoors or outdoors? People, things or ideas? The clues to a good fit are already in you.", art: S("0 0 700 420", A.scene(700, 420, { ground: 380, sun: [110, 80] }) + '<g class="float">' + I("star", 350, 220, 2.2) + '</g>' + A.jay(200, 330, 1.4) + A.bonnie(500, 350, 0.6) + A.bambi(600, 320, 0.6)) },

  warm: {
    wordle: { word: "SKILL", hint: "Something you're good at, or getting good at.", say: "Five letters." },
    wyr: { a: "Work outdoors in the rain", b: "Work indoors with no windows",
      artA: S("-110 -200 220 220", '<path d="M-90 -190l-10 30M-40 -195l-10 30M20 -190l-10 30M70 -195l-10 30" stroke="#5fb3d8" stroke-width="6" stroke-linecap="round"/>' + P(0, 0, 0.9, { pose: "out", top: GREEN, hat: "hood", mood: "happy" })),
      artB: S("-110 -200 220 220", '<rect x="-105" y="-200" width="210" height="205" fill="#d9dde0"/>' + P(0, 0, 0.9, { pose: "think", top: SLATE, mood: "worried" })),
      twist: "Neither is perfect. Most jobs are a mix, and knowing which you prefer is useful.", say: "Ask: why?" }
  },

  opener: [
    { take: "You should do a job you love, even if it pays badly.", flip: "People really disagree. Some say loving it keeps you going; others say a job that pays the bills leaves time and money for what you love. Lots of people find something in the middle." }
  ],

  recap: {
    items: [
      { q: "Name a job that vanished.", a: "Lamplighter, knocker upper, switchboard operator..." },
      { q: "Which skills stay useful?", a: "Caring, fixing, ideas, talking and calming people." }
    ],
    say: "From last time."
  },

  objective: {
    formal: "match my interests and strengths to types of work.",
    mission: "Find your own clues: what you like, what you're good at, and where that might lead.",
    success: ["Say if I lean to people, things or ideas", "Name one strength that isn't a school subject", "Name a job that might fit"],
    say: "Read the mission."
  },

  sections: [
    {
      kind: "hook", title: "Your clues.", mins: 6,
      slides: [
        { title: "Your clue dials", text: "Everyone sits somewhere different on these. There's no right end:", stack: true, artWidth: 1150,
          art: S("0 -40 760 360", dial(170, 20, "Indoors", "Outdoors", 0.6, 1) + dial(170, 110, "Quiet", "Busy", 0.3, 2) + dial(170, 200, "Screens", "Hands on", 0.7, 3) + dial(170, 290, "On my own", "In a team", 0.4, 4)),
          do: { how: "point", ask: "Point to where you sit on one dial.", a: "Anywhere is right. It can even change day to day." },
          say: "Ask each person to say where they'd put themselves on one dial. Passing is fine." },
        {
          type: "predict", title: "Job detective",
          q: "Someone hates sitting still, loves taking bikes apart, and likes being outside. Which job might fit?",
          opts: ["Bike mechanic", "Tree surgeon", "Wind turbine technician", "Any of them"],
          a: 3,
          why: "Any of them: hands on, mechanical, outdoors. There is almost never just one right job for a person.",
          say: "Let each corner make its case first."
        }
      ],
      check: { q: "Is there a right end of each dial?", opts: ["No, both ends suit different jobs", "Yes: busy is better", "Yes: working with people is better"], a: 0, why: "Quiet suits a lab, busy suits a kitchen. Both are good." }
    },
    {
      kind: "explore", title: "People, things or ideas?", mins: 11,
      slides: [
        {
          type: "sort", title: "People, things or ideas?", q: "What is each job mostly about?",
          bins: ["People", "Things", "Ideas"],
          cards: [
            { t: "Nurse", b: 0 }, { t: "Mechanic", b: 1 }, { t: "Game designer", b: 2 },
            { t: "Care worker", b: 0 }, { t: "Carpenter", b: 1 }, { t: "Scientist", b: 2 },
            { t: "Hairdresser", b: 0 }, { t: "Electrician", b: 1 }, { t: "Writer", b: 2 }
          ],
          why: "Most jobs mix all three. 'Mostly' is the clue.",
          say: "Hairdresser could argue for things too."
        },
        {
          type: "predict", title: "A good fit",
          q: "Someone loves animals and being outdoors. Which might suit them best?",
          opts: ["Farm worker, dog walker or vet nurse", "Pet shop manager", "Office job at a zoo"],
          a: 0,
          why: "Jobs with animals and fresh air match both clues. The others only match one."
        },
        { title: "One hobby, lots of roads", bleed: true, cardRight: false, text: "What you already love doing points somewhere.",
          art: S("0 0 1600 900", roads()),
          do: { how: "think", ask: "Pick a hobby you have. Name a job it could lead to.", a: "Football: coach, physio, groundskeeper. Music: sound engineer, teacher, DJ." },
          say: "Click through the four roads." },
        { type: "hot", take: "Your hobbies tell you nothing about the right job.", flip: "They often tell you a lot. Gamers can be good at strategy and fast decisions; people who fix bikes understand machines. Employers look for those skills." }
      ],
      check: { q: "A carpenter's job is mostly about...", opts: ["Things", "People", "Ideas"], a: 0, why: "Things: wood, tools, measuring. With some people and ideas too, like most jobs." }
    },
    {
      kind: "explain", title: "Strengths you might not count.", mins: 4,
      slides: [
        { title: "Strengths aren't just subjects", bleed: true, pts: ["Being calm with animals", "Noticing tiny details", "Being good at game strategy", "Making people laugh", "Fixing or taking things apart"], build: true, ptsFrom: 1,
          art: S("0 0 480 400", A.scene(480, 400, { ground: 360 }) + A.bonnie(150, 320, 0.8) + '<g class="float">' + I("star", 340, 200, 1.6) + '</g>'),
          do: { how: "pair", ask: "Tell the person next to you one strength from the list they have.", a: "It is often easier to spot other people's strengths than your own." },
          say: "Ask: which of these are you good at? Anyone can name one for someone else." },
        {
          type: "predict", title: "What bosses want",
          q: "When UK employers are asked what they want most from young people starting work, the top answer is usually...",
          opts: ["A good attitude: reliable, on time, willing to learn", "Top grades in every subject", "Lots of work experience already"],
          a: 0,
          why: "Attitude comes up again and again. Grades and experience help, but bosses say they can teach the job to someone who turns up and tries.",
          say: "Grades is the tempting one."
        }
      ],
      check: { q: "Which of these counts as a strength for work?", opts: ["All of them", "Only the ones linked to school subjects", "Only being good with people"], a: 0, why: "All of them. Employers want people who notice details, stay calm and solve problems." }
    }
  ],

  /* 2 Dec 2026: the HQ activity's task, made together (see the lesson bank design) */
  make: {
    title: "What suits me card",
    intro: "Everyone links something they enjoy to a job that uses it.",
    fields: [
      {"id": "like", "label": "I enjoy", "ph": "Gaming", "opts": ["Gaming", "Animals", "Making things", "Helping people", "Being outdoors", "Music"]},
      {"id": "strength", "label": "I am good at", "ph": "Fixing things", "opts": ["Fixing things", "Talking to people", "Ideas", "Staying calm", "Working hard"]},
      {"id": "job", "label": "A job that uses it", "ph": "Game tester", "opts": ["Game tester", "Vet nurse", "Builder", "Carer", "Ranger", "Sound engineer"]}
    ],
    say: "Go round. Passing is fine."
  },
  realworld: {
    title: "Careers advisers are free",
    text: "Schools and colleges have careers advisers whose whole job is helping you find a good fit. You can ask them anything, as many times as you like.",
    art: S("0 0 560 400", A.scene(560, 400, { ground: 360, time: "dusk", sun: [460, 80] }) + A.jay(200, 300, 1.6) + '<g class="float">' + I("briefcase", 400, 320, 1.4) + '</g>'),
    do: { how: "hands", ask: "Hands up if you have ever talked to a careers adviser.", a: "They are free, and you can go back as many times as you like." },
    say: "Ask: what would you ask a careers adviser?"
  },

  exit: [
    { q: "A nurse's job is mostly about...", opts: ["People", "Things", "Ideas"], a: 0, why: "People, with plenty of things (kit, medicine) too." },
    { q: "Being calm with animals is...", opts: ["A real strength for work", "Only useful for vets", "A hobby, not a strength"], a: 0, why: "It counts for dog walkers, farm workers, vet nurses, rescue centres and more." },
    { q: "What do employers say they want most?", opts: ["A good attitude", "A smart suit", "Perfect grades"], a: 0, why: "Reliable, on time, willing to learn." }
  ],

  driving: {
    angle: "If time travel let you try a different job in a different century every day for a week, should you? Which century first?",
    opts: ["Yes, history first", "Yes, future first", "No, one job is plenty"],
    say: "Ask: which job, which century?"
  },

  surprise: { at: "sections.0.slides.0", kind: "bambi", x: 1450, y: 600, w: 120, say: "Bambi's ideal job: standing elegantly in a field. Applications closed." }
};
})();

/* ---------- 1 Dec 2026: word bank, Deeper cards and a spicy exit vote (read by lessons/engine.js) ---------- */
(function(L){
if(!L || !window.LART) return;
var A = window.LART, S = A.svg, I = A.icon, INK = "#0a2f38";
function pic(inner){ return S("-110 -110 220 130", inner); }
function word(t, fill){ return S("-60 -100 120 110", '<circle cx="0" cy="-45" r="48" fill="' + (fill || "#ffc247") + '"/>' + A.T(0, -32, t, 40, { a: "middle", f: 1 })); }
L.words = [
  { w: "Interest", d: "something you enjoy or want to know more about", icon: "star" },
  { w: "Strength", d: "something you do well, in or out of school", art: word("S", "#3f6f8f") },
  { w: "Apprenticeship", d: "a paid job with training built in", icon: "briefcase" }
];
L.sections[0].deeper = { q: "Two people both love animals. One wants to be a vet, the other a dog walker. What else might decide it?", a: "How long they want to study, indoors or out, working alone or with people, what they are good at, and what they want to earn." };
L.sections[1].deeper = { q: "Pick a job. Is it mostly people, things or ideas? Now find a part of it that is one of the others.", a: "Every job mixes them. A chef cooks (things), runs a team (people) and invents dishes (ideas)." };
L.sections[2].deeper = { q: "Name a strength you have that is not a school subject, and a job where it would really matter.", a: "Any honest answer, such as staying calm (paramedic, care worker) or noticing tiny details (mechanic, editor)." };
L.exit.push({ spicy: true, q: "Which is true of apprenticeships in England?", opts: ["You are paid while you train", "You have to pay to do one", "They are only for building jobs"], a: 0, why: "Apprentices earn a wage and train at the same time, in hundreds of jobs from accounting to engineering." });
})(window.B5LESSON);
