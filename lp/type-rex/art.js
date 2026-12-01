/* ==========================================================
   Type Rex - everything drawn in code (canvas)
   TypeRexArt.dino(ctx, x, y, s, pose, drip)  pose: drive|rawr|wave|lean; drip: an id from TypeRexArt.drips
   TypeRexArt.drip  the drip LP wears when he drives (set by the page)
   TypeRexArt.trail(ctx, x, y, s, id, heat, letters)  behind a car, x = back of the car
   TypeRexArt.skyline(ctx, w, h, scroll)      neon sunset city with palms
   TypeRexArt.crate(ctx, x, y, s, rarity)     a drop crate glowing in its rarity colour
     The hero: teal dinosaur, round glasses, orange and black stripy
     beanie with a bobble, two dark dot eyes. x, y = middle of body.
   TypeRexArt.car(ctx, x, y, s, carId, paint, driver)
     driver: "dino" | "jay" | "bonnie" | "ghost" | null. x, y = car middle.
   TypeRexArt.jay(ctx, x, y, s, mood)      head and shoulders, skin fade with a messy top, big brows
   TypeRexArt.bonnie(ctx, x, y, s, mood)   brown toy poodle, no tail
   TypeRexArt.moods  focus | happy | wince | rawr; TypeRexArt.mood is the driver's mood
   TypeRexArt.train(ctx, x, y, s, t) x = left end, y = rail, t = seconds
   TypeRexArt.track(ctx, w, h, scroll, era)
   TypeRexArt.card(opts) -> 1200 x 675 canvas to save or send
   TypeRexArt.cars  [{ id, name, unlock: { clean } or { best }, silly }]
   TypeRexArt.paints [[main, trim, name]]
   TypeRexArt.t   seconds, set by the page each frame (wheels, flames)
   No text in pictures except on the card. ASCII only.
   ========================================================== */
