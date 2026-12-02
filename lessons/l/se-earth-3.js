/* ==========================================================
   Base 5 Lessons - Scientific and Environmental
   Earth and atmosphere, lesson 3 of 3: A changing planet
   45 minutes (first half of the Thursday project slot).
   Leads into "What is it made of?".
   Rebuilt 1 Dec 2026: story first, something to do on every slide,
   hopeful and factual. The 23 Nov rework is folded in. ASCII only.
   ========================================================== */
(function(){
var A = window.LART, S = A.svg, T = A.T, I = A.icon, P = A.person, INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", GREEN = "#1e9e5a", STEEL = "#6c7a80";


function turbine(x, y, s){
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M-4 0L-2 -170h4L4 0Z" fill="#fffdf8" stroke="' + INK + '" stroke-width="3"/>' +
    '<g transform="translate(0 -170)"><g class="spin">' + [0, 120, 240].map(function(a){ return '<path d="M0 0L-6 -80Q0 -90 6 -80Z" fill="#fffdf8" stroke="' + INK + '" stroke-width="3" transform="rotate(' + a + ')"/>'; }).join("") + '</g><circle r="7" fill="' + INK + '"/></g></g>';
}
function graph(){
  var pts = [[60, 300], [200, 298], [340, 292], [480, 280], [560, 250], [640, 200], [700, 150], [740, 110]];
  var d = "M" + pts.map(function(p){ return p.join(" "); }).join("L");
  return S("0 0 800 400", '<rect width="800" height="400" fill="#fffdf8"/><path d="M60 340H760M60 340V40" stroke="' + INK + '" stroke-width="4"/>' +
    T(60, 375, "1750", 20, { a: "middle" }) + T(480, 375, "1900", 20, { a: "middle" }) + T(740, 375, "Now", 20, { a: "middle", b: 1 }) +
    T(70, 30, "Carbon dioxide in the air", 22, { b: 1 }) +
    '<g data-s="1"><path d="' + d + '" stroke="' + PINK + '" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>' +
    '<g data-s="2"><circle class="pulse" cx="480" cy="280" r="14" fill="' + YELLOW + '" stroke="' + INK + '" stroke-width="3"/>' + T(480, 250, "Factories, steam, coal", 20, { a: "middle", b: 1 }) + '</g>' +
    '<g data-s="3"><circle class="pulse" cx="740" cy="110" r="14" fill="' + PINK + '" stroke="' + INK + '" stroke-width="3"/>' + T(700, 80, "about half as much again", 20, { a: "end", b: 1 }) + '</g>');
}

/* Antarctica: an ice core drill, people in big coats, the core with its year bands */
function iceCore(){
  var g = '<rect width="1600" height="900" fill="#cfe9f5"/><path d="M0 520Q400 470 800 510T1600 500V900H0z" fill="#f4fbff" stroke="#a9cfe0" stroke-width="5"/>';
  g += '<path d="M-20 520L200 380L380 500M1200 520L1380 360L1620 500" fill="#e2f2fa" stroke="#a9cfe0" stroke-width="5"/>';
  g += '<g transform="translate(560 600)"><path d="M-70 0L-14 -260h28L70 0" fill="none" stroke="' + STEEL + '" stroke-width="12"/><rect x="-90" y="-14" width="180" height="16" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="3"/></g>';
  g += P(760, 720, 1.9, { pose: "point", top: PINK, legs: "#3b4a52", hat: "hood", mood: "wow" }) + P(400, 720, 1.9, { pose: "stand", top: TEAL, hat: "hood", flip: true, skin: A.skins[2] });
  g += '<g transform="translate(1180 470)"><rect x="-260" y="-36" width="520" height="72" rx="36" fill="#e8f6fd" stroke="' + INK + '" stroke-width="5"/>';
  for(var k = 0; k < 22; k++) g += '<path d="M' + (-240 + k * 22) + ' -30v60" stroke="' + (k === 13 ? "#4a4a4a" : "#9fc9db") + '" stroke-width="' + (k === 13 ? 9 : 3) + '"/>';
  for(var b = 0; b < 12; b++) g += '<circle cx="' + (-220 + b * 40) + '" cy="' + ((b % 3) * 14 - 14) + '" r="4" fill="#fffdf8" stroke="#9fc9db" stroke-width="2"/>';
  g += '</g><g data-s="1">' + A.card(1180, 580, 360, 60, "One stripe = one year", 28, YELLOW, -2) + '</g>' +
    '<g data-s="2"><circle cx="1206" cy="470" r="50" fill="none" stroke="' + ORANGE + '" stroke-width="7" class="pulse"/>' + A.card(1240, 360, 300, 60, "A dark one?", 28, "#fffdf8", 3) + '</g>';
  return g;
}

window.B5LESSON = {
  id: "se-earth-3",
  title: "A changing planet",
  mins: 45,
  cc: [ { week: "STEAM for Good", line: "STEAM for Good is about fixing real problems. Some of the people fixing this one are wind engineers, battery chemists and tree planters." } ],
  cover: { line: "Weather changes every day. Climate changes over years. What's changing, how do we know, and what are people doing about it?", art: S("0 0 700 440", A.scene(700, 440, { ground: 400, sun: [110, 80] }) + turbine(420, 400, 1.3) + turbine(560, 400, 1) + '<g class="float">' + A.bird(250, 150, 0.9) + '</g>') },

  warm: {
    wordle: { word: "CLIMATE", hint: "The usual weather of a place, over many years.", say: "Seven letters." },
    wyr: { a: "A whole year of snow", b: "A whole year of sunshine",
      artA: S("0 0 300 220", A.scene(300, 220, { ground: 180, sun: false, hills: false }).replace(/#7fb069/g, "#f4fbff") + P(150, 190, 0.7, { pose: "out", top: TEAL, hat: "hood", mood: "wow" })),
      artB: S("0 0 300 220", A.scene(300, 220, { ground: 180, sun: [240, 50], hills: false }).replace(/#7fb069/g, "#f2d38b") + P(150, 190, 0.7, { pose: "wave", top: ORANGE, mood: "happy" })),
      twist: "Both would be a disaster for farmers. Crops need a mix: the weather we're used to is what everything is built around.", say: "Ask: what would you miss?" }
  },

  opener: [
    { take: "A freezing cold winter proves the planet is not warming.", flip: "One winter is weather. Climate is the pattern over about 30 years, and the world's average temperature has been rising for decades, cold snaps and all." }
  ],

  recap: {
    items: [
      { q: "What's most of the air made of?", a: "Nitrogen, about 78 in every 100." },
      { q: "Where does weather happen?", a: "In the troposphere, the lowest layer." },
      { q: "Name one job the atmosphere does.", a: "Gives us oxygen, blocks harmful rays, keeps us warm, burns up space rocks." }
    ],
    say: "From last time."
  },

  objective: {
    formal: "explain the difference between weather and climate, and how the atmosphere is changing.",
    mission: "Read the planet's diary, and find out what people are doing about what it says.",
    success: ["Tell weather from climate", "Explain the blanket effect", "Name things people are doing to help"],
    say: "Read the mission."
  },

  sections: [
    {
      kind: "hook", title: "Weather or climate?", mins: 9,
      slides: [
        { title: "Weather and climate", bleed: true, pts: ["<b>Weather</b> is today: rain, sun, wind", "<b>Climate</b> is the usual pattern over about 30 years", "Weather is your mood. Climate is your personality."], build: true, ptsFrom: 1,
          art: S("0 0 1600 900", A.scene(1600, 900, { ground: 820 }) + '<g class="drift">' + I("cloud", 900, 330, 3) + I("cloud", 1300, 280, 2.2) + '</g>' + P(1150, 820, 2.2, { pose: "think", top: TEAL }) + A.bonnie(1380, 790, 0.9)),
          do: { how: "shout", ask: "'This July was rainy': weather or climate?", a: "Weather. 'Our summers are usually mild' is climate." },
          say: "Click through the three lines." },
        {
          type: "predict", title: "Record breaker",
          q: "The hottest temperature ever recorded in the UK was...",
          opts: ["40.3 C, in 2022", "32 C, in 1976", "36 C, in 2003"],
          a: 0,
          why: "40.3 C in Lincolnshire, July 2022. Before that, the UK had never reached 40 C. One day is weather; more and more record days is climate.",
          say: "Anyone remember that summer?"
        },
        {
          type: "sort", title: "Weather or climate?", q: "Today, or the pattern over years?",
          bins: ["Weather", "Climate"],
          cards: [
            { t: "It's raining right now", b: 0 }, { t: "British summers are usually mild", b: 1 }, { t: "Storm tomorrow", b: 0 },
            { t: "Deserts are dry most of the year", b: 1 }, { t: "This December has been mild", b: 0 }, { t: "The Arctic is cold all year", b: 1 },
            { t: "The west of Britain gets more rain than the east", b: 1 }
          ],
          why: "Even a whole mild month is weather. Climate needs about 30 years.",
          say: "The mild December one is the trap."
        }
      ],
      check: { q: "Climate is...", opts: ["The usual weather pattern over many years", "The weather this season", "The temperature today"], a: 0, why: "The pattern over about 30 years." }
    },
    {
      kind: "explore", title: "The planet's diary.", mins: 16,
      slides: [
        { title: "The blanket effect", text: "Some gases, like carbon dioxide, trap heat like a blanket. A bit keeps us warm enough to live. More makes the blanket thicker.",
art: S("0 0 480 420", '<rect width="480" height="420" fill="#0f2a40"/><circle class="pulse" cx="420" cy="60" r="34" fill="' + YELLOW + '"/>' +
'<circle cx="220" cy="260" r="175" fill="none" stroke="' + PINK + '" stroke-width="22" opacity=".45"/><circle cx="220" cy="260" r="130" fill="#3a7fb5" stroke="' + INK + '" stroke-width="4"/>' +
'<path d="M160 210q30 -30 70 0t50 40M150 300q40 10 60 -10" stroke="#3f9a5a" stroke-width="18" fill="none" stroke-linecap="round"/>' +
'<path class="dash" d="M400 80L260 180" stroke="' + YELLOW + '" stroke-width="5"/><path class="dash" d="M260 180L330 110" stroke="' + ORANGE + '" stroke-width="5"/>'),
          do: { how: "pair", ask: "Why is a thin blanket good, and a thicker one a problem?", a: "With none, Earth would be frozen. Thicker, and it keeps on warming." },
          say: "Sunlight comes in, heat tries to get out, the blanket keeps some in." },
        { title: "Carbon dioxide over time", text: "Burning coal, oil and gas adds carbon dioxide. It started rising fast when factories and steam engines took off.", stack: true, artWidth: 1000, art: graph(),
          do: { how: "point", ask: "Point to where the line starts climbing fast.", a: "From the 1800s: factories and steam engines." },
          say: "Link to the 1851 steam era on the time machine." },
        {
          type: "predict", title: "Old air",
          q: "How do scientists know what the air was like 800,000 years ago?",
          opts: ["Tiny bubbles of old air trapped in deep ice", "Very old rocks", "Fossils of plants"],
          a: 0,
          why: "Snow piles up in Antarctica year after year, trapping tiny bubbles of air. Drilling deep ice cores lets scientists test air from hundreds of thousands of years ago."
        },
        { title: "Reading the diary", bleed: true, kicker: "Antarctica", text: "Ice cores are long tubes of ice drilled out of the ground, some over 3 km long.",
          art: S("0 0 1600 900", iceCore()),
          do: { how: "think", ask: "Each stripe is a year of snow. What could one dark stripe mean?", a: "Ash from a big volcano eruption that year." },
          say: "Click: the stripes, then the dark one." },
        {
          type: "predict", title: "How much warmer?",
          q: "Compared to 1850, the whole world on average is now warmer by about...",
          opts: ["1.3 C", "10 C", "No change"],
          a: 0,
          why: "About 1.3 C. It sounds small, but it's an average over the whole planet all year, and small changes in the average mean many more extreme days.",
          say: "10 C is the tempting one for some."
        },
        { type: "hot", take: "One person cannot make any difference to climate change.", flip: "One person alone makes a small difference. But choices spread: friends copy, shops change what they sell, and governments listen when lots of people want something." }
      ],
      check: { q: "Carbon dioxide in the air acts like...", opts: ["A blanket, trapping heat", "A mirror, bouncing heat away", "A hole, letting heat in"], a: 0, why: "A blanket. The 'hole' people talk about is the ozone layer, which is a different problem." }
    },
    {
      kind: "explain", title: "What people are doing.", mins: 6,
      slides: [
        { title: "People are on it", text: "Lots of people are working on this, right now:", pts: ["Wind and solar power instead of coal", "Electric buses and trains", "Better insulated homes (remember Architecture?)", "Planting trees and protecting forests"], build: true, ptsFrom: 1,
          art: S("0 0 480 420", A.scene(480, 420, { ground: 390, sun: [400, 70] }) + turbine(160, 390, 1.2) + turbine(290, 390, 0.9) + I("tree", 400, 390, 1.4)),
          do: { how: "hands", ask: "Which of these have you seen near where you live?", a: "Solar panels on roofs are the most common." },
          say: "Click through the four." },
        {
          type: "predict", title: "Good news",
          q: "In 2024, the UK did something it hadn't done for over 140 years. What?",
          opts: ["Closed its last coal power station", "Banned all petrol cars", "Ran out of oil"],
          a: 0,
          why: "Ratcliffe-on-Soar, the last coal power station, closed in September 2024. The UK was the first country to burn coal for power, back in 1882.",
          say: "A good news story."
        },
        {
          type: "vote", title: "Your pick", q: "Which would you most like to see more of round here?",
          opts: ["Wind turbines", "Solar panels", "More trees", "Electric buses"],
          why: "All four help. STEAM for Good is about picking one and actually doing something.",
          say: "Ask why."
        }
      ],
      check: { q: "Which helps the blanket get less thick?", opts: ["Using wind and solar power instead of coal", "Burning wood instead of coal", "Leaving the heating on with windows open"], a: 0, why: "Wind and solar. Burning wood still releases carbon dioxide." }
    }
  ],

  /* 2 Dec 2026: the HQ activity's task, made together (see the lesson bank design) */
  make: {
    title: "Weather or climate card",
    intro: "Everyone picks a change and whether it is weather or climate.",
    fields: [
      {"id": "change", "label": "A change", "ph": "Rain this afternoon", "opts": ["Rain this afternoon", "Warmer winters", "A storm tonight", "Less sea ice", "A sunny week"]},
      {"id": "kind", "label": "Weather or climate?", "ph": "Weather", "opts": ["Weather (days)", "Climate (years)"]},
      {"id": "do", "label": "One thing that helps", "ph": "Walk not drive", "opts": ["Walk or cycle", "Turn things off", "Eat less meat", "Plant something", "Not sure yet"]}
    ],
    say: "Go round. Passing is fine."
  },
  realworld: {
    title: "You'll see it everywhere",
    text: "Wind farms off the coast, solar panels on roofs, electric buses, recycling bins and weather records being broken on the news. All part of the same story.",
    art: S("0 0 560 420", A.scene(560, 420, { ground: 390, time: "dusk", sun: [460, 90] }) + turbine(170, 390, 1.3) + turbine(330, 390, 1)),
    do: { how: "think", ask: "What is one weather record you have heard was broken?", a: "Hottest day, wettest month, warmest year." },
    say: "Keep it hopeful."
  },

  exit: [
    { q: "'It's raining right now' is...", opts: ["Weather", "Climate", "Both"], a: 0, why: "Weather: today." },
    { q: "Old air is found in...", opts: ["Ice cores", "Old photos", "Tree leaves"], a: 0, why: "Bubbles trapped in deep ice." },
    { q: "Carbon dioxide traps heat like a...", opts: ["Blanket", "Mirror", "Fridge"], a: 0, why: "A blanket." }
  ],

  driving: {
    angle: "If we could time travel to 1851 and show people the carbon dioxide graph, should we? Would it change what they did?",
    opts: ["Yes, show them", "No, they wouldn't listen", "Pass"],
    say: "Ask: what would you say to them?"
  },

  surprise: { at: "sections.2.slides.0", kind: "bonnie", x: 1460, y: 700, w: 110, say: "Bonnie's carbon footprint: tiny. Her paw prints on the sofa: enormous." }
};
})();

/* ---------- 1 Dec 2026: word bank, Deeper cards and a spicy exit vote (read by lessons/engine.js) ---------- */
(function(L){
if(!L || !window.LART) return;
var A = window.LART, S = A.svg, I = A.icon, INK = "#0a2f38";
function pic(inner){ return S("-110 -110 220 130", inner); }
function word(t, fill){ return S("-60 -100 120 110", '<circle cx="0" cy="-45" r="48" fill="' + (fill || "#ffc247") + '"/>' + A.T(0, -32, t, 40, { a: "middle", f: 1 })); }
L.words = [
  { w: "Weather", d: "what the air is doing today", icon: "cloud" },
  { w: "Climate", d: "the usual weather of a place over about 30 years", icon: "globe" },
  { w: "Carbon dioxide", d: "a gas that traps heat like a blanket", art: word("CO2", "#e2557a") },
  { w: "Ice core", d: "a long tube of ice holding bubbles of very old air", art: S("-60 -100 120 110", '<rect x="-46" y="-62" width="92" height="30" rx="15" fill="#e8f6fd" stroke="' + INK + '" stroke-width="5"/><path d="M-30 -60v26M-10 -60v26M10 -60v26M30 -60v26" stroke="#9fc9db" stroke-width="4"/>') }
];
L.sections[0].deeper = { q: "'Britain is rainy.' Is that weather or climate? What would you need to check to be sure?", a: "Climate, but to be sure you would need rainfall records for about 30 years, not just memories of wet summers." };
L.sections[1].deeper = { q: "Ice cores show carbon dioxide and temperature rising and falling together for 800,000 years. Why does that matter now?", a: "It shows they are linked. Carbon dioxide is now higher than at any point in those 800,000 years, so scientists expect temperatures to keep rising." };
L.sections[2].deeper = { q: "Wind turbines stop when the wind stops. How could a town still have power on a calm day?", a: "Mix sources like solar and hydro, store spare energy in batteries, and share power over the grid from windier places." };
L.exit.push({ spicy: true, q: "Since the last coal power station closed, the UK's biggest source of carbon dioxide is...", opts: ["Transport", "Farming", "Factories"], a: 0, why: "Transport, mostly cars, vans and lorries." });
})(window.B5LESSON);
