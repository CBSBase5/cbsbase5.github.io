/* ==========================================================
   Base 5 Lessons - Aesthetic and Creative
   Architecture and construction, Together: What makes it stand?
   The HQ activity, done as a group on the board (2 Dec 2026):
   triangles, a wide base, joints and materials, loads, then the
   build challenge card made together. 45 minutes (Monday 1:15).
   Milestone step 1. ASCII only.
   ========================================================== */
(function(){
var A = window.LART, S = A.svg, T = A.T, P = A.person, INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", GREEN = "#1e9e5a", STEEL = "#6c7a80", WOOD = "#b5793f", CREAM = "#fffdf8", SKY = "#e8f7ff";

function beam(x1, y1, x2, y2, c, w){ return '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" stroke="' + (c || WOOD) + '" stroke-width="' + (w || 14) + '" stroke-linecap="round"/>'; }
function pin(x, y, c){ return '<circle cx="' + x + '" cy="' + y + '" r="11" fill="' + (c || YELLOW) + '" stroke="' + INK + '" stroke-width="3.5"/>'; }
function arrow(x1, y1, x2, y2, c){
  var a = Math.atan2(y2 - y1, x2 - x1), h = 22;
  return '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" stroke="' + (c || PINK) + '" stroke-width="9" stroke-linecap="round"/>' +
    '<path d="M' + (x2 - h * Math.cos(a - 0.5)) + ' ' + (y2 - h * Math.sin(a - 0.5)) + 'L' + x2 + ' ' + y2 + 'L' + (x2 - h * Math.cos(a + 0.5)) + ' ' + (y2 - h * Math.sin(a + 0.5)) + '" stroke="' + (c || PINK) + '" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
}
/* a building site: sky, ground, a crane made of triangles */
function site(w, h){
  var g = A.scene(w, h, { ground: h - 90, time: "day", sun: [w * 0.88, 110] });
  var cx = w * 0.12, top = 120;
  g += '<g opacity=".9">' + beam(cx, h - 90, cx, top, YELLOW, 16) + beam(cx + 60, h - 90, cx + 60, top, YELLOW, 16);
  for(var y = h - 90; y > top + 40; y -= 80) g += beam(cx, y, cx + 60, y - 80, YELLOW, 8) + beam(cx, y - 80, cx + 60, y - 80, YELLOW, 8);
  g += beam(cx - 80, top, cx + 520, top, YELLOW, 16) + beam(cx + 30, top - 60, cx + 520, top, YELLOW, 6) + beam(cx + 30, top - 60, cx - 80, top, YELLOW, 6) +
    '<path d="M' + (cx + 420) + ' ' + top + 'v140" stroke="' + INK + '" stroke-width="4"/><rect x="' + (cx + 395) + '" y="' + (top + 140) + '" width="50" height="40" rx="4" fill="' + STEEL + '" stroke="' + INK + '" stroke-width="3"/></g>';
  return g;
}
/* the push test: a square that leans over, and a triangle that stays put */
function pushTest(w, h, braced){
  var gy = h - 110, g = '<rect width="' + w + '" height="' + h + '" fill="' + SKY + '"/><path d="M0 ' + gy + 'H' + w + '" stroke="' + INK + '" stroke-width="5"/><rect y="' + gy + '" width="' + w + '" height="' + (h - gy) + '" fill="#d7cbb4"/>';
  var sx = w * 0.16, s = 240;
  g += '<g class="' + (braced ? "" : "lean") + '">' + beam(sx, gy, sx + s, gy) + beam(sx, gy, sx, gy - s) + beam(sx + s, gy, sx + s, gy - s) + beam(sx, gy - s, sx + s, gy - s) +
    (braced ? beam(sx, gy, sx + s, gy - s, GREEN) : "") + pin(sx, gy) + pin(sx + s, gy) + pin(sx, gy - s) + pin(sx + s, gy - s) + '</g>';
  var tx = w * 0.6;
  g += beam(tx, gy, tx + s + 40, gy) + beam(tx, gy, tx + (s + 40) / 2, gy - s) + beam(tx + s + 40, gy, tx + (s + 40) / 2, gy - s) + pin(tx, gy) + pin(tx + s + 40, gy) + pin(tx + (s + 40) / 2, gy - s);
  g += arrow(sx - 140, gy - s, sx - 24, gy - s) + arrow(tx - 140, gy - s, tx + (s + 40) / 2 - 40, gy - s);
  g += A.card(sx + s / 2, gy + 58, 300, 62, braced ? "Square + diagonal" : "Square", 30, CREAM, -2) + A.card(tx + (s + 40) / 2, gy + 58, 260, 62, "Triangle", 30, CREAM, 2);
  return g;
}
/* a bridge frame of triangles: n along the bottom */
function truss(n, w, h){
  var x0 = 120, span = w - 240, sw = span / n, yb = h * 0.62, yt = h * 0.3, g = '<rect width="' + w + '" height="' + h + '" fill="' + SKY + '"/>' +
    '<path d="M0 ' + (h * 0.78) + 'q' + (w / 4) + ' -30 ' + (w / 2) + ' 0t' + (w / 2) + ' 0V' + h + 'H0z" fill="#7fc8e0"/>' +
    '<rect x="40" y="' + yb + '" width="90" height="' + (h - yb) + '" fill="' + STEEL + '"/><rect x="' + (w - 130) + '" y="' + yb + '" width="90" height="' + (h - yb) + '" fill="' + STEEL + '"/>';
  for(var k = 0; k < n; k++) g += beam(x0 + k * sw, yb, x0 + (k + 1) * sw, yb, WOOD, 12);
  for(var k2 = 0; k2 < n - 1; k2++) g += beam(x0 + (k2 + 0.5) * sw, yt, x0 + (k2 + 1.5) * sw, yt, WOOD, 12);
  for(var j = 0; j < n; j++) g += beam(x0 + j * sw, yb, x0 + (j + 0.5) * sw, yt, ORANGE, 10) + beam(x0 + (j + 0.5) * sw, yt, x0 + (j + 1) * sw, yb, ORANGE, 10);
  for(var p = 0; p <= n; p++) g += pin(x0 + p * sw, yb);
  for(var q = 0; q < n; q++) g += pin(x0 + (q + 0.5) * sw, yt);
  g += A.bird(w * 0.82, h * 0.14, 1.1);
  return g;
}
/* three towers with their balance point; lean:true tips the middle one */
function towers(w, h){
  var gy = h - 70, g = '<rect width="' + w + '" height="' + h + '" fill="#f4f1ea"/><path d="M0 ' + gy + 'H' + w + '" stroke="' + INK + '" stroke-width="5"/>';
  var tw = [[w * 0.2, 60, 360, PINK], [w * 0.5, 130, 260, TEAL], [w * 0.8, 240, 150, GREEN]];
  tw.forEach(function(t, i){
    var x = t[0], bw = t[1], th = t[2];
    g += '<g class="' + (i === 0 ? "wobble" : "") + '"><path d="M' + (x - bw / 2) + ' ' + gy + 'L' + (x - bw / 4) + ' ' + (gy - th) + 'H' + (x + bw / 4) + 'L' + (x + bw / 2) + ' ' + gy + 'Z" fill="' + t[3] + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="' + x + '" cy="' + (gy - th * 0.4) + '" r="10" fill="' + YELLOW + '" stroke="' + INK + '" stroke-width="3"/></g>' +
      T(x, gy + 52, "ABC".charAt(i), 40, { a: "middle", f: 1 });
  });
  return g;
}
/* three joints: just touching, wrapped, wrapped with a triangle plate */
function joints(w, h){
  var g = '<rect width="' + w + '" height="' + h + '" fill="#f4f1ea"/>', cx = [w * 0.18, w * 0.5, w * 0.82];
  cx.forEach(function(x, i){
    var y = h * 0.62;
    g += '<rect x="' + (x - 130) + '" y="' + (h * 0.14) + '" width="260" height="' + (h * 0.66) + '" rx="22" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="3"/>';
    if(i === 0) g += beam(x - 90, y, x + 4, y) + beam(x + 10, y, x + 10, y - 200);
    else g += beam(x - 90, y, x + 30, y) + beam(x + 10, y + 16, x + 10, y - 200);
    if(i > 0) g += '<rect x="' + (x - 14) + '" y="' + (y - 26) + '" width="48" height="52" rx="6" fill="' + PINK + '" opacity=".85" stroke="' + INK + '" stroke-width="3"/><path d="M' + (x - 14) + ' ' + (y - 12) + 'h48M' + (x - 14) + ' ' + (y + 4) + 'h48" stroke="' + INK + '" stroke-width="2"/>';
    if(i === 2) g += '<path d="M' + (x - 70) + ' ' + (y - 6) + 'L' + (x + 4) + ' ' + (y - 6) + 'L' + (x + 4) + ' ' + (y - 80) + 'Z" fill="' + YELLOW + '" stroke="' + INK + '" stroke-width="3" opacity=".95"/>';
    g += T(x, h * 0.9, "ABC".charAt(i), 40, { a: "middle", f: 1 });
  });
  return g;
}
/* a tower holding a load: squash arrows in the legs, a rope being stretched */
function loads(w, h){
  var gy = h - 80, x = w * 0.38, g = '<rect width="' + w + '" height="' + h + '" fill="' + SKY + '"/><path d="M0 ' + gy + 'H' + w + '" stroke="' + INK + '" stroke-width="5"/><rect y="' + gy + '" width="' + w + '" height="80" fill="#d7cbb4"/>';
  g += beam(x - 120, gy, x - 60, gy - 380) + beam(x + 120, gy, x + 60, gy - 380) + beam(x - 100, gy - 120, x + 100, gy - 120) + beam(x - 100, gy - 120, x + 80, gy - 260, ORANGE, 9) + beam(x - 80, gy - 260, x + 80, gy - 260);
  g += '<g class="float"><rect x="' + (x - 110) + '" y="' + (gy - 470) + '" width="220" height="90" rx="14" fill="' + TEAL + '" stroke="' + INK + '" stroke-width="4"/>' + T(x, gy - 412, "LOAD", 34, { a: "middle", f: 1, c: CREAM }) + '</g>';
  g += '<g data-s="1">' + arrow(x - 170, gy - 330, x - 150, gy - 220, PINK) + arrow(x + 170, gy - 330, x + 150, gy - 220, PINK) + A.card(x - 260, gy - 200, 230, 56, "Squashed", 28, YELLOW, -4) + '</g>';
  var rx = w * 0.78;
  g += '<g data-s="2"><path d="M' + (rx - 120) + ' 60H' + (rx + 120) + '" stroke="' + INK + '" stroke-width="12" stroke-linecap="round"/><path d="M' + rx + ' 60V' + (gy - 200) + '" stroke="' + WOOD + '" stroke-width="8"/>' +
    '<rect x="' + (rx - 60) + '" y="' + (gy - 200) + '" width="120" height="90" rx="12" fill="' + PINK + '" stroke="' + INK + '" stroke-width="4"/>' +
    arrow(rx + 40, 200, rx + 40, 110, ORANGE) + arrow(rx + 40, gy - 320, rx + 40, gy - 230, ORANGE) + A.card(rx - 20, 330, 220, 56, "Stretched", 28, YELLOW, 3) + '</g>';
  return g;
}
/* a spaghetti leg buckling */
function buckle(){
  var g = '<rect width="600" height="420" fill="#f4f1ea"/><path d="M0 380H600" stroke="' + INK + '" stroke-width="5"/>';
  g += '<rect x="230" y="40" width="140" height="60" rx="10" fill="' + TEAL + '" stroke="' + INK + '" stroke-width="4"/>';
  g += '<path class="sway" d="M300 100Q360 240 300 380" stroke="#e8c66a" stroke-width="10" fill="none" stroke-linecap="round"/>';
  g += arrow(300, 10, 300, 36, PINK);
  return S("0 0 600 420", g);
}
function opt(inner, vb){ return S(vb || "-120 -120 240 200", inner); }

window.B5LESSON = {
  id: "ac-tog-1",
  title: "What makes it stand?",
  mins: 45,
  cover: { line: "The HQ activity, done together. Four tests for the crew, then everyone plans a build that will not fall down.", art: S("0 0 900 640", site(900, 640) + P(560, 548, 1.5, { pose: "point", top: ORANGE, hat: "helmet", mood: "happy" }) + P(700, 548, 1.5, { pose: "up", top: TEAL, hat: "helmet", hatCol: YELLOW, skin: A.skins[2] }) + A.bonnie(800, 540, 0.6, "happy")) },

  words: [
    { w: "Rigid", d: "keeps its shape when pushed", icon: "star" },
    { w: "Base", d: "the bottom part a structure stands on" },
    { w: "Joint", d: "where two pieces meet" },
    { w: "Load", d: "the weight a structure holds up" }
  ],

  warm: {
    wordle: { word: "WOBBLE", hint: "What every tower does just before it falls over.", say: "Six letters." },
    wyr: {
      a: "Live in a house made of dry spaghetti", b: "Live in a house made of jelly",
      artA: opt('<path d="M-70 40V-30L0 -90L70 -30V40Z" fill="none" stroke="#e8c66a" stroke-width="6"/><path d="M-60 40L60 -30M-60 -30L60 40M-70 -30h140" stroke="#e8c66a" stroke-width="5"/>'),
      artB: opt('<path class="wobble" d="M-70 40V-30L0 -90L70 -30V40Z" fill="#f26b8a" opacity=".8" stroke="' + INK + '" stroke-width="4"/>'),
      twist: "Dry spaghetti is surprisingly strong when it is pushed straight down. Jelly is not strong at all, but it would be the only house that wobbles back after an earthquake.",
      say: "Ask: which one would last longest in the rain?"
    }
  },

  opener: [
    { take: "A thicker frame is always a stronger frame.", flip: "Not if it is a square. Make every side of a square twice as thick and it still leans over when you push a corner. It is the shape, not the thickness: one diagonal fixes it." },
    { take: "In a build challenge, the tallest tower wins.", flip: "Only if it is still standing when the judge looks. Most spaghetti towers fall because they go tall too soon, on a tiny base, with weak joints." }
  ],

  recap: {
    items: [
      { q: "The strongest frame shape?", a: "The triangle. It cannot change shape unless a side breaks." },
      { q: "Why are old castles wider at the bottom?", a: "A wide base is harder to tip over." },
      { q: "Stone, steel, wood: why so many materials?", a: "Each one is good at a different job." }
    ],
    say: "From Mondays in November."
  },

  objective: {
    formal: "explain how shape, base, joints and materials help a structure stand, and use them to plan a build.",
    mission: "Get through four tests as one engineering crew, then each plan a build that will not fall down.",
    success: ["Spot the shape that stays rigid", "Pick the base and the joint that hold", "Plan a build using what we found"],
    say: "This is the HQ activity, done together. Nobody has to have opened it."
  },

  sections: [
    {
      kind: "hook", title: "Test 1: the push test.", mins: 10,
      slides: [
        { title: "Push it", bleed: true, kicker: "Test 1", text: "Same push on both. One leans right over. One does not budge.",
          art: S("0 0 1600 900", pushTest(1600, 900, false)),
          do: { how: "point", ask: "Point at the one that will fail. Then watch.", a: "The square leans over. The triangle stays put: it is rigid." },
          say: "Let the square lean a couple of times before you ask why." },
        {
          type: "predict", title: "The fix",
          q: "The square keeps leaning. Which fix stops it?",
          opts: [
            { t: "One diagonal, corner to corner", art: opt('<path d="M-60 40h120v-120h-120z" fill="none" stroke="' + WOOD + '" stroke-width="10"/><path d="M-60 40L60 -80" stroke="' + GREEN + '" stroke-width="10"/>') },
            { t: "Make every side twice as thick", art: opt('<path d="M-60 40h120v-120h-120z" fill="none" stroke="' + WOOD + '" stroke-width="22"/>') },
            { t: "Add a fifth side", art: opt('<path d="M-60 40h120v-80l-60 -50l-60 50z" fill="none" stroke="' + WOOD + '" stroke-width="10"/>') }
          ],
          a: 0,
          why: "One diagonal turns the square into two triangles, and triangles cannot change shape. Thicker sides still swing at the corners, and a pentagon can squash too.",
          say: "Thicker is the tempting one. Let someone defend it first."
        },
        { title: "Now push it", bleed: true, cardRight: true, kicker: "Test 1 again", text: "Same square. One extra piece.",
          art: S("0 0 1600 900", pushTest(1600, 900, true)),
          do: { how: "hands", ask: "Hands up if you would trust this square now.", a: "It is two triangles now, so it stays put." } },
        { title: "Count the triangles", art: S("0 0 1600 600", truss(3, 1600, 600)), artWidth: 1300,
          do: { how: "shout", ask: "Bridges are full of triangles. How many are holding this one up? Shout a number.", a: "5. Three point up and two point down, in the gaps. The upside down ones are the ones everyone misses." },
          say: "Most say 3. Point at the upside down ones only after the guesses." }
      ],
      check: { q: "Why do builders put triangles everywhere?", opts: ["A triangle cannot change shape unless a side breaks", "Triangles use less wood", "Triangles look more modern"], a: 0, why: "A triangle is rigid. Fewer pieces is a bonus, not the reason." }
    },
    {
      kind: "explore", title: "Tests 2 and 3: the base and the joints.", mins: 15,
      slides: [
        { title: "Which one tips first?", art: S("0 0 1200 560", towers(1200, 560)), artWidth: 1150,
          do: { how: "point", ask: "Point to the hardest one to knock over. Now the easiest.", a: "C is hardest: short, with the widest base. A is easiest: tall and thin." },
          say: "The yellow dot is the balance point. It wants to stay above the base." },
        {
          type: "predict", title: "Bonnie science",
          q: "Bonnie is much steadier on four legs than sitting up on two. Why?",
          opts: ["Four legs spread out make a wider base", "Her back legs are stronger", "Her balance point moves into her tail"],
          a: 0,
          why: "Four feet spread apart make a wide base. And Bonnie has no tail, so that last one was a trap.",
          say: "Let them spot the tail trap themselves."
        },
        {
          type: "sort", title: "Legs for a model tower", q: "Good for the legs of a model tower, or not?",
          bins: ["Good for the legs", "Will flop or squash"],
          cards: [
            { t: "Dry spaghetti", b: 0 }, { t: "Rolled up paper tubes", b: 0 }, { t: "Lolly sticks", b: 0 },
            { t: "Cooked spaghetti", b: 1 }, { t: "Wet tissue", b: 1 }, { t: "Marshmallows", b: 1 }, { t: "One long straw on its own", b: 1 }
          ],
          why: "Marshmallows are great joints but terrible legs: they squash. One long straw bends sideways; bundle three together and it holds.",
          say: "The straw and the marshmallow are the arguments."
        },
        { title: "Where things break", art: S("0 0 1200 520", joints(1200, 520)), artWidth: 1150,
          text: "Most structures break at a joint, not in the middle of a piece.",
          do: { how: "shout", ask: "Which joint will hold best: A, B or C?", a: "C: the pieces overlap, they are wrapped, and the triangle plate stops the corner folding." } },
        {
          type: "predict", title: "The triangle plate",
          q: "That triangle across the corner of joint C has a name. Engineers call it a...",
          opts: ["Gusset", "Corner hat", "Wedge"],
          a: 0,
          why: "A gusset. You will find them on bike frames, roof beams and garden gates.",
          say: "Gusset is a great word. Everybody say it once."
        },
        { type: "hot", take: "Sticky tape is a good enough joint for anything.", flip: "Tape is fine where pieces are pulled together, but it stretches and peels when it is pushed or twisted. Overlap, wrap, then brace: tape alone is the weak spot." }
      ],
      check: { q: "Which makes a tower hardest to tip over?", opts: ["A wide base with the heavy stuff low down", "A tall thin shape with the heavy stuff on top", "A narrow base and thick walls"], a: 0, why: "Wide and low. Heavy on top makes it tip sooner." },
      deeper: { q: "A crane lifts heavy loads way out to one side. Why doesn't it fall over?", a: "A huge heavy block (a counterweight) sits on the other side, and the base is wide and bolted down. The balance point stays above the base." }
    },
    {
      kind: "explain", title: "Test 4: the load.", mins: 9,
      slides: [
        { title: "Squash and stretch", art: S("0 0 1400 760", loads(1400, 760)), artWidth: 1150,
          text: "The load is the weight a structure holds. Some parts get squashed by it. Some get stretched.",
          do: { how: "pair", ask: "Show the person next to you: hands pushing together is squash, pulling apart is stretch.", a: "Legs get squashed. A rope holding something up gets stretched." },
          say: "Click once for squash, again for stretch." },
        { title: "Why spaghetti towers fail", art: buckle(), artWidth: 640,
          text: "A long thin leg that is squashed does not crush. It bends sideways. That is called buckling.",
          do: { how: "think", ask: "Three ways to stop a leg buckling?", a: "Make it shorter, bundle a few together, or brace it halfway with triangles." } },
        {
          type: "sort", title: "Will it help?", q: "You are building a tower. Sort each idea.",
          bins: ["Helps it stand", "Makes it wobble"],
          cards: [
            { t: "Triangles all the way up", b: 0 }, { t: "A wide base", b: 0 }, { t: "Overlapped, wrapped joints", b: 0 }, { t: "Legs bundled in threes", b: 0 },
            { t: "The heaviest part at the very top", b: 1 }, { t: "Square frames, no diagonals", b: 1 }, { t: "Going tall before the base is done", b: 1 }
          ],
          why: "Everything in the first box came from today's four tests.",
          say: "Quick one. This is the plan for the make."
        }
      ],
      check: { q: "A spaghetti leg bends sideways under a load. What is that called?", opts: ["Buckling", "Snapping", "Stretching"], a: 0, why: "Buckling. Shorter, bundled or braced legs resist it." }
    }
  ],

  make: {
    title: "Build challenge card",
    intro: "Everyone plans a build for away from the screen. What would you use, what is your big idea, and how tall will it get?",
    fields: [
      { id: "stuff", label: "I will build with", ph: "Spaghetti and marshmallows", opts: ["Spaghetti and marshmallows", "Rolled paper and tape", "Lolly sticks and glue", "Straws and string", "Lego", "Junk boxes"] },
      { id: "idea", label: "My big idea to make it stand", ph: "Triangles all the way up", opts: ["Triangles all the way up", "A really wide base", "Strong wrapped joints", "Heavy bits at the bottom", "Legs bundled together"] },
      { id: "guess", label: "How tall I think it will get", ph: "40 cm", opts: ["20 cm", "40 cm", "60 cm", "1 metre", "Taller than Jay"] }
    ],
    say: "Go round. Passing is fine. If anyone actually builds it, a photo for Jay counts as evidence too."
  },

  realworld: {
    title: "Engineers do this every day",
    text: "Pylons, cranes, roof beams and bridges are full of triangles. Castles and cathedrals were built wide at the bottom hundreds of years ago, with no computers, using the same four tests.",
    art: S("0 0 560 420", A.scene(560, 420, { ground: 370, time: "day", sun: [480, 80] }) + '<g transform="translate(180 370)">' + beam(-70, 0, -20, -280, STEEL, 8) + beam(70, 0, 20, -280, STEEL, 8) + beam(-60, -60, 60, -60, STEEL, 6) + beam(-60, -60, 46, -150, STEEL, 5) + beam(60, -60, -46, -150, STEEL, 5) + beam(-46, -150, 46, -150, STEEL, 6) + beam(-46, -150, 26, -240, STEEL, 5) + beam(46, -150, -26, -240, STEEL, 5) + beam(-100, -250, 100, -250, STEEL, 8) + '</g>' + A.bird(420, 160, 0.9)),
    do: { how: "think", ask: "Where is the nearest triangle to this room, outside?", a: "A roof, a fence gate, a pylon, a bike frame..." }
  },

  exit: [
    { q: "A square frame wobbles. The best fix is...", opts: ["One diagonal brace", "Thicker sides", "A coat of paint"], a: 0, why: "One diagonal makes two triangles." },
    { q: "Which tower is hardest to tip?", opts: ["Short with a wide base", "Tall and thin", "Heavy at the top"], a: 0, why: "Wide and low." },
    { q: "Where do most structures break?", opts: ["At a joint", "In the middle of a piece", "At the very top"], a: 0, why: "At the joints. Overlap, wrap, brace." }
  ],

  driving: {
    angle: "If we could time travel, should we go back and show the castle builders triangles and gussets, or leave them to work it out?",
    opts: ["Show them", "Leave them to it", "It depends"],
    say: "Push for a reason either way. Would the castles we have now still exist?"
  },

  surprise: { at: "sections.1.slides.0", kind: "bird", x: 1440, y: 150, say: "Birds build nests that survive storms with no tape at all. Woven joints. Outrageous." }
};
})();
