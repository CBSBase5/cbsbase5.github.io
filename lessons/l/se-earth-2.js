/* ==========================================================
   Base 5 Lessons - Scientific and Environmental
   Earth and atmosphere, lesson 2 of 3: The air up there
   45 minutes (first half of the Thursday project slot).
   Leads into "What is it made of?".
   Rebuilt 1 Dec 2026: story first, something to do on every slide,
   surprising answers. The 23 Nov rework is folded in. ASCII only.
   ========================================================== */
(function(){
var A = window.LART, S = A.svg, T = A.T, I = A.icon, P = A.person, INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", GREEN = "#1e9e5a";

function pie(cx, cy, r, build){
  /* nitrogen 78, oxygen 21, argon and the rest 1 */
  function arc(a0, a1, col, step, label, sub, lx, ly){
    var p = function(a){ return [cx + r * Math.sin(a * Math.PI * 2), cy - r * Math.cos(a * Math.PI * 2)]; }, s0 = p(a0), s1 = p(a1), big = a1 - a0 > 0.5 ? 1 : 0;
    return '<g' + (build ? ' data-s="' + step + '"' : "") + '><path d="M' + cx + ' ' + cy + 'L' + s0[0].toFixed(1) + ' ' + s0[1].toFixed(1) + 'A' + r + ' ' + r + ' 0 ' + big + ' 1 ' + s1[0].toFixed(1) + ' ' + s1[1].toFixed(1) + 'Z" fill="' + col + '" stroke="' + INK + '" stroke-width="4"/>' +
      T(lx, ly, label, 30, { f: 1 }) + T(lx, ly + 30, sub, 22) + '</g>';
  }
  return arc(0, 0.78, TEAL, 1, "Nitrogen", "78 in every 100", cx + r + 30, cy + 60) + arc(0.78, 0.99, PINK, 2, "Oxygen", "21 in every 100", cx + r + 30, cy - 80) + arc(0.99, 1, YELLOW, 3, "The rest", "argon, carbon dioxide...", cx + r + 30, cy - 165);
}
function layers(){
  var L = [[0, 380, "#8fd3ec", "Troposphere", "0 to about 12 km: all our weather"], [380, 290, "#5fb3d8", "Stratosphere", "up to about 50 km: the ozone layer"], [290, 200, "#3a7fb5", "Mesosphere", "up to about 85 km: meteors burn up"], [200, 90, "#24507a", "Thermosphere", "the space station orbits up here"], [90, 0, "#0f2a40", "Space", "about 100 km up is the edge of space"]];
  var g = "";
  var ys = [[300, 400], [210, 300], [130, 210], [50, 130], [0, 50]];
  L.forEach(function(l, i){
    var y0 = ys[i][0], y1 = ys[i][1];
    g += '<g data-s="' + (i + 1) + '"><rect x="0" y="' + y0 + '" width="1000" height="' + (y1 - y0) + '" fill="' + l[2] + '"/>' +
      T(30, y0 + (y1 - y0) / 2 + 2, l[3], 26, { f: 1, c: i > 1 ? "#fffdf8" : INK }) + T(260, y0 + (y1 - y0) / 2 + 2, l[4], 21, { c: i > 1 ? "#fffdf8" : INK }) + '</g>';
  });
  g += '<g data-s="1"><g class="drift">' + I("cloud", 620, 380, 0.7) + '</g></g>' +
    '<g data-s="1"><g class="float"><path d="M760 335h70l20 -10h-20l-10 -16h-12l8 16h-40l-10 -8h-8z" fill="#fffdf8" stroke="' + INK + '" stroke-width="2"/></g></g>' +
    '<g data-s="3"><path class="dash" d="M900 140L860 190" stroke="' + YELLOW + '" stroke-width="5"/></g>' +
    '<g data-s="4"><g class="float"><rect x="760" y="76" width="60" height="16" fill="#c9ccd0" stroke="' + INK + '" stroke-width="2"/><rect x="735" y="72" width="22" height="24" fill="' + TEAL + '"/><rect x="823" y="72" width="22" height="24" fill="' + TEAL + '"/></g></g>' +
    '<rect x="0" y="400" width="1000" height="20" fill="#7fb069"/>';
  return S("0 0 1000 420", g);
}

/* a balloon capsule at the edge of space, a person stepping out */
function edge(){
  var g = '<defs><linearGradient id="sp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050b1a"/><stop offset=".6" stop-color="#14325a"/><stop offset="1" stop-color="#5fb3d8"/></linearGradient></defs><rect width="1600" height="900" fill="url(#sp)"/>';
  for(var i = 0; i < 30; i++) g += '<circle class="twinkle" style="animation-delay:' + (i % 7) * 0.3 + 's" cx="' + ((i * 197) % 1600) + '" cy="' + ((i * 83) % 420) + '" r="2.5" fill="#fff6d6"/>';
  g += '<path d="M-100 1000Q800 640 1700 1000" fill="#3a7fb5" stroke="#9fd6ee" stroke-width="18"/>';
  g += '<g class="float"><ellipse cx="1150" cy="140" rx="150" ry="190" fill="#e8eef2" opacity=".9" stroke="' + INK + '" stroke-width="4"/><path d="M1060 300L1110 460M1240 300L1190 460" stroke="' + INK + '" stroke-width="3"/>' +
    '<rect x="1080" y="460" width="140" height="130" rx="18" fill="#d9dde0" stroke="' + INK + '" stroke-width="5"/><rect x="1110" y="490" width="80" height="80" rx="10" fill="#14325a"/>' +
    P(1290, 660, 1.4, { pose: "out", top: "#e8eef2", legs: "#e8eef2", hat: "helmet", hatCol: "#e8eef2", noShadow: true }) + '</g>';
  g += A.card(880, 640, 300, 60, "39 km up", 30, YELLOW, -3);
  return g;
}

window.B5LESSON = {
  id: "se-earth-2",
  title: "The air up there",
  mins: 45,
  cc: [ { week: "STEAM for Good", line: "Scientists measuring the air found a hole in the ozone layer. The world banned the gases causing it, and the ozone layer is slowly healing." } ],
  cover: { line: "You breathe about 20,000 times a day. What's actually in it, and how far up does it go?", art: S("0 0 700 440", A.scene(700, 440, { ground: 400, sun: [580, 80] }) + '<g class="float">' + A.bird(220, 160, 1.2) + A.bird(320, 120, 0.8) + '</g>' + A.bonnie(150, 362, 0.55)) },

  warm: {
    wordle: { word: "OXYGEN", hint: "The gas in air that keeps you alive.", say: "Six letters." },
    wyr: { a: "Float in a hot air balloon to the edge of space", b: "Ride a rocket straight up",
      artA: S("0 0 300 220", '<rect width="300" height="220" fill="#8fd3ec"/><g class="float"><circle cx="150" cy="80" r="56" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="4"/><path d="M110 120L134 170M190 120L166 170" stroke="' + INK + '" stroke-width="3"/><rect x="130" y="170" width="40" height="30" rx="4" fill="#b5793f" stroke="' + INK + '" stroke-width="3"/></g>'),
      artB: S("0 0 300 220", '<rect width="300" height="220" fill="#14325a"/><g class="float"><path d="M150 30q30 30 30 90v40h-60v-40q0 -60 30 -90z" fill="#e8eef2" stroke="' + INK + '" stroke-width="4"/><circle cx="150" cy="90" r="12" fill="#5fb3d8" stroke="' + INK + '" stroke-width="3"/><path d="M135 165q15 40 30 0" fill="' + ORANGE + '" class="flicker"/></g>'),
      twist: "The balloon would run out of air to float on long before space. Air gets thinner and thinner the higher you go.", say: "Ask: which is scarier?" }
  },

  opener: [
    { take: "Space is really, really far away.", flip: "Space starts about 100 km up. That is closer than London is to Birmingham. If you could drive straight up, you would be there in about an hour." },
    { take: "Air weighs nothing.", flip: "The air in this room weighs roughly as much as two or three adults. You don't feel it because it pushes on you from every side at once." }
  ],

  recap: {
    items: [
      { q: "Name the layers of the Earth.", a: "Crust, mantle, outer core, inner core." },
      { q: "Where does lava come from?", a: "Magma from the mantle, pushing up through cracks in the crust." },
      { q: "How do we know what's inside the Earth?", a: "Earthquake waves travelling through it." }
    ],
    say: "From last time."
  },

  objective: {
    formal: "describe what air is made of and the layers of the atmosphere.",
    mission: "Find out what's in every breath, and fly up through the sky layer by layer.",
    success: ["Say the main gases in air", "Name the layer where weather happens", "Say roughly where space starts"],
    say: "Read the mission."
  },

  sections: [
    {
      kind: "hook", title: "What's in a breath?", mins: 9,
      slides: [
        {
          type: "predict", title: "Guess first",
          q: "Most of the air you breathe is...",
          opts: ["Oxygen", "Nitrogen", "Carbon dioxide"],
          a: 1,
          why: "Nitrogen, by a long way: about 78 in every 100 bits of air. Oxygen is about 21. Most people guess oxygen.",
          say: "Get a hands up for each before revealing."
        },
        { title: "What's in air", stack: true, artWidth: 1050, art: S("0 0 800 400", pie(220, 210, 170, true)),
          do: { how: "shout", ask: "Roughly what fraction of the air is oxygen?", a: "About a fifth (21%)." },
          say: "Click through the slices." },
        {
          type: "predict", title: "Breathing out",
          q: "The air you breathe OUT still has oxygen in it. How much?",
          opts: ["About 16 in every 100", "None: you used it all", "More than you breathed in"],
          a: 0,
          why: "About 16 in every 100. Your body only takes a little from each breath, which is why rescue breaths in first aid work.",
          say: "None is the tempting one."
        }
      ],
      check: { q: "Which gas makes up most of the air?", opts: ["Nitrogen", "Oxygen", "Carbon dioxide"], a: 0, why: "About 78% nitrogen and 21% oxygen. Carbon dioxide is a tiny amount." }
    },
    {
      kind: "explore", title: "Up through the layers.", mins: 16,
      slides: [
        { title: "The layers of the sky", text: "The air around Earth is called the <b>atmosphere</b>. It has layers too:", stack: true, artWidth: 1250, art: layers(),
          do: { how: "point", ask: "Point to the layer planes fly in.", a: "Big jets cruise near the top of the troposphere, or just above it." },
          say: "Click up through the layers." },
        {
          type: "predict", title: "Higher than Everest?",
          q: "A passenger jet cruising to Spain is...",
          opts: ["Higher than the top of Everest", "Lower than the top of Everest", "About the same height"],
          a: 0,
          why: "Jets cruise about 11 km up. The top of Everest is 8.8 km. Climbers up there are standing in air thinner than a plane cabin is allowed to get.",
          say: "Lots will say lower."
        },
        {
          type: "sort", title: "Which layer?", q: "Low down, or way up high?",
          bins: ["Troposphere (where we are)", "Higher up"],
          cards: [
            { t: "Rain and clouds", b: 0 }, { t: "The ozone layer", b: 1 }, { t: "Birds flying", b: 0 }, { t: "Shooting stars burning up", b: 1 },
            { t: "Wind and storms", b: 0 }, { t: "The space station", b: 1 }, { t: "Fog", b: 0 }, { t: "The northern lights", b: 1 }
          ],
          why: "The northern lights glow about 100 km up, where the Sun's particles hit the thin air.",
          say: "Shooting stars and northern lights surprise people."
        },
        {
          type: "predict", title: "Thin air",
          q: "Why do climbers on very high mountains often carry oxygen?",
          opts: ["The air is thinner up high, so each breath holds less oxygen", "There is a smaller share of oxygen in the air up high", "It is too cold to breathe properly"],
          a: 0,
          why: "The mix is the same, about 21% oxygen, but the air is so thin that each breath holds much less of it."
        },
        { title: "The highest jump", bleed: true, cardRight: false, kicker: "New Mexico, 2012", text: "A skydiver rode a balloon 39 km up, then stepped off. He fell faster than the speed of sound.",
          art: S("0 0 1600 900", edge()),
          do: { how: "think", ask: "Why did he need a full space suit, not just a coat?", a: "Up there the air is so thin you can't breathe, and without pressure your body fluids start to boil." },
          say: "His name was Felix Baumgartner. Two years later someone went a little higher." },
        { type: "hot", take: "Planes fly above the weather.", flip: "Mostly. Big jets cruise above most clouds, but tall storm clouds can reach even higher, so pilots fly round them." }
      ],
      check: { q: "All our weather happens in the...", opts: ["Troposphere", "Stratosphere", "Ozone layer"], a: 0, why: "The troposphere, the layer we live in." }
    },
    {
      kind: "explain", title: "Our blanket.", mins: 6,
      slides: [
        { title: "Why the atmosphere matters", pts: ["It gives us oxygen to breathe", "The ozone layer blocks lots of the Sun's harmful rays", "It keeps the Earth warm, like a blanket", "It burns up most space rocks before they land"], build: true, ptsFrom: 1,
          art: S("0 0 480 420", '<rect width="480" height="420" fill="#0f2a40"/><circle cx="240" cy="230" r="150" fill="#5fb3d8" opacity=".5"/><circle cx="240" cy="230" r="120" fill="#3a7fb5" stroke="' + INK + '" stroke-width="4"/><path d="M180 180q30 -30 70 0t50 40M170 270q40 10 60 -10" stroke="#3f9a5a" stroke-width="18" fill="none" stroke-linecap="round"/><circle class="pulse" cx="420" cy="60" r="30" fill="' + YELLOW + '"/>'),
          do: { how: "pair", ask: "Which job of the atmosphere matters most?", a: "No single answer. We would be in trouble without any of them." },
          say: "Click through the four jobs." },
        {
          type: "predict", title: "No blanket",
          q: "Without the atmosphere keeping heat in, Earth's average temperature would be about...",
          opts: ["Minus 18 C", "15 C, same as now", "100 C"],
          a: 0,
          why: "About minus 18 C instead of plus 15 C. The gases in the air keep the Earth warm enough for liquid water.",
          say: "Some will think no air means hotter."
        },
        {
          type: "predict", title: "The hole in the sky",
          q: "In 1985 scientists found a hole in the ozone layer. What happened next?",
          opts: ["Countries banned the gases causing it, and it's healing", "Nothing, and it's still growing", "Scientists patched it with a machine"],
          a: 0,
          why: "Every country in the world signed up to ban the gases, which were in old fridges and spray cans. It's on track to heal by about 2066.",
          say: "A rare bit of good news. STEAM for Good next week links to this."
        },
        {
          type: "vote", title: "Air quiz", q: "Which surprised you most?",
          opts: ["Air is mostly nitrogen", "Space starts about 100 km up", "Planes fly higher than Everest", "Air weighs something"],
          say: "Ask why."
        }
      ],
      check: { q: "The ozone layer...", opts: ["Blocks lots of the Sun's harmful rays", "Keeps the Earth warm like a blanket", "Makes the sky blue"], a: 0, why: "It blocks harmful UV. The blanket is greenhouse gases, and the blue sky is sunlight scattering." }
    }
  ],

  /* 2 Dec 2026: the HQ activity's task, made together (see the lesson bank design) */
  make: {
    title: "Air card",
    intro: "Everyone picks something in the air and why it matters.",
    fields: [
      {"id": "gas", "label": "In the air", "ph": "Oxygen", "opts": ["Nitrogen", "Oxygen", "Carbon dioxide", "Water vapour", "Argon"]},
      {"id": "job", "label": "What it does", "ph": "We breathe it", "opts": ["We breathe it", "Plants use it", "Makes clouds", "Traps heat", "Mostly nothing"]},
      {"id": "layer", "label": "Favourite layer", "ph": "Troposphere", "opts": ["Troposphere (weather)", "Stratosphere (ozone)", "Mesosphere (meteors)", "Thermosphere (auroras)"]}
    ],
    say: "Go round. Passing is fine."
  },
  realworld: {
    title: "Air in everyday life",
    text: "Weather forecasts, aeroplane cabins being pressurised, mountain climbers, astronauts, and sun cream on a sunny day: all about the atmosphere.",
    art: layers(),
    do: { how: "think", ask: "Why do your ears pop on a plane?", a: "The air pressure changes as you go up and down." },
    say: "Ask: who has had their ears pop?"
  },

  exit: [
    { q: "Most of the air is...", opts: ["Nitrogen", "Oxygen", "Carbon dioxide"], a: 0, why: "Nitrogen, about 78%." },
    { q: "Weather happens in the...", opts: ["Troposphere", "Stratosphere", "Thermosphere"], a: 0, why: "The troposphere." },
    { q: "Space starts about...", opts: ["100 km up", "10 km up", "1,000 km up"], a: 0, why: "About 100 km up." }
  ],

  driving: {
    angle: "If you could time travel to a time before plants made oxygen, you couldn't breathe. Should time travellers have to check the air before every trip?",
    opts: ["Yes, check first", "Just take an oxygen tank", "I'm not going"],
    say: "Ask: what else would you check?"
  },

  surprise: { at: "sections.1.slides.0", kind: "bird", x: 1460, y: 620, say: "Bar headed geese fly over the Himalayas, nearly as high as Everest. Show offs." }
};
})();

