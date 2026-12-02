/* ==========================================================
   Base 5 Lessons - Preparation for Adulthood
   Transport and travel, Together: Read the signs.
   The HQ activity, done as a group on the board (2 Dec 2026):
   sign shapes and symbols, a map and its key, reading a bus
   timetable, then a journey card made together.
   30 minutes (Cultural Calendar slot, Fri 18 Dec). Step 2. ASCII only.
   ========================================================== */
(function(){
var A = window.LART, S = A.svg, T = A.T, P = A.person, I = A.icon, INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", GREEN = "#1e9e5a", NAVY = "#3f6f8f", CREAM = "#fffdf8", RED = "#c8323c", BLUE = "#1f5fae", BROWN = "#7a4a28";

/* the five sign families */
function sign(kind, x, y, s){
  var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">';
  if(kind === "warn") g += '<path d="M0 -80L80 60H-80Z" fill="' + CREAM + '" stroke="' + RED + '" stroke-width="16" stroke-linejoin="round"/><path d="M0 -24v40" stroke="' + INK + '" stroke-width="12" stroke-linecap="round"/><circle cx="0" cy="36" r="7" fill="' + INK + '"/>';
  if(kind === "ban") g += '<circle r="72" fill="' + CREAM + '" stroke="' + RED + '" stroke-width="16"/>' + T(0, 18, "20", 56, { a: "middle", f: 1 });
  if(kind === "order") g += '<circle r="72" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="4"/><path d="M-30 30V-10H24M10 -30L30 -10L10 10" stroke="' + CREAM + '" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  if(kind === "info") g += '<rect x="-72" y="-72" width="144" height="144" rx="12" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="4"/>' + T(0, 34, "P", 100, { a: "middle", f: 1, c: CREAM });
  if(kind === "visit") g += '<rect x="-90" y="-60" width="180" height="120" rx="12" fill="' + BROWN + '" stroke="' + INK + '" stroke-width="4"/><path d="M0 -40l11 22l24 3l-18 17l5 24l-22 -12l-22 12l5 -24l-18 -17l24 -3z" fill="' + CREAM + '"/>';
  if(kind === "i") g += '<rect x="-72" y="-72" width="144" height="144" rx="16" fill="' + GREEN + '" stroke="' + INK + '" stroke-width="4"/>' + T(0, 38, "i", 110, { a: "middle", f: 1, c: CREAM });
  return g + '</g>';
}
function families(build){
  var g = '<rect width="1400" height="470" fill="#e1edf5"/>', k = [["warn", "Triangle: warns"], ["ban", "Red circle: limits or bans"], ["order", "Blue circle: an order"], ["info", "Rectangle: informs"], ["visit", "Brown: places to visit"]];
  k.forEach(function(x, i){
    var cx = 150 + i * 275;
    g += sign(x[0], cx, 180, 1.1) + '<g' + (build ? ' data-s="' + (i + 1) + '"' : "") + '>' + A.card(cx, 360, 250, 70, x[1].split(":")[0], 28, YELLOW, i % 2 ? 3 : -3) + T(cx, 440, x[1].split(": ")[1], 24, { a: "middle", b: 1 }) + '</g>';
  });
  return S("0 0 1400 470", g);
}
/* a town map with a key */
function townMap(){
  var g = '<rect width="1300" height="640" fill="#f3ecd6"/>';
  g += '<path d="M60 300H900" stroke="#c9c1b3" stroke-width="56"/><path d="M500 40V600" stroke="#c9c1b3" stroke-width="56"/>';
  g += T(180, 290, "High Street", 26, { b: 1 }) + T(520, 560, "Park Road", 26, { b: 1 });
  g += '<path class="dash" d="M60 300H880" stroke="' + RED + '" stroke-width="7" fill="none"/>';
  function stop(x, y){ return '<circle cx="' + x + '" cy="' + y + '" r="22" fill="' + PINK + '" stroke="' + INK + '" stroke-width="4"/>' + T(x, y + 9, "B", 24, { a: "middle", f: 1, c: CREAM }); }
  g += stop(240, 250) + stop(700, 250) + stop(560, 480);
  g += sign("i", 560, 240, 0.32) + sign("visit", 860, 230, 0.4) + sign("info", 820, 380, 0.3);
  g += '<rect x="420" y="70" width="160" height="90" rx="8" fill="' + NAVY + '" stroke="' + INK + '" stroke-width="3"/>' + T(500, 128, "STATION", 24, { a: "middle", f: 1, c: CREAM });
  /* key */
  g += '<rect x="960" y="40" width="310" height="560" rx="18" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="4"/>' + T(1115, 90, "KEY", 34, { a: "middle", f: 1 });
  var rows = [["B", "Bus stop"], ["i", "Information"], ["P", "Parking"], ["*", "Museum"], ["--", "Bus 7 route"]];
  rows.forEach(function(r, i){
    var y = 150 + i * 90;
    if(r[0] === "B") g += stop(1010, y);
    else if(r[0] === "i") g += sign("i", 1010, y, 0.3);
    else if(r[0] === "P") g += sign("info", 1010, y, 0.3);
    else if(r[0] === "*") g += sign("visit", 1010, y, 0.32);
    else g += '<path d="M985 ' + y + 'h50" stroke="' + RED + '" stroke-width="7" stroke-dasharray="12 8"/>';
    g += T(1060, y + 9, r[1], 26, { b: 1 });
  });
  return S("0 0 1300 640", g);
}
/* a bus timetable: stops down the side, a column per bus */
function timetable(hl){
  var stops = ["Bus Station", "High Street", "Library", "Park Road", "Museum"], times = [["9:00", "9:08", "9:15", "9:22", "9:30"], ["9:30", "9:38", "9:45", "9:52", "10:00"], ["10:00", "10:08", "10:15", "10:20", "10:30"]];
  var g = '<rect width="1200" height="520" rx="20" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="4"/><rect width="1200" height="84" rx="20" fill="' + NAVY + '"/>' + T(40, 56, "BUS 7", 38, { f: 1, c: CREAM }) + T(1160, 56, "Mondays to Fridays", 26, { a: "end", c: CREAM, b: 1 });
  if(hl){ g += '<rect x="20" y="' + (100 + hl[0] * 80) + '" width="1160" height="70" rx="10" fill="' + YELLOW + '" opacity=".55"/><rect x="' + (470 + hl[1] * 240) + '" y="96" width="200" height="410" rx="16" fill="none" stroke="' + PINK + '" stroke-width="6"/>'; }
  stops.forEach(function(s, r){
    g += T(50, 148 + r * 80, s, 32, { b: 1 }) + (r ? '<path d="M30 ' + (100 + r * 80) + 'H1170" stroke="' + INK + '" stroke-opacity=".15" stroke-width="2"/>' : "");
    times.forEach(function(c, k){ g += T(570 + k * 240, 148 + r * 80, c[r], 34, { a: "middle", f: 1 }); });
  });
  return S("0 0 1200 520", g);
}
function opt(inner, vb){ return S(vb || "-110 -110 220 220", inner); }

window.B5LESSON = {
  id: "pfa-tog-2",
  title: "Read the signs",
  mins: 30,
  cover: { line: "The HQ activity, done together. Shapes that warn, maps that need a key, and the timetable trick that works every time.", art: S("0 0 1000 600", '<rect width="1000" height="600" fill="#e1edf5"/>' + sign("warn", 200, 230, 1.2) + sign("order", 500, 230, 1.2) + sign("visit", 800, 230, 1.2) + P(500, 560, 1.4, { pose: "think", top: TEAL, hat: "cap", hatCol: ORANGE })) },

  words: [
    { w: "Symbol", d: "a tiny picture that means something" },
    { w: "Key", d: "the box that says what each map symbol means" },
    { w: "Timetable", d: "stops down the side, one column per bus" }
  ],

  warm: {
    wordle: { word: "DETOUR", hint: "The sign that means your bus is going the long way round.", say: "Six letters." },
    wyr: {
      a: "Every sign in Britain is in a language you do not know", b: "There are no signs at all",
      artA: opt('<rect x="-90" y="-60" width="180" height="100" rx="10" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="4"/>' + T(0, 4, "QZXV", 40, { a: "middle", f: 1, c: CREAM })),
      artB: opt('<path d="M0 60V-60" stroke="' + INK + '" stroke-width="10"/><rect x="-80" y="-90" width="160" height="70" rx="10" fill="none" stroke="' + INK + '" stroke-width="5" stroke-dasharray="12 10"/>'),
      twist: "The first one is easier than it sounds: shapes and symbols mean the same in most of Europe. A red triangle warns you in France too.",
      say: "Ask: which would get you more lost?"
    }
  },

  opener: [
    { take: "You have to be good at reading to read signs.", flip: "Signs are designed for people who cannot read the words: visitors, young children, drivers going past at 60 mph. The shape and colour tell you half the story before you read a thing." }
  ],

  objective: {
    formal: "read signs, symbols, map keys and a bus timetable to plan a journey.",
    mission: "Crack the secret code of signs, find your way round a town map, and plan a bus trip to the museum.",
    success: ["Say what a sign's shape means", "Use a key to read a map", "Read a time off a timetable"],
    say: "This is the HQ activity, done together. Nobody has to have opened it."
  },

  sections: [
    {
      kind: "hook", title: "Shapes that talk.", mins: 8,
      slides: [
        { title: "Five families of sign", art: families(true), stack: true, artWidth: 1350,
          do: { how: "shout", ask: "Before each click: what is this shape telling you?", a: "Triangles warn. Red circles limit or ban. Blue circles give an order. Rectangles inform. Brown signs point to places to visit." } },
        {
          type: "predict", title: "Red triangle",
          q: "You see a red triangle with a picture of children. It is...",
          opts: ["Warning you: there might be children crossing", "An order: you must have children with you", "Telling you where the school is for visitors"],
          a: 0,
          why: "Triangles warn. Slow down, children about. Brown would be for visitors, and an order would be a circle.",
          say: "The 'must have children with you' option gets a laugh. Good."
        }
      ]
    },
    {
      kind: "explore", title: "Maps need a key.", mins: 8,
      slides: [
        { title: "Around town", art: townMap(), stack: true, artWidth: 1250,
          do: { how: "point", ask: "Use the key: point to the museum, the information point and every bus stop.", a: "The museum is the brown star at the end of High Street. The green i is at the corner. Three bus stops: two on High Street, one on Park Road." } },
        {
          type: "predict", title: "Which bus?",
          q: "You want the museum. Which bus route goes along High Street?",
          opts: ["Bus 7, the red dashed line", "There is no bus", "The train"],
          a: 0,
          why: "The key says the red dashed line is the Bus 7 route, and it runs right along High Street to the museum."
        }
      ]
    },
    {
      kind: "explain", title: "The timetable trick.", mins: 7,
      slides: [
        { title: "Find the bus, find the stop, read across", art: timetable([2, 1]), stack: true, artWidth: 1150,
          text: "When does the 9:30 bus get to the Library? Find the 9:30 column, find the Library row, read where they meet.",
          do: { how: "shout", ask: "Where do the pink column and the yellow row meet?", a: "9:45." } },
        {
          type: "predict", title: "Your turn",
          q: "You need to be at the museum by 10:00. Which bus from the Bus Station?",
          opts: ["The 9:30", "The 9:00", "The 10:00"],
          a: 0,
          why: "The 9:30 gets to the museum at exactly 10:00. The 9:00 works too, but you would wait half an hour. The 10:00 is too late.",
          say: "The 9:00 is the cautious answer. Both work, ask which they would rather."
        },
        {
          type: "predict", title: "How long?",
          q: "How long does the 9:00 bus take from the Bus Station to the museum?",
          opts: ["30 minutes", "9 minutes", "1 hour"],
          a: 0,
          why: "9:00 to 9:30 is 30 minutes. Count on from the first time to the last."
        }
      ]
    }
  ],

  make: {
    title: "Journey card",
    intro: "Everyone plans a bus trip on Bus 7. Where to, which bus, and a sign to look out for.",
    fields: [
      { id: "to", label: "To", ph: "The museum", opts: ["The museum", "The library", "Park Road", "High Street", "The station"] },
      { id: "bus", label: "Which bus", ph: "The 9:30", opts: ["The 9:00", "The 9:30", "The 10:00"] },
      { id: "look", label: "A sign to look out for", ph: "The brown star", opts: ["The brown star", "The green i", "The bus stop B", "The P for parking", "A red triangle"] }
    ],
    say: "Go round, passing is fine. Ask what time they would get there."
  },

  realworld: {
    title: "Someone designs every sign you see",
    text: "Sign and map designers choose symbols so anyone can find their way, even someone who cannot read the language. Britain's road signs were designed in the 1960s and are still copied all over the world.",
    art: S("0 0 560 420", '<rect width="560" height="420" fill="#e1edf5"/>' + sign("warn", 160, 200, 1) + sign("i", 400, 200, 1)),
    do: { how: "think", ask: "Which sign do you walk past every day?", a: "Anything counts." }
  },

  exit: [
    { q: "A triangle sign...", opts: ["Warns you", "Gives an order", "Points to a museum"], a: 0, why: "Triangles warn." },
    { q: "On a timetable, each column is...", opts: ["One bus", "One stop", "One day"], a: 0, why: "One bus, all its stops." }
  ],

  driving: {
    angle: "A time traveller landing in 1850 would find no bus stops and no i signs. If we could time travel, would you manage without the signs?",
    opts: ["Easy, I'd ask", "I'd be lost", "It depends"],
    say: "What would you look for instead?"
  },

  surprise: { at: "sections.1.slides.0", kind: "bird", x: 1460, y: 170, say: "Pigeons find their way home with no signs at all. They use the Earth's magnetic field. Outrageous." }
};
})();
