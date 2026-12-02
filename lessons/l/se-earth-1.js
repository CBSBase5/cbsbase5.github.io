/* ==========================================================
   Base 5 Lessons - Scientific and Environmental
   Earth and atmosphere, lesson 1 of 3: Inside the Earth
   45 minutes (first half of the Thursday project slot).
   Leads into "What is it made of?".
   Rebuilt 1 Dec 2026: story first, something to do on every slide,
   harder questions with tempting answers. The 23 Nov rework is folded in.
   ASCII only.
   ========================================================== */
(function(){
var A = window.LART, S = A.svg, T = A.T, I = A.icon, INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", GREEN = "#1e9e5a", STEEL = "#6c7a80";

/* the Earth cut open: layers appear on build steps when build is true */
function earth(cx, cy, r, build, labels){
  var g = '<defs><radialGradient id="ec" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c2"/><stop offset="1" stop-color="' + YELLOW + '"/></radialGradient></defs>';
  var L = [
    [r, "#5b8fd6", "Crust", "the thin outside we live on", 1],
    [r * 0.94, "#e2553a", "Mantle", "hot rock that flows very slowly", 2],
    [r * 0.55, ORANGE, "Outer core", "liquid iron and nickel", 3],
    [r * 0.2, "url(#ec)", "Inner core", "solid metal, as hot as the Sun's surface", 4]
  ];
  L.forEach(function(l, i){
    g += '<g' + (build ? ' data-s="' + l[4] + '"' : "") + '><circle cx="' + cx + '" cy="' + cy + '" r="' + l[0] + '" fill="' + l[1] + '" stroke="' + INK + '" stroke-width="' + (i ? 2.5 : 5) + '"' + (i === 3 ? ' class="pulse"' : "") + '/>' +
      (labels ? '<path d="M' + (cx + l[0] * 0.7) + ' ' + (cy - l[0] * 0.7) + 'L' + (cx + r + 40) + ' ' + (cy - r + 40 + i * 80) + '" stroke="' + INK + '" stroke-width="2.5"/>' +
        T(cx + r + 50, cy - r + 46 + i * 80, l[2], 26, { f: 1 }) + T(cx + r + 50, cy - r + 74 + i * 80, l[3], 19) : "") + '</g>';
  });
  if(!build) g += '<path d="M' + cx + ' ' + (cy - r) + 'A' + r + ' ' + r + ' 0 0 0 ' + (cx - r) + ' ' + cy + 'L' + cx + ' ' + cy + 'Z" fill="#4f8f4a" opacity=".0"/>';
  return g;
}
function volcano(x, y, s){
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M-120 0L-30 -120h60L120 0Z" fill="#7a6a5a" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
    '<path d="M-30 -120q30 30 60 0" fill="#e2553a"/><path d="M-12 -112q-6 40 -26 70M10 -112q10 40 30 64" stroke="#e2553a" stroke-width="10" fill="none" stroke-linecap="round"/>' +
    '<g class="float"><circle cx="-10" cy="-160" r="18" fill="#9aa0a6"/><circle cx="16" cy="-190" r="24" fill="#b0b5ba"/><circle cx="-4" cy="-226" r="20" fill="#c9ccd0"/></g></g>';
}

/* a slice down through the ground: soil, rock, the borehole, depth markers */
function borehole(w, h, build){
  var b = function(n){ return build ? ' data-s="' + n + '"' : ""; }, top = Math.round(h * 0.37);
  var g = '<defs><linearGradient id="dg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9c7a57"/><stop offset=".45" stop-color="#7a5a44"/><stop offset="1" stop-color="#c2412d"/></linearGradient></defs>' +
    '<rect width="' + w + '" height="' + top + '" fill="#8fd3ec"/><rect y="' + top + '" width="' + w + '" height="' + (h - top) + '" fill="url(#dg)"/>' +
    '<path d="M0 ' + top + 'H' + w + '" stroke="' + INK + '" stroke-width="6"/><path d="M0 ' + (top + 30) + 'H' + w + '" stroke="#5b3d2a" stroke-width="20" opacity=".5"/>';
  for(var i = 0; i < 24; i++) g += '<ellipse cx="' + ((i * 173) % w) + '" cy="' + (top + 60 + (i * 89) % (h - top - 90)) + '" rx="' + (16 + i % 4 * 6) + '" ry="9" fill="#5b3d2a" opacity=".35"/>';
  var x = w * 0.3;
  g += '<g transform="translate(' + x + ' ' + top + ')"><path d="M-60 0L-12 -150h24L60 0" fill="none" stroke="' + STEEL + '" stroke-width="10"/><path d="M-36 -60h72M-24 -100h48" stroke="' + STEEL + '" stroke-width="7"/><rect x="-80" y="-14" width="160" height="14" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="3"/></g>';
  g += '<rect x="' + (x - 8) + '" y="' + top + '" width="16" height="' + (h - top - 60) + '" fill="#2b1d14"/><path d="M' + x + ' 180V' + (h - 70) + '" stroke="' + YELLOW + '" stroke-width="3" stroke-dasharray="10 12" class="dash"/>';
  var ev = w * 0.55;
  g += '<g' + b(1) + '><path d="M' + (ev - 150) + ' ' + top + 'L' + ev + ' ' + (top + (h - top - 70) * 8.8 / 12.2) + 'L' + (ev + 150) + ' ' + top + 'Z" fill="#dfe7ea" opacity=".9" stroke="' + INK + '" stroke-width="4"/>' +
    T(ev, top + 90, "Everest,", 34, { a: "middle", f: 1 }) + T(ev, top + 130, "upside down", 30, { a: "middle", f: 1 }) + T(ev, top + 170, "8.8 km", 30, { a: "middle" }) + '</g>';
  g += '<g' + b(2) + '>' + A.card(x + 210, h - 170, 300, 64, "12.2 km: we stopped", 30, YELLOW, -3) + '</g>';
  g += '<g' + b(3) + '>' + A.card(w - 250, h - 230, 330, 64, "180 C down there", 32, "#fffdf8", 2) + '<g class="flicker">' + I("fire", w - 420, h - 170, 0.9) + '</g></g>';
  return g;
}
/* earthquake waves crossing the Earth, with the shadow the liquid core makes */
function waves(){
  var g = '<rect width="760" height="520" fill="#1d3d47"/>' + earth(380, 270, 210, false, false).replace('opacity=".0"', 'opacity="0"');
  g += '<g data-s="1"><circle cx="380" cy="60" r="16" fill="' + YELLOW + '" class="pulse"/>' + T(410, 50, "Earthquake", 26, { c: "#fffdf8", f: 1 }) + '</g>';
  [[-60, 1], [-30, 1], [0, 0], [30, 1], [60, 1]].forEach(function(r, i){
    var a = (90 + r[0]) * Math.PI / 180, ex = 380 + Math.cos(a) * 210 * (r[1] ? 1 : 0.2), ey = 60 + Math.sin(a) * 420 * (r[1] ? 0.98 : 0.35);
    g += '<path data-s="2" d="M380 60Q' + (380 + r[0] * 2.2) + ' 270 ' + ex.toFixed(0) + ' ' + ey.toFixed(0) + '" stroke="#fffdf8" stroke-width="5" fill="none" stroke-dasharray="14 10" class="dash"/>';
  });
  g += '<g data-s="3"><path d="M300 478a220 220 0 0 0 160 0" stroke="' + PINK + '" stroke-width="16" fill="none"/>' + A.card(380, 500, 330, 50, "Shadow: no waves get here", 24, PINK, 0) + '</g>';
  return S("0 0 760 540", g);
}

window.B5LESSON = {
  id: "se-earth-1",
  title: "Inside the Earth",
  mins: 45,
  cc: [
    { week: "Christmas Around the World", line: "In Australia, Christmas is in summer. The Earth is tilted, so in December the south leans towards the sun while we lean away." }
  ],
  cover: { line: "We've been to the Moon, but nobody has ever dug more than 12 km down. So how do we know what's inside?", art: S("0 0 700 440", '<rect width="700" height="440" fill="#1d3d47"/>' + [[60, 50], [180, 400], [640, 60], [600, 380], [90, 300]].map(function(p, i){ return '<circle class="twinkle" style="animation-delay:' + i * 0.4 + 's" cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="#fff6c2"/>'; }).join("") + earth(350, 220, 180, false, false)) },

  warm: {
    wordle: { word: "CRUST", hint: "The outside of a pie, a loaf, or a planet.", say: "Five letters." },
    wyr: { a: "Travel to the centre of the Earth", b: "Travel to the bottom of the ocean",
      artA: S("0 0 300 220", '<rect width="300" height="220" fill="#1d3d47"/>' + earth(150, 110, 90, false, false)),
      artB: S("0 0 300 220", '<rect width="300" height="220" fill="#0b4f6c"/><path d="M0 190q60 -30 120 0t180 -10V220H0z" fill="#3b2f25"/><g class="float"><ellipse cx="150" cy="110" rx="46" ry="26" fill="' + YELLOW + '" stroke="' + INK + '" stroke-width="4"/><circle cx="168" cy="106" r="10" fill="#bfe6ef" stroke="' + INK + '" stroke-width="3"/></g>'),
      twist: "People have reached the deepest part of the ocean, about 11 km down. The deepest hole ever dug is about 12 km. The centre of the Earth is about 6,400 km down.", say: "Ask: what would you take?" }
  },

  opener: [
    { take: "Dig a hole straight down from here and you would come out in Australia.", flip: "Not from the UK. Straight through from here comes out in the ocean south east of New Zealand. And nobody could dig it: the deepest hole ever is about 12 km, and the centre is 6,400 km down." }
  ],

  recap: {
    items: [
      { q: "What's the ground under the school made of?", a: "Soil, then rock. Keep going and it gets hotter and hotter." },
      { q: "Name something that comes out of the ground.", a: "Lava, water, oil, coal, metals, gems, dinosaur bones." },
      { q: "What shape is the Earth?", a: "Nearly a ball, very slightly squashed." }
    ],
    say: "Any sensible answer counts."
  },

  objective: {
    formal: "describe the layers of the Earth and how scientists know about them.",
    mission: "Slice the planet open (safely) and find out what's in the middle.",
    success: ["Name the four main layers", "Say one thing about each", "Explain how we know without going there"],
    say: "Read the mission."
  },

  sections: [
    {
      kind: "hook", title: "The deepest hole ever dug.", mins: 9,
      slides: [
        {
          type: "predict", title: "How deep have we dug?",
          q: "The deepest hole people have ever dug goes down about...",
          opts: ["12 km", "600 km", "Right to the centre"],
          a: 0,
          why: "About 12 km, in the far north of Russia. It took about 20 years. It didn't even get through the crust.",
          say: "Get a guess from everyone before revealing."
        },
        { title: "The Kola Superdeep Borehole", bleed: true, cardRight: true, kicker: "Russia, 1970 to 1989", text: "Scientists drilled for nearly 20 years. The hole is only as wide as a dinner plate. Then the rock got so hot it went soft, and they stopped.",
          art: S("0 0 1600 900", borehole(1600, 900, true)),
          do: { how: "shout", ask: "Why do you think it gets hotter the deeper you go?", a: "Heat is still coming out of the Earth's insides, left over from when it formed." },
          say: "Click through: Everest for scale, where they stopped, the temperature. 180 C is hotter than an oven." },
        { title: "Four layers, like a peach", stack: true, artWidth: 1250, art: S("0 0 1000 480", earth(300, 240, 210, true, true)),
          do: { how: "shout", ask: "Which layer is the peach stone?", a: "The core." },
          say: "Click through each layer. Skin is the crust, flesh is the mantle, stone is the core." }
      ],
      check: { q: "Which layer do we live on?", opts: ["The crust", "The mantle", "The outer core"], a: 0, why: "The crust. Compared to the whole Earth, it is thinner than a peach skin." }
    },
    {
      kind: "explore", title: "What's each layer like?", mins: 16,
      slides: [
        {
          type: "sort", title: "Crust, mantle or core?", q: "Where does each one belong?",
          bins: ["Crust", "Mantle", "Core"],
          cards: [
            { t: "Where we live", b: 0 }, { t: "Hot rock that flows very slowly", b: 1 }, { t: "Mostly iron", b: 2 },
            { t: "Thinner under the oceans", b: 0 }, { t: "Where magma for volcanoes comes from", b: 1 }, { t: "Liquid metal that makes Earth's magnetic field", b: 2 },
            { t: "The thickest layer of all", b: 1 }, { t: "Solid, even though it's as hot as the Sun's surface", b: 2 }
          ],
          why: "The mantle is the biggest layer: over 80 percent of the Earth.",
          say: "The magnetic field is why compasses work."
        },
        {
          type: "predict", title: "To scale",
          q: "If the Earth were the size of a football, the crust would be about as thick as...",
          opts: [
            { t: "A fingernail", art: S("-100 -100 200 120", '<path d="M-40 0q0 -70 40 -80q40 10 40 80z" fill="#f6d3b5" stroke="' + INK + '" stroke-width="5"/><path d="M-26 -50q26 -30 52 0" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/>') },
            { t: "A slice of bread", art: S("-100 -100 200 120", '<path d="M-60 10v-60q0 -40 60 -40t60 40v60z" fill="#e8b874" stroke="' + INK + '" stroke-width="5"/><path d="M-46 0v-48q0 -28 46 -28t46 28v48z" fill="#fff3d6"/>') },
            { t: "A brick", art: S("-100 -100 200 120", '<rect x="-70" y="-60" width="140" height="64" rx="6" fill="#c2412d" stroke="' + INK + '" stroke-width="5"/>') }
          ],
          a: 0,
          why: "About half a millimetre: a fingernail. Everything humans have ever built, dug or mined is in that thin skin.",
          say: "Let them argue for the bread first."
        },
        { title: "Volcanoes: a window inside", bleed: true, text: "Magma from the mantle pushes up through cracks in the crust. When it comes out, we call it <b>lava</b>.",
          art: S("0 0 1600 900", A.scene(1600, 900, { ground: 820, time: "dusk", sun: [1350, 160] }) + volcano(1050, 820, 3.2) + A.bird(1350, 300, 1.4)),
          do: { how: "shout", ask: "Underground it is magma. What is it called once it is out?", a: "Lava." },
          say: "Ask: magma or lava? (Underground, magma. Outside, lava.)" },
        {
          type: "predict", title: "How do we know?",
          q: "Nobody has been there. So how do scientists know what's inside the Earth?",
          opts: ["Earthquake waves travel through it, and change in each layer", "Drilling deep holes", "Lava tells us everything"],
          a: 0,
          why: "Holes only scratch the crust, and lava only comes from the top of the mantle. Earthquake waves go right through the planet."
        },
        { title: "Listening to earthquakes", text: "Sensors all over the world feel every big earthquake. Some waves can't pass through liquid, so they leave a shadow on the far side.", art: waves(), wideArt: true,
          do: { how: "think", ask: "If some waves can't get through the outer core, what does that tell us about it?", a: "It must be liquid." },
          say: "Click through: the quake, the waves, the shadow. This is how scientists worked out, about 100 years ago, that the outer core is liquid." },
        { type: "hot", take: "The centre of the Earth is liquid.", flip: "Half right. The outer core is liquid metal, but the inner core is solid, even though it is about as hot as the surface of the Sun. The pressure is so huge it can't melt." }
      ],
      check: { q: "Lava comes from...", opts: ["Magma from the mantle", "Melted rock from the core", "Rock melted by the Sun"], a: 0, why: "Magma from the mantle, pushing up through cracks in the crust." }
    },
    {
      kind: "explain", title: "Hot, heavy and moving.", mins: 10,
      slides: [
        { title: "The Earth is still busy", pts: ["The crust is cracked into huge pieces called <b>plates</b>", "The slow mantle underneath moves them a few centimetres a year", "That's about as fast as your fingernails grow", "Where plates meet: earthquakes, volcanoes, mountains"], build: true, ptsFrom: 1,
          art: S("0 0 480 420", '<rect width="480" height="420" fill="#1d3d47"/>' + earth(240, 210, 170, false, false) + '<path d="M110 120l50 40l-20 60l60 30l40 -50l70 10M150 320l60 -40l50 30" stroke="' + YELLOW + '" stroke-width="6" fill="none" stroke-linejoin="round" class="dash"/>'),
          do: { how: "hands", ask: "Look at a fingernail. Roughly how far does a plate move in a year?", a: "A few centimetres: about as fast as your nails grow." },
          say: "The yellow lines are the cracks between plates." },
        {
          type: "predict", title: "Iceland is splitting",
          q: "Iceland sits on the crack between two plates. Each year it gets wider by about...",
          opts: ["2 centimetres", "2 metres", "It doesn't, that's a myth"],
          a: 0,
          why: "About 2 cm a year. In Iceland you can snorkel in the gap between two plates, at a place called Silfra.",
          say: "Fingernail speed again."
        },
        {
          type: "predict", title: "Why so quiet here?",
          q: "Big earthquakes are very rare in the UK. Why?",
          opts: ["We are in the middle of a plate, far from the edges", "The sea around us soaks them up", "Our ground is too cold to move"],
          a: 0,
          why: "The UK is in the middle of the Eurasian plate. The action happens at the edges, like Japan, Iceland and California.",
          say: "The sea option is tempting. It doesn't work like that."
        },
        {
          type: "vote", title: "Scariest layer?", q: "Which layer would you least like to visit?",
          opts: ["Crust", "Mantle", "Outer core", "Inner core"],
          why: "Fun fact: the crust is the only one with sharks.",
          say: "Just for fun."
        }
      ],
      check: { q: "The pieces the crust is broken into are called...", opts: ["Plates", "Faults", "Continents"], a: 0, why: "Plates. Faults are the cracks, and continents ride on top of the plates." }
    }
  ],

  /* 2 Dec 2026: the HQ activity "What is it made of?", done together (its last chunk, "Every material starts with the Earth") */
  make: {
    title: "Dug out of the planet",
    intro: "Everything in this room started inside the Earth. Pick one thing you can see. What is it made of, and where in the ground did that come from?",
    fields: [
      { id: "thing", label: "The thing", ph: "My chair", opts: ["A window", "A chair", "A phone", "A mug", "A pencil", "A coin", "The wall"] },
      { id: "mat", label: "Made of", ph: "Metal", opts: ["Glass", "Metal", "Plastic", "Wood", "Clay (pottery)", "Brick or stone", "Graphite"] },
      { id: "from", label: "Came from", ph: "Ore dug out of rock", opts: ["Sand from the crust", "Ore dug out of rock", "Oil from deep underground", "Trees growing in soil", "Clay dug from the ground", "A quarry in the crust"] }
    ],
    say: "Go round, anyone can pass. Push for the chain: plastic comes from oil, oil comes from deep underground. Metal comes from ore in the crust. Nothing comes from the mantle: we cannot dig that deep."
  },
  realworld: {
    title: "The Earth under your feet",
    text: "Iceland heats homes with hot water from underground. Compasses point north because of the liquid core. Every metal you've ever touched came out of the crust.",
    art: S("0 0 560 420", A.scene(560, 420, { ground: 380, time: "dusk", sun: [460, 90] }) + volcano(280, 380, 1.2)),
    do: { how: "think", ask: "Which metal thing is closest to you right now?", a: "Whatever it is, it came out of the crust." },
    say: "Ask: which metal thing is closest to you right now?"
  },

  exit: [
    { q: "The layer we live on is the...", opts: ["Crust", "Mantle", "Core"], a: 0, why: "The crust." },
    { q: "The outer core is...", opts: ["Liquid metal", "Solid metal", "Hot rock that flows slowly"], a: 0, why: "Liquid iron and nickel. The solid one is the inner core; the slow rock is the mantle." },
    { q: "Scientists learn about the inside of the Earth from...", opts: ["Earthquake waves", "Drilling deep holes", "Lava from volcanoes"], a: 0, why: "Earthquake waves. Holes only scratch the crust, and lava comes from the top of the mantle." }
  ],

  driving: {
    angle: "If you could time travel 250 million years back, the continents were all joined in one giant landmass called Pangaea. Would you go and walk across it?",
    opts: ["Yes, big walk", "No, giant reptiles", "Pass"],
    say: "Fun one. You could have walked from Scotland to America."
  },

  surprise: { at: "sections.1.slides.2", kind: "bird", x: 1450, y: 160, say: "Birds fly over volcanoes all the time. They do not recommend it." }
};
})();

