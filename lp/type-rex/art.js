/* ==========================================================
   Type Rex - everything drawn in code (canvas)
   TypeRexArt.dino(ctx, x, y, s, pose)        pose: drive|rawr|wave|lean
     The hero: teal dinosaur, round glasses, orange and black stripy
     beanie with a bobble, two dark dot eyes. x, y = middle of body.
   TypeRexArt.car(ctx, x, y, s, carId, paint, driver)
     driver: "dino" | "jay" | "bonnie" | "ghost" | null. x, y = car middle.
   TypeRexArt.jay(ctx, x, y, s)      head and shoulders
   TypeRexArt.bonnie(ctx, x, y, s)   brown toy poodle, no tail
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

var A = { t: 0 };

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
function beanie(c){
  /* dome over the top of the head, stripes clipped inside */
  c.save();
  c.beginPath(); c.ellipse(32, -60, 29, 25, -0.12, Math.PI * 1.02, Math.PI * 1.98); c.closePath();
  c.save(); c.clip();
  for(var i = 0; i < 9; i++){ c.fillStyle = i % 2 ? BLACK : ORANGE; c.fillRect(-5, -92 + i * 6, 80, 6); }
  c.restore();
  c.beginPath(); c.ellipse(32, -60, 29, 25, -0.12, Math.PI * 1.02, Math.PI * 1.98); c.closePath();
  c.strokeStyle = BLACK; c.lineWidth = 2; c.stroke();
  /* folded brim */
  c.save(); c.translate(32, -60); c.rotate(-0.12);
  rr(c, -31, -5, 62, 11, 5, ORANGE, BLACK, 2);
  for(var k = -26; k < 28; k += 6) line(c, [k, -3, k, 4], "#c95d12", 1.6);
  c.restore();
  /* bobble */
  ell(c, 27, -88, 8.5, 8, ORANGE, BLACK, 2);
  ell(c, 24, -91, 2.4, 2, "#ffb27a");
  c.restore();
}
function glasses(c){
  line(c, [17, -47, 28, -46], BLACK, 2.4);
  ell(c, 37, -46, 9.5, 9.5, "rgba(255,255,255,0.45)", BLACK, 3);
  ell(c, 57, -44, 8, 8.5, "rgba(255,255,255,0.45)", BLACK, 3);
  line(c, [46.5, -46, 49, -46], BLACK, 3);
  ell(c, 38, -45, 3.2, 3.4, INK); ell(c, 39, -46.3, 1, 1, "#fff");
  ell(c, 57.5, -43.5, 2.8, 3, INK); ell(c, 58.4, -44.6, 0.9, 0.9, "#fff");
}
function head(c, pose){
  ell(c, 30, -40, 33, 26, TEAL, null, 0, -0.08);
  ell(c, 55, -33, 21, 15, TEAL, null, 0, 0.05);
  ell(c, 66, -38, 1.8, 1.4, TEAL_D);
  ell(c, 20, -30, 5, 3.5, "rgba(255,143,163,0.55)");
  if(pose === "rawr"){
    poly(c, [44, -30, 74, -32, 70, -18, 50, -17], INK);
    poly(c, [48, -29, 52, -24, 56, -29], "#fff"); poly(c, [60, -30, 64, -25, 68, -30], "#fff");
    ell(c, 60, -20, 7, 3, "#ff8fa3");
  }else{
    c.beginPath(); c.moveTo(50, -27); c.quadraticCurveTo(60, -21, 70, -27);
    c.strokeStyle = INK; c.lineWidth = 2.4; c.lineCap = "round"; c.stroke();
  }
  glasses(c);
  beanie(c);
}
A.dino = function(c, x, y, s, pose){
  pose = pose || "drive";
  c.save(); c.translate(x, y); c.scale(s, s);
  /* tail */
  c.beginPath(); c.moveTo(-28, -10); c.quadraticCurveTo(-62, -4, -78, 14); c.quadraticCurveTo(-56, 16, -26, 20); c.closePath();
  c.fillStyle = TEAL; c.fill();
  /* back leg, spikes, body, belly, front leg */
  rr(c, -24, 14, 15, 24, 7, TEAL_D);
  [[-34, -10], [-24, -22], [-11, -29], [3, -31]].forEach(function(p, i){
    poly(c, [p[0] - 6, p[1] + 4, p[0], p[1] - 9 + i, p[0] + 7, p[1] + 3], TEAL_L);
  });
  ell(c, 0, 0, 38, 30, TEAL);
  ell(c, 9, 8, 22, 18, BELLY);
  rr(c, 4, 16, 15, 24, 7, TEAL);
  ell(c, 12, 39, 10, 4, TEAL_D); ell(c, -16, 38, 10, 4, TEAL_D);
  /* head, tipped back to rawr */
  c.save();
  if(pose === "rawr"){ c.translate(18, -18); c.rotate(-0.28); c.translate(-18, 18); }
  if(pose === "lean"){ c.translate(18, -18); c.rotate(0.12); c.translate(-18, 18); }
  head(c, pose);
  c.restore();
  /* arm */
  var arm = pose === "drive" ? [18, -4, 32, 2, 46, -4] : pose === "wave" || pose === "lean" ? [26, -2, 46, -10, 58, -30] :
    [18, -4, 30, 6, 38, 2];
  line(c, arm, TEAL_D, 8);
  ell(c, arm[4], arm[5], 4.5, 4.5, TEAL_D);
  c.restore();
};

