/* ==========================================================
   Lessons - Cultural Calendar: STEAM for Good (7 to 11 December 2026)
   Problem solving: science, technology, engineering, art and maths
   as ways of fixing things. The week follows a real design cycle:
     1 hook (inventions that fixed a problem), 2 explore (spot a real
     problem), 3 dig deeper (design and sketch), 4 make (a rough
     prototype, then test it), 5 share (a 60 second pitch) and the finish.
   Whole school: neutral words. Shape as /lessons/l/rel-assert-1.js. ASCII only.
   ========================================================== */
(function(){
var A = window.LART, S = A.svg, T = A.T, C = A.cci, CT = A.ccTile, INK = "#0a2f38";
var PURPLE = "#3a0ca3", BLUE = "#4361ee", CYAN = "#4cc9f0", PINK = "#f72585", YELLOW = "#ffc247", GREEN = "#1e9e5a", ORANGE = "#ef7724", GREY = "#9aa5ad";

/* a road at night with cat's eyes glowing */
function road(w, h, on){
  var g = '<rect width="' + w + '" height="' + h + '" fill="#1d3d47"/>' +
    '<path d="M' + (w * 0.42) + ' 0L0 ' + h + 'H' + w + 'L' + (w * 0.58) + ' 0z" fill="#3b4b4f"/>';
  for(var i = 0; i < 6; i++){
    var t = i / 6, y = 40 + t * t * (h - 60), x = w / 2, r = 5 + t * 18;
    g += '<rect x="' + (x - r * 0.6).toFixed(1) + '" y="' + (y - r * 0.3).toFixed(1) + '" width="' + (r * 1.2).toFixed(1) + '" height="' + (r * 0.6).toFixed(1) + '" fill="#fffdf8" opacity=".5"/>';
    if(on) g += '<g class="twinkle" style="animation-delay:-' + (i * 0.3) + 's"><circle cx="' + (x - r * 1.6).toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (r * 0.45).toFixed(1) + '" fill="' + YELLOW + '"/><circle cx="' + (x + r * 1.6).toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (r * 0.45).toFixed(1) + '" fill="' + YELLOW + '"/></g>';
  }
  return g + '<circle cx="' + (w * 0.85) + '" cy="50" r="22" fill="#fff6d6"/>';
}
/* the design cycle as a loop of five icons */
function cycle(cx, cy, r, step){
  var items = [["search", "Spot", PINK], ["pencil", "Sketch", ORANGE], ["toolbox", "Build", BLUE], ["flask", "Test", GREEN], ["mic", "Pitch", PURPLE]], g = "";
  g += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + GREY + '" stroke-width="6" stroke-dasharray="14 10" class="dash"/>';
  items.forEach(function(it, i){
    var a = -Math.PI / 2 + i * 2 * Math.PI / 5, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r, hot = step === i + 1;
    g += '<g' + (step ? "" : ' data-s="' + (i + 1) + '"') + '><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (hot ? 54 : 44) + '" fill="' + (hot ? it[2] : "#fffdf8") + '" stroke="' + INK + '" stroke-width="4"/>' +
      C(it[0], x, y - 4, hot ? 52 : 42, hot ? "#fffdf8" : it[2]) + T(x, y + (hot ? 78 : 68), it[1], 24, { a: "middle", f: 1 }) + '</g>';
  });
  return g;
}
/* a sketch on squared paper with labels */
function sketch(){
  var g = '<rect x="20" y="20" width="480" height="380" rx="10" fill="#fffdf8" stroke="' + INK + '" stroke-width="4"/>';
  for(var i = 1; i < 12; i++) g += '<path d="M' + (20 + i * 40) + ' 20V400M20 ' + (20 + i * 34) + 'H500" stroke="#dbe6f5" stroke-width="1.5"/>';
  g += '<g data-s="1"><path d="M140 300h240l-30 -140h-180z" fill="none" stroke="' + BLUE + '" stroke-width="5" stroke-linejoin="round"/><path d="M200 160v-50h120v50" fill="none" stroke="' + BLUE + '" stroke-width="5"/></g>' +
    '<g data-s="2"><path d="M380 230l60 -40" stroke="' + INK + '" stroke-width="2.5"/>' + T(440, 180, "bin lid", 20, { a: "middle", f: 1 }) +
    '<path d="M150 260l-70 -20" stroke="' + INK + '" stroke-width="2.5"/>' + T(80, 225, "handle", 20, { a: "middle", f: 1 }) + '</g>' +
    '<g data-s="3">' + T(260, 360, "made from: a box, card and tape", 22, { a: "middle", c: PINK }) + '</g>';
  return g;
}

window.B5LESSON = {
  id: "cc-steam-1",
  title: "STEAM for Good",
  mins: 30,
  startMins: 5,
  finishMins: 6,
  cover: {
    line: "What is one problem round here you could actually fix? A week of spotting, sketching, building and pitching.",
    art: A.ccScene("steam-for-good") || S("0 0 600 400", cycle(300, 200, 140, 0))
  },

  warm: {
    wordle: { word: "BUILD", hint: "What engineers do with their ideas.", say: "Quick one. Clue straight away if it stalls." }
  },
  warms: {
    2: { wyr: { a: "Invent something that saves time", b: "Invent something that saves the planet",
      twist: "The best inventions often do both.", say: "Tap a side for each person." } },
    3: { wordle: { word: "SKETCH", hint: "Six letters. A quick drawing of an idea, not a perfect one.", say: "Six letters: say so before they start." } },
    4: { wyr: { a: "Build it and it works first time", b: "Build it, break it, and make it better",
      twist: "Nearly every invention breaks first. That is how it gets good.", say: "Leads straight into today's build." } },
    5: { wordle: { word: "PITCH", hint: "A short talk to sell your idea.", say: "Last part this week." } }
  },

  objective: {
    formal: "use a design process to solve a real problem.",
    mission: "Spot a problem, sketch a fix, build a rough version, test it and pitch it in 60 seconds.",
    success: [
      "Say a real problem in one sentence",
      "Sketch and label a fix",
      "Pitch it, or help someone else pitch theirs"
    ],
    say: "Rough is fine all week. Nobody needs to be good at drawing or making."
  },

  sections: [
    {
      kind: "hook", part: 1, title: "Inventions that fixed a real problem.", mins: 15,
      slides: [
        {
          type: "predict",
          title: "What problem did this fix?",
          q: "Cat's eyes are little reflectors in the middle of the road. What problem did they fix?",
          opts: ["Seeing the road at night and in fog", "Stopping cats crossing", "Making roads look nice"],
          a: 0,
          why: "In the 1930s, Percy Shaw from Halifax invented them. The story goes that he got the idea from a cat's eyes shining in his car lights. His road studs help drivers see the road in the dark.",
          say: "Votes first, then reveal."
        },
        {
          title: "Cat's eyes",
          text: "A simple idea, millions of times over. No electricity needed: they reflect car headlights.",
          art: S("0 0 520 420", road(520, 420, true)),
          say: "Ask: what else on the way to school is there to fix a problem?"
        },
        {
          title: "STEAM is a toolbox",
          text: "Five tools for fixing things:",
          stack: true, artWidth: 1250,
          art: S("0 0 1000 260", CT("flask", 100, 100, 110, GREEN) + CT("laptop", 300, 100, 110, BLUE) + CT("gear", 500, 100, 110, ORANGE) + CT("palette", 700, 100, 110, PINK) + CT("ruler", 900, 100, 110, PURPLE) +
            T(100, 200, "Science", 26, { a: "middle", f: 1 }) + T(300, 200, "Technology", 26, { a: "middle", f: 1 }) + T(500, 200, "Engineering", 26, { a: "middle", f: 1 }) + T(700, 200, "Art", 26, { a: "middle", f: 1 }) + T(900, 200, "Maths", 26, { a: "middle", f: 1 })),
          say: "Art is in there because design matters: a fix people don't like using does not get used."
        },
        {
          title: "This week",
          text: "The same steps real engineers and designers use:",
          art: S("0 0 520 440", cycle(260, 210, 150, 0)),
          say: "Click through the five steps. One a day, more or less."
        }
      ],
      check: {
        q: "What does the A in STEAM stand for?",
        opts: ["Art", "Animals", "Apps"],
        a: 0,
        why: "Art: design, colour and how something looks and feels to use.",
        say: "Quick one."
      }
    },
    {
      kind: "explore", part: 2, title: "Spot a real problem.", mins: 16,
      slides: [
        {
          title: "Small annoyances count",
          text: "The best problems to fix are small, real and bug lots of people:",
          pts: ["A squeaky door", "A messy shelf nobody can find anything on", "Coats falling off pegs", "Not knowing what is on today"],
          build: true, ptsFrom: 1,
          art: S("0 0 520 420", CT("door", 140, 130, 120, "#8d6e3f") + CT("book", 380, 130, 120, BLUE) + CT("search", 260, 300, 140, PINK)),
          say: "Ask: what bugs you, around here? Collect a few on the board."
        },
        {
          type: "sort",
          title: "Can we fix it this week?",
          q: "Which of these problems could the group actually fix?",
          bins: ["We could fix it", "Too big for this week"],
          cards: [
            { t: "Pencils always go missing", b: 0 },
            { t: "Climate change", b: 1 },
            { t: "The door slams loudly", b: 0 },
            { t: "Traffic jams in the whole town", b: 1 },
            { t: "Nobody knows whose water bottle is whose", b: 0 },
            { t: "The plants keep getting forgotten", b: 0 }
          ],
          why: "Big problems matter too, but small ones are where inventors start.",
          say: "Some could go either way. That is a good argument to have."
        },
        {
          title: "Say it in one sentence",
          text: "A good problem fits in one sentence:",
          art: S("0 0 520 420", A.bubble(40, 60, 440, 70, "The problem is...", 30) + '<g data-s="1">' + A.bubble(60, 170, 420, 70, "...water bottles get mixed up...", 24) + '</g>' +
            '<g data-s="2">' + A.bubble(30, 280, 470, 70, "...so people drink from the wrong one.", 22) + '</g>'),
          say: "Ask anyone who wants to: what is your problem, in one sentence?"
        },
        {
          type: "vote",
          title: "Our problem",
          q: "Which problem should the group work on this week?",
          opts: ["One from our board", "Mixed up water bottles", "Forgotten plants", "Each person picks their own"],
          why: "The winner is the problem for Wednesday, Thursday and Friday.",
          say: "Write the winner big. Each person picking their own is fine too."
        }
      ],
      check: {
        q: "What makes a good problem to fix this week?",
        opts: ["Small, real, and it bugs lots of people", "As big as possible", "Something nobody cares about"],
        a: 0,
        why: "Small and real means you can actually fix it, and test whether it worked.",
        say: "Pull it back to the chosen problem."
      }
    },
    {
      kind: "explore", part: 3, title: "Design it: sketch and label.", mins: 16,
      slides: [
        {
          title: "Sketch it big and simple",
          text: "A sketch is not a finished piece of art. It is a way to think on paper:",
          pts: ["Draw the fix, big and simple", "Label the parts", "Say what it is made from"],
          build: true, ptsFrom: 1,
          art: S("0 0 520 420", sketch()),
          say: "Use paper, the board or the doodle pad. Stick people and boxes are fine."
        },
        {
          title: "Three ideas beat one",
          text: "Designers sketch lots of quick ideas, then pick the best. The first idea is rarely the one.",
          art: S("0 0 560 420", [0, 1, 2].map(function(i){ return '<g transform="translate(' + (30 + i * 175) + ' 80) rotate(' + (i - 1) * 4 + ' 80 120)"><rect width="160" height="220" rx="8" fill="#fffdf8" stroke="' + INK + '" stroke-width="3.5"/>' +
            C(["bulb", "gear", "puzzle"][i], 80, 100, 90, [ORANGE, BLUE, PINK][i]) + T(80, 190, "Idea " + (i + 1), 22, { a: "middle", f: 1 }) + '</g>'; }).join("") +
            '<g data-s="1">' + C("star", 445, 70, 60, YELLOW) + '</g>'),
          say: "Ask: how would you pick the best one? (Cheap, quick to make, fixes the problem.)"
        },
        {
          type: "predict",
          title: "How many tries?",
          q: "Roughly how many prototypes did James Dyson make before his first bagless vacuum cleaner worked?",
          opts: ["About 5", "About 50", "More than 5,000"],
          a: 2,
          why: "More than 5,000. He has said it took 5,127 tries. Every failed one taught him something.",
          say: "Votes first. This sets up tomorrow: breaking things is part of the job."
        }
      ],
      check: {
        q: "Why sketch before you build?",
        opts: ["To try ideas quickly and cheaply", "Because it looks nice", "To avoid building anything"],
        a: 0,
        why: "Sketches are fast and free. Fixing a sketch is easier than fixing a build.",
        say: "Tomorrow: build it."
      }
    },
    {
      kind: "explain", part: 4, title: "Make it: build, test, break, fix.", mins: 18,
      slides: [
        {
          title: "Build a rough version",
          text: "A prototype is a first try, not a finished thing:",
          pts: ["Junk modelling, card and tape are perfect", "Make the main part work. Ignore the rest", "Take a photo before you test it"],
          build: true, ptsFrom: 1,
          art: S("0 0 520 420", A.scene(520, 420, { ground: 380, time: "day", sun: [440, 80] }) + C("toolbox", 140, 300, 130, ORANGE) + C("tape", 290, 320, 90, GREY) + C("scissors", 400, 300, 100, BLUE) +
            '<g class="sway">' + C("gear", 260, 140, 110, PURPLE) + '</g>'),
          say: "Easier: build just one part. Bigger: make it actually work."
        },
        {
          title: "Test it, break it, fix it",
          text: "Something always goes wrong. That is the useful bit.",
          art: S("0 0 520 440", cycle(260, 210, 150, 4)),
          say: "Try it for real. Ask: what went wrong? Change one thing and test again."
        },
        {
          type: "vote",
          title: "How did the test go?",
          q: "Honestly, first test:",
          opts: ["It worked!", "Half worked", "Fell apart", "Haven't tested yet"],
          why: "Every answer is progress. Fell apart means you know what to fix.",
          say: "Celebrate the disasters as much as the wins."
        }
      ],
      check: {
        q: "Your prototype breaks in the test. What now?",
        opts: ["Work out why, change one thing and test again", "Give up", "Hide it"],
        a: 0,
        why: "Find out why, change one thing, test again. That is engineering.",
        say: "Tomorrow: the pitch."
      }
    },
    {
      kind: "explain", part: 5, title: "Share it: a 60 second pitch.", mins: 12,
      slides: [
        {
          title: "The 60 second pitch",
          text: "Three bits, then stop:",
          pts: ["<b>The problem</b>: one sentence", "<b>The fix</b>: show it, or the sketch", "<b>Why it matters</b>: who it helps"],
          build: true, ptsFrom: 1,
          art: S("0 0 520 420", CT("mic", 150, 220, 160, PURPLE) + CT("timer", 370, 160, 120, ORANGE) + '<g data-s="3">' + T(370, 290, "60 seconds", 30, { a: "middle", f: 1 }) + '</g>'),
          say: "Pitch to the group, to one person, or let your sketch do the talking. All count."
        },
        {
          type: "vote",
          title: "The panel",
          q: "Which pitch got the panel's vote? (Or vote on the idea you'd use most.)",
          opts: ["Idea A", "Idea B", "Idea C", "All of them, obviously"],
          why: "The best ideas are the ones people would actually use.",
          say: "Name the ideas on the board as A, B and C first. Keep it kind: everyone who pitched gets a cheer."
        }
      ],
      check: {
        q: "What is one problem round here you could actually fix?",
        opts: ["A small, real one, like mixed up water bottles", "Nothing can be fixed", "Only problems far away"],
        a: 0,
        why: "Small, real problems are where every inventor starts.",
        say: "Round off the week: what did your group fix?"
      }
    }
  ],

  realworld: {
    title: "Jobs that fix things",
    text: "Engineers, product designers, app developers and environmental scientists all spend their days doing what you did this week: spot, sketch, build, test, pitch.",
    art: S("0 0 560 420", A.scene(560, 420, { ground: 370, time: "day", sun: [470, 80] }) + C("hardhat", 140, 270, 110, YELLOW) + C("laptop", 290, 280, 110, BLUE) + C("leaf", 430, 270, 110, GREEN)),
    say: "Ask: which of these would suit you?"
  },

  exit: [
    { q: "What is a prototype?", opts: ["A rough first version to test", "The finished product", "A kind of robot"], a: 0, why: "A rough first version, made to be tested and improved." },
    { q: "What do engineers do when a test fails?", opts: ["Find out why and try again", "Stop", "Blame the test"], a: 0, why: "Failure is information. Change one thing, test again." }
  ]
};
})();

