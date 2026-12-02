/* ==========================================================
   Base 5 Lessons - Physical World and Exploration
   Balance and control, lesson 2 of 3: Slow is smooth
   45 minutes (Tuesday 1:15). Leads into "What helps me move".
   Rebuilt 1 Dec 2026: something to do on every slide (some of it
   standing up), people in the pictures, harder questions with
   tempting answers. The 23 Nov rework is folded in. ASCII only.
   ========================================================== */
(function(){
var A = window.LART, S = A.svg, T = A.T, P = A.person, INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", GREEN = "#1e9e5a", OLIVE = "#7a7f1e", STEEL = "#6c7a80";

function gym(w, h){
  var g = '<rect width="' + w + '" height="' + h + '" fill="#f3e7c9"/>';
  for(var x = 0; x < w; x += 90) g += '<rect x="' + x + '" y="' + (h - 120) + '" width="90" height="120" fill="' + (x / 90 % 2 ? "#d9b27c" : "#cfa36a") + '"/>';
  g += '<path d="M0 ' + (h - 120) + 'H' + w + '" stroke="' + INK + '" stroke-width="5"/><rect x="' + (w * 0.08) + '" y="80" width="' + (w * 0.84) + '" height="' + (h - 260) + '" rx="20" fill="#fbf3e2" stroke="#e2cfa8" stroke-width="6"/>';
  for(var i = 0; i < 8; i++) g += '<path d="M' + (w * 0.1 + i * w * 0.1) + ' 80v' + (h - 260) + '" stroke="#efe0bf" stroke-width="10"/>';
  return g;
}
/* the same move three times: wobbly fast, slow, smooth */
function threeGoes(build){
  var g = gym(1600, 900), b = function(n){ return build ? ' data-s="' + n + '"' : ""; };
  g += '<g' + b(1) + '>' + '<g class="wobble">' + P(320, 790, 1.8, { pose: "balance", top: PINK, mood: "worried" }) + '</g>' + A.card(320, 410, 260, 60, "Fast and wobbly", 28, "#fffdf8", -3) + '</g>';
  g += '<g' + b(2) + '>' + P(800, 790, 1.8, { pose: "balance", top: ORANGE, skin: A.skins[2] }) + A.card(800, 410, 220, 60, "Slow, again", 28, "#fffdf8", 2) + '</g>';
  g += '<g' + b(3) + '>' + P(1280, 790, 1.8, { pose: "balance", top: TEAL, mood: "happy", skin: A.skins[3] }) + A.card(1280, 410, 240, 60, "Smooth. Fast.", 28, YELLOW, -2) + '</g>';
  return g;
}
/* the core highlighted on a person */
function core(){
  var g = gym(1600, 900) + P(1050, 790, 2.9, { pose: "out", top: TEAL, mood: "happy" });
  g += '<g data-s="1"><rect x="990" y="440" width="120" height="110" rx="30" fill="' + ORANGE + '" opacity=".55" class="pulse"/>' + A.card(1330, 430, 200, 56, "Tummy", 28, YELLOW, 3) + '</g>' +
    '<g data-s="2">' + A.card(1330, 510, 200, 56, "Back", 28, YELLOW, -2) + '</g>' +
    '<g data-s="3">' + A.card(1330, 590, 200, 56, "Sides", 28, YELLOW, 2) + '</g>';
  return g;
}
/* a plank, drawn on its own */
function plank(c){
  return '<path d="M-80 -24L60 -44" stroke="' + c + '" stroke-width="22" stroke-linecap="round"/><path d="M-80 -24L-96 -2M60 -44L70 -6M48 -40L56 -4" stroke="' + INK + '" stroke-width="10" stroke-linecap="round"/><circle cx="86" cy="-56" r="16" fill="#f1c7a1" stroke="' + INK + '" stroke-width="3"/><path d="M-120 0H130" stroke="' + INK + '" stroke-width="4"/>';
}
function stepCard(n, x, pose, label){
  return '<g data-s="' + n + '"><circle cx="' + x + '" cy="60" r="30" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="4"/>' + T(x, 72, String(n), 34, { a: "middle", f: 1, c: "#fffdf8" }) +
    P(x, 420, 1.45, pose) + T(x, 470, label, 26, { a: "middle", f: 1 }) + '</g>';
}

window.B5LESSON = {
  id: "pw-balance-2",
  title: "Slow is smooth",
  mins: 45,
  cc: [ { week: "STEAM for Good", line: "Robot engineers teach robots to walk the same way: slowly first, one small step at a time, then faster." } ],
  cover: { line: "Rushing makes you wobble. Going slow makes you good. Then fast follows.", art: S("0 0 900 560", gym(900, 560) + '<g class="wobble">' + P(300, 470, 1.5, { pose: "balance", top: PINK, mood: "worried" }) + '</g>' + P(620, 470, 1.5, { pose: "balance", top: TEAL, mood: "happy", skin: A.skins[2] }) + A.bonnie(460, 450, 0.6)) },

  warm: {
    wordle: { word: "STEADY", hint: "Calm and not wobbly. Like Bambi, mostly.", say: "Six letters." },
    wyr: { a: "Carry a full cup of tea across a room", b: "Carry an egg on a spoon up the stairs",
      artA: S("-110 -200 220 220", P(0, 0, 0.95, { pose: "reach", top: TEAL, mood: "worried" }) + '<rect x="22" y="-190" width="26" height="24" rx="4" fill="#fffdf8" stroke="' + INK + '" stroke-width="3"/>'),
      artB: S("-110 -200 220 220", P(0, 0, 0.95, { pose: "point", top: ORANGE, mood: "wow" }) + '<ellipse cx="74" cy="-140" rx="10" ry="13" fill="#fffdf8" stroke="' + INK + '" stroke-width="3"/>'),
      twist: "Both work best slowly, with soft knees and smooth steps. Same trick.", say: "Ask: which would you spill?" }
  },

  opener: [
    { take: "Practising fast is the best way to get fast.", flip: "Coaches in lots of sports say the opposite: practise slowly and get it right, then speed comes. Fast and sloppy teaches your body the sloppy version." },
    { take: "Touching your toes and holding it is the best warm up.", flip: "Most coaches now start with moving warm ups instead: jogging, arm swings, leg swings. Long still stretches suit the end of a session better." }
  ],

  recap: {
    items: [
      { q: "What's your base of support?", a: "The space between and under your feet." },
      { q: "Why bend your knees to balance?", a: "It lowers your centre of mass, so you're steadier." },
      { q: "How does balance get better?", a: "Practice, little and often." }
    ],
    say: "From the last balance lesson."
  },

  objective: {
    formal: "explain how warming up, core strength and slow practice improve control of a movement.",
    mission: "Learn the trainers' secret: slow is smooth, and smooth gets fast.",
    success: ["Say why we warm up", "Say what your core does", "Break a skill into small steps"],
    say: "Read the mission."
  },

  sections: [
    {
      kind: "hook", title: "Slow is smooth, smooth is fast.", mins: 8,
      slides: [
        { title: "Slow is smooth", bleed: true, text: "Coaches in lots of sports say it: <b>slow is smooth, and smooth is fast</b>.",
          art: S("0 0 1600 900", threeGoes(true)),
          do: { how: "hands", ask: "Write your name in the air, fast. Now at half speed. Which was neater?", a: "Usually the slow one. Slow lets your brain steer." },
          say: "Click through the three goes." },
        {
          type: "predict", title: "Why slowly?",
          q: "Why do gymnasts practise new moves slowly first?",
          opts: ["So their body learns the movement exactly right", "To save energy for competitions", "Because coaches don't trust them yet"],
          a: 0,
          why: "Your brain learns the exact pattern you practise. Practise it wobbly and fast, and you learn wobbly."
        },
        {
          type: "predict", title: "Little and often",
          q: "Two people learn to juggle. Who gets better faster?",
          opts: ["10 minutes a day for six days", "One hour, once a week", "No difference: same total time"],
          a: 0,
          why: "Little and often wins, even with the same total time. Your brain tidies up what you learned while you sleep, so lots of short goes means lots of tidy ups.",
          say: "Most will say no difference. Let them argue."
        }
      ],
      check: { q: "'Slow is smooth' means...", opts: ["Practise slowly to get it right; speed comes later", "Always move slowly in sport", "Slower people make fewer mistakes"], a: 0, why: "Slow practice now, speed later." }
    },
    {
      kind: "explore", title: "Warm ups and your core.", mins: 16,
      slides: [
        { title: "Your core", bleed: true, text: "Your <b>core</b> is the muscles all round your middle. They hold you steady while your arms and legs move.",
          art: S("0 0 1600 900", core()),
          do: { how: "point", ask: "Point to where your core is.", a: "All round your middle: tummy, back and sides." },
          say: "Click through tummy, back, sides." },
        {
          type: "predict", title: "Core or not?",
          q: "Which of these works your core the most?",
          opts: [
            { t: "A plank", art: S("-140 -110 280 120", plank(TEAL)) },
            { t: "Arm curls", art: S("-110 -200 220 220", P(0, 0, 0.95, { pose: "stand", top: ORANGE }) + '<rect x="14" y="-92" width="22" height="10" fill="' + STEEL + '"/>') },
            { t: "Calf raises", art: S("-110 -200 220 220", P(0, -8, 0.95, { pose: "stand", top: PINK })) }
          ],
          a: 0,
          why: "The plank. Your whole middle works to stop you sagging. Arm curls work your arms, and calf raises your lower legs.",
          say: "Arm curls is the tempting one."
        },
        {
          type: "sort", title: "Helps control, or hurts it?", q: "Sort them.",
          bins: ["Helps control", "Hurts control"],
          cards: [
            { t: "Warming up first", b: 0 }, { t: "Rushing", b: 1 }, { t: "Breaking it into small steps", b: 0 },
            { t: "Being really tired", b: 1 }, { t: "Practising little and often", b: 0 }, { t: "Staring at your feet", b: 1 },
            { t: "Breathing out slowly", b: 0 }, { t: "Showing off to a crowd", b: 1 }
          ],
          why: "Looking at a fixed spot ahead steadies you much better than looking down.",
          say: "Showing off is arguable. Some people get better with a crowd."
        },
        {
          type: "predict", title: "Warm up",
          q: "Why warm up before moving hard?",
          opts: ["Warm muscles work better and are less likely to get hurt", "It burns off energy so you are calmer", "It makes your muscles longer"],
          a: 0,
          why: "Warm muscles stretch and react better, so you move more smoothly and are less likely to pull something."
        },
        { type: "hot", take: "Warming up is a waste of time.", flip: "Warm muscles move further and react faster, which is why every professional team does it. Five minutes can make a big difference." },
        { title: "Try it, if you fancy", text: "Stand on one leg. Count to ten. Now try again with arms out, looking at one spot on the wall.",
          art: S("0 0 760 520", gym(760, 520) + P(260, 430, 1.7, { pose: "balance", top: OLIVE, mood: "worried" }) + P(520, 430, 1.7, { pose: "balance", top: TEAL, mood: "happy", skin: A.skins[1] }) + '<circle cx="700" cy="150" r="16" fill="' + ORANGE + '" class="pulse"/>'),
          do: { how: "hands", ask: "Which go was steadier: the first or the second?", a: "Usually the second. Arms out and eyes on a spot both help." },
          say: "Sitting and watching is fine too." }
      ],
      check: { q: "Your core is...", opts: ["The muscles round your middle", "Just your six pack", "Your back muscles only"], a: 0, why: "Tummy, back and sides: all of it." }
    },
    {
      kind: "explain", title: "Break it down.", mins: 6,
      slides: [
        { title: "Break it down", text: "Any tricky move can be split into small steps. A balance on one leg:", stack: true, artWidth: 1300,
          art: S("0 0 1300 500", '<rect width="1300" height="500" fill="#fbf3e2"/>' + stepCard(1, 170, { pose: "stand", top: TEAL }, "Stand tall") + stepCard(2, 490, { pose: "stand", top: TEAL, mood: "happy" }, "Soft knees") + stepCard(3, 810, { pose: "balance", top: TEAL }, "Lift one foot") + stepCard(4, 1130, { pose: "balance", top: TEAL, mood: "happy" }, "Arms out, eyes on a spot")),
          do: { how: "pair", ask: "Break a move you know into three small steps.", a: "Any move works: a kick, a dance step, tying a shoelace." },
          say: "Click through the four steps." },
        {
          type: "predict", title: "Stuck on a move",
          q: "You keep messing up the same bit of a skateboard trick. Best plan?",
          opts: ["Practise just that bit, slowly, then join it back on", "Keep doing the whole trick at full speed", "Give up on that trick"],
          a: 0,
          why: "Find the stuck bit, slow it right down, then put it back. Musicians do exactly the same with a tricky bar of music."
        },
        {
          type: "vote", title: "Your move", q: "Which would you most like to get smooth at?",
          opts: ["A football skill", "A dance move", "A climbing move", "Something else"],
          say: "Ask: what would step one be?"
        }
      ],
      check: { q: "Learning a tricky move is easier if you...", opts: ["Break it into small steps", "Watch it lots of times first", "Do it fast so you do not overthink"], a: 0, why: "Small steps. Watching helps, but doing it in pieces is what sticks." }
    }
  ],

  /* 2 Dec 2026: the HQ activity's task, made together (see the lesson bank design) */
  make: {
    title: "Move kit card",
    intro: "Everyone picks a skill, a helper and a warm up.",
    fields: [
      {"id": "skill", "label": "A skill I am working on", "ph": "Tying laces", "opts": ["Tying laces", "Doing up zips", "Neat writing", "Catching", "Balance"]},
      {"id": "helper", "label": "Something that helps", "ph": "Little and often", "opts": ["Little and often", "A pen grip", "Watching it slowly", "One step at a time"]},
      {"id": "warm", "label": "My warm up", "ph": "Finger wiggles", "opts": ["Finger wiggles", "Shoulder rolls", "Arm circles", "Marching"]}
    ],
    say: "Go round. Passing is fine."
  },
  realworld: {
    title: "Control is everywhere",
    text: "Carrying a tray of drinks. Skateboarding. Getting off a moving bus. Footballers, dancers, surgeons and builders all practise slowly first.",
    art: S("0 0 560 420", gym(560, 420) + P(180, 330, 1.2, { pose: "reach", top: PINK, mood: "happy" }) + P(380, 330, 1.2, { pose: "up", top: ORANGE, skin: A.skins[2] })),
    do: { how: "think", ask: "Which job on the list needs the steadiest control?", a: "Surgeons, probably. They practise slowly for years." },
    say: "Ask: where did you need control today?"
  },

  exit: [
    { q: "Slow is smooth, and smooth is...", opts: ["Fast", "Safe", "Easy"], a: 0, why: "Fast." },
    { q: "Warming up helps because...", opts: ["Warm muscles work better", "It tires you out first", "It makes you sweat"], a: 0, why: "Warm muscles work better and are less likely to get hurt." },
    { q: "Best way to learn a new skill?", opts: ["Little and often", "One big session a week", "Only on match days"], a: 0, why: "Little and often." }
  ],

  driving: {
    angle: "If you could time travel and learn a skill from the best person in history, who would you pick? Should you, if it means skipping the slow practice?",
    opts: ["Yes, skip to good", "No, the practice is the point", "Pass"],
    say: "Ask: who would you pick?"
  },

  surprise: { at: "sections.1.slides.0", kind: "bambi", x: 1460, y: 580, w: 120, say: "Bambi has long legs and no core strength at all. Still somehow elegant." }
};
})();