(function(root){
"use strict";
var TEAL = "#007291", TEAL_D = "#005a73", TEAL_L = "#20adca", BELLY = "#a9dfe9", ORANGE = "#ef7724",
  BLACK = "#161616", INK = "#0a2f38", PAPER = "#fef8f4", TYRE = "#1d2b30", SUN = "#ffd23f";

var A = { t: 0, drip: null };
var PINK = "#ff2e88", MAGENTA = "#c13cff", NIGHT = "#140a26", PURPLE = "#3a1260", SUNO = "#ff8a3d", NEONC = "#2de2e6", GOLD = "#ffc53d";

function ell(c, x, y, rx, ry, fill, stroke, lw, rot){
  c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot || 0, 0, Math.PI * 2);
  if(fill){ c.fillStyle = fill; c.fill(); }
  if(stroke){ c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); }
}
function rr(c, x, y, w, h, r, fill, stroke, lw){
  c.beginPath();
  if(c.roundRect) c.roundRect(x, y, w, h, r);
  else{ c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  if(fill){ c.fillStyle = fill; c.fill(); }
  if(stroke){ c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); }
}
function line(c, pts, stroke, lw, cap){
  c.beginPath(); c.moveTo(pts[0], pts[1]);
  for(var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
  c.strokeStyle = stroke; c.lineWidth = lw || 2; c.lineCap = cap || "round"; c.lineJoin = "round"; c.stroke();
}
function poly(c, pts, fill, stroke, lw){
  c.beginPath(); c.moveTo(pts[0], pts[1]);
  for(var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
  c.closePath();
  if(fill){ c.fillStyle = fill; c.fill(); }
  if(stroke){ c.strokeStyle = stroke; c.lineWidth = lw || 2; c.lineJoin = "round"; c.stroke(); }
}

/* ---------------- the hero ---------------- */
/* lighting: every character gets an ink outline, a hard cel shadow and a neon rim light */
var RIM = "#ff2e88", RIM2 = "#2de2e6";
function shape(c, parts){ c.beginPath(); parts.forEach(function(f){ f(c); }); }
function inked(c, parts, fill, shade, opts){
  opts = opts || {};
  /* 1 outline: a thick stroke drawn first, so only the outside edge shows */
  shape(c, parts); c.strokeStyle = BLACK; c.lineWidth = opts.lw || 6; c.lineJoin = "round"; c.stroke();
  /* 2 fill */
  shape(c, parts); c.fillStyle = fill; c.fill();
  c.save(); shape(c, parts); c.clip();
  /* 3 hard cel shadow, lower left */
  if(shade){ c.fillStyle = shade; c.beginPath(); c.ellipse(opts.sx || -20, opts.sy || 40, opts.sr || 90, (opts.sr || 90) * 0.75, -0.5, 0, Math.PI * 2); c.fill(); }
  /* 4 rim light, upper right */
  if(opts.rim !== false){
    var g = c.createLinearGradient(opts.rx0 || -40, opts.ry0 || 40, opts.rx1 || 70, opts.ry1 || -70);
    g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.6, "rgba(0,0,0,0)"); g.addColorStop(1, opts.rimCol || RIM);
    shape(c, parts); c.strokeStyle = g; c.lineWidth = opts.rw || 7; c.stroke();
  }
  c.restore();
}
A.moods = ["focus", "happy", "wince", "rawr"];
A.mood = null;

function beanie(c){
  c.save();
  var dome = function(x){ x.ellipse(32, -60, 30, 26, -0.12, Math.PI * 1.02, Math.PI * 1.98); x.closePath(); };
  shape(c, [dome]); c.strokeStyle = BLACK; c.lineWidth = 5; c.stroke();
  c.save(); shape(c, [dome]); c.clip();
  for(var i = 0; i < 9; i++){ c.fillStyle = i % 2 ? BLACK : ORANGE; c.fillRect(-5, -92 + i * 6, 80, 6); }
  /* knit ribs */
  c.strokeStyle = "rgba(0,0,0,.18)"; c.lineWidth = 1.2;
  for(var k = 4; k < 64; k += 5){ c.beginPath(); c.moveTo(k, -92); c.lineTo(k - 3, -58); c.stroke(); }
  /* cel shadow and a soft top light */
  c.fillStyle = "rgba(20,6,30,.32)"; c.beginPath(); c.ellipse(10, -56, 26, 18, -0.4, 0, Math.PI * 2); c.fill();
  c.fillStyle = "rgba(255,255,255,.18)"; c.beginPath(); c.ellipse(44, -78, 12, 6, -0.4, 0, Math.PI * 2); c.fill();
  c.restore();
  /* folded brim, ribbed */
  c.save(); c.translate(32, -60); c.rotate(-0.12);
  rr(c, -33, -6, 66, 13, 6, ORANGE, BLACK, 3.5);
  for(var r = -28; r < 31; r += 5) line(c, [r, -3, r, 5], "#c45a10", 1.8);
  c.fillStyle = "rgba(20,6,30,.25)"; c.fillRect(-31, 2, 62, 4);
  c.restore();
  /* fluffy bobble */
  [[27, -90, 9], [21, -92, 5.5], [33, -93, 5.5], [24, -97, 5], [31, -98, 5], [27, -84, 6]].forEach(function(b){ ell(c, b[0], b[1], b[2] + 1.6, b[2] + 1.6, BLACK); });
  [[27, -90, 9], [21, -92, 5.5], [33, -93, 5.5], [24, -97, 5], [31, -98, 5], [27, -84, 6]].forEach(function(b){ ell(c, b[0], b[1], b[2], b[2], ORANGE); });
  ell(c, 25, -95, 3, 2.4, "#ffc79a"); ell(c, 31, -86, 4, 2.6, "#c45a10");
  c.restore();
}
function glasses(c, mood){
  line(c, [15, -48, 27, -46], BLACK, 3);
  ell(c, 37, -46, 10, 10, "rgba(220,250,255,.55)", BLACK, 3.6);
  ell(c, 57, -44, 8.5, 9, "rgba(220,250,255,.55)", BLACK, 3.6);
  line(c, [46.5, -47, 48.8, -47], BLACK, 3.6);
  /* eyes, by mood */
  if(mood === "happy"){
    c.beginPath(); c.arc(37, -44, 4, Math.PI * 1.1, Math.PI * 1.9); c.strokeStyle = INK; c.lineWidth = 2.6; c.lineCap = "round"; c.stroke();
    c.beginPath(); c.arc(57, -42, 3.5, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
  }else if(mood === "wince"){
    line(c, [33, -49, 40, -46, 33, -43], INK, 2.6); line(c, [61, -47, 54, -44, 61, -41], INK, 2.6);
  }else if(mood === "rawr"){
    ell(c, 38, -46, 4.4, 4.6, "#fff", INK, 1.5); ell(c, 39, -46, 1.8, 1.8, INK);
    ell(c, 57.5, -44, 3.8, 4, "#fff", INK, 1.5); ell(c, 58.4, -44, 1.6, 1.6, INK);
  }else{
    ell(c, 39, -45, 3.4, 3.6, INK); ell(c, 40, -46.4, 1.1, 1.1, "#fff");
    ell(c, 58.6, -43.5, 3, 3.2, INK); ell(c, 59.5, -44.7, 1, 1, "#fff");
  }
  /* glint across the lenses */
  line(c, [31, -51, 35, -55], "rgba(255,255,255,.85)", 2.2); line(c, [52, -49, 55, -52], "rgba(255,255,255,.85)", 2);
}
/* big expressive brows: drawn after the beanie so they peek out under the brim and always show */
function brows(c, mood, big){
  var B = { focus: [[27, -59, 44, -55], [50, -55, 64, -58]], happy: [[27, -57, 44, -61], [50, -60, 64, -57]],
    wince: [[27, -56, 35, -60, 44, -56], [50, -56, 57, -60, 64, -56]], rawr: [[26, -61, 45, -54], [49, -54, 66, -60]] }[mood] || [[27, -58, 44, -58], [50, -58, 64, -57]];
  B.forEach(function(b){ line(c, b, BLACK, big ? 9 : 5.5); if(big) line(c, b, "#4a2c17", 6); });
}
function head(c, pose, mood, drip){
  var parts = [
    function(x){ x.ellipse(30, -40, 33, 26, -0.08, 0, Math.PI * 2); },
    function(x){ x.moveTo(76, -33); x.ellipse(55, -33, 21, 15, 0.05, 0, Math.PI * 2); }
  ];
  inked(c, parts, TEAL, TEAL_D, { sx: 10, sy: -14, sr: 30, rx0: 10, ry0: -10, rx1: 60, ry1: -70 });
  ell(c, 66, -38, 2, 1.6, BLACK); ell(c, 70, -36, 1.6, 1.3, BLACK);
  ell(c, 20, -30, 6, 4, "rgba(255,143,163,.6)");
  if(mood === "rawr" || pose === "rawr"){
    poly(c, [43, -31, 75, -34, 71, -16, 50, -15], BLACK);
    poly(c, [47, -30, 51, -24, 55, -30], "#fff"); poly(c, [58, -31, 62, -25, 66, -31], "#fff"); poly(c, [52, -17, 56, -22, 60, -17], "#fff");
    ell(c, 61, -19, 7, 3, "#ff8fa3");
  }else if(mood === "wince"){
    line(c, [50, -26, 54, -23, 58, -26, 62, -23, 66, -26, 70, -24], BLACK, 2.6);

  }else if(mood === "happy"){
    c.beginPath(); c.moveTo(48, -28); c.quadraticCurveTo(60, -16, 72, -28); c.closePath(); c.fillStyle = BLACK; c.fill();
    poly(c, [52, -27, 55, -22, 58, -26], "#fff");
    ell(c, 62, -22, 5, 2.4, "#ff8fa3");
  }else{
    c.beginPath(); c.moveTo(50, -26); c.quadraticCurveTo(60, -21, 71, -27); c.strokeStyle = BLACK; c.lineWidth = 2.8; c.lineCap = "round"; c.stroke();
    poly(c, [66, -27, 68, -22, 70, -27.5], "#fff", BLACK, 1);
  }
  var m = mood === "rawr" || pose === "rawr" ? "rawr" : mood;
  glasses(c, m);
  beanie(c);
  brows(c, m, drip === "bigbrows");
  /* a sweat drop for a slip, on top of everything so it always shows */
  if(m === "wince"){ c.save(); c.translate(5, -50); poly(c, [0, -8, 4.5, 1, -4.5, 1], NEONC, BLACK, 1.5); ell(c, 0, 2, 4.6, 4.6, NEONC); ell(c, -1.5, 1, 1.4, 1.4, "#fff"); c.restore(); }
}
A.dino = function(c, x, y, s, pose, drip, mood){
  pose = pose || "drive";
  mood = mood || (pose === "rawr" ? "rawr" : pose === "drive" ? (A.mood || "focus") : "happy");
  c.save(); c.translate(x, y); c.scale(s, s);
  /* spikes go behind the body */
  [[-52, -4], [-38, -13], [-24, -22], [-10, -28], [4, -31]].forEach(function(p, i){
    var py = p[1] - 6;
    poly(c, [p[0] - 7, py + 5, p[0] + 1, py - 11 + i, p[0] + 8, py + 4], TEAL_L, BLACK, 3);
    poly(c, [p[0] - 1, py - 4 + i, p[0] + 1, py - 11 + i, p[0] + 3, py - 4 + i], "#bff6ff");
  });
  var body = [
    /* drawn the same way round as the ellipses, so overlaps fill instead of leaving a hole */
    function(k){ k.moveTo(-6, 32); k.quadraticCurveTo(-50, 24, -88, 12); k.quadraticCurveTo(-58, -14, -10, -26); k.closePath(); },
    function(k){ k.moveTo(-1, 26); k.ellipse(-14, 26, 13, 15, 0, 0, Math.PI * 2); },
    function(k){ k.moveTo(38, 0); k.ellipse(0, 0, 38, 30, 0, 0, Math.PI * 2); },
    function(k){ k.moveTo(25, 28); k.ellipse(13, 28, 12, 13, 0, 0, Math.PI * 2); }
  ];
  inked(c, body, TEAL, TEAL_D, { sx: -30, sy: 30, sr: 48, rx0: -20, ry0: 30, rx1: 40, ry1: -40 });
  /* belly with scale lines */
  c.save(); c.beginPath(); c.ellipse(9, 8, 22, 18, 0, 0, Math.PI * 2); c.fillStyle = BELLY; c.fill(); c.clip();
  for(var b = -8; b < 26; b += 6){ c.beginPath(); c.moveTo(-14, b); c.quadraticCurveTo(9, b + 4, 32, b); c.strokeStyle = "rgba(0,90,115,.3)"; c.lineWidth = 1.6; c.stroke(); }
  c.fillStyle = "rgba(0,90,115,.25)"; c.beginPath(); c.ellipse(-2, 18, 16, 10, 0, 0, Math.PI * 2); c.fill();
  c.restore();
  /* feet and claws */
  [[12, 40], [-17, 39]].forEach(function(f){ ell(c, f[0], f[1], 11, 4.6, TEAL_D, BLACK, 2.4); [-6, 0, 6].forEach(function(o){ poly(c, [f[0] + o + 4, f[1] - 2, f[0] + o + 9, f[1] + 1, f[0] + o + 4, f[1] + 3], "#fff6e8", BLACK, 1); }); });
  /* head, tipped back to rawr */
  c.save();
  if(pose === "rawr"){ c.translate(18, -18); c.rotate(-0.28); c.translate(-18, 18); }
  if(pose === "lean"){ c.translate(18, -18); c.rotate(0.12); c.translate(-18, 18); }
  head(c, pose, mood, drip);
  dripHead(c, drip);
  c.restore();
  dripBody(c, drip);
  /* arm with a little hand and claws */
  var arm = pose === "drive" ? [18, -4, 32, 2, 46, -4] : pose === "wave" || pose === "lean" ? [26, -2, 58, 4, 82, -14] : [18, -4, 30, 6, 38, 2];
  line(c, arm, BLACK, 12); line(c, arm, TEAL_D, 7.5);
  ell(c, arm[4], arm[5], 5.5, 5.5, TEAL_D, BLACK, 2.4);
  poly(c, [arm[4] + 3, arm[5] - 4, arm[4] + 8, arm[5] - 6, arm[4] + 5, arm[5] - 1], "#fff6e8", BLACK, 1);
  c.restore();
};

/* ---------------- drip ---------------- */
A.drips = [
  { id: "shades", name: "Clip-on Shades" }, { id: "headphones", name: "Headphones" }, { id: "chain", name: "Gold Chain" },
  { id: "crown", name: "Crown" }, { id: "halo", name: "Halo" }, { id: "lasers", name: "Laser Eyes" }, { id: "examready", name: "Pencil Behind the Ear" },
  { id: "bigbrows", name: "Big Brows" }, { id: "astro", name: "Astro Helmet" }, { id: "fossil", name: "Fossil Crown" }
];
function dripHead(c, d){
  if(!d) return;
  if(d === "shades"){
    var g = c.createLinearGradient(28, -55, 66, -36); g.addColorStop(0, "#1b0f2e"); g.addColorStop(0.6, "#3a1260"); g.addColorStop(1, PINK);
    ell(c, 37, -46, 10, 10, g, BLACK, 3.6); ell(c, 57, -44, 8.5, 9, g, BLACK, 3.6);
    line(c, [32, -51, 36, -54], "rgba(255,255,255,.8)", 2.2); line(c, [53, -49, 56, -52], "rgba(255,255,255,.8)", 2);
  }else if(d === "headphones"){
    c.beginPath(); c.moveTo(-1, -50); c.bezierCurveTo(-4, -96, 44, -106, 58, -70); c.strokeStyle = BLACK; c.lineWidth = 7; c.lineCap = "round"; c.stroke();
    c.strokeStyle = PINK; c.lineWidth = 3.5; c.stroke();
    rr(c, -8, -54, 14, 24, 7, BLACK); rr(c, -6, -52, 10, 20, 5, PINK); line(c, [-3, -48, -3, -36], "rgba(255,255,255,.6)", 1.6);
  }else if(d === "crown"){
    poly(c, [13, -104, 16, -124, 23, -112, 29, -128, 35, -112, 42, -124, 45, -104], GOLD, BLACK, 2.4);
    ell(c, 29, -119, 2.6, 2.6, PINK); ell(c, 18, -114, 2, 2, NEONC); ell(c, 40, -114, 2, 2, NEONC);
  }else if(d === "halo"){
    c.save(); c.shadowColor = GOLD; c.shadowBlur = 14;
    ell(c, 27, -114, 22, 6, null, GOLD, 4); c.restore();
  }else if(d === "lasers"){
    c.save(); c.globalCompositeOperation = "lighter";
    var f = 0.6 + Math.sin(A.t * 20) * 0.2;
    [[38, -45], [57.5, -43.5]].forEach(function(e){
      var gr = c.createLinearGradient(e[0], e[1], e[0] + 160, e[1] + 30); gr.addColorStop(0, "rgba(255,46,136," + f + ")"); gr.addColorStop(1, "rgba(193,60,255,0)");
      poly(c, [e[0], e[1] - 2, e[0] + 160, e[1] + 22, e[0] + 160, e[1] + 36, e[0], e[1] + 2], gr);
      ell(c, e[0], e[1], 5, 5, "rgba(255,255,255,.9)");
    });
    c.restore();
  }else if(d === "astro"){
    /* a glass space bubble over his head, with an antenna star */
    line(c, [30, -100, 34, -118], "#c9d3d6", 2.4);
    var tw = 0.75 + 0.25 * Math.sin(A.t * 6);
    c.save(); c.shadowColor = "#8f7bff"; c.shadowBlur = 12;
    poly(c, [34, -126 * 1, 36.5 * 1, -121, 41, -120, 37, -117, 38, -112, 34, -115, 30, -112, 31, -117, 27, -120, 31.5, -121], "rgba(255,255,255," + tw + ")"); c.restore();
    var bg = c.createRadialGradient(22, -76, 4, 32, -60, 50); bg.addColorStop(0, "rgba(255,255,255,.28)"); bg.addColorStop(0.7, "rgba(143,123,255,.12)"); bg.addColorStop(1, "rgba(143,123,255,.35)");
    ell(c, 32, -60, 46, 46, bg, "rgba(220,225,255,.85)", 2.6);
    c.beginPath(); c.arc(32, -60, 38, Math.PI * 1.1, Math.PI * 1.45); c.strokeStyle = "rgba(255,255,255,.85)"; c.lineWidth = 4; c.lineCap = "round"; c.stroke();
    rr(c, -8, -20, 80, 10, 5, "#d7dbe6", BLACK, 2); ell(c, 8, -15, 2.4, 2.4, "#8f7bff"); ell(c, 56, -15, 2.4, 2.4, PINK);
  }else if(d === "fossil"){
    /* a crown of old bones with an amber gem */
    var BONE = "#f4e9d0";
    [[16, -102, 12, -124], [24, -104, 23, -130], [34, -104, 35, -132], [43, -102, 47, -124]].forEach(function(b){
      line(c, b, BLACK, 7); line(c, b, BONE, 4);
      ell(c, b[2] - 2.2, b[3], 3.2, 3.2, BONE, BLACK, 1.6); ell(c, b[2] + 2.2, b[3], 3.2, 3.2, BONE, BLACK, 1.6);
    });
    rr(c, 10, -108, 40, 9, 4, BONE, BLACK, 2.2);
    var ag = c.createRadialGradient(28, -106, 1, 29, -104, 7); ag.addColorStop(0, "#ffe6a0"); ag.addColorStop(1, "#c86a00");
    c.save(); c.shadowColor = "#ffb000"; c.shadowBlur = 10; ell(c, 29, -104, 6, 7, ag, BLACK, 1.8); c.restore();
    ell(c, 29, -104, 1.4, 1, "rgba(40,20,0,.8)");
  }else if(d === "examready"){
    c.save(); c.translate(8, -62); c.rotate(-0.5);
    rr(c, -2, -4, 34, 7, 2, SUN, BLACK, 1.5); poly(c, [32, -4, 40, -0.5, 32, 3], "#f1c7a5", BLACK, 1.5); poly(c, [37, -2, 40, -0.5, 37, 1], BLACK);
    rr(c, -6, -4, 6, 7, 2, "#ff8fa3", BLACK, 1.5);
    c.restore();
  }
}
function dripBody(c, d){
  if(d !== "chain") return;
  c.save();
  for(var i = 0; i <= 10; i++){
    var a = Math.PI * (0.15 + i * 0.07), px = 14 + Math.cos(a) * 22, py = -14 + Math.sin(a) * 18;
    ell(c, px, py, 3.4, 2.6, GOLD, "#a87a00", 1.2, a);
  }
  ell(c, 8, 6, 6, 7, GOLD, "#a87a00", 1.5);
  c.restore();
}

/* ---------------- cameos ---------------- */
A.jay = function(c, x, y, s, mood){
  mood = mood || "happy";
  c.save(); c.translate(x, y); c.scale(s, s);
  var SK = "#f1c7a5", SKD = "#d99a72", HR = "#6b4226", HRD = "#4a2c17", HRL = "#9a6a3e";
  /* hoodie with neon trim and drawstrings */
  var hood = [function(k){ k.moveTo(-40, 64); k.quadraticCurveTo(-38, 26, -14, 22); k.lineTo(14, 22); k.quadraticCurveTo(38, 26, 40, 64); k.closePath(); }];
  inked(c, hood, "#2a1446", "#1b0b30", { sx: -30, sy: 60, sr: 40, rimCol: RIM2, rx0: 0, ry0: 60, rx1: 40, ry1: 20 });
  c.beginPath(); c.moveTo(-16, 24); c.quadraticCurveTo(0, 40, 16, 24); c.strokeStyle = PINK; c.lineWidth = 4; c.stroke();
  line(c, [-6, 32, -8, 50], "#fff", 2); line(c, [6, 32, 8, 50], "#fff", 2); ell(c, -8, 51, 2, 2.6, NEONC); ell(c, 8, 51, 2, 2.6, NEONC);
  /* neck and head */
  rr(c, -8, 12, 16, 14, 4, SKD);
  var headP = [function(k){ k.moveTo(24, -4); k.bezierCurveTo(26, -30, 14, -36, 0, -36); k.bezierCurveTo(-14, -36, -26, -30, -24, -4); k.bezierCurveTo(-22, 14, -10, 24, 0, 24); k.bezierCurveTo(10, 24, 22, 14, 24, -4); k.closePath(); }];
  ell(c, -25, 0, 6, 8, SK, BLACK, 3); ell(c, 25, 0, 6, 8, SK, BLACK, 3);
  inked(c, headP, SK, SKD, { sx: -26, sy: 14, sr: 22, rimCol: RIM2, rx0: -10, ry0: 20, rx1: 30, ry1: -20 });
  /* haircut (Dec 2026): skin fade on the sides, messy on top */
  c.save(); shape(c, headP); c.clip();
  [-1, 1].forEach(function(side){
    var g = c.createLinearGradient(0, -30, 0, 4);
    g.addColorStop(0, "rgba(74,44,23,.75)"); g.addColorStop(0.45, "rgba(74,44,23,.32)"); g.addColorStop(1, "rgba(74,44,23,0)");
    c.fillStyle = g; c.beginPath(); c.ellipse(side * 22, -14, 9, 20, side * 0.15, 0, Math.PI * 2); c.fill();
    c.fillStyle = "rgba(60,34,16,.35)";
    for(var d = 0; d < 14; d++){ var dx = side * (16 + (d * 7) % 9), dy = -26 + (d * 11) % 22; c.fillRect(dx, dy, 1.2, 1.2); }
  });
  c.restore();
  /* the messy top: a mass, then curly tufts flicking every way, then highlights */
  var tufts = [[-15, -30, 10], [-4, -35, 12], [9, -34, 11], [18, -28, 8], [-20, -24, 6], [-8, -43, 8], [5, -45, 8], [15, -40, 7], [-16, -38, 7]];
  tufts.forEach(function(t){ ell(c, t[0], t[1], t[2] + 2.5, t[2] * 0.85 + 2.5, BLACK); });
  tufts.forEach(function(t, i){ ell(c, t[0], t[1], t[2], t[2] * 0.85, i % 3 ? HR : HRD); });
  [[-10, -46, -16, -54, -8, -52], [2, -50, 4, -58, 9, -51], [12, -45, 20, -50, 17, -43], [-19, -36, -27, -38, -22, -32], [19, -34, 26, -33, 21, -29]].forEach(function(f){
    c.beginPath(); c.moveTo(f[0], f[1]); c.quadraticCurveTo(f[2], f[3], f[4], f[5]); c.closePath();
    c.fillStyle = HR; c.fill(); c.strokeStyle = BLACK; c.lineWidth = 2; c.stroke();
  });
  [[-12, -38, -5, -44], [3, -42, 10, -46], [-18, -30, -13, -35], [13, -33, 18, -37]].forEach(function(h){ line(c, h, HRL, 2.6); });
  /* face by mood */
  var brows = { happy: [[-17, -10, -5, -13], [5, -13, 17, -10]], focus: [[-17, -12, -5, -9], [5, -9, 17, -12]],
    wince: [[-17, -9, -11, -13, -5, -10], [5, -10, 11, -13, 17, -9]], rawr: [[-18, -14, -4, -8], [4, -8, 18, -14]] }[mood] || [[-17, -11, -5, -11], [5, -11, 17, -11]];
  brows.forEach(function(b){ line(c, b, "#3b2414", 5.5); });
  if(mood === "happy"){
    c.lineCap = "round";
    [[-10, -2], [10, -2]].forEach(function(e){ c.beginPath(); c.arc(e[0], e[1] + 1, 4, Math.PI * 1.1, Math.PI * 1.9); c.strokeStyle = INK; c.lineWidth = 2.6; c.stroke(); });
  }else if(mood === "wince"){
    ell(c, -10, -2, 5.5, 6, "#fff", BLACK, 1.6); ell(c, 10, -2, 5.5, 6, "#fff", BLACK, 1.6); ell(c, -10, -1, 2, 2, INK); ell(c, 10, -1, 2, 2, INK);
  }else{
    [[-10, -2], [10, -2]].forEach(function(e){ ell(c, e[0], e[1], 4.8, 4.6, "#fff", BLACK, 1.4); ell(c, e[0] + 1, e[1], 2.6, 2.8, "#6b4226"); ell(c, e[0] + 1, e[1], 1.3, 1.4, INK); ell(c, e[0] + 2, e[1] - 1.2, 0.8, 0.8, "#fff"); });
  }
  c.beginPath(); c.moveTo(0, -2); c.quadraticCurveTo(3, 6, -1, 8); c.strokeStyle = SKD; c.lineWidth = 2.2; c.stroke();
  /* ginger beard (Dec 2026): along the jaw from ear to ear, full at the chin, with a moustache; the mouth sits on top */
  var GB = "#c8612a", GBD = "#94431a", GBL = "#ec8e4e";
  var beard = function(k){ k.moveTo(-25, -6); k.quadraticCurveTo(-27, 20, -12, 31); k.quadraticCurveTo(0, 39, 12, 31); k.quadraticCurveTo(27, 20, 25, -6);
    k.lineTo(20, -5); k.quadraticCurveTo(19, 7, 10, 8); k.quadraticCurveTo(0, 5, -10, 8); k.quadraticCurveTo(-19, 7, -20, -5); k.closePath(); };
  c.beginPath(); beard(c); c.strokeStyle = BLACK; c.lineWidth = 3; c.lineJoin = "round"; c.stroke();
  var bg2 = c.createLinearGradient(0, -6, 0, 36); bg2.addColorStop(0, GB); bg2.addColorStop(1, GBD); c.fillStyle = bg2; c.fill();
  c.save(); c.beginPath(); beard(c); c.clip();
  [[-19, 6, -21, 14], [-14, 18, -15, 26], [-6, 24, -6, 32], [6, 24, 6, 32], [14, 18, 15, 26], [19, 6, 21, 14], [-2, 29, 0, 35]].forEach(function(h){ line(c, h, GBD, 1.6); });
  [[-17, 2, -18, 9], [-9, 22, -10, 28], [8, 22, 9, 28], [17, 2, 18, 9]].forEach(function(h){ line(c, h, GBL, 1.6); });
  c.restore();
  if(mood === "rawr"){ ell(c, 0, 15, 7, 6, BLACK); ell(c, 0, 18, 4, 2, "#ff8fa3"); }
  else if(mood === "wince"){ line(c, [-7, 15, -3, 13, 1, 15, 5, 13, 8, 15], INK, 2.4); }
  else{ c.beginPath(); c.moveTo(-9, 12); c.quadraticCurveTo(0, mood === "focus" ? 16 : 21, 9, 12); if(mood !== "focus"){ c.closePath(); c.fillStyle = BLACK; c.fill(); rr(c, -6, 12, 12, 3, 1, "#fff"); } else { c.strokeStyle = INK; c.lineWidth = 2.6; c.stroke(); } }
  ell(c, -15, 8, 4, 2.4, "rgba(255,120,140,.35)"); ell(c, 15, 8, 4, 2.4, "rgba(255,120,140,.35)");
  c.restore();
};
A.bonnie = function(c, x, y, s, mood){
  mood = mood || "happy";
  c.save(); c.translate(x, y); c.scale(s, s);
  var B = "#a8714a", BD = "#7e4f2f", BL = "#c9925f", MZ = "#d4a275";
  /* fluffy body poms: outline pass then fill pass so only the outside is inked */
  var poms = [[0, 16, 18], [-12, 10, 10], [12, 10, 10], [-13, 23, 10], [13, 23, 10], [0, 4, 10], [-8, 30, 8], [8, 30, 8]];
  poms.forEach(function(p){ ell(c, p[0], p[1], p[2] + 2.5, p[2] + 2.5, BLACK); });
  poms.forEach(function(p){ ell(c, p[0], p[1], p[2], p[2], B); });
  c.save(); c.beginPath(); poms.forEach(function(p){ c.moveTo(p[0] + p[2], p[1]); c.arc(p[0], p[1], p[2], 0, Math.PI * 2); }); c.clip();
  c.fillStyle = BD; c.beginPath(); c.ellipse(-14, 30, 20, 14, -0.4, 0, Math.PI * 2); c.fill(); c.restore();
  /* legs with pom feet */
  [[-8, 30], [8, 30]].forEach(function(l){ rr(c, l[0] - 3.5, l[1] - 4, 7, 12, 3, BD, BLACK, 2); ell(c, l[0], l[1] + 9, 6, 5, B, BLACK, 2.4); });
  /* head: topknot, ears with poms, face */
  var top = [[0, -34, 10], [-9, -30, 8], [9, -30, 8], [-5, -40, 7], [6, -41, 7]];
  top.forEach(function(p){ ell(c, p[0], p[1], p[2] + 2.5, p[2] + 2.5, BLACK); });
  [[-17, -14, 7, 14], [17, -14, 7, 14]].forEach(function(e){ ell(c, e[0], e[1], e[2] + 2.5, e[3] + 2.5, BLACK, null, 0, 0); });
  [[-18, 0, 7], [18, 0, 7]].forEach(function(p){ ell(c, p[0], p[1], p[2] + 2.5, p[2] + 2.5, BLACK); });
  ell(c, 0, -16, 16, 15, BLACK);
  [[-17, -14, 7, 14], [17, -14, 7, 14]].forEach(function(e){ ell(c, e[0], e[1], e[2], e[3], BD); });
  [[-18, 0, 7], [18, 0, 7]].forEach(function(p){ ell(c, p[0], p[1], p[2], p[2], B); });
  top.forEach(function(p){ ell(c, p[0], p[1], p[2], p[2], B); });
  ell(c, -3, -41, 3, 2, BL); ell(c, 5, -37, 3, 2, BL);
  ell(c, 0, -16, 13.5, 12.5, B);
  /* shaved muzzle */
  ell(c, 0, -9, 8.5, 6.5, MZ, BLACK, 1.6);
  /* eyes by mood */
  if(mood === "happy"){ [[-6, -18], [6, -18]].forEach(function(e){ c.beginPath(); c.arc(e[0], e[1] + 1, 3, Math.PI * 1.1, Math.PI * 1.9); c.strokeStyle = INK; c.lineWidth = 2.2; c.lineCap = "round"; c.stroke(); }); }
  else if(mood === "wince"){ line(c, [-9, -20, -4, -18, -9, -16], INK, 2); line(c, [9, -20, 4, -18, 9, -16], INK, 2); }
  else{ [[-6, -18], [6, -18]].forEach(function(e){ ell(c, e[0], e[1], 3.2, 3.6, INK); ell(c, e[0] + 1, e[1] - 1.3, 1.2, 1.2, "#fff"); }); }
  /* nose with a shine, mouth, tongue */
  ell(c, 0, -12, 3.6, 2.8, BLACK); ell(c, -1, -13, 1.2, 0.8, "rgba(255,255,255,.8)");
  if(mood === "rawr"){ ell(c, 0, -5, 4, 3.5, BLACK); ell(c, 0, -3.5, 2.5, 1.5, "#ff8fa3"); }
  else{ c.beginPath(); c.moveTo(-4, -7); c.quadraticCurveTo(0, -4, 4, -7); c.strokeStyle = INK; c.lineWidth = 1.6; c.stroke();
    if(mood === "happy"){ ell(c, 0, -3, 2.6, 3.6, "#ff8fa3", BLACK, 1.2); line(c, [0, -5, 0, -1.5], "#e0607e", 1); } }
  /* neon rim on the right */
  c.save(); c.globalAlpha = 0.85; c.beginPath(); c.arc(0, -16, 16, -1.3, 0.3); c.strokeStyle = RIM; c.lineWidth = 2.4; c.stroke();
  c.beginPath(); c.arc(0, 16, 20, -1, 0.5); c.stroke(); c.restore();
  c.restore();
};


/* ---------------- rival drivers (so the dino is LP's alone) ---------------- */
function eyes2(c, mood, pts, r, iris){
  pts.forEach(function(e){
    if(mood === "happy"){ c.beginPath(); c.arc(e[0], e[1] + 1, r * 0.9, Math.PI * 1.1, Math.PI * 1.9); c.strokeStyle = INK; c.lineWidth = 2.4; c.lineCap = "round"; c.stroke(); }
    else if(mood === "wince"){ line(c, [e[0] - r, e[1] - 2, e[0], e[1], e[0] - r, e[1] + 2], INK, 2.2); }
    else{ ell(c, e[0], e[1], r, r * 1.05, "#fff", BLACK, 1.6); ell(c, e[0] + 1, e[1], r * 0.55, r * 0.6, iris || INK); ell(c, e[0] + 1.6, e[1] - 1.2, r * 0.2, r * 0.2, "#fff"); }
  });
}
/* Bambi: Jay's other dog. Same brown as Bonnie, longer legs and neck, regal */
A.bambi = function(c, x, y, s, mood){
  mood = mood || "focus";
  c.save(); c.translate(x, y); c.scale(s, s);
  var B = "#a8714a", BD = "#7e4f2f", MZ = "#c9925f";
  var neck = [function(k){ k.moveTo(-14, 60); k.quadraticCurveTo(-16, 18, -6, 0); k.lineTo(10, 0); k.quadraticCurveTo(18, 22, 16, 60); k.closePath(); }];
  inked(c, neck, B, BD, { sx: -18, sy: 40, sr: 22, rx0: 0, ry0: 40, rx1: 20, ry1: 0 });
  rr(c, -12, 18, 26, 7, 3, PINK, BLACK, 2); ell(c, 1, 29, 4, 4, GOLD, BLACK, 1.5);
  var headP = [function(k){ k.ellipse(0, -14, 17, 16, 0, 0, Math.PI * 2); }, function(k){ k.moveTo(32, -6); k.ellipse(16, -6, 16, 9, 0.15, 0, Math.PI * 2); }];
  ell(c, -14, -6, 7, 18, BD, BLACK, 3, 0.2);
  inked(c, headP, B, BD, { sx: -12, sy: 0, sr: 14 });
  ell(c, 18, -3, 12, 6.5, MZ); ell(c, 31, -7, 3.6, 3, BLACK); ell(c, 30, -8, 1.1, 0.8, "rgba(255,255,255,.8)");
  c.beginPath(); c.moveTo(14, 1); c.quadraticCurveTo(22, 5, 30, 0); c.strokeStyle = INK; c.lineWidth = 1.8; c.stroke();
  eyes2(c, mood, [[2, -18], [12, -17]], 3.4, "#4a2c17");
  line(c, mood === "focus" ? [-3, -25, 6, -23] : [-3, -24, 6, -26], BLACK, 2.6); line(c, [9, -23, 16, -24], BLACK, 2.6);
  ell(c, 6, -30, 8, 4, BL_SHINE);
  c.restore();
};
var BL_SHINE = "rgba(255,255,255,.18)";
/* Pidge: a pigeon (Jay likes birds) in a backwards cap */
A.pidge = function(c, x, y, s, mood){
  mood = mood || "focus";
  c.save(); c.translate(x, y); c.scale(s, s);
  var G = "#8f97a8", GD = "#6c7385";
  var body = [function(k){ k.ellipse(0, 36, 30, 26, 0, 0, Math.PI * 2); }];
  inked(c, body, G, GD, { sx: -20, sy: 50, sr: 26 });
  var neckG = c.createLinearGradient(-14, 0, 14, 20); neckG.addColorStop(0, "#3fbf8f"); neckG.addColorStop(1, "#9b5cc9");
  var neck = [function(k){ k.ellipse(0, 10, 15, 14, 0, 0, Math.PI * 2); }];
  inked(c, neck, neckG, null, { rim: false });
  var headP = [function(k){ k.ellipse(0, -12, 16, 15, 0, 0, Math.PI * 2); }];
  inked(c, headP, G, GD, { sx: -12, sy: 0, sr: 12 });
  poly(c, [14, -10, 28, -7, 14, -4], "#2b2b33", BLACK, 1.6); ell(c, 15, -11, 3, 2.2, "#f2f2f2");
  if(mood === "focus" || mood === "rawr"){ ell(c, 5, -15, 4.4, 4.6, "#ff8a3d", BLACK, 1.5); ell(c, 6, -15, 2, 2.2, INK); }
  else eyes2(c, mood, [[5, -15]], 4.2);
  if(mood === "rawr") poly(c, [14, -6, 26, -1, 14, -2], "#ff8fa3");
  /* backwards cap */
  c.beginPath(); c.ellipse(-1, -24, 16, 9, 0, Math.PI, 0); c.closePath(); c.fillStyle = NEONC; c.fill(); c.strokeStyle = BLACK; c.lineWidth = 2.6; c.stroke();
  rr(c, -24, -26, 12, 5, 2, NEONC, BLACK, 2); ell(c, -1, -32, 2.6, 2.2, PINK);
  c.restore();
};
/* Gob: a cheerful goblin in racing goggles */
A.gob = function(c, x, y, s, mood){
  mood = mood || "happy";
  c.save(); c.translate(x, y); c.scale(s, s);
  var GR = "#6fbf4a", GRD = "#4f9433";
  var body = [function(k){ k.moveTo(-26, 60); k.quadraticCurveTo(-24, 22, 0, 20); k.quadraticCurveTo(24, 22, 26, 60); k.closePath(); }];
  inked(c, body, "#5a3a20", "#3d2614", { sx: -20, sy: 54, sr: 22 });
  poly(c, [-36, -16, -14, -14, -16, -4], GR, BLACK, 3); poly(c, [36, -16, 14, -14, 16, -4], GR, BLACK, 3);
  var headP = [function(k){ k.ellipse(0, -6, 20, 20, 0, 0, Math.PI * 2); }];
  inked(c, headP, GR, GRD, { sx: -16, sy: 8, sr: 16 });
  [[-8, -26, 5], [0, -29, 6], [9, -26, 5]].forEach(function(h){ poly(c, [h[0] - h[2], h[1] + 4, h[0], h[1] - 8, h[0] + h[2], h[1] + 4], "#2b1a3a", BLACK, 1.6); });
  rr(c, -19, -20, 38, 8, 4, "#3a1260", BLACK, 2); ell(c, -8, -16, 6, 5, "rgba(45,226,230,.8)", BLACK, 2); ell(c, 8, -16, 6, 5, "rgba(45,226,230,.8)", BLACK, 2);
  eyes2(c, mood, [[-7, -4], [7, -4]], 4, "#ffc53d");
  ell(c, 0, 3, 4, 3, GRD);
  if(mood === "rawr"){ ell(c, 0, 12, 7, 5, BLACK); }
  else if(mood === "wince"){ line(c, [-7, 12, -3, 10, 1, 12, 5, 10, 8, 12], INK, 2.2); }
  else{ c.beginPath(); c.moveTo(-10, 9); c.quadraticCurveTo(0, 18, 10, 9); c.closePath(); c.fillStyle = BLACK; c.fill(); poly(c, [-3, 9, -1, 13, 1, 9], "#fff8e0"); }
  c.restore();
};
/* Clank: a chrome robot with LED eyes */
A.clank = function(c, x, y, s, mood){
  mood = mood || "focus";
  c.save(); c.translate(x, y); c.scale(s, s);
  var body = [function(k){ k.moveTo(-28, 60); k.lineTo(-24, 22); k.lineTo(24, 22); k.lineTo(28, 60); k.closePath(); }];
  inked(c, body, "#9aa6b2", "#6c7682", { sx: -24, sy: 56, sr: 22, rimCol: NEONC });
  rr(c, -6, 12, 12, 12, 2, "#6c7682", BLACK, 2);
  line(c, [0, -30, 0, -42], BLACK, 3); ell(c, 0, -44, 4.5, 4.5, PINK, BLACK, 2);
  var headP = [function(k){ k.rect(-20, -30, 40, 42); }];
  inked(c, headP, lg(c, ["#e8edf2", "#9aa6b2", "#ffffff", "#7d8896"]), "rgba(60,70,82,.35)", { sx: -20, sy: 10, sr: 18, rimCol: NEONC });
  rr(c, -16, -20, 32, 14, 4, "#0d0618", BLACK, 2);
  c.save(); c.shadowColor = NEONC; c.shadowBlur = 8; c.strokeStyle = NEONC; c.fillStyle = NEONC; c.lineWidth = 2.6; c.lineCap = "round";
  if(mood === "happy"){ [[-8, -12], [8, -12]].forEach(function(e){ c.beginPath(); c.arc(e[0], e[1] + 1, 3.5, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }); }
  else if(mood === "wince"){ line(c, [-11, -15, -5, -12, -11, -9], NEONC, 2.4); line(c, [11, -15, 5, -12, 11, -9], NEONC, 2.4); }
  else{ c.fillRect(-11, -15, 6, 6); c.fillRect(5, -15, 6, 6); }
  c.restore();
  for(var g2 = -10; g2 <= 10; g2 += 5) line(c, [g2, 2, g2, 7], BLACK, 2);
  [[-17, -27], [17, -27], [-17, 9], [17, 9]].forEach(function(b){ ell(c, b[0], b[1], 1.6, 1.6, "#5b6672"); });
  c.restore();
};
A.rivals = ["bambi", "pidge", "gob", "clank"];

/* ---------------- cars ---------------- */
function lg(c, stops){ var g = c.createLinearGradient(-90, -40, 90, 20); stops.forEach(function(s, i){ g.addColorStop(i / (stops.length - 1), s); }); return g; }
var PATS = {};
function pattern(c, id, draw){
  if(!PATS[id] && typeof document !== "undefined"){ var cv = document.createElement("canvas"); cv.width = cv.height = 64; draw(cv.getContext("2d")); PATS[id] = cv; }
  return PATS[id] ? c.createPattern(PATS[id], "repeat") : "#3a1260";
}
/* [main, trim, name, id]; main can be a function(ctx) for gradients and patterns, in car space (-90..90) */
A.paints = [[TEAL, ORANGE, "Base 5", "base5"], [ORANGE, BLACK, "Beanie", "beanie"], [TEAL_L, TEAL_D, "Glacier", "glacier"], [SUN, INK, "Bumblebee", "bumblebee"], ["#6b3fa0", TEAL_L, "Plum", "plum"],
  ["#2a1446", PINK, "Night Shift", "night"],
  ["#5ef2c2", "#1b0f2e", "Mint Fizz", "mint"],
  [function(c){ return lg(c, [SUN, SUNO, PINK, "#7b2cbf"]); }, "#1b0f2e", "Sunset Fade", "sunset"],
  [function(c){ return pattern(c, "palm", function(x){ x.fillStyle = "#ff6fae"; x.fillRect(0, 0, 64, 64); x.strokeStyle = "#1e7f5c"; x.lineWidth = 4; x.lineCap = "round";
      [[16, 20], [48, 48]].forEach(function(p){ for(var k = 0; k < 5; k++){ var a = k * 1.25; x.beginPath(); x.moveTo(p[0], p[1]); x.quadraticCurveTo(p[0] + Math.cos(a) * 10, p[1] + Math.sin(a) * 10 - 4, p[0] + Math.cos(a) * 15, p[1] + Math.sin(a) * 15); x.stroke(); } }); }); }, "#1b0f2e", "Palm Print", "palm"],
  [function(c){ return lg(c, ["#f5f7fa", "#8a96a3", "#ffffff", "#5b6672", "#dfe6ee"]); }, "#1b0f2e", "Chrome", "chrome"],
  [function(c){ var h = (A.t * 60) % 360; return lg(c, ["hsl(" + h + ",95%,65%)", "hsl(" + (h + 70) + ",95%,70%)", "hsl(" + (h + 140) + ",95%,65%)"]); }, "#ffffff", "Holo Shift", "holo"],
  [function(c){ return pattern(c, "galaxy", function(x){ var g = x.createLinearGradient(0, 0, 64, 64); g.addColorStop(0, "#120a2a"); g.addColorStop(1, "#3a1260"); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
      for(var k = 0; k < 18; k++){ x.fillStyle = k % 4 ? "rgba(255,255,255,.85)" : NEONC; x.fillRect((k * 37) % 64, (k * 23 + k * k) % 64, k % 5 ? 1.5 : 2.5, k % 5 ? 1.5 : 2.5); } }); }, NEONC, "Galaxy", "galaxy"],
  [function(c){ var h = (A.t * 120) % 360, g = c.createLinearGradient(-90, 0, 90, 0); for(var k = 0; k <= 6; k++) g.addColorStop(k / 6, "hsl(" + ((h + k * 60) % 360) + ",100%,62%)"); return g; }, "#ffffff", "Prism", "prism"],
  [function(c){ return lg(c, ["#fff1a8", GOLD, "#c98a00", "#ffe27a", "#a87a00"]); }, BLACK, "Solid Gold", "solidgold"],
  [function(c){ return pattern(c, "nebula", function(x){ var g = x.createLinearGradient(0, 0, 64, 64); g.addColorStop(0, "#0b0830"); g.addColorStop(1, "#2a0f55"); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
      [[14, 18, 18, "rgba(255,46,136,.45)"], [46, 40, 20, "rgba(45,226,230,.35)"], [30, 54, 14, "rgba(143,123,255,.5)"]].forEach(function(b){ var rg = x.createRadialGradient(b[0], b[1], 0, b[0], b[1], b[2]); rg.addColorStop(0, b[3]); rg.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = rg; x.fillRect(0, 0, 64, 64); });
      for(var k = 0; k < 14; k++){ x.fillStyle = "rgba(255,255,255,.9)"; x.fillRect((k * 29 + 5) % 64, (k * 41 + 3) % 64, k % 4 ? 1 : 2, k % 4 ? 1 : 2); } }); }, "#8f7bff", "Nebula", "nebula"],
  [function(c){ var p = (A.t * 0.35) % 1, g = c.createLinearGradient(-90, -30, 90, 30);
      [0, 0.25, 0.5, 0.75].forEach(function(o){ var q = (o + p) % 1; g.addColorStop(q, "#2a0700"); g.addColorStop(Math.min(1, q + 0.08), "#ff4d1a"); g.addColorStop(Math.min(1, q + 0.12), "#ffd23f"); g.addColorStop(Math.min(1, q + 0.2), "#3a0b00"); });
      return g; }, "#ffd23f", "Lava Flow", "lava"],
  [function(c){ var g = c.createLinearGradient(-90, -40, 90, 20); g.addColorStop(0, "#ffe2a0"); g.addColorStop(0.35, "#f0a020"); g.addColorStop(0.6, "#b86400"); g.addColorStop(0.8, "#ffcf6e"); g.addColorStop(1, "#7a3e00"); return g; }, "#f4e9d0", "Amber", "amber"]
];
A.paintIndex = function(id){ for(var i = 0; i < A.paints.length; i++) if(A.paints[i][3] === id) return i; return -1; };
A.cars = [
  { id: "comet", name: "Comet", unlock: { clean: 0 } },
  { id: "bubble", name: "Bubble", unlock: { clean: 500 } },
  { id: "trolley", name: "Rocket Trolley", unlock: { best: 20 }, silly: true },
  { id: "jeep", name: "Fossil Jeep", unlock: { clean: 1500 } },
  { id: "racer", name: "Full Throttle", unlock: { best: 30 } },
  { id: "bus", name: "Tiny Bus", unlock: { clean: 3000 } },
  { id: "sofa", name: "Sofa GT", unlock: { clean: 6000 }, silly: true },
  { id: "steam", name: "Steam Carriage 1895", unlock: { clean: 10000 } },
  { id: "hover", name: "Hover 802701", unlock: { clean: 16000 } },
  { id: "rex", name: "Rex Mobile", unlock: { best: 40 } },
  { id: "lowrider", name: "Lowrider", unlock: { loot: true } },
  { id: "vice", name: "Vice Coupe", unlock: { loot: true } },
  { id: "monster", name: "Monster Truck", unlock: { loot: true } },
  { id: "airboat", name: "Swamp Fan", unlock: { loot: true }, silly: true },
  { id: "flamingo", name: "Flamingo", unlock: { loot: true }, silly: true },
  { id: "phantom", name: "Phantom", unlock: { loot: true } },
  { id: "timemachine", name: "The Time Machine", unlock: { loot: true } },
  { id: "goldrex", name: "Golden Rex", unlock: { loot: true } },
  { id: "fireball", name: "Fireball", unlock: { loot: true } }
];
function wheel(c, x, y, r){
  ell(c, x, y, r, r, TYRE);
  ell(c, x, y, r * 0.5, r * 0.5, "#c9d3d6");
  var a = -(A.t * 8) % (Math.PI * 2);
  line(c, [x + Math.cos(a) * r * 0.45, y + Math.sin(a) * r * 0.45, x - Math.cos(a) * r * 0.45, y - Math.sin(a) * r * 0.45], "#7d8b90", 2);
}
function driverAt(c, who, dx, dy){
  if(who === "dino") A.dino(c, dx, dy, 0.5, "drive", A.drip);
  else if(who === "ghost"){ c.save(); c.globalAlpha = 0.45; A.dino(c, dx, dy, 0.5, "drive"); c.restore(); }
  else if(who === "jay") A.jay(c, dx + 4, dy - 10, 0.62, A.rivalMood && A.rivalMood.jay);
  else if(who === "bonnie") A.bonnie(c, dx + 4, dy - 4, 0.62, A.rivalMood && A.rivalMood.bonnie);
  else if(who === "bambi" || who === "pidge" || who === "gob" || who === "clank") A[who](c, dx + 4, dy - 10, 0.6, A.rivalMood && A.rivalMood[who]);
}
A.car = function(c, x, y, s, id, paint, driver){
  var P = A.paints[paint || 0] || A.paints[0];
  c.save(); c.translate(x, y); c.scale(s, s);
  var M = typeof P[0] === "function" ? P[0](c) : P[0], T = P[1];
  if(driver === "ghost") c.globalAlpha = 0.55;
  var dx = -8, dy = -26;
  if(id === "bubble"){
    driverAt(c, driver, -6, -30);
    c.beginPath(); c.moveTo(-60, 14); c.quadraticCurveTo(-62, -18, -30, -16); c.lineTo(40, -16); c.quadraticCurveTo(66, -12, 64, 14); c.closePath();
    c.fillStyle = M; c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
    ell(c, 50, -2, 6, 5, SUN); line(c, [-50, 2, 54, 2], T, 4);
    wheel(c, -36, 16, 11); wheel(c, 38, 16, 11);
  }else if(id === "trolley"){
    /* rocket behind, flame */
    var f = 10 + Math.sin(A.t * 30) * 4;
    poly(c, [-74, -6, -74 - f * 2, 0, -74, 6], SUN); poly(c, [-74, -3, -74 - f, 0, -74, 3], ORANGE);
    rr(c, -76, -12, 30, 24, 10, "#c9d3d6", INK, 2); poly(c, [-50, -12, -38, 0, -50, 12], T, INK, 2);
    driverAt(c, driver, -2, -28);
    poly(c, [-44, -14, 56, -22, 48, 14, -36, 14], "rgba(201,211,214,0.35)", "#7d8b90", 2.5);
    for(var g = -34; g < 50; g += 11) line(c, [g, -14 - (g + 44) * 0.08, g + 3, 14], "#7d8b90", 1.6);
    for(var h = -10; h < 14; h += 8) line(c, [-42, h, 52, h - 6], "#7d8b90", 1.6);
    line(c, [56, -22, 70, -34, 76, -34], M, 5);
    line(c, [-36, 16, 50, 16], "#7d8b90", 3);
    wheel(c, -28, 22, 6); wheel(c, 42, 22, 6);
  }else if(id === "jeep"){
    rr(c, -66, -36, 12, 26, 3, TYRE);
    driverAt(c, driver, -8, -28);
    line(c, [-30, -10, -30, -44, 20, -44, 20, -10], INK, 4);
    rr(c, -62, -14, 128, 28, 4, M, INK, 2);
    rr(c, 30, -24, 34, 12, 3, M, INK, 2);
    line(c, [-58, 0, 62, 0], T, 4);
    wheel(c, -38, 16, 16); wheel(c, 40, 16, 16);
  }else if(id === "racer"){
    rr(c, -80, -26, 8, 26, 2, T); rr(c, -86, -28, 26, 6, 2, T);
    driverAt(c, driver, -10, -22);
    c.beginPath(); c.moveTo(-74, 6); c.lineTo(-60, -10); c.lineTo(10, -12); c.lineTo(86, 2); c.lineTo(86, 10); c.lineTo(-74, 12); c.closePath();
    c.fillStyle = M; c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
    rr(c, 74, 4, 22, 6, 2, T);
    ell(c, 30, -2, 9, 9, "#fff", INK, 1.5);
    wheel(c, -48, 14, 15); wheel(c, 56, 14, 12);
  }else if(id === "bus"){
    rr(c, -66, -52, 132, 68, 10, M, INK, 2);
    rr(c, -58, -44, 116, 16, 4, "#d8f1f6");
    line(c, [-66, -22, 66, -22], T, 4);
    rr(c, -58, -16, 80, 16, 4, "#d8f1f6");
    c.save(); rr(c, 26, -18, 34, 22, 4); c.clip(); driverAt(c, driver, 44, -2); c.restore();
    rr(c, 26, -18, 34, 22, 4, null, INK, 2);
    wheel(c, -40, 18, 12); wheel(c, 42, 18, 12);
  }else if(id === "sofa"){
    rr(c, -70, -40, 120, 40, 14, M, INK, 2);
    driverAt(c, driver, -6, -24);
    rr(c, -74, -18, 26, 34, 10, M, INK, 2); rr(c, 46, -18, 26, 34, 10, M, INK, 2);
    rr(c, -50, -6, 98, 18, 8, T, INK, 2);
    line(c, [-2, -4, -2, 10], INK, 1.5);
    wheel(c, -56, 22, 7); wheel(c, 56, 22, 7);
  }else if(id === "steam"){
    rr(c, 40, -60, 10, 30, 2, INK);
    for(var k = 0; k < 3; k++){ var ph = (A.t * 0.8 + k / 3) % 1; ell(c, 45 - ph * 30, -66 - ph * 40, 6 + ph * 10, 5 + ph * 8, "rgba(200,210,214," + (0.8 - ph * 0.8) + ")"); }
    driverAt(c, driver, -18, -30);
    rr(c, -60, -16, 90, 28, 6, M, INK, 2);
    ell(c, 44, -6, 20, 18, T, INK, 2);
    line(c, [-56, -16, -56, -44, 20, -44, 20, -16], INK, 3);
    line(c, [-60, -44, 24, -44], INK, 4);
    [[-34, 14, 20], [40, 16, 16]].forEach(function(w){
      ell(c, w[0], w[1], w[2], w[2], null, INK, 3);
      for(var a = 0; a < 6; a++){ var an = a * Math.PI / 3 - A.t * 6; line(c, [w[0], w[1], w[0] + Math.cos(an) * w[2], w[1] + Math.sin(an) * w[2]], INK, 1.6); }
    });
  }else if(id === "hover"){
    var bob = Math.sin(A.t * 4) * 3;
    c.translate(0, bob);
    ell(c, 0, 24 - bob, 64, 8, "rgba(32,173,202,0.35)");
    driverAt(c, driver, -6, -24);
    c.beginPath(); c.ellipse(0, -2, 44, 22, 0, Math.PI, 0); c.fillStyle = "rgba(216,241,246,0.45)"; c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
    ell(c, 0, 4, 80, 16, M, INK, 2);
    ell(c, 0, 14, 60, 5, TEAL_L);
    [-50, -25, 0, 25, 50].forEach(function(px){ ell(c, px, 4, 3, 3, T); });
  }else if(id === "lowrider"){
    var hop = Math.max(0, Math.sin(A.t * 5)) * 6;
    c.save(); c.translate(0, -hop); c.rotate(-hop * 0.01);
    driverAt(c, driver, -10, -24);
    c.beginPath(); c.moveTo(-92, 6); c.lineTo(-88, -10); c.lineTo(-40, -12); c.lineTo(-24, -24); c.lineTo(20, -24); c.lineTo(36, -12); c.lineTo(92, -8); c.lineTo(94, 8); c.closePath();
    c.fillStyle = M; c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
    line(c, [-86, 0, 90, 2], "#e8edf2", 3); line(c, [-20, -22, 16, -22], "rgba(216,241,246,.8)", 3);
    c.restore();
    [[-56, 16], [58, 16]].forEach(function(w){ ell(c, w[0], w[1], 12, 12, TYRE); ell(c, w[0], w[1], 8, 8, GOLD); for(var k = 0; k < 8; k++){ var an = k * Math.PI / 4 - A.t * 8; line(c, [w[0], w[1], w[0] + Math.cos(an) * 8, w[1] + Math.sin(an) * 8], "#a87a00", 1.2); } });
  }else if(id === "vice"){
    driverAt(c, driver, -12, -22);
    c.beginPath(); c.moveTo(-88, 8); c.lineTo(-86, -10); c.lineTo(-30, -14); c.lineTo(-8, -26); c.lineTo(24, -26); c.lineTo(40, -14); c.lineTo(90, -6); c.lineTo(92, 10); c.closePath();
    c.fillStyle = M; c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
    for(var st = 0; st < 4; st++) line(c, [-60 + st * 9, -6, -30 + st * 9, -6], T, 2.5);
    line(c, [-6, -24, 22, -24], "rgba(45,226,230,.8)", 3);
    rr(c, 78, -6, 12, 5, 2, "#fff6c2"); rr(c, -96, -16, 20, 5, 2, T);
    c.save(); c.globalAlpha = 0.6; ell(c, 0, 18, 80, 5, PINK); c.restore();
    wheel(c, -52, 12, 14); wheel(c, 56, 12, 14);
  }else if(id === "monster"){
    driverAt(c, driver, -6, -46);
    rr(c, -70, -36, 140, 34, 10, M, INK, 2);
    rr(c, -20, -56, 52, 22, 6, "rgba(216,241,246,.35)", INK, 2);
    line(c, [-66, -18, 66, -18], T, 5);
    line(c, [-40, -2, -48, 16], INK, 5); line(c, [44, -2, 52, 16], INK, 5);
    [[-52, 22], [56, 22]].forEach(function(w){ ell(c, w[0], w[1], 27, 27, TYRE); for(var k = 0; k < 10; k++){ var an = k * Math.PI / 5 - A.t * 5; ell(c, w[0] + Math.cos(an) * 25, w[1] + Math.sin(an) * 25, 4, 4, "#2b3a40"); } ell(c, w[0], w[1], 10, 10, "#c9d3d6"); });
  }else if(id === "airboat"){
    var bb = Math.sin(A.t * 4) * 2.5; c.translate(0, bb);
    ell(c, 0, 18 - bb, 86, 6, "rgba(45,226,230,.35)");
    c.save(); c.translate(-70, -36);
    ell(c, 0, 0, 34, 34, "rgba(20,10,38,.25)", INK, 3);
    for(var bl = 0; bl < 3; bl++){ var ba = bl * Math.PI * 2 / 3 + A.t * 30; line(c, [0, 0, Math.cos(ba) * 30, Math.sin(ba) * 30], "rgba(220,230,235,.8)", 6); }
    ell(c, 0, 0, 6, 6, T); c.restore();
    line(c, [-70, -2, -70, 10], INK, 4);
    driverAt(c, driver, 0, -30);
    c.beginPath(); c.moveTo(-90, -4); c.lineTo(84, -4); c.quadraticCurveTo(100, -2, 92, 12); c.lineTo(-86, 14); c.closePath();
    c.fillStyle = M; c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
    line(c, [-84, 4, 88, 4], T, 3);
  }else if(id === "flamingo"){
    var PK = typeof P[0] === "string" && paint === 0 ? "#ff6fae" : M;
    c.beginPath(); c.moveTo(56, -10); c.quadraticCurveTo(92, -40, 78, -70); c.quadraticCurveTo(70, -84, 86, -86); c.strokeStyle = PK; c.lineWidth = 9; c.lineCap = "round"; c.stroke();
    ell(c, 88, -86, 9, 8, PK); poly(c, [94, -88, 110, -80, 96, -78], "#1b0f2e"); poly(c, [94, -86, 104, -84, 95, -81], "#fff1d6");
    ell(c, 90, -89, 1.8, 1.8, INK);
    driverAt(c, driver, -14, -30);
    c.beginPath(); c.ellipse(-4, -2, 66, 22, 0, 0, Math.PI * 2); c.fillStyle = PK; c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
    c.beginPath(); c.moveTo(-60, -10); c.quadraticCurveTo(-86, -22, -84, 4); c.quadraticCurveTo(-72, -2, -60, 6); c.fillStyle = "#ff3f8f"; c.fill();
    c.beginPath(); c.ellipse(-12, -6, 28, 10, -0.2, 0, Math.PI * 2); c.fillStyle = "rgba(255,255,255,.25)"; c.fill();
    wheel(c, -36, 20, 11); wheel(c, 32, 20, 11);
  }else if(id === "fireball"){
    /* a lump of space rock on fire, with glowing cracks */
    var fl2 = 1 + Math.sin(A.t * 22) * 0.12;
    for(var fi = 0; fi < 6; fi++){ var fyy = -30 + fi * 9, fll = (70 + (fi % 3) * 22) * fl2;
      poly(c, [-40, fyy - 7, -40 - fll, fyy + Math.sin(A.t * 14 + fi) * 5, -40, fyy + 7], fi % 2 ? "rgba(255,197,61,.9)" : "rgba(255,77,26,.9)"); }
    driverAt(c, driver, -4, -30);
    c.beginPath(); c.moveTo(-74, 10); c.quadraticCurveTo(-82, -22, -50, -22); c.quadraticCurveTo(-30, -36, -8, -18); c.lineTo(30, -20); c.quadraticCurveTo(70, -26, 80, 0); c.quadraticCurveTo(76, 16, 60, 14); c.closePath();
    var rg2 = c.createLinearGradient(0, -30, 0, 16); rg2.addColorStop(0, "#5a2a1e"); rg2.addColorStop(1, "#1f0b06");
    c.fillStyle = rg2; c.fill(); c.strokeStyle = BLACK; c.lineWidth = 2.4; c.stroke();
    c.save(); c.shadowColor = "#ff4d1a"; c.shadowBlur = 10;
    line(c, [-60, -6, -40, -2, -30, -12, -10, -6, 8, -10], "#ffb000", 2.6); line(c, [20, -6, 38, 2, 52, -8, 70, -2], "#ff4d1a", 2.6); line(c, [-24, 4, -6, 8, 14, 4], "#ffd23f", 2);
    c.restore();
    wheel(c, -44, 16, 13); wheel(c, 48, 16, 13);
  }else if(id === "phantom"){
    c.save(); c.shadowColor = NEONC; c.shadowBlur = 18; ell(c, 0, 16, 82, 5, "rgba(45,226,230,.75)"); c.restore();
    c.save(); c.globalAlpha = driver === "ghost" ? 0.55 : 0.88;
    driverAt(c, driver, -10, -22);
    c.beginPath(); c.moveTo(-90, 8); c.lineTo(-80, -12); c.lineTo(-20, -18); c.lineTo(0, -28); c.lineTo(34, -26); c.lineTo(50, -14); c.lineTo(92, -4); c.lineTo(90, 10); c.closePath();
    c.fillStyle = paint === 0 ? "#0d0a1a" : M; c.fill(); c.strokeStyle = NEONC; c.lineWidth = 2.5; c.stroke();
    line(c, [-76, -2, 84, 0], paint === 0 ? MAGENTA : T, 2.5);
    c.restore();
    wheel(c, -50, 12, 13); wheel(c, 54, 12, 13);
  }else if(id === "timemachine"){
    c.save(); c.translate(-52, -30);
    c.save(); c.rotate(A.t * 2); ell(c, 0, 0, 38, 38, "rgba(255,197,61,.18)", GOLD, 3);
    for(var sp = 0; sp < 12; sp++){ var sa = sp * Math.PI / 6; line(c, [Math.cos(sa) * 12, Math.sin(sa) * 12, Math.cos(sa) * 36, Math.sin(sa) * 36], "#c98a00", 1.6); }
    c.restore(); ell(c, 0, 0, 9, 9, NEONC); c.restore();
    driverAt(c, driver, 4, -28);
    rr(c, -24, -16, 50, 10, 3, "#7a3e1d", INK, 2); line(c, [-20, -16, -20, -42], "#7a3e1d", 5);
    line(c, [-70, 10, 74, 10], GOLD, 5); line(c, [-60, 10, -40, -10, 40, -10, 62, 10], GOLD, 3);
    [[-30, -10], [0, -10], [30, -10]].forEach(function(q){ c.save(); c.shadowColor = NEONC; c.shadowBlur = 10; rr(c, q[0] - 3, q[1] - 14, 6, 14, 2, "rgba(45,226,230,.75)"); c.restore(); });
    ell(c, 60, -14, 7, 7, "#fff1d6", GOLD, 2);
    ell(c, -60, 16, 7, 7, null, GOLD, 3); ell(c, 64, 16, 7, 7, null, GOLD, 3);
  }else if(id === "goldrex"){
    var GL = lg(c, ["#fff1a8", GOLD, "#c98a00", "#ffe27a"]);
    c.beginPath(); c.moveTo(-60, -8); c.quadraticCurveTo(-96, -10, -106, 6); c.quadraticCurveTo(-84, 8, -60, 10); c.closePath(); c.fillStyle = GL; c.fill();
    driverAt(c, driver, -8, -26);
    rr(c, -64, -14, 136, 30, 14, GL, "#a87a00", 2);
    [[66, 8], [72, 0], [70, -8]].forEach(function(p){ poly(c, [p[0], p[1] - 4, p[0] + 14, p[1], p[0], p[1] + 4], "#fff", "#a87a00", 1.5); });
    [-40, -20, 0, 20].forEach(function(px){ poly(c, [px - 6, -14, px, -26, px + 6, -14], PINK); });
    for(var sk = 0; sk < 5; sk++){ var sph = (A.t * 1.3 + sk * 0.2) % 1, sx = -50 + sk * 26, sy = -6 + (sk % 2) * 10, sz = 4 * Math.sin(sph * Math.PI);
      poly(c, [sx, sy - sz * 2, sx + sz * 0.5, sy - sz * 0.5, sx + sz * 2, sy, sx + sz * 0.5, sy + sz * 0.5, sx, sy + sz * 2, sx - sz * 0.5, sy + sz * 0.5, sx - sz * 2, sy, sx - sz * 0.5, sy - sz * 0.5], "#fff"); }
    wheel(c, -36, 18, 14); wheel(c, 42, 18, 14);
  }else if(id === "rex"){
    /* a car shaped like a dinosaur foot, with a tail */
    c.beginPath(); c.moveTo(-60, -8); c.quadraticCurveTo(-96, -10, -106, 6); c.quadraticCurveTo(-84, 8, -60, 10); c.closePath(); c.fillStyle = M; c.fill();
    driverAt(c, driver, -8, -26);
    rr(c, -64, -14, 136, 30, 14, M, INK, 2);
    [[66, 8], [72, 0], [70, -8]].forEach(function(p){ poly(c, [p[0], p[1] - 4, p[0] + 14, p[1], p[0], p[1] + 4], "#fff", INK, 1.5); });
    [-40, -20, 0, 20].forEach(function(px){ poly(c, [px - 6, -14, px, -24, px + 6, -14], T); });
    wheel(c, -36, 18, 14); wheel(c, 42, 18, 14);
  }else{
    /* comet: low and pointy, with a spoiler and a number spot */
    rr(c, -80, -28, 7, 22, 2, T); rr(c, -86, -30, 22, 6, 2, T);
    driverAt(c, driver, dx, dy);
    c.beginPath(); c.moveTo(-76, 12); c.lineTo(-74, -10); c.lineTo(-30, -14); c.lineTo(12, -14); c.lineTo(74, -2); c.lineTo(78, 12); c.closePath();
    c.fillStyle = M; c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
    line(c, [10, -14, 28, -28], "rgba(216,241,246,0.9)", 4);
    line(c, [-70, 0, 70, 2], T, 5);
    ell(c, -36, -2, 9, 9, "#fff", INK, 1.5);
    ell(c, 72, 2, 4, 3, SUN);
    wheel(c, -46, 14, 14); wheel(c, 50, 14, 14);
  }
  c.restore();
};

/* ---------------- trails (behind the car, x = back of the car) ---------------- */
A.trails = [
  { id: "pinkline", name: "Pink Line" }, { id: "iceline", name: "Ice Line" }, { id: "flame", name: "Flame" }, { id: "lightning", name: "Lightning" },
  { id: "letters", name: "Letter Storm" }, { id: "spectrum", name: "Spectrum" }, { id: "stardust", name: "Stardust" }, { id: "afterburn", name: "Afterburn" },
  { id: "zoomies", name: "Zoomies" }, { id: "speed", name: "Speed Lines" },
  { id: "blackhole", name: "Black Hole" }, { id: "meteorshower", name: "Meteor Shower" }, { id: "extinction", name: "Extinction Event" }
];
function rock(c, x, y, r, tail, ang){
  /* a little meteor: fire tail, glowing head */
  var tx = x - Math.cos(ang) * tail, ty = y - Math.sin(ang) * tail, g = c.createLinearGradient(x, y, tx, ty);
  g.addColorStop(0, "rgba(255,210,63,.95)"); g.addColorStop(0.3, "rgba(255,77,26,.7)"); g.addColorStop(1, "rgba(255,77,26,0)");
  c.beginPath(); c.moveTo(x + Math.sin(ang) * r, y - Math.cos(ang) * r); c.lineTo(tx, ty); c.lineTo(x - Math.sin(ang) * r, y + Math.cos(ang) * r); c.closePath(); c.fillStyle = g; c.fill();
  ell(c, x, y, r, r, "#fff1c9"); ell(c, x, y, r * 0.6, r * 0.6, "#ffffff");
}
function bone(c, x, y, len, ang, col){
  var dx = Math.cos(ang) * len / 2, dy = Math.sin(ang) * len / 2;
  line(c, [x - dx, y - dy, x + dx, y + dy], col, len * 0.22);
  [[-1, 1], [-1, -1], [1, 1], [1, -1]].forEach(function(k){ ell(c, x + k[0] * dx + k[1] * Math.sin(ang) * len * 0.1, y + k[0] * dy - k[1] * Math.cos(ang) * len * 0.1, len * 0.12, len * 0.12, col); });
}
function paw(c, x, y, s, col){ ell(c, x, y + 2 * s, 4.2 * s, 3.6 * s, col); [[-4.2, -2.6], [-1.4, -4.6], [1.6, -4.6], [4.2, -2.6]].forEach(function(o){ ell(c, x + o[0] * s, y + o[1] * s, 1.6 * s, 1.9 * s, col); }); }
A.trail = function(c, x, y, s, id, heat, letters){
  var t = A.t, L = (60 + (heat || 1) * 45) * s, i;
  c.save(); c.lineCap = "round";
  if(id === "pinkline" || id === "iceline"){
    var col = id === "pinkline" ? PINK : NEONC;
    c.shadowColor = col; c.shadowBlur = 12 * s;
    for(i = 0; i < 3; i++){ c.strokeStyle = col; c.globalAlpha = 0.9 - i * 0.25; c.lineWidth = (5 - i) * s;
      var yy = y - 10 * s + i * 10 * s; c.beginPath(); c.moveTo(x, yy); c.lineTo(x - L * (1 - i * 0.18), yy); c.stroke(); }
  }else if(id === "flame"){
    for(i = 0; i < 7; i++){ var fl = L * (0.5 + 0.5 * Math.abs(Math.sin(t * 18 + i))), fy = y - 8 * s + (i % 3) * 8 * s;
      poly(c, [x, fy - 5 * s, x - fl, fy, x, fy + 5 * s], i % 2 ? "rgba(255,197,61,.85)" : "rgba(255,138,61,.85)"); }
  }else if(id === "lightning"){
    c.shadowColor = NEONC; c.shadowBlur = 14 * s;
    for(var b = 0; b < 2; b++){ c.beginPath(); c.moveTo(x, y - 4 * s + b * 8 * s);
      for(i = 1; i <= 8; i++) c.lineTo(x - L * i / 8, y + (Math.sin(t * 40 + i * 2.3 + b) * 12) * s);
      c.strokeStyle = b ? "#ffffff" : NEONC; c.lineWidth = (b ? 2 : 4) * s; c.stroke(); }
  }else if(id === "letters"){
    var word = String(letters || "rawr").replace(/\s+/g, "");
    c.font = "900 " + Math.round(20 * s) + "px Anton, Impact, Arial Black, sans-serif"; c.textAlign = "center";
    for(i = 0; i < 9; i++){ var ph = (t * 1.6 + i / 9) % 1, lx = x - ph * L * 1.6, ly = y - 14 * s + Math.sin(i * 2.1 + t * 3) * 14 * s;
      c.globalAlpha = 1 - ph; c.fillStyle = i % 2 ? PINK : NEONC; c.fillText(word.charAt(i % Math.max(1, word.length)) || "r", lx, ly); }
  }else if(id === "spectrum"){
    for(i = 0; i < 6; i++){ c.strokeStyle = "hsl(" + ((i * 60 + t * 200) % 360) + ",100%,60%)"; c.lineWidth = 3 * s; c.globalAlpha = 0.85;
      var sy = y - 15 * s + i * 6 * s; c.beginPath(); c.moveTo(x, sy); c.bezierCurveTo(x - L * 0.4, sy + Math.sin(t * 6) * 8 * s, x - L * 0.8, sy - Math.sin(t * 6) * 8 * s, x - L * 1.2, sy); c.stroke(); }
  }else if(id === "stardust"){
    for(i = 0; i < 14; i++){ var sp2 = (t * 0.9 + i / 14) % 1, sx = x - sp2 * L * 1.5, sy2 = y + Math.sin(i * 3.7) * 16 * s, z = (1 - sp2) * 5 * s;
      c.globalAlpha = 1 - sp2 * 0.8; c.fillStyle = i % 3 ? "#ffffff" : i % 2 ? GOLD : NEONC;
      poly(c, [sx, sy2 - z * 2, sx + z * 0.5, sy2 - z * 0.5, sx + z * 2, sy2, sx + z * 0.5, sy2 + z * 0.5, sx, sy2 + z * 2, sx - z * 0.5, sy2 + z * 0.5, sx - z * 2, sy2, sx - z * 0.5, sy2 - z * 0.5], c.fillStyle); }
  }else if(id === "zoomies"){
    for(i = 0; i < 9; i++){ var zp = (t * 1.4 + i / 9) % 1, zx = x - zp * L * 1.6, zy = y + (i % 2 ? -7 : 7) * s;
      c.globalAlpha = 1 - zp; paw(c, zx, zy, s * 1.3, i % 3 ? "#ffb6d5" : "#ffffff"); }
  }else if(id === "blackhole"){
    /* a little black hole follows him, pulling the stars in */
    var bx = x - 70 * s - L * 0.2, by = y - 4 * s, R = 24 * s;
    c.save(); c.translate(bx, by);
    c.globalCompositeOperation = "lighter";
    for(i = 0; i < 3; i++){ c.save(); c.rotate(t * (2 + i) + i); c.scale(1, 0.35); c.beginPath(); c.arc(0, 0, R * (1.5 + i * 0.35), 0, Math.PI * 1.4);
      c.strokeStyle = i === 1 ? "rgba(255,46,136,.8)" : "rgba(143,123,255,.85)"; c.lineWidth = (5 - i) * s; c.stroke(); c.restore(); }
    for(i = 0; i < 16; i++){ var ph3 = (t * 0.7 + i / 16) % 1, ang3 = i * 2.4 + ph3 * 5, rad3 = R * (4 - ph3 * 3.2);
      c.globalAlpha = ph3; ell(c, Math.cos(ang3) * rad3, Math.sin(ang3) * rad3 * 0.5, 1.6 * s, 1.6 * s, i % 3 ? "#ffffff" : NEONC); }
    c.globalCompositeOperation = "source-over"; c.globalAlpha = 1;
    var hg = c.createRadialGradient(0, 0, R * 0.3, 0, 0, R * 1.2); hg.addColorStop(0, "#000"); hg.addColorStop(0.8, "#000"); hg.addColorStop(1, "rgba(143,123,255,0)");
    ell(c, 0, 0, R * 1.2, R * 1.2, hg);
    c.restore();
    c.strokeStyle = "rgba(143,123,255,.5)"; c.lineWidth = 3 * s; c.beginPath(); c.moveTo(x, y - 4 * s); c.quadraticCurveTo(x - L * 0.4, y - 20 * s, bx + R, by); c.stroke();
  }else if(id === "meteorshower"){
    for(i = 0; i < 6; i++){ var mp = (t * 0.8 + i / 6) % 1, mx = x - 30 * s - mp * L * 1.3 - (i % 3) * 18 * s, my = y - 60 * s + mp * 70 * s + (i % 2) * 10 * s;
      c.globalAlpha = 1 - mp * 0.6; rock(c, mx, my, (3 + (i % 3)) * s, (40 + i * 6) * s, -2.6); }
    c.globalAlpha = 1;
    for(i = 0; i < 10; i++){ var ep = (t * 1.5 + i / 10) % 1; c.globalAlpha = 1 - ep; ell(c, x - ep * L - (i * 13) % 40 * s, y + 10 * s - ep * 30 * s + (i % 4) * 4 * s, 2 * s, 2 * s, i % 2 ? "#ffb000" : "#ff4d1a"); }
  }else if(id === "extinction"){
    /* the end of the dinosaurs, behind him: shockwaves, a falling rock, ash and flying bones */
    var BONE2 = "#f4e9d0";
    for(i = 0; i < 3; i++){ var wp = (t * 0.7 + i / 3) % 1; c.globalAlpha = 1 - wp;
      ell(c, x - L * 0.6, y + 6 * s, (20 + wp * 120) * s, (6 + wp * 34) * s, null, i % 2 ? "#ffb000" : BONE2, (4 - wp * 3) * s); }
    c.globalAlpha = 1;
    var fp = (t * 0.6) % 1; rock(c, x - L * 0.6 + (1 - fp) * 60 * s, y - 70 * s * (1 - fp) + 6 * s, 6 * s, 70 * s, -2.3);
    for(i = 0; i < 14; i++){ var ap = (t * 0.5 + i / 14) % 1; c.globalAlpha = (1 - ap) * 0.85;
      ell(c, x - (i * 23 % 120) * s - ap * L * 0.6, y - 30 * s + ap * 50 * s + Math.sin(t * 3 + i) * 6 * s, 2.4 * s, 1.6 * s, i % 3 ? "#8b8580" : "#4a4440"); }
    for(i = 0; i < 3; i++){ var bp2 = (t * 0.9 + i / 3) % 1; c.globalAlpha = 1 - bp2;
      bone(c, x - 20 * s - bp2 * L * 1.1, y - 10 * s - Math.sin(bp2 * Math.PI) * 40 * s + i * 8 * s, 18 * s, t * 6 + i, BONE2); }
  }else if(id === "afterburn"){
    var g = c.createLinearGradient(x, y, x - L, y); g.addColorStop(0, "rgba(255,255,255,.95)"); g.addColorStop(0.3, "rgba(45,226,230,.85)"); g.addColorStop(1, "rgba(193,60,255,0)");
    poly(c, [x, y - 9 * s, x - L, y, x, y + 9 * s], g);
    for(i = 0; i < 3; i++){ var rp = (t * 3 + i / 3) % 1; c.globalAlpha = 1 - rp; ell(c, x - rp * L * 0.8, y, 3 * s, (9 - rp * 4) * s, null, NEONC, 2 * s); }
  }else{
    for(i = 0; i < (heat || 1) * 4; i++){
      var syl = y - 26 * s + ((i * 37) % 52) * s, len = (40 + (i * 23) % 60) * (0.6 + (heat || 1) * 0.25), off = ((t * (500 + (heat || 1) * 200) + i * 97) % 260);
      c.strokeStyle = (heat || 0) >= 3 ? "rgba(255,197,61,.6)" : "rgba(255,255,255,.5)"; c.lineWidth = 2 + (i % 2);
      c.beginPath(); c.moveTo(x - off, syl); c.lineTo(x - off - len, syl); c.stroke();
    }
  }
  c.restore();
};

/* ---------------- neon city ---------------- */
A.skyline = function(c, w, h, scroll, night){
  night = Math.max(0, Math.min(1, night || 0));
  var g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#1b0b3a"); g.addColorStop(0.45, "#7b2cbf"); g.addColorStop(0.75, PINK); g.addColorStop(1, SUNO);
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  /* sun with stripes; at night it sinks behind the city */
  var sx = w * 0.72, sy = h * 0.78 + night * h * 0.5, sr = h * 0.55;
  c.save(); c.beginPath(); c.arc(sx, sy, sr, Math.PI, 0); c.closePath(); c.clip();
  var sg = c.createLinearGradient(0, sy - sr, 0, sy); sg.addColorStop(0, SUN); sg.addColorStop(1, SUNO); c.fillStyle = sg; c.fillRect(sx - sr, sy - sr, sr * 2, sr);
  for(var k = 0; k < 6; k++){ c.fillStyle = "#d6336c"; c.fillRect(sx - sr, sy - sr * 0.45 + k * sr * 0.09, sr * 2, 2 + k * 1.4); }
  c.restore();
  /* night falls: the sky deepens and stars come out */
  if(night > 0){
    var ng = c.createLinearGradient(0, 0, 0, h); ng.addColorStop(0, "rgba(6,2,20," + (0.75 * night) + ")"); ng.addColorStop(1, "rgba(20,6,40," + (0.45 * night) + ")");
    c.fillStyle = ng; c.fillRect(0, 0, w, h);
    for(var st = 0; st < 40; st++){ var tw = 0.5 + 0.5 * Math.sin(A.t * 2 + st * 1.7); c.fillStyle = "rgba(255,255,255," + (night * 0.8 * tw) + ")"; c.fillRect((st * 131 + 17) % w, (st * 47) % (h * 0.6), 1.5, 1.5); }
  }
  var litEvery = night > 0.6 ? 2 : night > 0.3 ? 3 : 5;
  /* far city, then near city with lit windows */
  function city(par, base, col, tall, lit){
    var off = -((scroll * par) % 600);
    for(var x = off - 60, i = 0; x < w + 60; i++){
      var bw = 40 + ((i * 53) % 50), bh = tall * (0.35 + ((i * 37) % 100) / 160);
      c.fillStyle = col; c.fillRect(x, base - bh, bw, bh);
      if(lit){ for(var wy = base - bh + 8; wy < base - 6; wy += 10) for(var wx = x + 6; wx < x + bw - 6; wx += 9) if(((wx * 7 + wy * 3 + i) | 0) % litEvery === 0){ c.fillStyle = (i % 3) ? "rgba(255,197,61,.8)" : "rgba(45,226,230,.75)"; c.fillRect(wx, wy, 4, 5); } c.fillStyle = col; }
      if(i % 4 === 1){ c.fillRect(x + bw / 2 - 1, base - bh - 16, 2, 16); }
      x += bw + 4;
    }
  }
  city(0.15, h, "#3b1663", h * 0.7, false);
  city(0.35, h, "#1a0b30", h * 0.55, true);
  /* palms in front */
  var poff = -((scroll * 0.7) % 320);
  for(var px = poff; px < w + 320; px += 320){ palm(c, px + 60, h, h * 0.9); palm(c, px + 210, h, h * 0.7); }
};
function palm(c, x, base, hgt){
  c.save(); c.strokeStyle = "#0d0618"; c.fillStyle = "#0d0618"; c.lineCap = "round";
  c.lineWidth = Math.max(3, hgt * 0.06);
  c.beginPath(); c.moveTo(x, base); c.quadraticCurveTo(x + hgt * 0.12, base - hgt * 0.5, x + hgt * 0.05, base - hgt); c.stroke();
  var tx = x + hgt * 0.05, ty = base - hgt;
  for(var k = 0; k < 7; k++){ var a = -Math.PI / 2 + (k - 3) * 0.55, len = hgt * 0.42;
    c.beginPath(); c.moveTo(tx, ty); c.quadraticCurveTo(tx + Math.cos(a) * len * 0.6, ty + Math.sin(a) * len * 0.6 - 6, tx + Math.cos(a) * len, ty + Math.sin(a) * len + len * 0.35);
    c.lineWidth = Math.max(2, hgt * 0.04); c.stroke(); }
  c.restore();
}

/* ---------------- drop crates ---------------- */
var RCOL = { common: "#b9c4d0", rare: NEONC, epic: "#b05cff", legendary: GOLD, mythic: PINK, exotic: "spectrum", cosmic: "#8f7bff", meteor: "#ff4d1a", extinct: "extinct" };
A.rarityColor = function(r){
  var col = RCOL[r] || "#fff";
  if(col === "spectrum") return "hsl(" + ((A.t * 120) % 360) + ",100%,65%)";
  if(col === "extinct"){ var k = 0.5 + 0.5 * Math.sin(A.t * 2.2); return "hsl(" + Math.round(38 + 4 * k) + "," + Math.round(60 + 40 * k) + "%," + Math.round(82 - 30 * k) + "%)"; }
  return col;
};
/* a background for each rarity from Legendary up: reveals and garage cards */
A.rarityFx = function(c, w, h, r){
  var t = A.t, cx = w / 2, cy = h * 0.55, M = Math.max(w, h), i;
  c.save();
  if(r === "legendary" || r === "mythic" || r === "exotic"){
    c.globalCompositeOperation = "lighter";
    var n = r === "legendary" ? 10 : 14;
    for(i = 0; i < n; i++){ var a = i * Math.PI * 2 / n + t * (r === "exotic" ? 0.9 : 0.4), col = r === "exotic" ? "hsl(" + ((i * 360 / n + t * 120) % 360) + ",100%,60%)" : r === "mythic" ? PINK : GOLD;
      c.globalAlpha = 0.28; poly(c, [cx, cy, cx + Math.cos(a - 0.07) * M, cy + Math.sin(a - 0.07) * M, cx + Math.cos(a + 0.07) * M, cy + Math.sin(a + 0.07) * M], col); }
    if(r === "mythic") for(i = 0; i < 3; i++){ var rp = (t * 0.6 + i / 3) % 1; c.globalAlpha = 0.8 * (1 - rp); ell(c, cx, cy, rp * M * 0.6, rp * M * 0.6 * 0.6, null, PINK, 4); }
    for(i = 0; i < 18; i++){ var sp = (t * 0.5 + i / 18) % 1; c.globalAlpha = Math.sin(sp * Math.PI); ell(c, (i * 97) % w, h - sp * h, 1.6, 1.6, r === "legendary" ? "#fff1a8" : "#ffffff"); }
  }else if(r === "cosmic"){
    var bg = c.createRadialGradient(cx, cy, 0, cx, cy, M * 0.7); bg.addColorStop(0, "#2a1470"); bg.addColorStop(1, "#05031a"); c.fillStyle = bg; c.fillRect(0, 0, w, h);
    c.globalCompositeOperation = "lighter";
    [[0.25, 0.35, PINK], [0.75, 0.6, NEONC], [0.5, 0.8, "#8f7bff"]].forEach(function(b){ var g = c.createRadialGradient(b[0] * w, b[1] * h, 0, b[0] * w, b[1] * h, M * 0.35); g.addColorStop(0, b[2]); g.addColorStop(1, "rgba(0,0,0,0)"); c.globalAlpha = 0.35; c.fillStyle = g; c.fillRect(0, 0, w, h); });
    for(i = 0; i < 70; i++){ var wp = (t * 0.35 + i / 70) % 1, an = i * 2.399, d0 = wp * wp * M * 0.75;
      c.globalAlpha = Math.min(1, wp * 2); c.strokeStyle = i % 5 ? "#ffffff" : NEONC; c.lineWidth = 0.8 + wp * 2;
      c.beginPath(); c.moveTo(cx + Math.cos(an) * d0, cy + Math.sin(an) * d0); c.lineTo(cx + Math.cos(an) * d0 * 1.12, cy + Math.sin(an) * d0 * 1.12); c.stroke(); }
    c.globalAlpha = 1; c.globalCompositeOperation = "source-over";
    var px = cx + Math.cos(t * 0.8) * w * 0.32, py = cy + Math.sin(t * 0.8) * h * 0.18;
    ell(c, px, py, M * 0.035, M * 0.035, "#ff8a3d"); ell(c, px, py, M * 0.06, M * 0.014, null, "rgba(255,210,63,.8)", 2, -0.3);
  }else if(r === "meteor"){
    var mg = c.createLinearGradient(0, 0, 0, h); mg.addColorStop(0, "#1a0402"); mg.addColorStop(1, "#5a1404"); c.fillStyle = mg; c.fillRect(0, 0, w, h);
    c.globalCompositeOperation = "lighter";
    var gl = c.createRadialGradient(cx, h, 0, cx, h, M * 0.6); gl.addColorStop(0, "rgba(255,77,26,.7)"); gl.addColorStop(1, "rgba(255,77,26,0)"); c.fillStyle = gl; c.fillRect(0, 0, w, h);
    for(i = 0; i < 7; i++){ var mp = (t * 0.45 + i / 7) % 1; rock(c, w * (0.2 + (i * 0.37) % 1) - mp * w * 0.3 + w * 0.3, -20 + mp * (h + 60), 2.5 + (i % 3) * 1.8, 30 + i * 8, 2.2); }
    for(i = 0; i < 30; i++){ var ep = (t * 0.6 + i / 30) % 1; c.globalAlpha = 1 - ep; ell(c, (i * 53) % w + Math.sin(t * 2 + i) * 6, h - ep * h, 1.6, 1.6, i % 2 ? "#ffb000" : "#ff4d1a"); }
  }else if(r === "extinct"){
    c.fillStyle = "#0c0806"; c.fillRect(0, 0, w, h);
    var am = c.createRadialGradient(cx, cy, 0, cx, cy, M * 0.55), k = 0.5 + 0.5 * Math.sin(t * 2.2);
    am.addColorStop(0, "rgba(255,176,0," + (0.45 + 0.25 * k) + ")"); am.addColorStop(0.5, "rgba(140,70,0,.35)"); am.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = am; c.fillRect(0, 0, w, h);
    c.strokeStyle = "rgba(244,233,208,.55)"; c.lineWidth = 1.6; c.lineCap = "round";
    for(i = 0; i < 6; i++){ var ca = i * 1.05 + 0.3; c.beginPath(); c.moveTo(cx + Math.cos(ca) * M * 0.12, cy + Math.sin(ca) * M * 0.12);
      for(var seg = 1; seg <= 4; seg++){ var rr2 = M * (0.12 + seg * 0.09); c.lineTo(cx + Math.cos(ca + Math.sin(seg * 3 + i) * 0.15) * rr2, cy + Math.sin(ca + Math.sin(seg * 3 + i) * 0.15) * rr2); } c.stroke(); }
    var rp2 = (t * 0.4) % 1; c.globalAlpha = 1 - rp2; ell(c, cx, cy, rp2 * M * 0.7, rp2 * M * 0.42, null, "#f4e9d0", 3); c.globalAlpha = 1;
    for(i = 0; i < 40; i++){ var ap = (t * 0.25 + i / 40) % 1; c.globalAlpha = 0.85 * Math.sin(ap * Math.PI);
      ell(c, (i * 71) % w + Math.sin(t + i) * 10, ap * h, 2.2, 1.4, i % 3 ? "#9a948e" : "#f4e9d0", null, 0, i); }
  }
  c.restore();
};
/* Cosmic and up: something around his car in the race */
A.aura = function(c, x, y, s, r){
  if(["cosmic", "meteor", "extinct"].indexOf(r) < 0) return;
  var t = A.t, i;
  c.save();
  if(r === "cosmic"){
    c.globalCompositeOperation = "lighter";
    for(i = 0; i < 10; i++){ var a = t * 1.6 + i * Math.PI / 5, z = 2 + (i % 3);
      c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 5 + i); ell(c, x + Math.cos(a) * 100 * s, y - 4 * s + Math.sin(a) * 34 * s, z * s * 1.6, z * s * 1.6, i % 3 ? "#ffffff" : "#8f7bff"); }
    c.globalAlpha = 0.5; ell(c, x, y - 4 * s, 100 * s, 34 * s, null, "#8f7bff", 2 * s);
  }else if(r === "meteor"){
    c.globalCompositeOperation = "lighter";
    for(i = 0; i < 16; i++){ var ep = (t * 1.2 + i / 16) % 1; c.globalAlpha = 1 - ep;
      ell(c, x - 80 * s + (i * 37 % 160) * s, y + 20 * s - ep * 70 * s, 3 * s, 3 * s, i % 2 ? "#ffb000" : "#ff4d1a"); }
  }else{
    for(i = 0; i < 14; i++){ var ap = (t * 0.6 + i / 14) % 1; c.globalAlpha = 0.9 * Math.sin(ap * Math.PI);
      ell(c, x - 90 * s + (i * 41 % 180) * s, y - 60 * s + ap * 80 * s, 3 * s, 2 * s, i % 3 ? "#9a948e" : "#f4e9d0"); }
    c.globalCompositeOperation = "lighter"; c.globalAlpha = 0.35 + 0.2 * Math.sin(t * 2.2);
    ell(c, x, y + 24 * s, 110 * s, 14 * s, "#ffb000");
  }
  c.restore();
};
A.crate = function(c, x, y, s, rarity){
  var col = A.rarityColor(rarity);
  c.save(); c.translate(x, y); c.scale(s, s);
  c.save(); c.globalCompositeOperation = "lighter";
  var g = c.createRadialGradient(0, -10, 4, 0, -10, 90); g.addColorStop(0, col); g.addColorStop(1, "rgba(0,0,0,0)");
  c.globalAlpha = 0.55; c.fillStyle = g; c.beginPath(); c.arc(0, -10, 90, 0, Math.PI * 2); c.fill();
  for(var k = 0; k < 8; k++){ var a = k * Math.PI / 4 + A.t * 0.6; c.globalAlpha = 0.25; poly(c, [0, -10, Math.cos(a - 0.08) * 120, -10 + Math.sin(a - 0.08) * 120, Math.cos(a + 0.08) * 120, -10 + Math.sin(a + 0.08) * 120], col); }
  c.restore();
  rr(c, -44, -44, 88, 64, 8, "#1b0f2e", col, 4);
  rr(c, -48, -52, 96, 16, 6, "#2a1446", col, 4);
  line(c, [-44, -10, 44, -10], col, 3); line(c, [0, -52, 0, 20], col, 3);
  ell(c, 0, -10, 10, 10, "#1b0f2e", col, 3);
  c.restore();
};

/* ---------------- train ---------------- */
A.train = function(c, x, y, s, t){
  t = t || 0;
  c.save(); c.translate(x, y); c.scale(s, s);
  line(c, [-20, 2, 460, 2], "#7d8b90", 4);
  /* carriage with the dino leaning out */
  rr(c, 0, -80, 190, 64, 8, TEAL, INK, 2);
  rr(c, -4, -88, 198, 12, 5, ORANGE, INK, 2);
  rr(c, 18, -66, 40, 30, 4, "#d8f1f6", INK, 2);
  rr(c, 132, -66, 40, 30, 4, "#d8f1f6", INK, 2);
  c.save(); rr(c, 72, -70, 48, 38, 4); c.clip(); rr(c, 72, -70, 48, 38, 4, "#d8f1f6"); c.restore();
  A.dino(c, 100, -54 + Math.sin(t * 6) * 1.5, 0.48, "lean");
  rr(c, 66, -34, 60, 10, 3, TEAL, INK, 2);
  wheel(c, 34, -8, 11); wheel(c, 156, -8, 11);
  line(c, [190, -26, 214, -26], INK, 4);
  /* engine */
  rr(c, 214, -74, 56, 58, 6, INK);
  rr(c, 220, -66, 40, 24, 4, "#d8f1f6");
  rr(c, 266, -54, 140, 38, 18, TEAL, INK, 2);
  line(c, [290, -54, 290, -16], ORANGE, 4); line(c, [340, -54, 340, -16], ORANGE, 4);
  rr(c, 368, -86, 18, 34, 3, INK);
  poly(c, [406, -18, 430, -4, 406, -4], ORANGE, INK, 2);
  for(var k = 0; k < 4; k++){ var ph = (t * 0.7 + k / 4) % 1; ell(c, 376 - ph * 120, -96 - ph * 40, 9 + ph * 16, 7 + ph * 12, "rgba(210,218,222," + (0.85 - ph * 0.85) + ")"); }
  [[240, -8, 13], [300, -10, 15], [350, -10, 15], [394, -8, 10]].forEach(function(w){
    ell(c, w[0], w[1], w[2], w[2], TYRE);
    var an = -t * 7; line(c, [w[0], w[1], w[0] + Math.cos(an) * w[2] * 0.8, w[1] + Math.sin(an) * w[2] * 0.8], "#c9d3d6", 2.5);
  });
  line(c, [300 + Math.cos(-t * 7) * 10, -10 + Math.sin(-t * 7) * 10, 350 + Math.cos(-t * 7) * 10, -10 + Math.sin(-t * 7) * 10], ORANGE, 3);
  c.restore();
};

/* ---------------- track ---------------- */
A.track = function(c, w, h, scroll, era){
  var g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#241538"); g.addColorStop(1, "#140a26");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  /* glowing edges */
  c.save(); c.shadowColor = PINK; c.shadowBlur = 12; c.fillStyle = PINK; c.fillRect(0, 0, w, 3); c.shadowColor = NEONC; c.fillStyle = NEONC; c.fillRect(0, h - 3, w, 3); c.restore();
  var dash = 46, doff = -((scroll * 1.0) % (dash * 2));
  c.save(); c.shadowColor = "rgba(255,255,255,.6)"; c.shadowBlur = 6; c.fillStyle = "rgba(255,255,255,.7)";
  for(var d = doff; d < w; d += dash * 2) c.fillRect(d, h / 2 - 2, dash, 4);
  c.restore();
  /* road reflections */
  c.fillStyle = "rgba(255,46,136,.05)"; for(var r = -((scroll * 0.5) % 180); r < w; r += 180) c.fillRect(r, 6, 60, h - 12);
};

/* neon tubes along the road edges: they glow, so they are drawn again after the light pass */
A.trackEdges = function(c, w, h){
  c.save(); c.shadowColor = PINK; c.shadowBlur = 12; c.fillStyle = PINK; c.fillRect(0, 0, w, 3); c.shadowColor = NEONC; c.fillStyle = NEONC; c.fillRect(0, h - 3, w, 3); c.restore();
};

/* ---------------- the card ---------------- */
A.card = function(o){
  o = o || {};
  var cv = (typeof document !== "undefined") ? document.createElement("canvas") : null;
  if(!cv) return null;
  cv.width = 1200; cv.height = 675;
  var c = cv.getContext("2d");
  A.skyline(c, 1200, 440, 200);
  c.fillStyle = NIGHT; c.fillRect(0, 440, 1200, 235);
  c.save(); c.translate(0, 440); A.track(c, 1200, 120, 60, 0); c.restore();
  /* skewed slab behind the words */
  c.save(); c.transform(1, 0, -0.18, 1, 0, 0);
  c.fillStyle = "rgba(20,10,38,.82)"; c.fillRect(110, 40, 560, 600);
  c.strokeStyle = PINK; c.lineWidth = 6; c.strokeRect(110, 40, 560, 600);
  c.restore();
  c.save(); c.translate(70, 160); c.transform(1, 0, -0.12, 1, 0, 0);
  var tg = c.createLinearGradient(0, -90, 0, 0); tg.addColorStop(0, SUN); tg.addColorStop(0.5, SUNO); tg.addColorStop(1, PINK);
  c.font = "900 112px Anton, Impact, 'Arial Black', sans-serif"; c.lineWidth = 10; c.strokeStyle = "#0d0618"; c.strokeText("TYPE REX", 0, 0);
  c.fillStyle = tg; c.fillText("TYPE REX", 0, 0);
  c.restore();
  c.fillStyle = NEONC; c.font = "700 34px 'Atkinson Hyperlegible', Arial, sans-serif";
  c.fillText((o.line || (o.mode === "longhaul" ? "Long haul" : o.mode === "sprint" ? "Sprint" : "Track")).toUpperCase(), 84, 214);
  if(o.mode === "longhaul") A.train(c, 600, 560, 1.25, 1.1);
  else if(o.mode === "sprint") A.dino(c, 930, 420, 2.4, "rawr", A.drip);
  else A.car(c, 880, 520, 2.4, o.car || "comet", o.paint || 0, "dino");
  c.fillStyle = "#fff"; c.font = "900 150px Anton, Impact, 'Arial Black', sans-serif";
  var big = o.wpm != null ? String(o.wpm) : (o.big || "TICKET");
  c.fillText(big, 84, 380);
  c.font = "700 36px 'Atkinson Hyperlegible', Arial, sans-serif"; c.fillStyle = "#ffd6ea";
  if(o.wpm != null) c.fillText("WORDS A MINUTE", 90, 430);
  if(o.acc != null){ c.fillStyle = SUN; c.fillText(o.acc + "% ACCURACY", 90, 486); }
  if(o.streak){ c.fillStyle = NEONC; c.fillText(o.streak + " CLEAN IN A ROW", 90, 540); }
  if(o.extra){ c.fillStyle = "#fff"; c.font = "700 30px 'Atkinson Hyperlegible', Arial, sans-serif"; c.fillText(o.extra, 90, 600); }
  return cv;
};

if(typeof module !== "undefined" && module.exports) module.exports = A;
else root.TypeRexArt = A;
})(this);