/* ---------- Rework, 23 Nov 2026 ----------
   Hot take opener (the hook comes straight after it), harder questions with
   tempting wrong answers, and something for the room to do on every slide.
   Read by lessons/engine.js (opener, rework, do, type "hot", bleed).
   Board edits (edits) still win over anything here. */
(function(L){
if(!L) return;
L.opener = [
  { take: "You need to be brilliant at maths to be an engineer.", flip: "Maths helps, but engineers say the big skills are spotting problems, trying ideas and not giving up when something fails. The maths can be learned along the way." }
];
L.rework = {
  "sections.0.slides.0.opts": ["Seeing the road at night and in fog", "Slowing cars down at night", "Showing drivers where to park"],
  "sections.0.slides.1.do": { how: "think", ask: "Why do cat's eyes not need electricity?", a: "They bounce car headlights back at the driver. The car is the power." },
  "sections.0.slides.2.do": { how: "shout", ask: "Which letter of STEAM do you use most?", a: "Any answer works. Most fixes use at least three." },
  "sections.0.slides.3.do": { how: "hands", ask: "Which step sounds most fun to you?", a: "Making and breaking usually wins." },
  "sections.0.check": { q: "What does the A in STEAM stand for?", opts: ["Art", "Architecture", "Algebra"], a: 0, why: "Art, because design and creativity are part of fixing things." },
  "sections.1.slides.0.do": { how: "point", ask: "Point at something in this room that annoys you a tiny bit.", a: "That is a design problem waiting for a fix." },
  "sections.1.slides.2.do": { how: "pair", ask: "Say your problem in one sentence: 'People keep ... because ...'", a: "If it takes two sentences, it is probably two problems." },
  "sections.1.slides.+": { type: "hot", take: "Small problems are not worth fixing.", flip: "Cat's eyes fixed a 'small' problem and have saved countless lives. Small, real problems are often the best place to start." },
  "sections.1.check": { q: "Which is the best problem to fix this week?", opts: ["Water bottles keep getting mixed up", "Traffic in town is terrible", "Not enough people recycle, worldwide"], a: 0, why: "Small and real. The others matter, but they are too big for one week." },
  "sections.2.slides.0.do": { how: "draw", ask: "Sketch a fix for coats falling off pegs, in 30 seconds.", a: "Hooks that curve up, a lip on the peg, a clip. Messy is fine." },
  "sections.2.slides.1.do": { how: "think", ask: "Can you think of three different fixes in one minute?", a: "Even silly ones count. They often lead to the good one." },
  "sections.2.slides.+": { type: "hot", take: "Your first idea is usually your best one.", flip: "Designers find it is rarely true. James Dyson made over 5,000 prototypes. Lots of ideas first, then pick." },
  "sections.2.check": { q: "Why sketch before you build?", opts: ["To try lots of ideas quickly and cheaply", "So you do not need to test it", "Because the sketch is what gets marked"], a: 0, why: "Sketches are fast and free. You still have to test what you build." },
  "sections.3.slides.0.bleed": true,
  "sections.3.slides.0.do": { how: "point", ask: "Point to the junk or card you would start with.", a: "Whatever is closest. Rough is the point." },
  "sections.3.slides.1.do": { how: "pair", ask: "What is the most likely way your prototype breaks?", a: "Guessing first means you will spot why faster." },
  "sections.3.slides.+": { type: "hot", take: "If your prototype breaks, you have failed.", flip: "Breaking is the test doing its job. Every break shows you exactly what to fix next." },
  "sections.3.check": { q: "Your prototype breaks in the test. Best next move?", opts: ["Work out why, change one thing, test again", "Change everything at once", "Build a stronger copy of the same design"], a: 0, why: "One change at a time, so you know what fixed it." },
  "sections.4.slides.0.do": { how: "pair", ask: "Say your problem sentence in under ten seconds.", a: "Short wins. Then show the fix." },
  "sections.4.slides.+": { type: "hot", take: "A good idea sells itself: you should not need a pitch.", flip: "Loads of brilliant inventions went nowhere because nobody understood them. A clear 60 seconds can be the difference." },
  "sections.4.check": { q: "What should a good 60 second pitch start with?", opts: ["The problem", "How it was built", "A thank you"], a: 0, why: "The problem first, so people care about the fix." },
  "realworld.do": { how: "hands", ask: "Hands up for engineer, designer, app maker or scientist.", a: "All of them start with spotting a problem." },
  "exit.0": { q: "What is a prototype?", opts: ["A rough first version to test", "The finished product", "A drawing of the idea"], a: 0, why: "A rough version, built to be tested and changed." },
  "exit.1": { q: "What do engineers do when a test fails?", opts: ["Find out why and try again", "Start a completely new idea", "Run the same test until it works"], a: 0, why: "Testing again without changing anything gives the same result." }
};
})(window.B5LESSON);

