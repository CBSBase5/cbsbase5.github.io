/* ==========================================================
   Base 5 Lessons - Scientific and Environmental
   Earth and atmosphere, Together: What is it made of?
   The HQ activity, done as a group on the board (2 Dec 2026):
   objects and materials, properties and a test lab, the right
   material for the job, where materials come from, then a
   material hunt card made together. In the bank (the upgraded
   Earth and atmosphere lessons cover it on the timetable).
   45 minutes. Takes in steps 1 to 3. ASCII only.
   ========================================================== */
(function(){
var A = window.LART, S = A.svg, T = A.T, P = A.person, I = A.icon, INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", GREEN = "#1e9e5a", WOOD = "#b5793f", STEEL = "#9aa3a6", CREAM = "#fffdf8", GLASS = "#bfe6ef";

/* shelves of things made of different stuff */
function shelves(){
  var g = '<rect width="1300" height="600" fill="#dcf3e6"/>';
  [180, 380, 560].forEach(function(y){ g += '<rect x="80" y="' + y + '" width="1140" height="18" fill="' + WOOD + '" stroke="' + INK + '" stroke-width="3"/>'; });
  /* top shelf: key, mug, sock, glass */
  g += '<g transform="translate(200 180)"><circle cx="0" cy="-40" r="22" fill="none" stroke="' + STEEL + '" stroke-width="10"/><path d="M20 -40h60M60 -40v16M74 -40v12" stroke="' + STEEL + '" stroke-width="10"/></g>';
  g += '<g transform="translate(470 180)"><path d="M-40 -100h80v90q0 10 -10 10h-60q-10 0 -10 -10z" fill="' + PINK + '" stroke="' + INK + '" stroke-width="4"/><path d="M40 -80q30 0 30 25t-30 25" fill="none" stroke="' + INK + '" stroke-width="6"/></g>';
  g += '<g transform="translate(750 180)"><path d="M-30 -120v80q0 30 30 30h50q10 0 10 -14q0 -14 -24 -16h-26v-80z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="4"/></g>';
  g += '<g transform="translate(1020 180)"><path d="M-36 -130h72l-10 120h-52z" fill="' + GLASS + '" fill-opacity=".7" stroke="' + INK + '" stroke-width="4"/></g>';
  /* middle shelf: spoon, pencil, coin, bottle */
  g += '<g transform="translate(220 380)"><ellipse cx="-50" cy="-20" rx="30" ry="18" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="3"/><path d="M-20 -20h110" stroke="' + STEEL + '" stroke-width="10" stroke-linecap="round"/></g>';
  g += '<g transform="translate(500 380)"><path d="M-90 -20h160l20 -10l-20 -10h-160z" fill="' + YELLOW + '" stroke="' + INK + '" stroke-width="3"/></g>';
  g += '<g transform="translate(760 380)"><circle cx="0" cy="-36" r="34" fill="' + YELLOW + '" stroke="' + INK + '" stroke-width="3"/></g>';
  g += '<g transform="translate(1010 380)"><path d="M-24 -150h48v30l14 20v100h-76v-100l14 -20z" fill="' + GREEN + '" fill-opacity=".55" stroke="' + INK + '" stroke-width="4"/></g>';
  /* bottom shelf: book, wool, brick, can */
  g += '<g transform="translate(220 560)"><rect x="-70" y="-90" width="140" height="90" fill="' + TEAL + '" stroke="' + INK + '" stroke-width="4"/><path d="M-60 -70h120M-60 -50h120" stroke="' + CREAM + '" stroke-width="4"/></g>';
  g += '<g transform="translate(500 560)"><circle cx="0" cy="-50" r="50" fill="#f4c6d4" stroke="' + INK + '" stroke-width="4"/><path d="M-40 -70q40 30 80 0M-46 -40q46 30 92 0" stroke="' + INK + '" stroke-width="3" fill="none"/></g>';
  g += '<g transform="translate(770 560)"><rect x="-80" y="-70" width="160" height="70" fill="#c8693b" stroke="' + INK + '" stroke-width="4"/></g>';
  g += '<g transform="translate(1020 560)"><rect x="-40" y="-110" width="80" height="110" rx="8" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="4"/><path d="M-40 -90h80M-40 -20h80" stroke="' + INK + '" stroke-width="3"/></g>';
  return S("0 0 1300 600", g);
}
/* where materials come from: four chains */
function chains(build){
  var g = '<rect width="1300" height="520" fill="#dcf3e6"/>', c = [["Sand", "Glass"], ["Oil", "Plastic"], ["Trees", "Paper"], ["Rock (ore)", "Metal"]];
  c.forEach(function(x, i){
    var y = 70 + i * 115;
    g += A.card(260, y, 300, 70, x[0], 32, CREAM, -2) + '<g' + (build ? ' data-s="' + (i + 1) + '"' : "") + '><path d="M430 ' + y + 'H820" stroke="' + ORANGE + '" stroke-width="10" stroke-dasharray="20 14"/><path d="M800 ' + (y - 22) + 'L840 ' + y + 'L800 ' + (y + 22) + '" stroke="' + ORANGE + '" stroke-width="10" fill="none"/>' + A.card(1020, y, 300, 70, x[1], 32, YELLOW, 2) + '</g>';
  });
  return S("0 0 1300 520", g);
}
function opt(inner, vb){ return S(vb || "-110 -130 220 150", inner); }

window.B5LESSON = {
  id: "se-tog-1",
  title: "What is it made of?",
  mins: 45,
  cover: { line: "The HQ activity, done together. Every object is made of a material, every material has properties, and every one came out of the Earth.", art: shelves() },

  words: [
    { w: "Material", d: "the stuff a thing is made of" },
    { w: "Property", d: "what a material is like: bendy, waterproof, see through" },
    { w: "Raw material", d: "what it started as, from the Earth" }
  ],

  warm: {
    wordle: { word: "PLASTIC", hint: "Made from oil. Lasts hundreds of years.", say: "Seven letters." },
    wyr: {
      a: "A chocolate teapot", b: "A glass football",
      artA: opt('<path d="M-60 -10q0 -60 60 -60t60 60z" fill="#7a4a28" stroke="' + INK + '" stroke-width="4"/><path d="M60 -40q30 -10 40 -40" stroke="#7a4a28" stroke-width="10" fill="none"/>'),
      artB: opt('<circle cx="0" cy="-50" r="56" fill="' + GLASS + '" fill-opacity=".7" stroke="' + INK + '" stroke-width="4"/>'),
      twist: "Both are wrong material for the job. Chocolate melts at about 34 C; tea is about 80 C. Glass shatters at the first kick.",
      say: "Ask what each one would be good for instead."
    }
  },

  opener: [
    { take: "Plastic is a natural material.", flip: "Plastic is made by people, from oil. Oil is natural: it formed underground over millions of years. So plastic is made by people from something natural." }
  ],

  recap: {
    items: [
      { q: "The three layers of the Earth?", a: "Crust, mantle, core." },
      { q: "What is air mostly made of?", a: "Nitrogen (about 78%), then oxygen." },
      { q: "Weather or climate: which is today?", a: "Weather. Climate is the pattern over years." }
    ],
    say: "From Thursdays."
  },

  objective: {
    formal: "name materials, describe their properties, choose the right one for a job, and say where they come from.",
    mission: "Run a materials lab: what things are made of, what each material is good at, and where it came from.",
    success: ["Tell an object from its material", "Match a property to a test", "Say where a material comes from"],
    say: "This is the HQ activity, done together. Nobody has to have opened it."
  },

  sections: [
    {
      kind: "hook", title: "The thing, and what it is made of.", mins: 9,
      slides: [
        { title: "The shelves", art: shelves(), artWidth: 1150, stack: true,
          do: { how: "point", ask: "Point to everything made of metal. How many?", a: "The key, the spoon, the coin and the can: four. The coin is metal with a gold colour." } },
        {
          type: "predict", title: "Object or material?",
          q: "Which one is a material, not an object?",
          opts: ["Wool", "A sock", "A jumper"],
          a: 0,
          why: "Wool is the stuff. A sock and a jumper are things made from it.",
          say: "Quick one, then ask for two more materials."
        }
      ],
      check: { q: "A pencil is mostly made of...", opts: ["Wood (and graphite)", "Metal", "Glass"], a: 0, why: "Wood round the outside, graphite in the middle." }
    },
    {
      kind: "explore", title: "Properties and the test lab.", mins: 15,
      slides: [
        {
          type: "sort", title: "Waterproof or soaks it up?", q: "Drip water on each one. What happens?",
          bins: ["Waterproof", "Soaks it up"],
          cards: [{ t: "A rubber boot", b: 0 }, { t: "A plastic bag", b: 0 }, { t: "A glass bottle", b: 0 }, { t: "A towel", b: 1 }, { t: "A sponge", b: 1 }, { t: "A cardboard box", b: 1 }],
          why: "Cardboard is the tempting one: it seems strong, then goes soggy.",
          say: "If there is water and a cloth to hand, do one for real."
        },
        {
          type: "sort", title: "Conductor or insulator?", q: "Does electricity flow through it?",
          bins: ["Conductor (it flows)", "Insulator (it stops)"],
          cards: [{ t: "Copper wire", b: 0 }, { t: "A steel spoon", b: 0 }, { t: "Aluminium foil", b: 0 }, { t: "Plastic cable cover", b: 1 }, { t: "A wooden spoon", b: 1 }, { t: "Rubber gloves", b: 1 }],
          why: "Metals conduct. That is why cables are copper inside and plastic outside.",
          say: "Point at a plug or cable in the room."
        },
        {
          type: "predict", title: "The frying pan",
          q: "A frying pan has a metal base but a plastic or wooden handle. Why?",
          opts: ["Metal carries heat, so a metal handle would burn your hand", "Plastic is stronger than metal", "It is cheaper to make"],
          a: 0,
          why: "Metal conducts heat. Plastic and wood are insulators, so the handle stays cool enough to hold.",
          say: "Cheaper is tempting. It is not the reason."
        },
        { type: "hot", take: "The strongest material is always the best one to use.", flip: "Not if it is heavy, expensive or rusts. Bike frames use aluminium, not steel, because it is light. The best material is the right one for the job." }
      ],
      check: { q: "To test if something is see through, you...", opts: ["Hold it up to the light", "Drip water on it", "Try to bend it"], a: 0, why: "Light test." },
      deeper: { q: "Why are wellies made of rubber, not fabric?", a: "Rubber is waterproof and bendy, so your feet stay dry and you can still walk. Fabric soaks water up." }
    },
    {
      kind: "explain", title: "Every material starts with the Earth.", mins: 9,
      slides: [
        { title: "From the Earth", art: chains(true), artWidth: 1150, stack: true,
          do: { how: "shout", ask: "Before each click: what does it become?", a: "Sand to glass, oil to plastic, trees to paper, rock (ore) to metal." } },
        {
          type: "sort", title: "Natural or made by people?", q: "Sort them.",
          bins: ["Natural", "Made by people"],
          cards: [{ t: "Wool", b: 0 }, { t: "Wood", b: 0 }, { t: "Stone", b: 0 }, { t: "Plastic", b: 1 }, { t: "Glass", b: 1 }, { t: "Paper", b: 1 }],
          why: "Glass and paper are made by people from natural things: sand and trees.",
          say: "Glass is the surprise for most."
        },
        {
          type: "predict", title: "Running out",
          q: "Which one will run out one day?",
          opts: ["Oil for plastic", "Trees for wood", "Sheep's wool"],
          a: 0,
          why: "Oil took millions of years to form and we use it far faster. Trees and sheep grow back: they are renewable."
        }
      ],
      check: { q: "Plastic is made from...", opts: ["Oil", "Sand", "Trees"], a: 0, why: "Oil." }
    }
  ],

  make: {
    title: "Material hunt card",
    intro: "Everyone picks a place to hunt, a thing to find, and what it is made of.",
    fields: [
      { id: "where", label: "Where I will hunt", ph: "My kitchen", opts: ["My kitchen", "My bedroom", "Base 5", "The garden", "A shop"] },
      { id: "thing", label: "A thing I will find", ph: "A spoon", opts: ["A spoon", "A window", "A jumper", "A chair", "A phone", "A bottle"] },
      { id: "mat", label: "What it is made of", ph: "Metal", opts: ["Metal", "Glass", "Plastic", "Wood", "Fabric", "A mix"] }
    ],
    say: "Go round. 'A mix' is a great answer: most things are."
  },

  realworld: {
    title: "Ages named after materials",
    text: "The Stone Age, the Bronze Age and the Iron Age are named after the material people learned to use. Some people call now the Plastic Age, or the Silicon Age, after computer chips.",
    art: S("0 0 560 420", '<rect width="560" height="420" fill="#dcf3e6"/>' + I("sword", 180, 320, 2) + I("phone", 400, 320, 2)),
    do: { how: "think", ask: "What will people in 3026 call our age?", a: "Plastic, silicon, phone... any argued answer counts." }
  },

  exit: [
    { q: "Glass is made from...", opts: ["Sand", "Oil", "Wool"], a: 0, why: "Sand." },
    { q: "A pan handle is plastic because plastic is...", opts: ["An insulator", "A conductor", "See through"], a: 0, why: "It stops heat." },
    { q: "Which is renewable?", opts: ["Wood", "Oil", "Copper ore"], a: 0, why: "Trees grow back." }
  ],

  driving: {
    angle: "If we could time travel to the Stone Age with one material from today, should we take one? Which?",
    opts: ["Yes, take one", "No, leave them be", "It depends"],
    say: "Plastic? Glass? Steel? What would change?"
  },

  surprise: { at: "sections.1.slides.2", kind: "bird", x: 1460, y: 170, say: "Birds build nests from twigs, mud, moss and, these days, crisp packets. Mixed materials." }
};
})();
