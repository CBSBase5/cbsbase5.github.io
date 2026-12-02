/* ==========================================================
   Base 5 Lessons - Physical World and Exploration
   Adventure activities, lesson 3 of 3: On the rope
   45 minutes (Tuesday 1:15). Leads into "Adventure day".
   Rebuilt 1 Dec 2026: story first, something to do on every slide,
   people in the pictures, harder questions with tempting answers.
   The 23 Nov rework is folded in. ASCII only.
   ========================================================== */
(function(){
var A = window.LART, S = A.svg, T = A.T, I = A.icon, P = A.person, INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", GREEN = "#1e9e5a", STEEL = "#6c7a80", WOOD = "#b5793f", OLIVE = "#7a7f1e";

/* an indoor climbing wall: panels, coloured holds, the anchor up top */
function wallBg(w, h){
  var g = '<rect width="' + w + '" height="' + h + '" fill="#e9e0cf"/>';
  for(var x = 0; x < w; x += 160) g += '<rect x="' + x + '" y="0" width="160" height="' + (h - 90) + '" fill="' + (x / 160 % 2 ? "#d7cbb4" : "#cfc2a8") + '" stroke="#b9ab90" stroke-width="3"/>';
  var cols = [PINK, YELLOW, TEAL, ORANGE, GREEN];
  for(var i = 0; i < 46; i++){
    var hx = (i * 211) % (w - 60) + 30, hy = (i * 137) % (h - 160) + 30;
    g += '<path d="M' + hx + ' ' + hy + 'q14 -16 28 -2q8 14 -10 20q-22 4 -18 -18z" fill="' + cols[i % 5] + '" stroke="' + INK + '" stroke-width="2.5"/>';
  }
  g += '<rect x="0" y="' + (h - 90) + '" width="' + w + '" height="90" fill="#5d7f8f"/><path d="M0 ' + (h - 90) + 'H' + w + '" stroke="' + INK + '" stroke-width="5"/>';
  for(var m = 0; m < w; m += 120) g += '<rect x="' + (m + 6) + '" y="' + (h - 84) + '" width="108" height="20" rx="6" fill="#6f93a3"/>';
  return g;
}
/* the whole system: anchor, rope over it, climber up, belayer down. Build steps 1 to 3 */
function system(w, h, build){
  var ax = w * 0.32, ay = h * 0.3, cx = w * 0.22, cy = h * 0.58, bx = w * 0.5, by = h - 60;
  var b = function(n){ return build ? ' data-s="' + n + '"' : ""; };
  return wallBg(w, h) +
    '<g' + b(1) + '><circle cx="' + ax + '" cy="' + ay + '" r="20" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="4"/><circle cx="' + ax + '" cy="' + ay + '" r="8" fill="#e9e0cf"/>' +
      A.card(ax - 160, ay - 40, 190, 54, "Anchor", 28, YELLOW, -3) + '</g>' +
    '<g' + b(3) + '><path d="M' + cx + ' ' + (cy - 96) + 'L' + (ax - 6) + ' ' + (ay + 10) + 'Q' + (ax + 30) + ' ' + ay + ' ' + (ax + 10) + ' ' + (ay + 20) + 'L' + (bx + 18) + ' ' + (by - 118) + '" stroke="' + PINK + '" stroke-width="7" fill="none" stroke-linecap="round"/></g>' +
    '<g' + b(2) + '>' + P(cx, cy, 1.25, { pose: "climb", top: TEAL, hat: "helmet", mood: "happy" }) + A.card(cx - 110, cy + 60, 180, 54, "Climber", 28, "#fffdf8", 3) + '</g>' +
    '<g' + b(3) + '>' + P(bx, by, 1.25, { pose: "reach", top: ORANGE, hat: "helmet", skin: A.skins[2], flip: true }) + A.card(bx + 170, by - 150, 190, 54, "Belayer", 28, "#fffdf8", -2) + '</g>';
}
/* a climber with three things wrong, revealed one by one */
function oops(){
  var g = wallBg(900, 560) + P(450, 470, 1.9, { pose: "stand", top: PINK, mood: "happy", skin: A.skins[1] });
  /* helmet sitting on the floor, harness buckle open, knot not finished */
  g += '<g transform="translate(640 455)"><path d="M-40 0q0 -48 40 -48t40 48z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="4"/><path d="M-46 0h92" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/></g>';
  g += '<path d="M410 312h80" stroke="' + INK + '" stroke-width="10" stroke-linecap="round"/><path d="M470 300l40 -24" stroke="' + YELLOW + '" stroke-width="9" stroke-linecap="round"/>';
  g += '<path d="M450 316q-30 40 10 60q40 20 0 50q-30 26 -6 70" stroke="' + PINK + '" stroke-width="7" fill="none"/><path d="M455 330q30 10 18 34" stroke="' + PINK + '" stroke-width="7" fill="none"/>';
  g += '<g data-s="1"><circle cx="640" cy="430" r="62" fill="none" stroke="' + ORANGE + '" stroke-width="7" stroke-dasharray="14 10" class="pulse"/>' + A.card(700, 330, 220, 52, "Helmet off", 26, YELLOW, 4) + '</g>' +
    '<g data-s="2"><circle cx="490" cy="300" r="46" fill="none" stroke="' + ORANGE + '" stroke-width="7" stroke-dasharray="14 10" class="pulse"/>' + A.card(220, 260, 250, 52, "Buckle open", 26, YELLOW, -3) + '</g>' +
    '<g data-s="3"><circle cx="460" cy="380" r="52" fill="none" stroke="' + ORANGE + '" stroke-width="7" stroke-dasharray="14 10" class="pulse"/>' + A.card(220, 420, 270, 52, "Knot half tied", 26, YELLOW, 2) + '</g>';
  return S("0 0 900 560", g);
}
/* the kit, labelled on a person */
function kit(){
  var g = '<rect x="80" y="20" width="740" height="520" rx="24" fill="#eef0d4"/>' + P(450, 510, 2.1, { pose: "stand", top: TEAL, hat: "helmet", mood: "happy" });
  g += '<path d="M410 342h80" stroke="' + YELLOW + '" stroke-width="12" stroke-linecap="round"/><path d="M418 344l-8 42M482 344l8 42" stroke="' + YELLOW + '" stroke-width="9" stroke-linecap="round"/>';
  g += '<g transform="translate(450 360)"><rect x="-12" y="0" width="24" height="30" rx="6" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="3"/><path d="M-4 -6q4 -10 8 0" stroke="' + STEEL + '" stroke-width="5" fill="none"/></g>';
  g += '<g transform="translate(520 350)"><path d="M-14 0h28l-4 34q-10 6 -20 0z" fill="' + PINK + '" stroke="' + INK + '" stroke-width="3"/><path d="M-16 0q16 -8 32 0" stroke="#fffdf8" stroke-width="5"/></g>';
  var lab = [[1, 700, 110, "Helmet", 472, 168], [2, 200, 300, "Harness", 414, 344], [3, 690, 430, "Belay device", 462, 376], [4, 220, 470, "Climbing shoes", 420, 506], [5, 710, 280, "Chalk bag", 530, 360]];
  lab.forEach(function(l){ g += '<g data-s="' + l[0] + '"><path d="M' + l[4] + ' ' + l[5] + 'L' + l[1] + ' ' + l[2] + '" stroke="' + INK + '" stroke-width="3.5" stroke-dasharray="7 6"/>' + A.card(l[1], l[2], 270, 62, l[3], 32, "#fffdf8", l[0] % 2 ? -2 : 2) + '</g>'; });
  return S("60 0 780 560", g);
}
function opt(inner, vb){ return S(vb || "-110 -200 220 220", inner); }

window.B5LESSON = {
  id: "pw-adventure-3",
  title: "On the rope",
  mins: 45,
  cc: [ { week: "Christmas Around the World", line: "In Norway and Finland, Christmas holidays mean skiing, sledging and winter hikes. Adventure is how lots of the world spends December." } ],
  cover: { line: "Two people, one rope, and a lot of trust. How climbing turns something scary into something safe.", art: S("0 0 900 640", system(900, 640, false)) },

  warm: {
    wordle: { word: "HELMET", hint: "You wear it on your head when climbing, cycling or caving.", say: "Six letters." },
    wyr: {
      a: "Climb a wall with your eyes shut", b: "Climb a wall wearing oven gloves",
      artA: opt(P(0, 0, 1, { pose: "climb", top: TEAL, mood: "happy" }) + '<path d="M-14 -160h30" stroke="' + INK + '" stroke-width="9" stroke-linecap="round"/>'),
      artB: opt(P(0, 0, 1, { pose: "up", top: ORANGE, mood: "worried" }) + '<rect x="-48" y="-200" width="30" height="34" rx="12" fill="' + PINK + '" stroke="' + INK + '" stroke-width="3"/><rect x="18" y="-200" width="30" height="34" rx="12" fill="' + PINK + '" stroke="' + INK + '" stroke-width="3"/>'),
      twist: "Some climbers really do practise with their eyes shut, to learn to feel for the holds. Nobody practises in oven gloves. Yet.",
      say: "Ask: which would be harder, and why?"
    }
  },

  opener: [
    { take: "Climbing is dangerous.", flip: "Indoor climbing with a rope, a trained belayer and buddy checks has a very low injury rate: lower than football. The danger is real, but the system is built to handle it." },
    { take: "The belayer has to be stronger than the climber.", flip: "No. The belay device does most of the work by squeezing the rope. A small belayer can hold a much bigger climber, and walls can clip a light belayer to the floor." }
  ],

  recap: {
    items: [
      { q: "The four planning questions?", a: "Where (route)? What (kit)? Weather? Who knows where we are?" },
      { q: "Brand new boots on a big walk: good idea?", a: "No. They give blisters. Wear them in first." },
      { q: "Halfway up a wall and you want down?", a: "Say so. Coming down is always allowed." }
    ],
    say: "From the last two Tuesdays."
  },

  objective: {
    formal: "describe the kit, checks and calls that keep climbers safe.",
    mission: "Find out how two people and a rope make one of the scariest looking sports one of the safest.",
    success: ["Name the main climbing kit", "Spot what a buddy check would catch", "Use the calls climbers use"],
    say: "Read the mission."
  },

  sections: [
    {
      kind: "hook", title: "How a climbing wall works.", mins: 9,
      slides: [
        { title: "Meet the team", bleed: true, cardRight: true, kicker: "Top rope climbing", text: "The rope runs from the climber, up through an anchor at the top, and back down to a partner on the ground.",
          art: S("0 0 1600 900", system(1600, 900, true)),
          do: { how: "draw", ask: "Before we click: someone draw where the rope goes.", a: "Up from the climber, over the anchor like a pulley, down to the belayer." },
          say: "Click through: anchor, climber, belayer. Ask: who is doing the most important job right now?" },
        {
          type: "predict", title: "Who holds the rope?",
          q: "The person on the ground who manages the rope is called the...",
          opts: [
            { t: "Belayer", art: opt(P(0, 0, 0.9, { pose: "reach", top: ORANGE, hat: "helmet" })) },
            { t: "Spotter", art: opt(P(0, 0, 0.9, { pose: "up", top: TEAL })) },
            { t: "Anchor", art: opt('<circle cx="0" cy="-100" r="40" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="6"/><circle cx="0" cy="-100" r="16" fill="#fffdf8"/>') }
          ],
          a: 0,
          why: "The belayer. A spotter helps on low climbs with no rope, by guiding a faller onto the mat. The anchor is the metal point at the top.",
          say: "Rope boss would be a better name, to be fair."
        },
        {
          type: "predict", title: "How strong?",
          q: "A climbing rope and the clips on it are tested to hold about...",
          opts: ["One adult (about 80 kg)", "A motorbike (about 250 kg)", "Two family cars (over 2,000 kg)"],
          a: 2,
          why: "Over two tonnes. A falling climber pulls much harder than when they hang still, so the kit is built for far more than anyone weighs.",
          say: "Most will guess low. Let them argue first."
        }
      ],
      check: { q: "On a top rope, where does the rope go?", opts: ["From the climber, up through the anchor, down to the belayer", "From the climber straight down to the belayer", "From the anchor down to the climber only"], a: 0, why: "Up and over the anchor, like a pulley." }
    },
    {
      kind: "explore", title: "Kit, checks and calls.", mins: 16,
      slides: [
        { title: "Dressed for the wall", art: kit(), artWidth: 1150,
          do: { how: "shout", ask: "Which bit of kit would you check first?", a: "The harness and knot. They are what holds you." },
          say: "Click through the five. Chalk keeps hands dry; climbing shoes are tight on purpose, with sticky rubber." },
        {
          type: "sort", title: "What is it for?", q: "Sort the kit by its main job.",
          bins: ["Stops you falling far", "Protects you from bumps", "Helps you grip"],
          cards: [
            { t: "Harness", b: 0 }, { t: "Rope", b: 0 }, { t: "Belay device", b: 0 },
            { t: "Helmet", b: 1 }, { t: "Climbing shoes", b: 2 }, { t: "Chalk", b: 2 }
          ],
          why: "Helmets are mostly about things falling on you, or a bump on the wall.",
          say: "Argue about the helmet: lots will put it in the first box."
        },
        { title: "Spot the problem", text: "This climber says they are ready. Their partner did not check.", art: oops(), wideArt: true,
          do: { how: "point", ask: "Three things are wrong. Who can point to one?", a: "Helmet on the floor, harness buckle open, knot half tied." },
          say: "Let them find all three before you click." },
        { title: "The buddy check", bleed: true, text: "Before every single climb, partners check each other.",
          pts: ["Helmet on and done up", "Harness on, buckles done up", "Knot tied all the way (a figure of eight)", "Belay device set up and locked"],
          build: true, ptsFrom: 1,
          art: S("0 0 1600 900", wallBg(1600, 900) + P(1000, 830, 2, { pose: "point", top: TEAL, hat: "helmet" }) + P(1380, 830, 2, { pose: "stand", top: ORANGE, hat: "helmet", flip: true, skin: A.skins[3], mood: "happy" }) + A.bonnie(1200, 810, 0.8)),
          do: { how: "pair", ask: "Pretend: check the person next to you. Head, waist, knot, device.", a: "Any order works, as long as all four get checked every time." },
          say: "Even world champions do this every time. It is not a sign of being new." },
        {
          type: "sort", title: "Climbing call or not?", q: "Which would you actually hear at a climbing wall?",
          bins: ["Climbing call", "Not a call"],
          cards: [
            { t: "\"Take!\" (hold me tight)", b: 0 }, { t: "\"Lower!\" (let me down)", b: 0 },
            { t: "\"Climb when ready\"", b: 0 }, { t: "\"Slack!\" (give me more rope)", b: 0 },
            { t: "\"Faster!\"", b: 1 }, { t: "\"Is it lunch yet?\"", b: 1 }, { t: "\"Rock!\" (something is falling)", b: 0 }
          ],
          why: "'Rock!' is shouted by anyone who drops something, so people below look down, not up.",
          say: "Different walls use slightly different words: the instructor always explains theirs."
        },
        {
          type: "predict", title: "A rest",
          q: "Your arms are burning halfway up. What do you shout so the belayer holds you still?",
          opts: ["\"Take!\"", "\"Slack!\"", "\"Lower!\""],
          a: 0,
          why: "'Take!' means take in the rope and hold me. 'Slack' asks for more rope, and 'Lower' brings you down."
        },
        { type: "hot", take: "If you are good at climbing, you can skip the buddy check.", flip: "Experienced climbers have been hurt by an unfinished knot, often after being distracted halfway through tying it. That is exactly why the best climbers check every single time." }
      ],
      check: { q: "When do climbers do a buddy check?", opts: ["Before every climb", "At the start of each session", "When trying a new wall"], a: 0, why: "Before every climb. Knots and buckles can be undone in between." }
    },
    {
      kind: "explain", title: "Trusting the system.", mins: 6,
      slides: [
        {
          title: "Falling off is normal",
          pts: ["On a top rope you only drop a tiny bit", "The kit holds far more than a person weighs", "The belayer is ready the whole time", "Talking to each other is what makes it work"],
          build: true, ptsFrom: 1,
          art: S("0 0 480 420", '<rect width="480" height="420" fill="#e9e0cf"/><path d="M240 0V150" stroke="' + PINK + '" stroke-width="6"/>' + '<g class="float">' + P(240, 330, 1.2, { pose: "sit", top: TEAL, hat: "helmet", mood: "happy", noShadow: true }) + '</g>' + T(240, 400, "Sitting back in the harness", 24, { a: "middle", f: 1 })),
          do: { how: "think", ask: "Which line makes you feel most OK about falling off?", a: "Any of them. Most climbers trust it after their first gentle fall." },
          say: "Lots of walls let you practise a small fall on purpose, with an instructor."
        },
        {
          type: "predict", title: "Sewing machine leg",
          q: "Halfway up, your leg starts shaking on its own. Climbers call it sewing machine leg. Best move?",
          opts: ["Shout \"Take!\", sit back and shake it out", "Climb faster to get it over with", "Jump off without saying anything"],
          a: 0,
          why: "Rest on the rope and shake the leg out. Rushing makes it worse, and letting go without a call gives the belayer a fright.",
          say: "It happens to everyone. It is your muscles being tired, not you being scared."
        },
        {
          type: "vote", title: "Most important job?", q: "Who matters most for a safe climb?",
          opts: ["The climber", "The belayer", "The instructor", "The person who checked the knot"],
          why: "Trick question. It only works as a team: if any one of them slips up, the others are there to catch it.",
          say: "Push for a reason from each corner."
        },
        {
          type: "vote", title: "Would you?", q: "Would you have a go on a climbing wall?",
          opts: ["Yes, can't wait", "Maybe, with someone I trust", "Bottom few holds only", "No thanks"],
          say: "All four are fine answers."
        }
      ],
      check: { q: "What makes climbing on a rope safe?", opts: ["Kit, checks and good communication", "Strong arms", "Climbing slowly"], a: 0, why: "All three together. Strong arms are optional." }
    }
  ],

  /* 2 Dec 2026: the HQ activity's task, made together (see the lesson bank design) */
  make: {
    title: "Adventure badge",
    intro: "Everyone picks an activity and a stretch goal that suits them.",
    fields: [
      {"id": "act", "label": "What I would try", "ph": "Climbing wall", "opts": ["Climbing wall", "High ropes", "Zip wire", "Kayaking", "Hill walk"]},
      {"id": "goal", "label": "My stretch goal", "ph": "Halfway", "opts": ["Kit on only", "First two holds", "Halfway", "All the way", "Watch first, then decide"]},
      {"id": "help", "label": "What helps me", "ph": "Box breathing", "opts": ["Box breathing", "A friend cheering", "Going first", "Going last", "Knowing I can come down"]}
    ],
    say: "Go round. Passing is fine."
  },
  realworld: {
    title: "Climbing is everywhere now",
    text: "Most towns have an indoor wall, and climbing has been in the Olympics since Tokyo 2020. The same kit, checks and calls are used everywhere from a school wall to a mountain.",
    art: S("0 0 560 420", wallBg(560, 420) + P(200, 360, 1.1, { pose: "up", top: PINK, mood: "happy" }) + P(360, 360, 1.1, { pose: "wave", top: OLIVE, skin: A.skins[2], flip: true })),
    do: { how: "hands", ask: "Hands up if you knew climbing was in the Olympics.", a: "Since Tokyo 2020. Paris 2024 had it too." },
    say: "Ask: would anyone want to try a wall as a Base 5 trip?"
  },

  exit: [
    { q: "The person managing the rope on the ground is the...", opts: ["Belayer", "Spotter", "Anchor"], a: 0, why: "The belayer." },
    { q: "To be held still on the rope you shout...", opts: ["\"Take!\"", "\"Slack!\"", "\"Lower!\""], a: 0, why: "'Take!'" },
    { q: "A buddy check would catch...", opts: ["A half tied knot", "Tired arms", "A wobbly hold on the wall"], a: 0, why: "Knots, buckles, helmet and belay device. Tired arms are what 'Take!' is for." }
  ],

  driving: {
    angle: "Would you rather time travel back to watch the first people reach the top of Everest in 1953, or forward to watch climbing at the 2056 Olympics?",
    opts: ["Everest, 1953", "Olympics, 2056", "Neither, I'm scared of heights"],
    say: "The third option is completely valid."
  },

  surprise: { at: "sections.1.slides.2", kind: "bird", x: 1450, y: 150, say: "Birds don't need a buddy check. They have wings. Cheating, really." }
};
})();