/* ---------- 1 Dec 2026: word bank, Deeper cards and a spicy exit vote (read by lessons/engine.js) ---------- */
(function(L){
if(!L || !window.LART) return;
var A = window.LART, S = A.svg, I = A.icon, INK = "#0a2f38";
function pic(inner){ return S("-110 -110 220 130", inner); }
function word(t, fill){ return S("-60 -100 120 110", '<circle cx="0" cy="-45" r="48" fill="' + (fill || "#ffc247") + '"/>' + A.T(0, -32, t, 40, { a: "middle", f: 1 })); }
L.words = [
  { w: "STEAM", d: "science, technology, engineering, art and maths, used together", icon: "bolt" },
  { w: "Prototype", d: "a rough first version, made to be tested", art: word("P", "#3a0ca3") },
  { w: "Test", d: "trying it out to see what breaks", icon: "star" },
  { w: "Pitch", d: "a short talk that sells your idea", icon: "phone" }
];
L.sections[0].deeper = { q: "The story goes that cat's eyes were invented after a cat's eyes shone in a driver's headlights. What everyday problem could an animal's trick help solve?", a: "Any idea. Real ones: burrs sticking to a dog's fur led to hook and loop fasteners, and a kingfisher's beak shaped the nose of Japan's bullet train." };
L.sections[1].deeper = { q: "Why is 'too big to fix this week' not the same as 'not worth fixing'?", a: "Big problems get fixed in small pieces. A school cannot fix recycling worldwide, but it can fix its own bins this week." };
L.sections[2].deeper = { q: "Why might three quick sketches beat one careful drawing?", a: "New ideas show up when you are not attached to the first one, and comparing three shows what really matters." };
L.sections[3].deeper = { q: "Your prototype broke in two places. Why change only one thing before testing again?", a: "If you change two things and it works, you will not know which fix did it. One change at a time tells you what works." };
L.sections[4].deeper = { q: "Why start a pitch with the problem, rather than with your invention?", a: "If the audience feels the problem first, they want an answer, so your idea lands as the fix." };
L.exit.push({ spicy: true, q: "The microwave oven was discovered when...", opts: ["A radar engineer noticed a chocolate bar had melted in his pocket", "A chef was trying to boil eggs faster", "A scientist was fixing a television"], a: 0, why: "In 1945 Percy Spencer noticed it while working on radar, then tested popcorn on purpose." });
/* picture answers, matched by answer text, on the file and on its 23 Nov rework */
var box = function(x, y, sz){ return '<rect x="' + x + '" y="' + y + '" width="' + sz + '" height="' + sz + '" fill="#ffc247" stroke="' + INK + '" stroke-width="2"/>'; };
var pile = function(n, sz){ var g = "", c = 0; for(var r = 0; r < 12 && c < n; r++) for(var k = 0; k < 18 && c < n; k++, c++) g += box(-90 + k * (sz + 1), -12 - (r + 1) * (sz + 1), sz); return g; };
var ART = {
  "Art": '<path d="M-56 -40q0 -40 50 -40q50 0 50 30q0 20 -24 20q-14 0 -14 14q0 16 -26 16q-36 0 -36 -40z" fill="#ffc247" stroke="' + INK + '" stroke-width="4"/><circle cx="-30" cy="-50" r="9" fill="#e2557a"/><circle cx="0" cy="-62" r="9" fill="#007291"/><circle cx="24" cy="-52" r="8" fill="#1e9e5a"/>',
  "Architecture": '<rect x="-50" y="-70" width="100" height="62" fill="#c8664a" stroke="' + INK + '" stroke-width="4"/><path d="M-60 -70l60 -30l60 30z" fill="#6c7a80" stroke="' + INK + '" stroke-width="4"/><rect x="-12" y="-40" width="24" height="32" fill="#fffdf8" stroke="' + INK + '" stroke-width="3"/>',
  "Algebra": A.T(0, -30, "x + y", 48, { a: "middle", f: 1 }),
  "About 5": pile(5, 18),
  "About 50": pile(50, 9),
  "More than 5,000": '<path d="M-100 -10L-40 -96L0 -60L40 -100L100 -10z" fill="#ffc247" stroke="' + INK + '" stroke-width="4"/>' + A.T(0, -36, "5,000+", 26, { a: "middle", f: 1 })
};
var artOpts = function(q){
  if(!q || !q.opts || !q.opts.every(function(o){ return typeof o === "string" && ART[o]; })) return;
  q.opts = q.opts.map(function(o){ return { t: o, art: pic(ART[o]) }; });
};
L.sections.forEach(function(s){ artOpts(s.check); (s.slides || []).forEach(artOpts); });
if(L.rework) for(var k in L.rework) artOpts(L.rework[k]);
})(window.B5LESSON);