/* ---------- 1 Dec 2026: word bank, Deeper cards and a spicy exit vote (read by lessons/engine.js) ---------- */
(function(L){
if(!L || !window.LART) return;
var A = window.LART, S = A.svg, I = A.icon, INK = "#0a2f38";
function pic(inner){ return S("-110 -110 220 130", inner); }
function word(t, fill){ return S("-60 -100 120 110", '<circle cx="0" cy="-45" r="48" fill="' + (fill || "#ffc247") + '"/>' + A.T(0, -32, t, 40, { a: "middle", f: 1 })); }
L.words = [
  { w: "Atmosphere", d: "the layers of air around the Earth", icon: "cloud" },
  { w: "Nitrogen", d: "the gas that makes up most of the air", art: word("N", "#007291") },
  { w: "Oxygen", d: "the gas we need to breathe, about a fifth of the air", art: word("O", "#e2557a") },
  { w: "Troposphere", d: "the lowest layer, where all our weather happens", icon: "cloud" }
];
L.sections[0].deeper = { q: "We breathe out air that is still about 16% oxygen. Why does that matter in first aid?", a: "There is still enough oxygen in a breath to help someone who has stopped breathing, which is why rescue breaths work." };
L.sections[1].deeper = { q: "The top of a mountain is closer to the Sun. So why is it colder up there?", a: "The Sun warms the ground, and the ground warms the air. Higher up, the air is thinner and further from the warm ground. Being a few km closer to a Sun 150 million km away makes no difference." };
L.sections[2].deeper = { q: "The ozone hole is healing, but the blanket effect is still growing. Why was the ozone problem easier to fix?", a: "A small number of chemicals caused it, and there were easy swaps for them, so every country could ban them. Carbon dioxide comes from almost everything we burn, so it is much harder." };
L.exit.push({ spicy: true, q: "The air pressure at the top of Everest is roughly...", opts: ["A third of sea level", "Half of sea level", "The same as sea level"], a: 0, why: "About a third. Each breath up there holds about a third of the oxygen it would at the seaside." });
})(window.B5LESSON);
