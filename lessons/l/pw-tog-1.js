/* ==========================================================
   Base 5 Lessons - Physical World and Exploration
   Adventure activities, Together: Design an expedition.
   The HQ activity, done as a group on the board (2 Dec 2026):
   route and scale, timings before dark, kit and the forecast,
   hazards and the route card, then a route card made together.
   45 minutes (Tuesday 1:15). Milestone step 1. ASCII only.
   ========================================================== */
(function(){
var A = window.LART, S = A.svg, T = A.T, P = A.person, I = A.icon, INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", GREEN = "#1e9e5a", OLIVE = "#7a7f1e", CREAM = "#fffdf8", WATER = "#7fc8e0";

/* the expedition map: 12 x 7 squares of 100 px, each 250 m.
   Route: S (1,5) right 3 to checkpoint 1, up 2 to checkpoint 2, right 3 to F on the hill. */
function map(build){
  var g = '<rect width="1200" height="700" fill="#f3ecd6"/>', b = function(n){ return build ? ' data-s="' + n + '"' : ""; };
  /* woods, river, road, the hill */
  for(var i = 0; i < 9; i++) g += '<circle cx="' + (130 + (i % 3) * 60) + '" cy="' + (120 + Math.floor(i / 3) * 55) + '" r="30" fill="#8cc084" stroke="' + INK + '" stroke-width="2"/>';
  g += '<path d="M640 0Q600 160 700 300T660 700" stroke="' + WATER + '" stroke-width="44" fill="none"/>';
  g += '<path d="M0 620H1200" stroke="#9aa3a6" stroke-width="40"/><path d="M0 620H1200" stroke="' + CREAM + '" stroke-width="4" stroke-dasharray="26 18"/>';
  g += '<rect x="250" y="596" width="60" height="48" fill="' + CREAM + '"/><path d="M256 600v40M268 600v40M280 600v40M292 600v40M304 600v40" stroke="' + INK + '" stroke-width="6"/>';
  [160, 120, 80, 44].forEach(function(r, k){ g += '<ellipse cx="950" cy="300" rx="' + (r * 1.4) + '" ry="' + r + '" fill="' + (k === 3 ? "#c9b98f" : "none") + '" stroke="#a0805a" stroke-width="3"/>'; });
  g += '<rect x="680" y="285" width="60" height="30" rx="4" fill="' + WOOD() + '" stroke="' + INK + '" stroke-width="2"/>';
  /* the grid */
  for(var x = 0; x <= 1200; x += 100) g += '<path d="M' + x + ' 0V700" stroke="' + INK + '" stroke-opacity=".18" stroke-width="2"/>';
  for(var y = 0; y <= 700; y += 100) g += '<path d="M0 ' + y + 'H1200" stroke="' + INK + '" stroke-opacity=".18" stroke-width="2"/>';
  /* the route */
  g += '<g' + b(1) + '><path class="dash" d="M150 550H450V350H750" stroke="' + PINK + '" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path class="dash" d="M750 350H950V300" stroke="' + PINK + '" stroke-width="12" fill="none" stroke-linecap="round"/></g>';
  function stop(x, y, t, c){ return '<circle cx="' + x + '" cy="' + y + '" r="30" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>' + T(x, y + 12, t, 34, { a: "middle", f: 1, c: CREAM }); }
  g += stop(150, 550, "S", TEAL) + '<g' + b(1) + '>' + stop(450, 550, "1", ORANGE) + stop(450, 350, "2", ORANGE) + '</g>' + stop(950, 300, "F", GREEN);
  g += A.card(150, 480, 170, 46, "School gate", 22, CREAM, -3) + A.card(950, 220, 160, 46, "Hill top", 22, CREAM, 3);
  /* scale bar */
  g += '<rect x="900" y="640" width="280" height="50" rx="10" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="3"/><path d="M920 670h100" stroke="' + INK + '" stroke-width="8"/>' + T(1040, 678, "1 square = 250 m", 22, { b: 1 });
  return g;
}
function WOOD(){ return "#b5793f"; }
/* a day forecast strip: 12pm sun to 4pm rain */
function forecast(){
  var g = '<rect width="1200" height="420" rx="26" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="4"/>', hrs = ["12pm", "1pm", "2pm", "3pm", "4pm"];
  hrs.forEach(function(h, i){
    var x = 140 + i * 230;
    g += T(x, 70, h, 34, { a: "middle", f: 1 });
    if(i < 2) g += '<circle cx="' + x + '" cy="170" r="48" fill="' + YELLOW + '" stroke="' + INK + '" stroke-width="3"/>';
    else if(i === 2) g += '<circle cx="' + (x + 24) + '" cy="150" r="36" fill="' + YELLOW + '" stroke="' + INK + '" stroke-width="3"/>' + I("cloud", x - 6, 210, 1.1);
    else g += '<g class="float">' + I("cloud", x, 200, 1.2) + '</g><path d="M' + (x - 34) + ' 230l-10 30M' + (x - 4) + ' 236l-10 30M' + (x + 26) + ' 230l-10 30" stroke="' + TEAL + '" stroke-width="6" stroke-linecap="round"/>';
    g += T(x, 330, ["9C", "9C", "8C", "6C", "5C"][i], 40, { a: "middle", f: 1, c: i > 2 ? TEAL : ORANGE }) + T(x, 380, ["light wind", "light wind", "windy", "windy", "gusty"][i], 24, { a: "middle" });
  });
  return S("0 0 1200 420", g);
}
function sunset(){
  var g = A.scene(900, 520, { ground: 430, time: "dusk", sun: [700, 380] });
  g += P(240, 440, 1.5, { pose: "walk", top: TEAL, hat: "cap", hatCol: ORANGE }) + P(360, 440, 1.5, { pose: "walk", top: PINK, skin: A.skins[2] }) + A.bonnie(470, 432, 0.55, "happy");
  g += A.card(660, 110, 300, 64, "Dark by 4pm", 34, YELLOW, 4);
  return S("0 0 900 520", g);
}
function opt(inner, vb){ return S(vb || "-110 -130 220 150", inner); }

window.B5LESSON = {
  id: "pw-tog-1",
  title: "Design an expedition",
  mins: 45,
  cover: { line: "The HQ activity, done together. One route, one forecast, one bag, and nobody gets stuck on a hill in the dark.", art: S("0 0 1200 700", map(false)) },

  words: [
    { w: "Route", d: "the way you plan to go, start to finish", icon: "map" },
    { w: "Scale", d: "how far one square on the map is for real" },
    { w: "Hazard", d: "something on the way that could cause harm" },
    { w: "Route card", d: "where, who with, back by: left with someone at home" }
  ],

  warm: {
    wordle: { word: "COMPASS", hint: "It always points north, even when your phone is dead.", say: "Seven letters." },
    wyr: {
      a: "Walk 10 km in the pouring rain", b: "Walk 2 km up a really steep hill",
      artA: opt(I("cloud", 0, -60, 1.3) + '<path d="M-30 -30l-10 26M0 -26l-10 26M30 -30l-10 26" stroke="' + TEAL + '" stroke-width="6" stroke-linecap="round"/>'),
      artB: opt(I("mountain", 0, 0, 1.6)),
      twist: "Walkers count a steep climb as extra distance: every 100 m up adds about 10 minutes. A really steep 2 km can take as long as 5 km on the flat.",
      say: "Ask: which one would you be grumpier at the end of?"
    }
  },

  opener: [
    { take: "If you have a phone, you do not need a plan.", flip: "Phones lose signal in valleys and woods, and the battery dies faster in the cold. Mountain rescue in Britain gets called out to people relying on a phone map more than almost anything else." },
    { take: "A walk is only an adventure if something goes wrong.", flip: "The best expeditions are the ones where the plan worked. The adventure is the view, the hill and the snack at the top, not the rescue." }
  ],

  recap: {
    items: [
      { q: "What makes something an adventure?", a: "A challenge, a bit of risk, and the good kind of scared." },
      { q: "The four planning questions?", a: "Where (route)? What (kit)? Weather? Who knows where we are?" },
      { q: "On a climbing wall, what do partners always do?", a: "A buddy check, before every climb." }
    ],
    say: "From Tuesdays in November."
  },

  objective: {
    formal: "plan a local expedition: a route, timings, kit for the weather, and how to stay safe.",
    mission: "Plan one walk together from the school gate to the hill top, then everyone makes a route card.",
    success: ["Work out how far a route is from the map", "Plan timings that beat the dark", "Pick kit for the forecast and a plan for each hazard"],
    say: "This is the HQ activity, done together. Nobody has to have opened it."
  },

  sections: [
    {
      kind: "hook", title: "The route.", mins: 10,
      slides: [
        { title: "From the gate to the hill", art: S("0 0 1200 700", map(true)), artWidth: 1180, stack: true,
          do: { how: "point", ask: "Before we click: someone trace a way from S to F with your finger. What would you avoid?", a: "Cross the road at the crossing, stay off the river bank, and checkpoints help you know you are on track." },
          say: "Click to reveal our route and its checkpoints." },
        {
          type: "predict", title: "How far?",
          q: "Our route goes 8 squares. Each square is 250 m. How far is it?",
          opts: ["800 m", "2,000 m (2 km)", "2,500 m", "8 km"],
          a: 1,
          why: "8 x 250 m = 2,000 m, which is 2 km. 800 m is counting each square as 100 m; 8 km is forgetting the scale altogether.",
          say: "Let them count squares on the map first."
        },
        {
          type: "predict", title: "The slow bit",
          q: "Which part of the route will take longest for its length?",
          opts: ["From 2 up to F, over the hill", "From S to 1, on the flat", "Crossing the road"],
          a: 0,
          why: "The rings round F are contour lines: a hill. Uphill is slower, so that stretch needs extra time in the plan.",
          say: "Ask what the rings round F might be before anyone votes."
        }
      ],
      check: { q: "Each square is 250 m. How many squares make 1 km?", opts: ["4", "10", "25"], a: 0, why: "4 x 250 m = 1,000 m." }
    },
    {
      kind: "explore", title: "Time, weather and kit.", mins: 16,
      slides: [
        { title: "The walking rule", kicker: "Worked example", text: "A good guess: 1 km takes about 15 minutes.",
          pts: ["Our route: 2 km", "Walking: 2 x 15 = 30 minutes", "Snack stop at the top: 15 minutes", "There and back: 30 + 15 + 30 = 75 minutes"],
          build: true, ptsFrom: 1,
          art: S("0 0 520 420", '<rect width="520" height="420" rx="30" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="4"/><circle cx="260" cy="210" r="150" fill="#fff" stroke="' + INK + '" stroke-width="6"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function(k){ var a = k * Math.PI / 6; return '<path d="M' + (260 + 128 * Math.sin(a)) + ' ' + (210 - 128 * Math.cos(a)) + 'L' + (260 + 146 * Math.sin(a)) + ' ' + (210 - 146 * Math.cos(a)) + '" stroke="' + INK + '" stroke-width="5"/>'; }).join("") + '<path d="M260 210L260 80A130 130 0 0 1 390 210Z" fill="' + ORANGE + '" opacity=".35"/><path d="M260 210V92" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/><path d="M260 210H360" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>' + T(260, 400, "15 minutes = 1 km", 30, { a: "middle", f: 1 })),
          do: { how: "shout", ask: "Before the last line: shout out the total, there and back.", a: "75 minutes: 1 hour 15 minutes." } },
        { title: "Beat the dark", art: sunset(), artWidth: 900,
          text: "In December it is dark by about 4pm.",
          do: { how: "think", ask: "The walk takes 1 hour 15 minutes. What is the latest we can leave the gate?", a: "4pm take away 1 hour is 3pm. Take away 15 more minutes: 2:45pm. Leaving a bit earlier is better." },
          say: "This is the one that catches real walkers out every winter." },
        {
          type: "predict", title: "Back by when?",
          q: "4 km of walking and one 15 minute stop. You leave at 1:00pm. When are you back?",
          opts: ["2:15pm", "2:00pm", "1:15pm", "2:30pm"],
          a: 0,
          why: "4 x 15 = 60 minutes, plus 15 = 75 minutes. 1:00pm plus 1 hour 15 minutes is 2:15pm. 2:00pm forgot the stop.",
          say: "2:00pm is the tempting one."
        },
        { title: "Check the forecast", art: forecast(), stack: true, artWidth: 1150,
          do: { how: "point", ask: "We are out from 12pm to 4pm. Point to the moment the plan changes.", a: "3pm: rain arrives and it gets windy. A waterproof goes in the bag, or we go in the morning." } },
        {
          type: "sort", title: "Pack it or leave it", q: "Cold, windy, rain later. What goes in the bag?",
          bins: ["Pack it", "Leave it at home"],
          cards: [
            { t: "Water", b: 0 }, { t: "A waterproof", b: 0 }, { t: "Hat and gloves", b: 0 }, { t: "A charged phone", b: 0 }, { t: "A paper map", b: 0 },
            { t: "Sun cream", b: 1 }, { t: "A big box of books", b: 1 }, { t: "A live goose", b: 1 }
          ],
          why: "The paper map is the one people leave out: it still works when the phone dies. The goose stays at home. Outrageous.",
          say: "Argue about the paper map."
        }
      ],
      check: { q: "The forecast says rain at 3pm and you are out until 4pm. Best move?", opts: ["Pack a waterproof, or go earlier", "Go anyway, it is only rain", "Pack sun cream just in case"], a: 0, why: "Plan for the weather you will be out in." },
      deeper: { q: "Gusts of 50 mph are forecast for the hill top. What would a good leader do?", a: "Switch to plan B: a lower, sheltered route, or another day. Strong gusts can knock people over on high ground." }
    },
    {
      kind: "explain", title: "Staying safe.", mins: 8,
      slides: [
        {
          type: "sort", title: "Every hazard has a plan", q: "Match the plan to the hazard: which plans go with which?",
          bins: ["The road", "The river", "Getting lost"],
          cards: [
            { t: "Cross together, at the crossing", b: 0 }, { t: "Wait for the green man", b: 0 },
            { t: "Stay back from the edge", b: 1 }, { t: "Never go in after a dropped thing", b: 1 },
            { t: "Stop and stay together", b: 2 }, { t: "Look at the map, then call", b: 2 }
          ],
          why: "Thinking of a plan before you go means you do not have to think in a hurry. That is a risk assessment, done in seconds.",
          say: "The river one: dropped phones are how people end up in rivers."
        },
        { title: "Someone always knows", bleed: true, cardRight: true, kicker: "The route card", text: "Before you go, leave a route card with someone: where you are going, who with, and when you will be back.",
          art: S("0 0 1600 900", A.scene(1600, 900, { ground: 760, time: "day", sun: [1420, 140] }) + P(420, 770, 2.4, { pose: "wave", top: TEAL, hat: "cap", hatCol: ORANGE }) + P(640, 770, 2.4, { pose: "stand", top: GREEN, skin: A.skins[3], mood: "happy" }) + '<g transform="translate(900 560) rotate(-6)"><rect x="-120" y="-150" width="240" height="300" rx="18" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="5"/>' + T(0, -95, "ROUTE CARD", 30, { a: "middle", f: 1, c: PINK }) + '<path d="M-90 -50h180M-90 0h180M-90 50h180M-90 100h120" stroke="' + INK + '" stroke-width="5" stroke-linecap="round" opacity=".5"/></g>' + A.bonnie(1100, 760, 0.9, "happy")),
          do: { how: "hands", ask: "Hands up: who would you leave your route card with?", a: "Someone who will notice if you are late: a parent, carer, Jay or another adult." } },
        {
          type: "predict", title: "Running late",
          q: "You will be 30 minutes later than your route card says. Best move?",
          opts: ["Text or call whoever has your route card", "Nothing: it is only 30 minutes", "Run the rest of the way"],
          a: 0,
          why: "One message and everyone knows you are fine. Running on a hill when tired is how ankles go.",
          say: "Running is the tempting one."
        }
      ],
      check: { q: "What goes on a route card?", opts: ["Where, who with, and back by when", "Your favourite snack", "Your phone passcode"], a: 0, why: "Where, who with, back by." }
    }
  ],

  make: {
    title: "Route card",
    intro: "Everyone plans a real local walk. Where to, back by when, and who will know?",
    fields: [
      { id: "where", label: "Where to", ph: "The park", opts: ["The park", "The woods", "The beach", "A hill nearby", "The canal path", "Round the town"] },
      { id: "back", label: "Back by", ph: "3:30pm", opts: ["Before dark", "2pm", "3pm", "3:30pm", "Lunchtime"] },
      { id: "told", label: "Who knows", ph: "Mum", opts: ["A parent or carer", "Jay", "A friend's parent", "Holly", "Someone at home"] }
    ],
    say: "Go round, passing is fine. If anyone does the walk for real, a photo for Jay counts."
  },

  realworld: {
    title: "Real explorers plan like this",
    text: "Mountain rescue teams, park rangers and Duke of Edinburgh groups all use route cards, timings and forecasts. The big expeditions in history planned for months.",
    art: S("0 0 560 420", A.scene(560, 420, { ground: 370, time: "day", sun: [470, 80] }) + '<g transform="translate(200 370)">' + I("mountain", 0, 0, 2.2) + '</g>' + P(420, 370, 1.1, { pose: "point", top: ORANGE, hat: "helmet" })),
    do: { how: "think", ask: "A trip back in time: what would go on its route card?", a: "Where and WHEN, who with, back by, and who knows. The when is the tricky bit." }
  },

  exit: [
    { q: "1 km of walking takes about...", opts: ["15 minutes", "5 minutes", "1 hour"], a: 0, why: "About 15 minutes." },
    { q: "In December, a walk should be planned to finish...", opts: ["Before dark, about 4pm", "Whenever", "After tea"], a: 0, why: "Before dark." },
    { q: "Who should have your route card?", opts: ["Someone at home who will notice if you are late", "Nobody", "The first person you meet"], a: 0, why: "Someone who will notice." }
  ],

  driving: {
    angle: "If we could time travel, should explorers be allowed to visit dangerous times, like the Ice Age, if they had a really good route card?",
    opts: ["Yes, with a plan", "No, too risky", "It depends"],
    say: "Push for what would have to be on the card."
  },

  surprise: { at: "sections.1.slides.3", kind: "bird", x: 1460, y: 160, say: "Birds check the forecast too. They just do it by feeling the air pressure. Show offs." }
};
})();
