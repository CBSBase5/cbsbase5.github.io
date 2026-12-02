/* ==========================================================
   Base 5 Lessons - Physical World and Exploration
   Balance and control, Together: Move, balance, control.
   The HQ activity, done as a group on the board (2 Dec 2026):
   big moves and small moves, tricks for balance (tried for real),
   the steps of a throw and a landing, the trick behind small
   skills, then a personal best card made together.
   30 minutes (Cultural Calendar slot, Thu 17 Dec). Step 1. ASCII only.
   ========================================================== */
(function(){
var A = window.LART, S = A.svg, T = A.T, P = A.person, I = A.icon, INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", GREEN = "#1e9e5a", OLIVE = "#7a7f1e", CREAM = "#fffdf8";

/* three people: feet together, feet apart, one leg; red line = base, yellow dot = balance point */
function stances(build){
  var b = function(n){ return build ? ' data-s="' + n + '"' : ""; }, g = '<rect width="1300" height="560" fill="#eef0d4"/><path d="M0 470H1300" stroke="' + INK + '" stroke-width="5"/>';
  var ppl = [[220, "stand", 30, "A"], [650, "crouch", 80, "B"], [1080, "balance", 14, "C"]];
  ppl.forEach(function(p, i){
    var x = p[0];
    g += '<g' + b(i + 1) + '>' + P(x, 470, 2, { pose: ["stand", "crouch", "balance"][i], top: [TEAL, ORANGE, PINK][i], skin: A.skins[i], mood: i === 1 ? "happy" : i === 2 ? "worried" : "" }) +
      '<path d="M' + (x - p[2]) + ' 486H' + (x + p[2]) + '" stroke="' + PINK + '" stroke-width="9" stroke-linecap="round"/>' +
      '<circle cx="' + x + '" cy="290" r="13" fill="' + YELLOW + '" stroke="' + INK + '" stroke-width="3"/>' + T(x, 540, p[3], 40, { a: "middle", f: 1 }) + '</g>';
  });
  return S("0 0 1300 560", g);
}
/* a throw in four frames */
function throwSteps(){
  var g = '<rect width="1300" height="460" fill="#e1edf5"/>', poses = [["stand", "Ready"], ["walk", "Step"], ["up", "Swing"], ["point", "Follow through"]];
  poses.forEach(function(p, i){
    var x = 170 + i * 320;
    g += '<g data-s="' + (i + 1) + '"><rect x="' + (x - 140) + '" y="20" width="280" height="400" rx="20" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="4"/>' + P(x, 340, 1.4, { pose: p[0], top: OLIVE }) +
      (i === 3 ? '<circle cx="' + (x + 110) + '" cy="110" r="16" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="3"/>' : '<circle cx="' + (x + (i === 2 ? 40 : 30)) + '" cy="' + (i === 2 ? 80 : 230) + '" r="16" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="3"/>') +
      T(x, 395, (i + 1) + ". " + p[1], 30, { a: "middle", f: 1 }) + '</g>';
  });
  return S("0 0 1300 460", g);
}
function opt(inner, vb){ return S(vb || "-110 -200 220 220", inner); }

window.B5LESSON = {
  id: "pw-tog-3",
  title: "Move, balance, control",
  mins: 30,
  cover: { line: "The HQ activity, done together. Big moves, small moves, and the tricks that make both easier. Standing up encouraged.", art: S("0 0 1300 560", stances(false)) },

  words: [
    { w: "Balance", d: "staying steady without tipping" },
    { w: "Base", d: "how much ground your feet cover" },
    { w: "Follow through", d: "letting the move carry on after the throw" }
  ],

  warm: {
    wordle: { word: "WOBBLY", hint: "How you feel on one leg after about four seconds.", say: "Six letters." },
    wyr: {
      a: "Balance on one leg for a whole film", b: "Tie your laces 500 times in a row",
      artA: opt(P(0, 0, 0.9, { pose: "balance", top: TEAL, mood: "worried" })),
      artB: opt(P(0, 0, 0.9, { pose: "crouch", top: ORANGE })),
      twist: "Flamingos stand on one leg for hours. Scientists found it takes them less effort than standing on two. Not true for people.",
      say: "Ask: which would your legs or your fingers hate more?"
    }
  },

  opener: [
    { take: "Some people are just born good at balance.", flip: "Balance gets better with practice at any age. Ballet dancers, surfers and climbers all started wobbly. A few minutes a day on one leg makes a real difference in weeks." }
  ],

  objective: {
    formal: "use tricks for balance, throwing, landing and small hand skills, and say what helps.",
    mission: "Find the tricks that make your body steadier and your hands neater, and try some for real.",
    success: ["Name three tricks for balance", "Put a throw in order", "Spot the trick behind a small skill"],
    say: "This is the HQ activity, done together. Standing up is optional, and so is sitting down."
  },

  sections: [
    {
      kind: "hook", title: "Balance.", mins: 10,
      slides: [
        { title: "Who is steadiest?", art: stances(true), stack: true, artWidth: 1250,
          do: { how: "point", ask: "Before each click: point at who will wobble first.", a: "B: feet apart and knees bent, the widest red line and a low balance point. C on one leg wobbles first." } },
        { title: "Try it: one leg", pts: ["Arms out to the sides", "Eyes on one still spot", "A slight bend in the standing knee"], build: true, ptsFrom: 1,
          art: S("0 0 700 560", '<rect width="700" height="560" rx="30" fill="#eef0d4"/>' + P(350, 500, 2.3, { pose: "balance", top: OLIVE, mood: "happy" }) + '<circle class="pulse" cx="560" cy="120" r="24" fill="' + PINK + '"/>' + T(560, 180, "eyes here", 24, { a: "middle", b: 1 })),
          do: { how: "hands", ask: "Anyone who fancies it: stand up, near a wall, and try one leg. Jay counts. Then try again with all three tricks.", a: "Most people last longer the second time. Arms out and a still spot make the biggest difference." },
          say: "Section timer can be the clock. Sitting and watching is completely fine." },
        {
          type: "predict", title: "On the bus",
          q: "Standing on a moving bus. Which way of standing works best?",
          opts: ["Feet apart, knees a bit bent", "Feet together, very straight", "On tiptoes"],
          a: 0,
          why: "A wide base and a low balance point keep the dot over your feet when the bus jolts. Tiptoes is the worst of all: a tiny base, high up.",
          say: "Somebody always says tiptoes."
        }
      ],
      check: { q: "Which helps balance most?", opts: ["Eyes on one still spot", "Shutting your eyes", "Spinning round first"], a: 0, why: "A still spot." }
    },
    {
      kind: "explore", title: "Jumps and throws.", mins: 7,
      slides: [
        { title: "A throw has four parts", art: throwSteps(), stack: true, artWidth: 1250,
          do: { how: "shout", ask: "Before each click: what comes next?", a: "Ready, step, swing, follow through." } },
        {
          type: "predict", title: "Which foot?",
          q: "You throw with your right arm. Which foot steps forward?",
          opts: ["Left foot", "Right foot", "Both feet together"],
          a: 0,
          why: "Opposite foot. It lets your body turn and add power. Try the wrong one: it feels like a robot. Unhand me, goblin.",
          say: "Have them mime it both ways."
        },
        {
          type: "predict", title: "Landing",
          q: "Why bend your knees when you land from a jump?",
          opts: ["To soak up the bump, like a spring", "To look cool", "So you can jump again faster"],
          a: 0,
          why: "Bent knees spread the stop over a longer time, so your joints take a smaller jolt."
        }
      ]
    },
    {
      kind: "explain", title: "Small skills have tricks too.", mins: 5,
      slides: [
        {
          type: "sort", title: "Big move or small move?", q: "Sort them.",
          bins: ["Big move", "Small move", "Both"],
          cards: [
            { t: "Jumping a puddle", b: 0 }, { t: "Standing on one leg", b: 0 },
            { t: "Doing up a zip", b: 1 }, { t: "Tying laces", b: 1 },
            { t: "Catching a ball", b: 2 }, { t: "Carrying a full tray", b: 2 }
          ],
          why: "Catching needs your body to get there and your fingers to close at the right time. Lots of real tasks mix both.",
          say: "The tray is the argument."
        },
        {
          type: "predict", title: "The other hand",
          q: "In lots of small skills (zips, knife and fork, cutting paper), what is the other hand doing?",
          opts: ["Holding things still", "Nothing at all", "Doing the same thing"],
          a: 0,
          why: "One hand holds still, the other does the fiddly bit. The fork holds while the knife cuts."
        }
      ]
    }
  ],

  make: {
    title: "Personal best card",
    intro: "Everyone picks a move to get better at, and the trick that will help.",
    fields: [
      { id: "move", label: "A move I want to get better at", ph: "One leg balance", opts: ["One leg balance", "Throwing", "Catching", "Tying laces", "Doing up zips", "Neat handwriting"] },
      { id: "trick", label: "My best trick", ph: "Eyes on one spot", opts: ["Eyes on one spot", "Arms out", "Feet apart", "Bend my knees", "One hand holds still", "Little and often"] },
      { id: "pb", label: "Today's best", ph: "12 seconds", opts: ["Under 5 seconds", "5 to 10 seconds", "10 to 20 seconds", "20 seconds plus", "Did not try today"] }
    ],
    say: "Go round. 'Did not try today' is fine. Anyone can try again and beat it."
  },

  realworld: {
    title: "Where you use this",
    text: "Getting dressed, eating, carrying shopping, getting on a moving bus. Chefs, builders and nurses use these skills all day.",
    art: S("0 0 560 420", A.scene(560, 420, { ground: 370, time: "day", sun: [470, 80] }) + '<g transform="translate(320 368) scale(2.6)">' + I("bus", 0, 0, 1) + '</g>' + P(120, 380, 1.2, { pose: "balance", top: OLIVE })),
    do: { how: "think", ask: "Where today did you use balance without noticing?", a: "Stairs, a step off a bus, carrying a drink..." }
  },

  exit: [
    { q: "Steadiest way to stand?", opts: ["Feet apart", "Feet together", "Tiptoes"], a: 0, why: "Feet apart." },
    { q: "The last part of a throw is...", opts: ["Follow through", "Ready", "Step"], a: 0, why: "Follow through." }
  ],

  driving: {
    angle: "Stepping out of a time machine onto a wobbly old ship's deck in 1600. If we could time travel, would you trust your balance?",
    opts: ["Feet apart, I'm fine", "Straight back in", "It depends on the sea"],
    say: "What would you do with your feet and arms?"
  },

  surprise: { at: "sections.0.slides.1", kind: "bird", x: 1460, y: 170, say: "Flamingos can sleep on one leg. Bonnie cannot. She has tried." }
};
})();