/* ---------- 1 Dec 2026: word bank, Deeper cards and a spicy exit vote (read by lessons/engine.js) ---------- */
(function(L){
if(!L || !window.LART) return;
var A = window.LART, S = A.svg, I = A.icon, INK = "#0a2f38";
function pic(inner){ return S("-110 -110 220 130", inner); }
function word(t, fill){ return S("-60 -100 120 110", '<circle cx="0" cy="-45" r="48" fill="' + (fill || "#ffc247") + '"/>' + A.T(0, -32, t, 40, { a: "middle", f: 1 })); }
L.words = [
  { w: "Crust", d: "the thin rocky outside we live on", art: word("C", "#5b8fd6") },
  { w: "Mantle", d: "hot rock that flows very slowly, the thickest layer", art: word("M", "#e2553a") },
  { w: "Core", d: "the metal middle: liquid outside, solid inside", art: word("C", "#ffc247") },
  { w: "Plates", d: "the giant pieces the crust is cracked into", icon: "map" }
];
L.sections[0].deeper = { q: "If the crust is thinner than a fingernail on a football, why can't we just dig through it?", a: "Heat and pressure. Rock gets about 25 C hotter for every kilometre down, so by 12 km it was soft and the hole kept closing up." };
L.sections[1].deeper = { q: "Some earthquake waves vanish when they reach the outer core. What does that tell scientists, and how?", a: "Those waves cannot travel through liquid. If the layer stops them, it must be liquid." };
L.sections[2].deeper = { q: "Plates move about as fast as fingernails grow. How could that build mountains as high as Everest?", a: "Time. A few centimetres a year over tens of millions of years is hundreds of kilometres. India pushing into Asia crumpled the crust up into the Himalayas." };
L.exit.push({ spicy: true, q: "Which layer is the thickest?", opts: ["The mantle", "The outer core", "The crust"], a: 0, why: "The mantle, about 2,900 km thick. It makes up over 80% of the Earth." });
})(window.B5LESSON);
