/* ==========================================================
   Base 5 Lessons - Physical World and Exploration
   Balance and control, Together: What helps me move.
   The HQ activity, done as a group on the board (2 Dec 2026),
   over the three 15 minute PHSE slots of the last week of term:
   Mon warm ups (done for real), Thu tools and helpers, Fri small
   steps and practice, then a move kit card made together.
   Milestone step 2. ASCII only.
   ========================================================== */
(function(){
var A = window.LART, S = A.svg, T = A.T, P = A.person, I = A.icon, INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", GREEN = "#1e9e5a", OLIVE = "#7a7f1e", CREAM = "#fffdf8";

/* a warm up strip: gentle to bigger */
function warmups(){
  var g = '<rect width="1300" height="460" fill="#eef0d4"/>', moves = [["Shake hands out", "out"], ["Roll shoulders", "stand"], ["Arm circles", "up"], ["March on the spot", "walk"]];
  moves.forEach(function(m, i){
    var x = 170 + i * 320;
    g += '<g data-s="' + (i + 1) + '"><rect x="' + (x - 140) + '" y="20" width="280" height="400" rx="20" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="4"/>' + P(x, 330, 1.4, { pose: m[1], top: [TEAL, ORANGE, PINK, GREEN][i], skin: A.skins[i], mood: "happy" }) +
      (i === 2 ? '<circle class="spin" cx="' + x + '" cy="140" r="70" fill="none" stroke="' + YELLOW + '" stroke-width="6" stroke-dasharray="14 10"/>' : "") +
      T(x, 390, m[0], 26, { a: "middle", f: 1 }) + '</g>';
  });
  return S("0 0 1300 460", g);
}
/* helpers people use: glasses, studs, a pen grip, binoculars */
function helpers(){
  var g = '<rect width="1300" height="420" fill="#e1edf5"/>', items = ["Glasses", "Football studs", "Pen grip", "Binoculars"];
  items.forEach(function(t, i){
    var x = 170 + i * 320;
    g += '<rect x="' + (x - 140) + '" y="30" width="280" height="340" rx="22" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="4"/>';
    if(i === 0) g += '<circle cx="' + (x - 50) + '" cy="170" r="42" fill="#bfe6ef" stroke="' + INK + '" stroke-width="7"/><circle cx="' + (x + 50) + '" cy="170" r="42" fill="#bfe6ef" stroke="' + INK + '" stroke-width="7"/><path d="M' + (x - 8) + ' 170h16" stroke="' + INK + '" stroke-width="7"/>';
    if(i === 1) g += '<path d="M' + (x - 90) + ' 180q0 -50 60 -50h60q30 0 30 40v20h-150z" fill="' + INK + '"/>' + [0, 1, 2, 3, 4].map(function(k){ return '<rect x="' + (x - 80 + k * 32) + '" y="200" width="14" height="22" rx="4" fill="#9aa3a6"/>'; }).join("");
    if(i === 2) g += '<path d="M' + (x - 100) + ' 220L' + (x + 90) + ' 120" stroke="' + YELLOW + '" stroke-width="18" stroke-linecap="round"/><path d="M' + (x - 70) + ' 205L' + (x - 10) + ' 172" stroke="' + PINK + '" stroke-width="34" stroke-linecap="round"/>';
    if(i === 3) g += '<rect x="' + (x - 80) + '" y="140" width="66" height="90" rx="20" fill="' + INK + '"/><rect x="' + (x + 14) + '" y="140" width="66" height="90" rx="20" fill="' + INK + '"/><rect x="' + (x - 20) + '" y="160" width="40" height="30" fill="' + INK + '"/>' + A.bird(x + 90, 100, 0.8);
    g += T(x, 330, t, 30, { a: "middle", f: 1 });
  });
  return S("0 0 1300 420", g);
}
function steps(){
  var g = '<rect width="1300" height="420" fill="#eef0d4"/>';
  ["Cross the laces", "Tuck one under", "Make two loops", "Cross the loops", "Pull tight"].forEach(function(t, i){
    var x = 130 + i * 260, y = 330 - i * 60;
    g += '<g data-s="' + (i + 1) + '"><rect x="' + (x - 110) + '" y="' + y + '" width="220" height="60" rx="10" fill="' + [TEAL, ORANGE, PINK, GREEN, OLIVE][i] + '" stroke="' + INK + '" stroke-width="4"/>' + T(x, y + 40, t, 22, { a: "middle", f: 1, c: CREAM }) + '</g>';
  });
  g += A.bonnie(1180, 70, 0.6, "happy");
  return S("0 0 1300 420", g);
}
function opt(inner, vb){ return S(vb || "-110 -200 220 220", inner); }

window.B5LESSON = {
  id: "pw-tog-4",
  title: "What helps me move",
  mins: 45,
  cover: { line: "The HQ activity, done together over three short sessions. Warm ups, tools and small steps: what helps a move feel easier.", art: S("0 0 1300 460", warmups().replace(/data-s="\d"/g, "")) },

  words: [
    { w: "Warm up", d: "gentle moves that get your body ready" },
    { w: "Helper", d: "a tool or trick that makes a move easier" },
    { w: "Little and often", d: "short practice, lots of times" }
  ],

  warm: {
    wordle: { word: "STRETCH", hint: "What cats do every time they stand up.", say: "Seven letters." },
    wyr: {
      a: "Warm up for 10 minutes before everything", b: "Never warm up, ever",
      artA: opt(P(0, 0, 0.9, { pose: "up", top: OLIVE, mood: "happy" })),
      artB: opt(P(0, 0, 0.9, { pose: "sit", top: PINK })),
      twist: "Footballers who skip warm ups get injured more often. But nobody needs 10 minutes before picking up a pen.",
      say: "Hands up for a side."
    }
  },
  warms: {
    2: { wordle: { word: "GRIP", hint: "What studs give you on a muddy pitch.", say: "Four letters." } },
    3: { wyr: { a: "Practise 5 minutes a day for a week", b: "Practise for 2 hours on Sunday", twist: "Little and often wins: your brain files the move away while you sleep, every night.", say: "Tap a side each." } }
  },

  opener: [
    { take: "Using a helper, like a pen grip, is a bit like cheating.", flip: "Footballers wear studs, climbers use chalk, Jay uses binoculars for birdwatching. Tools help everyone do things better. That is what they are for." }
  ],

  objective: {
    formal: "use warm ups, helpers and small steps to make a move or skill easier.",
    mission: "Over three short sessions, build a move kit: a warm up, a helper and a first small step.",
    success: ["Do a warm up from gentle to bigger", "Match a helper to a tricky bit", "Break a skill into small steps"],
    say: "This is the HQ activity, done together over Monday, Thursday and Friday."
  },

  sections: [
    {
      kind: "hook", part: 1, title: "Warm ups get you ready.", mins: 9,
      slides: [
        { title: "Gentle to bigger", art: warmups(), stack: true, artWidth: 1250,
          do: { how: "hands", ask: "Let's actually do it, sitting or standing: shake out, shoulders, arm circles, march. Ten seconds each.", a: "Gentle first, then bigger. Warmer muscles move more easily and react faster." },
          say: "Click one move at a time and do each one. Watching is fine." },
        {
          type: "predict", title: "True or not?",
          q: "\"A warm up should be really hard work.\"",
          opts: ["Not true: gentle is the idea", "True: the harder the better", "Only for footballers"],
          a: 0,
          why: "A warm up gets you ready, it should not tire you out. Hard work comes after."
        },
        {
          type: "sort", title: "Before fiddly work", q: "Which warm ups help before writing or fiddly jobs?",
          bins: ["Helps", "Does not help"],
          cards: [{ t: "Shake your hands out", b: 0 }, { t: "Wiggle your fingers", b: 0 }, { t: "Roll your wrists", b: 0 }, { t: "Squeeze the pen as hard as you can", b: 1 }, { t: "Sit on your hands", b: 1 }],
          why: "Loose hands work better. Squeezing hard makes them tired faster.",
          say: "Try the finger wiggle while you sort."
        }
      ]
    },
    {
      kind: "explore", part: 2, title: "Tools help everyone.", mins: 10,
      slides: [
        { title: "Everyone uses helpers", art: helpers(), stack: true, artWidth: 1250,
          do: { how: "shout", ask: "What does each one help with?", a: "Glasses help eyes. Studs help grip. A pen grip stops slipping. Binoculars help Jay see birds without scaring them off." } },
        {
          type: "sort", title: "Match the helper", q: "Which helper might fix each tricky bit?",
          bins: ["A pen grip", "Elastic laces", "A non slip mat"],
          cards: [{ t: "My pen keeps slipping", b: 0 }, { t: "My hand aches when I write", b: 0 }, { t: "My laces keep coming undone", b: 1 }, { t: "Tying laces takes ages", b: 1 }, { t: "My plate slides when I cut", b: 2 }, { t: "My ruler slides off the page", b: 2 }],
          why: "Lots of tricky bits have a cheap helper. Finding yours is a skill too.",
          say: "The ruler one: a non slip mat works for rulers too."
        },
        {
          type: "predict", title: "Binoculars",
          q: "Jay uses binoculars to watch birds. Is that cheating at birdwatching?",
          opts: ["No. Tools help everyone do things better", "Yes. Real birdwatchers use eyes only", "Only if somebody is watching"],
          a: 0,
          why: "Every serious birdwatcher uses them. Same for pen grips, glasses and studs."
        }
      ]
    },
    {
      kind: "explain", part: 3, title: "Small steps, little and often.", mins: 8,
      slides: [
        { title: "Break it into small steps", art: steps(), stack: true, artWidth: 1250,
          do: { how: "shout", ask: "Tying laces feels like a lot. Before each click: what is the next small step?", a: "Cross, tuck, two loops, cross the loops, pull tight. Learn one step, then add the next." } },
        {
          type: "sort", title: "Thoughts that help", q: "Which thoughts help when something is tricky?",
          bins: ["Help", "Get in the way"],
          cards: [{ t: "I cannot do it YET", b: 0 }, { t: "Mistakes show me what to try next", b: 0 }, { t: "Using a helper is clever", b: 0 }, { t: "Everyone else finds it easy", b: 1 }, { t: "If it is not perfect, it does not count", b: 1 }],
          why: "Yet is the most useful word in the room. And nobody finds everything easy: they just do not mention the bits they find hard.",
          say: "Jay: name something you found hard to learn."
        }
      ]
    }
  ],

  make: {
    title: "Move kit card",
    intro: "Everyone picks a skill to get better at, a helper, and a warm up.",
    fields: [
      { id: "skill", label: "A skill I am working on", ph: "Doing up my coat zip", opts: ["Doing up zips", "Tying laces", "Neat writing", "Catching", "Balance", "Cutting food"] },
      { id: "helper", label: "Something that helps me", ph: "A pen grip", opts: ["A pen grip", "Elastic laces", "A non slip mat", "Watching it slowly first", "One small step at a time", "Little and often"] },
      { id: "warm", label: "My warm up", ph: "Finger wiggles", opts: ["Finger wiggles", "Shake hands out", "Shoulder rolls", "Arm circles", "Marching"] }
    ],
    say: "Go round, passing is fine."
  },

  realworld: {
    title: "Everyone has helpers",
    text: "Athletes warm up before every match. Musicians warm up their fingers. Surgeons practise stitches on models before real patients.",
    art: S("0 0 560 420", A.scene(560, 420, { ground: 370, time: "day", sun: [470, 80] }) + P(200, 380, 1.4, { pose: "up", top: OLIVE, mood: "happy" }) + P(380, 380, 1.3, { pose: "balance", top: ORANGE, skin: A.skins[2] })),
    do: { how: "think", ask: "What will you warm up for over the holidays?", a: "Anything counts: a game, a walk, a long sleep." }
  },

  exit: [
    { q: "A warm up should be...", opts: ["Gentle, then bigger", "As hard as possible", "Skipped"], a: 0, why: "Gentle, then bigger." },
    { q: "The best practice plan is usually...", opts: ["Little and often", "One very long go", "Waiting until it feels easy"], a: 0, why: "Little and often." }
  ],

  driving: {
    angle: "If we could time travel, should we bring today's helpers, like glasses and pen grips, to people in the past?",
    opts: ["Yes, share them", "No, leave history alone", "It depends"],
    say: "Glasses have existed for about 700 years. What would help most?"
  },

  surprise: { at: "sections.1.slides.0", kind: "bird", x: 1460, y: 170, say: "This bird would like Jay to know it saw the binoculars first." }
};
})();