/* ---------- 1 Dec 2026: word bank, Deeper cards and a spicy exit vote (read by lessons/engine.js) ---------- */
(function(L){
if(!L || !window.LART) return;
var A = window.LART, S = A.svg, I = A.icon, INK = "#0a2f38";
function pic(inner){ return S("-110 -110 220 130", inner); }
function word(t, fill){ return S("-60 -100 120 110", '<circle cx="0" cy="-45" r="48" fill="' + (fill || "#ffc247") + '"/>' + A.T(0, -32, t, 40, { a: "middle", f: 1 })); }
L.words = [
  { w: "Core", d: "the muscles all round your middle that keep you steady", art: word("C", "#ef7724") },
  { w: "Warm up", d: "gentle moving that gets muscles ready to work", icon: "fire" },
  { w: "Control", d: "moving exactly how you mean to", icon: "star" }
];
L.sections[0].deeper = { q: "Why does practising slowly make you faster later?", a: "Your brain learns the exact pattern you repeat. Slow practice gets the pattern right; once it is automatic, it can speed up without falling apart." };
L.sections[1].deeper = { q: "Kicking uses your legs. So why does a strong core help a footballer kick harder?", a: "The core links your top half to your bottom half. A steady middle lets the power from legs and hips go into the ball instead of leaking out in a wobble." };
L.sections[2].deeper = { q: "Pick any skill. Break it into three steps. Which step would you practise most, and why?", a: "Usually the step that goes wrong most, practised slowly on its own, then joined back on." };
L.exit.push({ spicy: true, q: "Two people practise for 60 minutes in total. Who improves most?", opts: ["Six 10 minute goes on different days", "One 60 minute go", "The same either way"], a: 0, why: "Spread out practice wins, because your brain sorts out what it learned between goes, especially while you sleep." });
})(window.B5LESSON);