/* ---------------- cameos ---------------- */
A.jay = function(c, x, y, s){
  c.save(); c.translate(x, y); c.scale(s, s);
  rr(c, -30, 22, 60, 40, 18, "#2f6f86");
  ell(c, 0, 0, 24, 28, "#f1c7a5");
  ell(c, -24, 2, 5, 7, "#e9b48f"); ell(c, 24, 2, 5, 7, "#e9b48f");
  /* messy brown hair */
  [[-20, -20, 11], [-8, -27, 12], [6, -28, 12], [18, -21, 11], [-24, -8, 7], [24, -9, 7], [0, -33, 8], [-15, -31, 7], [14, -32, 7]].forEach(function(h){
    ell(c, h[0], h[1], h[2], h[2] * 0.85, "#6b4226");
  });
  /* big eyebrows */
  line(c, [-15, -9, -4, -11], "#4a2d18", 4.5);
  line(c, [4, -11, 15, -9], "#4a2d18", 4.5);
  ell(c, -9, -2, 2.6, 2.8, INK); ell(c, 9, -2, 2.6, 2.8, INK);
  c.beginPath(); c.moveTo(-8, 11); c.quadraticCurveTo(0, 17, 8, 11);
  c.strokeStyle = INK; c.lineWidth = 2.4; c.lineCap = "round"; c.stroke();
  c.restore();
};
A.bonnie = function(c, x, y, s){
  c.save(); c.translate(x, y); c.scale(s, s);
  var B = "#a8714a", BD = "#8a5a37";
  ell(c, 0, 14, 20, 16, B);
  [[-12, 8], [12, 8], [-14, 20], [14, 20], [0, 4]].forEach(function(p){ ell(c, p[0], p[1], 8, 8, B); });
  rr(c, -12, 22, 8, 14, 4, BD); rr(c, 4, 22, 8, 14, 4, BD);
  ell(c, 0, -14, 15, 14, B);
  [[-10, -24], [0, -28], [10, -24], [-6, -30], [6, -30]].forEach(function(p){ ell(c, p[0], p[1], 7, 7, B); });
  ell(c, -15, -10, 6, 11, BD); ell(c, 15, -10, 6, 11, BD);
  ell(c, 0, -7, 8, 6, "#c48a5f");
  ell(c, -6, -16, 2.2, 2.4, INK); ell(c, 6, -16, 2.2, 2.4, INK);
  ell(c, 0, -9, 2.6, 2, INK);
  c.restore();
};

