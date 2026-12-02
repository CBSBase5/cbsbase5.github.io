/* ==========================================================
   Base 5 Lessons - Physical World and Exploration
   Balance and control, lesson 3 of 3: Three points of contact
   45 minutes (Tuesday 1:15). Leads into "What helps me move".
   Rebuilt 1 Dec 2026: climbers drawn on the wall, something to do on
   every slide, harder questions (the old ladder question had two right
   answers). The 23 Nov rework is folded in. ASCII only.
   ========================================================== */
(function(){
var A = window.LART, S = A.svg, T = A.T, P = A.person, INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", GREEN = "#1e9e5a", OLIVE = "#7a7f1e", STEEL = "#6c7a80", WOOD = "#b5793f";

function wallBg(w, h){
  var g = '<rect width="' + w + '" height="' + h + '" fill="#e9e0cf"/>';
  for(var x = 0; x < w; x += 160) g += '<rect x="' + x + '" y="0" width="160" height="' + (h - 90) + '" fill="' + (x / 160 % 2 ? "#d7cbb4" : "#cfc2a8") + '" stroke="#b9ab90" stroke-width="3"/>';
  var cols = [PINK, YELLOW, TEAL, ORANGE, GREEN];
  for(var i = 0; i < 40; i++){ var hx = (i * 211) % (w - 60) + 30, hy = (i * 137) % (h - 160) + 30;
    g += '<path d="M' + hx + ' ' + hy + 'q14 -16 28 -2q8 14 -10 20q-22 4 -18 -18z" fill="' + cols[i % 5] + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  return g + '<rect x="0" y="' + (h - 90) + '" width="' + w + '" height="90" fill="#5d7f8f"/><path d="M0 ' + (h - 90) + 'H' + w + '" stroke="' + INK + '" stroke-width="5"/>';
}
function ring(x, y, r, n){ return '<g data-s="' + n + '"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + ORANGE + '" stroke-width="8" class="pulse"/></g>'; }
/* a climber with three points on: rings appear one by one, then the moving hand */
function threeOn(){
  var cx = 1080, cy = 800, s = 2.2, g = wallBg(1600, 900);
  g += P(cx, cy, s, { pose: "climb", top: TEAL, hat: "helmet", mood: "happy" });
  g += ring(cx - 26 * s, cy - 180 * s, 34, 1) + ring(cx + 12 * s, cy, 34, 2) + ring(cx - 26 * s, cy - 30 * s, 34, 3);
  g += '<g data-s="4"><path d="M' + (cx + 40 * s) + ' ' + (cy - 162 * s) + 'q70 -40 110 -120" stroke="' + PINK + '" stroke-width="10" fill="none" stroke-dasharray="18 12" class="dash"/>' + A.card(cx + 300, cy - 440, 220, 60, "One moves", 30, YELLOW, 3) + '</g>';
  return g;
}
/* bent arms against straight arms */
function arms(){
  var g = wallBg(1600, 900);
  g += '<g data-s="1">' + P(1000, 700, 2.2, { pose: "climb", top: PINK, mood: "worried" }) + A.card(1000, 300, 300, 60, "Bent: arms burn", 28, "#fffdf8", -3) + '</g>';
  g += '<g data-s="2">' + P(1360, 760, 2.2, { pose: "up", top: TEAL, mood: "happy", skin: A.skins[2] }) + A.card(1360, 300, 330, 60, "Straight: bones hold", 28, YELLOW, 2) + '</g>';
  return g;
}
/* a ladder against a house, a person on it */
function ladder(){
  var g = A.scene(1600, 900, { ground: 820, sun: [1400, 140] }) + '<rect x="800" y="180" width="700" height="640" fill="#c8664a" stroke="' + INK + '" stroke-width="5"/><path d="M760 190L1150 40L1540 190z" fill="#5d5f63" stroke="' + INK + '" stroke-width="5"/>';
  g += '<rect x="900" y="300" width="140" height="150" fill="#bfe6ef" stroke="' + INK + '" stroke-width="5"/><rect x="1260" y="300" width="140" height="150" fill="#bfe6ef" stroke="' + INK + '" stroke-width="5"/>';
  g += '<path d="M1080 820L1180 260M1180 820L1280 260" stroke="' + STEEL + '" stroke-width="12"/>';
  for(var i = 1; i < 10; i++){ var t = i / 10; g += '<path d="M' + (1080 + 100 * (1 - t)) + ' ' + (820 - 560 * (1 - t)) + 'h100" stroke="' + STEEL + '" stroke-width="9"/>'; }
  g += P(1170, 640, 2, { pose: "reach", top: ORANGE, hat: "helmet", noShadow: true }) + '<rect x="1230" y="470" width="44" height="50" rx="6" fill="' + TEAL + '" stroke="' + INK + '" stroke-width="4"/>';
  return g;
}

window.B5LESSON = {
  id: "pw-balance-3",
  title: "Three points of contact",
  mins: 45,
  cc: [ { week: "STEAM for Good", line: "Engineers who build wind turbines climb ladders inside the tower, sometimes over 100 metres. Three points of contact, every rung." } ],
  cover: { line: "Two hands, two feet, and one simple rule that keeps climbers (and builders on ladders) safe.", art: S("0 0 900 600", wallBg(900, 600) + P(420, 430, 1.4, { pose: "climb", top: TEAL, hat: "helmet", mood: "happy" }) + A.bonnie(700, 500, 0.6)) },

  warm: {
    wordle: { word: "GRIP", hint: "Four letters. What your hands do on a climbing hold.", say: "Four letters." },
    wyr: { a: "Climb a wall with only your legs", b: "Climb a wall with only your arms",
      artA: S("-110 -200 220 220", P(0, 0, 0.95, { pose: "crouch", top: TEAL, mood: "happy" })),
      artB: S("-110 -200 220 220", P(0, 0, 0.95, { pose: "up", top: ORANGE, mood: "worried" })),
      twist: "Legs-only is closer to how good climbers climb: legs are much stronger than arms, so they push and arms mostly steady.", say: "Ask: which would get you higher?" }
  },

  opener: [
    { take: "Climbing is mostly about strong arms.", flip: "Good climbers say it is mostly legs and feet. Legs are much stronger, and arms tire fast. Watch an expert: they push up with their legs." }
  ],

  recap: {
    items: [
      { q: "Slow is smooth, and smooth is...", a: "Fast." },
      { q: "What's your core?", a: "The muscles round your middle that keep you steady." },
      { q: "On a climbing wall, what does 'Take!' mean?", a: "Hold me on the rope so I can rest." }
    ],
    say: "From the last few Tuesdays."
  },

  objective: {
    formal: "use the three points of contact rule and good technique to stay balanced while climbing.",
    mission: "Learn how climbers stay glued to the wall without being superheroes.",
    success: ["Explain three points of contact", "Say why legs do the hard work", "Spot good climbing habits"],
    say: "Read the mission."
  },

  sections: [
    {
      kind: "hook", title: "Three on, one moves.", mins: 9,
      slides: [
        { title: "Three points of contact", bleed: true, text: "Keep <b>three</b> of your hands and feet on holds. Move <b>one</b> at a time.",
          art: S("0 0 1600 900", threeOn()),
          do: { how: "pair", ask: "On all fours, lift one hand. Now lift a hand and a foot. Which felt steadier?", a: "Three points on: steady. Two: wobbly." },
          say: "Click: hand, foot, foot, then the hand that moves." },
        {
          type: "predict", title: "Stronger?",
          q: "Which are stronger: your arms or your legs?",
          opts: ["Legs, by a long way", "Arms", "About the same"],
          a: 0,
          why: "Your legs carry you around all day. Good climbers push up with their legs and use their arms mostly to stay close to the wall."
        },
        {
          type: "predict", title: "Eyes",
          q: "Watch a good climber. Where do they look most?",
          opts: ["Down, for the next foot hold", "Up, for the next hand hold", "At the belayer"],
          a: 0,
          why: "Down. Beginners look up for hands; good climbers find their feet first, because the feet do the pushing.",
          say: "Up is the tempting one."
        }
      ],
      check: { q: "Three points of contact means...", opts: ["Any three of your hands and feet on holds at once", "Both feet and one hand, always", "Touching three different holds a minute"], a: 0, why: "Any three. It could be two hands and a foot, or two feet and a hand." }
    },
    {
      kind: "explore", title: "Good habits on the wall.", mins: 15,
      slides: [
        {
          type: "sort", title: "Good habit or not so good?", q: "Sort the climbing habits.",
          bins: ["Good habit", "Not so good"],
          cards: [
            { t: "Three points of contact", b: 0 }, { t: "Moving two limbs at once", b: 1 }, { t: "Pushing up with your legs", b: 0 },
            { t: "Hanging on bent arms", b: 1 }, { t: "Resting on straight arms", b: 0 }, { t: "Rushing to the top", b: 1 },
            { t: "Hips close to the wall", b: 0 }, { t: "Kneeling on the holds", b: 1 }
          ],
          why: "Hips close to the wall keep your weight over your feet.",
          say: "Kneeling feels safe but makes you stuck."
        },
        { title: "Bent or straight?", bleed: true, text: "Bent arms use muscle, which tires fast. Straight arms hang off your bones.",
          art: S("0 0 1600 900", arms()),
          do: { how: "hands", ask: "Hold your arms out with elbows bent for 20 seconds. Now straight. Which is easier?", a: "Straight. Same weight, much less work." },
          say: "Click through both climbers." },
        {
          type: "predict", title: "Tired arms",
          q: "Your arms are burning halfway up. Best move?",
          opts: ["Straighten your arms and rest, or shout 'Take!'", "Grip harder", "Climb faster to the top"],
          a: 0,
          why: "Straight arms rest your muscles. Or say 'Take!' and sit back in the harness. Coming down is always allowed too."
        },
        { title: "Quiet feet", text: "Good climbers place their feet so gently you can't hear them. A quiet foot is a foot that's looking where it goes.",
          art: S("0 0 760 520", wallBg(760, 520) + P(380, 420, 1.6, { pose: "climb", top: OLIVE, hat: "helmet" }) + T(600, 470, "shhh", 40, { f: 1, c: ORANGE })),
          do: { how: "think", ask: "Why do beginners look up instead of down?", a: "Hands feel like the important bit. Feet are where the strength is." },
          say: "Some climbing coaches make people practise with bells on their shoes." },
        { type: "hot", take: "Resting halfway up a climb means you are not good enough.", flip: "The best climbers rest all the time: straight arms, weight on the legs. Resting well is a skill." }
      ],
      check: { q: "Which rests your arms best?", opts: ["Straight arms", "Bent arms", "Hugging the wall"], a: 0, why: "Straight arms hang off your bones, not your muscles." }
    },
    {
      kind: "explain", title: "The same rule, everywhere.", mins: 6,
      slides: [
        { title: "Not just climbing", bleed: true, text: "The three points of contact rule is used:",
          pts: ["On ladders at work", "Getting in and out of lorries and tractors", "On climbing frames and rocky paths"],
          build: true, ptsFrom: 1, art: S("0 0 1600 900", ladder()),
          do: { how: "shout", ask: "Where else could three points of contact keep you safe?", a: "Loft ladders, bunk beds, stepladders, getting off a boat." },
          say: "Builders and electricians are trained in this." },
        {
          type: "predict", title: "Paint up a ladder",
          q: "You need a tin of paint at the top of a ladder. Safest way?",
          opts: ["Hook it on, or pull it up on a rope, so a hand stays free", "Carry it in one hand and climb", "Throw it up first"],
          a: 0,
          why: "Keep three points on the ladder the whole way. Carrying it means only two."
        },
        {
          type: "vote", title: "Ready?", q: "Would you give a climbing wall a go now?",
          opts: ["Yes", "Maybe, with someone I trust", "Bottom bit only", "Not for me"],
          say: "All fine answers."
        }
      ],
      check: { q: "On a ladder, keeping three points of contact means...", opts: ["Three of your hands and feet always on the ladder", "One hand and one foot on the ladder", "Someone holding the bottom"], a: 0, why: "Three on the ladder at all times. Someone holding the bottom helps too, but it is a different safety rule." }
    }
  ],

  /* 2 Dec 2026: the HQ activity's task, made together (see the lesson bank design) */
  make: {
    title: "Climber card",
    intro: "Everyone picks a climbing trick and where else it would help.",
    fields: [
      {"id": "trick", "label": "The climbing trick", "ph": "Three points of contact", "opts": ["Three points of contact", "Legs do the work", "Look before you move", "Rest on straight arms"]},
      {"id": "where", "label": "Where else it helps", "ph": "Ladders", "opts": ["Ladders", "Climbing frames", "Stairs", "Getting on a bus", "Trees"]},
      {"id": "feel", "label": "How I feel about heights", "ph": "A bit nervous", "opts": ["Fine", "A bit nervous", "Not for me", "Rather not say"]}
    ],
    say: "Go round. Passing is fine."
  },
  realworld: {
    title: "Grip, push, steady",
    text: "Climbing walls, ladders, getting onto a bus, scrambling up a rocky path on a walk. Three on, one moves, legs do the work.",
    art: S("0 0 560 420", wallBg(560, 420) + P(280, 330, 1.2, { pose: "climb", top: PINK, hat: "helmet", mood: "happy" })),
    do: { how: "hands", ask: "Hands up if you will try three on, one moves next time you climb anything.", a: "Even stepping onto a bus counts." },
    say: "Ask: what did you climb this week?"
  },

  exit: [
    { q: "How many points of contact should stay on?", opts: ["Three", "Two", "Four"], a: 0, why: "Three on, one moves." },
    { q: "Who does the hard work: arms or legs?", opts: ["Legs", "Arms", "Both the same"], a: 0, why: "Legs." },
    { q: "Arms tired: best move?", opts: ["Straight arms, or 'Take!'", "Grip harder", "Climb faster"], a: 0, why: "Rest on straight arms or ask to be held." }
  ],

  driving: {
    angle: "If you could time travel to the first ever climb of a famous mountain, would you go along? What would you take with you from now?",
    opts: ["Go, and take modern kit", "Go, but only with their kit", "Stay on the ground"],
    say: "Ask: what one thing from now would help most?"
  },

  surprise: { at: "sections.1.slides.3", kind: "bonnie", x: 1460, y: 700, w: 110, say: "Bonnie's three points of contact: sofa, cushion, your lap." }
};
})();

/* ---------- 1 Dec 2026: word bank, Deeper cards and a spicy exit vote (read by lessons/engine.js) ---------- */
(function(L){
if(!L || !window.LART) return;
var A = window.LART, S = A.svg, I = A.icon, INK = "#0a2f38";
function pic(inner){ return S("-110 -110 220 130", inner); }
function word(t, fill){ return S("-60 -100 120 110", '<circle cx="0" cy="-45" r="48" fill="' + (fill || "#ffc247") + '"/>' + A.T(0, -32, t, 40, { a: "middle", f: 1 })); }
L.words = [
  { w: "Points of contact", d: "the hands and feet touching the wall or ladder", art: word("3", "#ef7724") },
  { w: "Grip", d: "how your hands and feet hold on", art: word("G", "#7a7f1e") },
  { w: "Straight arms", d: "resting with arms straight, so your bones take the weight", icon: "helmet" }
];
L.sections[0].deeper = { q: "Why is three points of contact steadier than two?", a: "Three points make a triangle of support and your weight can sit inside it. With only two, you can swing round like a door on its hinges." };
L.sections[1].deeper = { q: "Why do straight arms tire you less than bent ones?", a: "Bent arms hold you up with muscles working the whole time. Straight arms hang off your bones and joints, so the muscles barely work." };
L.sections[2].deeper = { q: "Which jobs use three points of contact every day?", a: "Scaffolders, roofers, window cleaners, wind turbine technicians, and lorry drivers climbing in and out of the cab." };
L.exit.push({ spicy: true, q: "On a ladder, which move breaks the three points of contact rule?", opts: ["Reaching for a tool while one foot steps up", "Moving one hand up while both feet stay put", "Stepping up with one foot, both hands holding on"], a: 0, why: "Two limbs moving at once leaves only two on the ladder." });
})(window.B5LESSON);