/* ---------- 1 Dec 2026: word bank, Deeper cards and a spicy exit vote (read by lessons/engine.js) ---------- */
(function(L){
if(!L || !window.LART) return;
var A = window.LART, S = A.svg, I = A.icon, INK = "#0a2f38";
function pic(inner){ return S("-110 -110 220 130", inner); }
function word(t, fill){ return S("-60 -100 120 110", '<circle cx="0" cy="-45" r="48" fill="' + (fill || "#ffc247") + '"/>' + A.T(0, -32, t, 40, { a: "middle", f: 1 })); }
L.words = [
  { w: "Belayer", d: "the partner on the ground who manages the rope", icon: "rope" },
  { w: "Anchor", d: "the strong point at the top the rope runs through", art: S("-60 -100 120 110", '<circle cx="0" cy="-50" r="30" fill="#6c7a80" stroke="' + INK + '" stroke-width="6"/><circle cx="0" cy="-50" r="12" fill="#fffdf8"/>') },
  { w: "Buddy check", d: "partners check helmet, harness, knot and belay device before every climb", icon: "helmet" },
  { w: "Take!", d: "the call that means: hold me tight on the rope", art: word("!", "#ef7724") }
];
L.sections[0].deeper = { q: "The belayer is lighter than the climber. How can they still hold them safely?", a: "The belay device grips the rope by friction, so the belayer's hand only holds a small part of the weight. Walls can also clip a light belayer to the floor." };
L.sections[1].deeper = { q: "Why do climbers check each other, instead of everyone checking their own kit?", a: "A second pair of eyes spots what yours skip. Your brain sees what it expects to see, so you can look straight at your own unfinished knot and miss it." };
L.sections[2].deeper = { q: "A climbing wall wants to fit in more climbs each hour. Which safety step would you never cut, and why?", a: "The buddy check. It takes about 20 seconds and catches the things that cause most real accidents: unfinished knots and undone buckles." };
L.exit.push({ spicy: true, q: "When a climber hangs on a top rope, the belayer's hand holds...", opts: ["Only a small part of the weight", "All of the weight", "Exactly half"], a: 0, why: "Friction in the belay device and over the anchor takes most of the load, so a steady hand on the brake rope is enough." });
})(window.B5LESSON);