/* ---------------- cars ---------------- */
A.paints = [[TEAL, ORANGE, "Base 5"], [ORANGE, BLACK, "Beanie"], [TEAL_L, TEAL_D, "Glacier"], [SUN, INK, "Bumblebee"], ["#6b3fa0", TEAL_L, "Plum"]];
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
  { id: "rex", name: "Rex Mobile", unlock: { best: 40 } }
];
function wheel(c, x, y, r){
  ell(c, x, y, r, r, TYRE);
  ell(c, x, y, r * 0.5, r * 0.5, "#c9d3d6");
  var a = -(A.t * 8) % (Math.PI * 2);
  line(c, [x + Math.cos(a) * r * 0.45, y + Math.sin(a) * r * 0.45, x - Math.cos(a) * r * 0.45, y - Math.sin(a) * r * 0.45], "#7d8b90", 2);
}
function driverAt(c, who, dx, dy){
  if(who === "dino") A.dino(c, dx, dy, 0.5, "drive");
  else if(who === "ghost"){ c.save(); c.globalAlpha = 0.45; A.dino(c, dx, dy, 0.5, "drive"); c.restore(); }
  else if(who === "jay") A.jay(c, dx + 4, dy - 10, 0.62);
  else if(who === "bonnie") A.bonnie(c, dx + 4, dy - 4, 0.62);
}
A.car = function(c, x, y, s, id, paint, driver){
  var P = A.paints[paint || 0] || A.paints[0], M = P[0], T = P[1];
  c.save(); c.translate(x, y); c.scale(s, s);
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
  g.addColorStop(0, "#3e4d52"); g.addColorStop(1, "#2c393d");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  var kerb = 14, off = -(scroll % (kerb * 2));
  for(var x = off; x < w; x += kerb * 2){
    c.fillStyle = ORANGE; c.fillRect(x, 0, kerb, 5); c.fillRect(x, h - 5, kerb, 5);
    c.fillStyle = "#fff"; c.fillRect(x + kerb, 0, kerb, 5); c.fillRect(x + kerb, h - 5, kerb, 5);
  }
  var dash = 40, doff = -((scroll * 1.0) % (dash * 2));
  c.fillStyle = "rgba(255,255,255,0.55)";
  for(var d = doff; d < w; d += dash * 2) c.fillRect(d, h / 2 - 2, dash, 4);
};

/* ---------------- the card ---------------- */
A.card = function(o){
  o = o || {};
  var cv = (typeof document !== "undefined") ? document.createElement("canvas") : null;
  if(!cv) return null;
  cv.width = 1200; cv.height = 675;
  var c = cv.getContext("2d");
  c.fillStyle = PAPER; c.fillRect(0, 0, 1200, 675);
  var wash = c.createRadialGradient(950, 120, 40, 950, 120, 520); wash.addColorStop(0, "rgba(239,119,36,0.22)"); wash.addColorStop(1, "rgba(239,119,36,0)");
  c.fillStyle = wash; c.fillRect(0, 0, 1200, 675);
  var wash2 = c.createRadialGradient(160, 600, 40, 160, 600, 520); wash2.addColorStop(0, "rgba(0,114,145,0.2)"); wash2.addColorStop(1, "rgba(0,114,145,0)");
  c.fillStyle = wash2; c.fillRect(0, 0, 1200, 675);
  for(var i = 0; i < 1400; i++){ c.fillStyle = "rgba(10,47,56," + (Math.random() * 0.05) + ")"; c.fillRect(Math.random() * 1200, Math.random() * 675, 2, 2); }
  c.save(); c.translate(600, 337); c.rotate(-0.012); rr(c, -560, -300, 1120, 600, 28, null, INK, 5); c.restore();
  c.fillStyle = INK; c.font = "900 92px Archivo, 'Archivo Black', Arial Black, sans-serif"; c.textBaseline = "alphabetic";
  c.fillText("TYPE REX", 80, 150);
  c.fillStyle = ORANGE; c.font = "700 34px 'Atkinson Hyperlegible', Arial, sans-serif";
  c.fillText(o.line || (o.mode === "longhaul" ? "Long haul" : o.mode === "sprint" ? "Sprint" : "Track"), 84, 200);
  if(o.mode === "longhaul"){
    A.train(c, 560, 600, 1.25, 1.1);
    c.fillStyle = INK; c.font = "900 58px Archivo, Arial Black, sans-serif";
    c.fillText(o.big || "TICKET", 84, 320);
  }else if(o.mode === "sprint"){
    A.dino(c, 900, 400, 2.4, "rawr");
  }else{
    rr(c, 560, 470, 600, 90, 12, "#33464b");
    A.car(c, 860, 470, 2.4, o.car || "comet", o.paint || 0, "dino");
  }
  c.fillStyle = INK; c.font = "900 120px Archivo, Arial Black, sans-serif";
  if(o.wpm != null) c.fillText(String(o.wpm), 84, o.mode === "longhaul" ? 450 : 360);
  c.font = "700 40px 'Atkinson Hyperlegible', Arial, sans-serif";
  if(o.wpm != null) c.fillText("words a minute", 90, o.mode === "longhaul" ? 500 : 410);
  if(o.acc != null){ c.fillStyle = TEAL; c.fillText(o.acc + "% accuracy", 90, o.mode === "longhaul" ? 552 : 470); }
  if(o.extra){ c.fillStyle = INK; c.font = "700 32px 'Atkinson Hyperlegible', Arial, sans-serif"; c.fillText(o.extra, 90, 600); }
  return cv;
};

if(typeof module !== "undefined" && module.exports) module.exports = A;
else root.TypeRexArt = A;
})(this);
