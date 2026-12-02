/* ==========================================================
   Base 5 Lessons - Aesthetic and Creative
   Architecture and construction, Together: Draw like an architect.
   The HQ activity, done as a group on the board (2 Dec 2026):
   plan or elevation, the symbols every builder reads, labels and
   scale, then a title block for everyone's own drawing.
   45 minutes (Monday 1:15). Milestone step 2. ASCII only.
   ========================================================== */
(function(){
var A = window.LART, S = A.svg, T = A.T, P = A.person, INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", GREEN = "#1e9e5a", CREAM = "#fffdf8", BLUE = "#2b5f8a", PAPER = "#eaf2fb";

/* blueprint paper with a grid; u px per square */
function grid(w, h, u){
  var g = '<rect width="' + w + '" height="' + h + '" fill="' + PAPER + '"/>';
  for(var x = 0; x <= w; x += u) g += '<path d="M' + x + ' 0V' + h + '" stroke="' + BLUE + '" stroke-opacity=".16" stroke-width="2"/>';
  for(var y = 0; y <= h; y += u) g += '<path d="M0 ' + y + 'H' + w + '" stroke="' + BLUE + '" stroke-opacity=".16" stroke-width="2"/>';
  return g;
}
/* plan of a room 6 x 4 squares at (x0, y0), u per square. Door bottom left swinging in, two windows top, one left. spots: show A B C. */
function plan(x0, y0, u, o){
  o = o || {};
  var w = 6 * u, h = 4 * u, g = '', wall = 14;
  g += '<path d="M' + (x0 + u * 1.6) + ' ' + (y0 + h) + 'H' + (x0 + w) + 'V' + y0 + 'H' + x0 + 'V' + (y0 + h) + 'H' + (x0 + u * 0.6) + '" stroke="' + INK + '" stroke-width="' + wall + '" fill="none" stroke-linejoin="miter"/>';
  /* door: leaf and swing into the room */
  g += '<path d="M' + (x0 + u * 0.6) + ' ' + (y0 + h) + 'V' + (y0 + h - u) + '" stroke="' + INK + '" stroke-width="5"/><path d="M' + (x0 + u * 0.6) + ' ' + (y0 + h - u) + 'A' + u + ' ' + u + ' 0 0 1 ' + (x0 + u * 1.6) + ' ' + (y0 + h) + '" stroke="' + INK + '" stroke-width="3" stroke-dasharray="8 6" fill="none"/>';
  /* windows: thin lines across the wall */
  function win(x1, y1, x2, y2){ return '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" stroke="' + PAPER + '" stroke-width="' + (wall - 2) + '"/><path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" stroke="' + TEAL + '" stroke-width="3"/>'; }
  g += win(x0 + u * 1, y0, x0 + u * 2.2, y0) + win(x0 + u * 3.8, y0, x0 + u * 5, y0) + win(x0, y0 + u * 1.2, x0, y0 + u * 2.6);
  if(o.label){
    g += T(x0 + w / 2, y0 + h / 2 + 10, o.label, 34, { a: "middle", f: 1, c: BLUE });
    g += '<path d="M' + x0 + ' ' + (y0 + h + 40) + 'H' + (x0 + w) + '" stroke="' + PINK + '" stroke-width="4"/>' + T(x0 + w / 2, y0 + h + 76, "? m", 30, { a: "middle", b: 1, c: PINK });
  }
  if(o.spots){
    [[x0 + u * 1.2, y0 + h - u * 0.6, "A"], [x0 + w - u * 1.1, y0 + u * 1.2, "B"], [x0 + w / 2, y0 + h / 2, "C"]].forEach(function(s){
      g += '<circle cx="' + s[0] + '" cy="' + s[1] + '" r="30" fill="' + YELLOW + '" stroke="' + INK + '" stroke-width="4"/>' + T(s[0], s[1] + 11, s[2], 30, { a: "middle", f: 1 });
    });
  }
  return g;
}
/* the same little house, drawn as an elevation */
function elevation(x0, y0, u){
  var w = 6 * u, h = 3 * u, g = '';
  g += '<path d="M' + (x0 - 20) + ' ' + y0 + 'L' + (x0 + w / 2) + ' ' + (y0 - u * 1.6) + 'L' + (x0 + w + 20) + ' ' + y0 + 'Z" fill="' + PINK + '" fill-opacity=".35" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/>';
  g += '<rect x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + h + '" fill="none" stroke="' + INK + '" stroke-width="6"/>';
  g += '<rect x="' + (x0 + u * 0.6) + '" y="' + (y0 + h - u * 1.6) + '" width="' + u + '" height="' + (u * 1.6) + '" fill="' + ORANGE + '" fill-opacity=".5" stroke="' + INK + '" stroke-width="5"/>';
  g += '<rect x="' + (x0 + u * 2.6) + '" y="' + (y0 + u * 0.5) + '" width="' + (u * 1.2) + '" height="' + u + '" fill="#bfe6ef" stroke="' + INK + '" stroke-width="5"/><rect x="' + (x0 + u * 4.2) + '" y="' + (y0 + u * 0.5) + '" width="' + (u * 1.2) + '" height="' + u + '" fill="#bfe6ef" stroke="' + INK + '" stroke-width="5"/>';
  g += '<path d="M' + (x0 - 60) + ' ' + (y0 + h) + 'H' + (x0 + w + 60) + '" stroke="' + INK + '" stroke-width="5"/>';
  return g;
}
/* four symbols on cards */
function symbols(){
  var g = '<rect width="1300" height="380" fill="' + PAPER + '"/>', xs = [170, 490, 810, 1130];
  xs.forEach(function(x, i){
    g += '<rect x="' + (x - 140) + '" y="30" width="280" height="250" rx="22" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="4"/>';
    if(i === 0) g += '<path d="M' + (x - 100) + ' 160H' + (x + 100) + '" stroke="' + INK + '" stroke-width="18"/>';
    if(i === 1) g += '<path d="M' + (x - 100) + ' 200H' + (x - 50) + 'M' + (x + 50) + ' 200H' + (x + 100) + '" stroke="' + INK + '" stroke-width="14"/><path d="M' + (x - 50) + ' 200V100" stroke="' + INK + '" stroke-width="5"/><path d="M' + (x - 50) + ' 100A100 100 0 0 1 ' + (x + 50) + ' 200" stroke="' + INK + '" stroke-width="3" stroke-dasharray="8 6" fill="none"/>';
    if(i === 2) g += '<path d="M' + (x - 100) + ' 160H' + (x - 50) + 'M' + (x + 50) + ' 160H' + (x + 100) + '" stroke="' + INK + '" stroke-width="14"/><path d="M' + (x - 50) + ' 154H' + (x + 50) + 'M' + (x - 50) + ' 166H' + (x + 50) + '" stroke="' + TEAL + '" stroke-width="3"/>';
    if(i === 3){ for(var k = 0; k < 6; k++) g += '<path d="M' + (x - 70) + ' ' + (70 + k * 28) + 'H' + (x + 70) + '" stroke="' + INK + '" stroke-width="4"/>'; g += '<path d="M' + x + ' 230V80M' + (x - 14) + ' 96L' + x + ' 76L' + (x + 14) + ' 96" stroke="' + PINK + '" stroke-width="5" fill="none"/>'; }
    g += '<g data-s="' + (i + 1) + '">' + A.card(x, 330, 220, 56, ["Wall", "Door", "Window", "Stairs"][i], 30, YELLOW, i % 2 ? 3 : -3) + '</g>';
  });
  return S("0 0 1300 380", g);
}
function opt(inner, vb){ return S(vb || "-130 -130 260 170", inner); }

window.B5LESSON = {
  id: "ac-tog-2",
  title: "Draw like an architect",
  mins: 45,
  cover: { line: "The HQ activity, done together. Plans, elevations, the secret symbols, and a title block for a drawing of your own.", art: S("0 0 1000 640", grid(1000, 640, 50) + plan(120, 160, 70, {}) + A.card(760, 90, 280, 64, "PLAN", 36, YELLOW, 4) + A.jay(820, 560, 1.1, "happy")) },

  words: [
    { w: "Plan", d: "the view from straight above, roof off" },
    { w: "Elevation", d: "the view from straight in front" },
    { w: "Symbol", d: "a little drawing every builder can read" },
    { w: "Scale", d: "how big the drawing is for real" }
  ],

  warm: {
    wordle: { word: "BLUEPRINT", hint: "Old building plans were printed white on this colour.", say: "Nine letters. Big one." },
    wyr: {
      a: "Live in a house with no doors, only windows", b: "Live in a house with no windows, only doors",
      artA: opt('<rect x="-90" y="-110" width="180" height="140" fill="none" stroke="' + INK + '" stroke-width="6"/><rect x="-70" y="-90" width="50" height="40" fill="#bfe6ef" stroke="' + INK + '" stroke-width="4"/><rect x="20" y="-90" width="50" height="40" fill="#bfe6ef" stroke="' + INK + '" stroke-width="4"/><rect x="-25" y="-30" width="50" height="40" fill="#bfe6ef" stroke="' + INK + '" stroke-width="4"/>'),
      artB: opt('<rect x="-90" y="-110" width="180" height="140" fill="none" stroke="' + INK + '" stroke-width="6"/><rect x="-70" y="-60" width="36" height="90" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="4"/><rect x="-18" y="-60" width="36" height="90" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="4"/><rect x="34" y="-60" width="36" height="90" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="4"/>'),
      twist: "In the 1600s and 1700s, Britain taxed windows. Some people bricked theirs up to pay less. You can still see the blocked windows on old buildings.",
      say: "Ask: how would you even get into the no doors house?"
    }
  },

  opener: [
    { take: "A good architect drawing looks like a photo.", flip: "The opposite. Architect drawings are flat, straight on and full of symbols, with no perspective, so a builder can measure straight off the page. A photo would be useless on site." },
    { take: "Architects need to be brilliant at art.", flip: "Neat helps, but the big skills are measuring, thinking in 3D and knowing what people need from a space. Plenty of architects say they could not draw a cat." }
  ],

  recap: {
    items: [
      { q: "Plan or elevation: which looks from above?", a: "The plan." },
      { q: "Why do builders love triangles?", a: "They keep their shape." },
      { q: "Buildings of 3026: one idea from last time?", a: "Anything goes: green roofs, flood proof, made from new stuff..." }
    ],
    say: "From Mondays in November."
  },

  objective: {
    formal: "read and use a plan and an elevation, with symbols, labels and a scale.",
    mission: "Read a real plan like a builder, then everyone sets up a title block for a drawing of their own.",
    success: ["Tell a plan from an elevation", "Read the symbols", "Work out real sizes from the scale"],
    say: "This is the HQ activity, done together. Nobody has to have opened it."
  },

  sections: [
    {
      kind: "hook", title: "Two ways to draw a building flat.", mins: 10,
      slides: [
        { title: "Same house, two drawings", stack: true, artWidth: 1350,
          art: S("0 0 1400 520", grid(1400, 520, 50) + '<g>' + plan(90, 120, 80, {}) + '</g>' + elevation(830, 250, 80) + A.card(330, 60, 220, 56, "A", 34, YELLOW, -3) + A.card(1070, 60, 220, 56, "B", 34, YELLOW, 3) + A.bird(700, 80, 1)),
          do: { how: "point", ask: "Which one is the view a bird would get, flying over with the roof lifted off?", a: "A is the plan: from above. B is the elevation: from the front." } },
        {
          type: "sort", title: "Which drawing would show it?", q: "Plan or elevation?",
          bins: ["Plan (from above)", "Elevation (from the front)"],
          cards: [
            { t: "Where the rooms are", b: 0 }, { t: "Which way a door swings", b: 0 }, { t: "Where the bed fits", b: 0 },
            { t: "The shape of the roof", b: 1 }, { t: "How tall the building is", b: 1 }, { t: "How high up the windows are", b: 1 }
          ],
          why: "Layouts and swings from above; heights and roofs from the front.",
          say: "Windows are the tricky one: a plan shows where they are in the wall, an elevation shows how high."
        },
        {
          type: "predict", title: "The slice",
          q: "Architects draw a plan as if the building is sliced through at about 1 metre high. Why there?",
          opts: ["So the doors and windows show up in the walls", "To save paper", "So the roof shows", "Because rulers are 1 metre long"],
          a: 0,
          why: "A slice at about 1 metre cuts through the doors and windows, so the plan shows where they are. Lower and you would miss the windows.",
          say: "Rulers is the silly answer, but somebody will defend it."
        }
      ],
      check: { q: "An elevation shows a building from...", opts: ["The front or a side", "Above", "Underneath"], a: 0, why: "Straight on, from the front or a side." }
    },
    {
      kind: "explore", title: "Symbols every builder can read.", mins: 15,
      slides: [
        { title: "The secret code", art: symbols(), stack: true, artWidth: 1300,
          do: { how: "shout", ask: "Before each click: shout what the symbol means.", a: "Thick line: wall. Gap and curve: door. Thin lines across: window. Steps with an arrow: stairs." },
          say: "Four clicks, one per symbol." },
        { title: "Read the plan", art: S("0 0 1000 600", grid(1000, 600, 50) + plan(140, 120, 110, {})), artWidth: 900,
          do: { how: "point", ask: "Point to the door. How many windows? Which way does the door swing?", a: "Door bottom left. Three windows: two in the top wall, one on the left. It swings into the room." } },
        { title: "Where would the bed go?", art: S("0 0 1000 600", grid(1000, 600, 50) + plan(140, 120, 110, { spots: true })), artWidth: 900,
          do: { how: "think", ask: "Have a quiet think: spot A, B or C for the bed? Keep it to yourself for now.", a: "Vote on the next slide." } },
        {
          type: "predict", title: "The bed",
          q: "Where is the best spot for the bed?",
          opts: ["Spot A", "Spot B", "Spot C"],
          a: 1, fixed: true,
          why: "B is against a wall, clear of the door swing. A blocks the door: the curve shows the space the door needs. C is the middle of the room, which works in hotels and nowhere else.",
          say: "Hands up if anyone changed their mind when they saw the door curve."
        },
        { type: "hot", take: "Every room should have the bed in the middle.", flip: "It does look grand, but you lose wall space, walk round it all day and the plug is never where you need it. Most bedroom plans put one side of the bed against a wall for a reason." }
      ],
      check: { q: "The dashed curve by a door shows...", opts: ["The space the door needs to swing", "A rug", "Where the light switch is"], a: 0, why: "Where the door swings." },
      deeper: { q: "Why do fire escape maps in buildings use plans, not photos?", a: "A plan shows every door, corridor and stair from above at once, with clear symbols. A photo only shows one view, and smoke would make it useless anyway." }
    },
    {
      kind: "explain", title: "Labels and scale.", mins: 9,
      slides: [
        { title: "How big for real?", art: S("0 0 1000 640", grid(1000, 640, 100) + plan(100, 100, 100, { label: "PLAN OF MY ROOM" }) + A.card(820, 590, 300, 56, "1 square = 1 m", 28, CREAM, 2)), artWidth: 900,
          do: { how: "shout", ask: "The long wall is 6 squares. 1 square = 1 metre. How long for real? And the short wall?", a: "6 metres long, 4 metres wide." } },
        {
          type: "predict", title: "A different scale",
          q: "Same room, new scale: 1 square = 50 cm. The long wall is still 6 squares. How long for real?",
          opts: ["3 m", "6 m", "300 m", "12 m"],
          a: 0,
          why: "6 x 50 = 300 cm, which is 3 m. 300 m is forgetting to turn centimetres into metres; 12 m is doubling instead of halving.",
          say: "300 is the tempting one: right sum, wrong unit."
        },
        {
          type: "predict", title: "What is missing?",
          q: "A drawing has walls, a door and windows. Nobody can tell how big it is. What is missing?",
          opts: ["A scale", "A title", "More windows", "Colour"],
          a: 0,
          why: "Without a scale, a drawing could be a dolls house or a cathedral."
        }
      ],
      check: { q: "A finished plan has...", opts: ["A title, labels and a scale", "Colour and shading", "A photo stuck on"], a: 0, why: "Title, labels, scale." }
    }
  ],

  make: {
    title: "Title block",
    intro: "Every architect drawing has a title block in the corner. Everyone sets up theirs: what you would draw, its scale, and its best feature.",
    fields: [
      { id: "title", label: "Drawing title", ph: "Plan of my dream bedroom", opts: ["Plan of my dream bedroom", "Plan of Base 5", "Plan of a den", "Elevation of my house", "Plan of a games room", "Plan of a treehouse"] },
      { id: "scale", label: "Scale", ph: "1 square = 50 cm", opts: ["1 square = 1 m", "1 square = 50 cm", "1:50", "1:100"] },
      { id: "feature", label: "Best feature", ph: "A big window over the desk", opts: ["A big window", "A secret door", "A gaming corner", "A slide instead of stairs", "Room for a dog bed"] }
    ],
    say: "Go round. Passing is fine. If anyone draws it later, a photo for Jay counts as evidence."
  },

  realworld: {
    title: "Who draws like this?",
    text: "Architects, builders, kitchen fitters and electricians all read plans. Every house advert has a floor plan, and the fire escape map on the back of a door is a plan too.",
    art: S("0 0 560 420", grid(560, 420, 35) + plan(80, 90, 60, {}) + P(470, 400, 1, { pose: "point", top: ORANGE, hat: "helmet", flip: true })),
    do: { how: "think", ask: "Where is the nearest plan to this room right now?", a: "Probably a fire escape map on a wall or door." }
  },

  exit: [
    { q: "The view from above is the...", opts: ["Plan", "Elevation", "Section"], a: 0, why: "The plan." },
    { q: "A gap in a wall with a curve is a...", opts: ["Door", "Window", "Stairs"], a: 0, why: "A door, and the curve shows its swing." },
    { q: "1 square = 1 m. A wall is 5 squares. Real length?", opts: ["5 m", "50 cm", "1 m"], a: 0, why: "5 m." }
  ],

  driving: {
    angle: "Archaeologists draw plans of buildings that fell down thousands of years ago, from the stones left in the ground. If we could time travel, should they go back and check their plans?",
    opts: ["Yes, go and check", "No, the mystery is the fun", "It depends"],
    say: "Would knowing for sure spoil anything?"
  },

  surprise: { at: "sections.1.slides.1", kind: "bird", x: 1450, y: 160, say: "Birds have seen every building from above. Birds are basically born architects. Unhand me, goblin." }
};
})();
