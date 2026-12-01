/* ==========================================================
   Type Rex - dynamic lighting for the race (canvas 2D)
   The race gets darker from dusk to night as LP moves up the
   track. Everything sits in that dark unless a light finds it.
   TypeRexLight.ambient(prog)     -> darkness 0.28 (dusk) .. 0.62 (night)
   TypeRexLight.lamps(W, scroll)  -> x of each streetlamp, scrolling with the road
   TypeRexLight.build(scene)      -> [light]
     scene: { W, H, t, scroll, heat, nitro (secs since, or null), finale,
              finishX, cars: [{ x, y, sc, col, me, boss, boost }] }
     light: { kind: cone|pool|flash, tag, x, y, r, len, spread, col, a }
   TypeRexLight.render(ctx, W, H, lights, dark)
     darkness layer with every light cut out of it, then the
     colour of each light added on top.
   No strobing: one nitro flash that fades; the finish pulse is
   slow (FINISH_HZ). ASCII only.
   ========================================================== */
(function(root){
"use strict";
var PINK = "#ff2e88", CYAN = "#2de2e6", GOLD = "#ffc53d", HEAD = "#fff3c4";
var LAMP_GAP = 300, FINISH_HZ = 1.2, FLASH_SECS = 1;

function clamp(v, a, b){ return v < a ? a : v > b ? b : v; }
function ambient(prog){ return 0.28 + 0.34 * clamp(prog || 0, 0, 1); }

function lamps(W, scroll){
  var span = W + LAMP_GAP, out = [];
  for(var i = 0; i * LAMP_GAP < span; i++){
    var x = (((i * LAMP_GAP - (scroll || 0)) % span) + span) % span - 150;
    out.push(x);
  }
  return out;
}

function build(s){
  var out = [], t = s.t || 0, H = s.H || 374;
  lamps(s.W || 1180, s.scroll || 0).forEach(function(x, i){
    out.push({ kind: "pool", tag: "lamp", x: x, y: i % 2 ? H : 0, r: 170, col: i % 2 ? CYAN : PINK, a: 0.5 });
  });
  (s.cars || []).forEach(function(c){
    var sc = c.sc || 0.6, boost = !!c.boost;
    out.push({ kind: "cone", tag: c.me ? "mine" : "", x: c.x + 80 * sc, y: c.y, len: (boost ? 520 : 330) * sc, spread: 0.28, col: HEAD, a: c.me ? 0.9 : 0.55 });
    out.push({ kind: "pool", tag: "under", x: c.x, y: c.y + 26 * sc, r: 130 * sc, col: c.col || PINK, a: c.me ? 0.8 : 0.45 });
    if(c.me){
      var heat = clamp(s.heat || 0, 0, 4);
      out.push({ kind: "pool", tag: "key", x: c.x, y: c.y - 10 * sc, r: (170 + heat * 28) * sc, col: c.col || PINK, a: 0.75 });
    }
    if(c.boss){
      out.push({ kind: "pool", tag: "boss", x: c.x, y: c.y, r: 190 * sc, col: GOLD, a: 0.45 + 0.25 * Math.sin(t * Math.PI * 2 * 0.9) * 0.5 + 0.125 });
    }
  });
  if(s.nitro != null && s.nitro >= 0 && s.nitro < FLASH_SECS){
    out.push({ kind: "flash", tag: "nitro", a: 0.35 * (1 - s.nitro / FLASH_SECS), col: CYAN });
  }
  if(s.finale){
    var p = 0.5 + 0.5 * Math.sin(t * Math.PI * 2 * FINISH_HZ);
    out.push({ kind: "pool", tag: "finish", x: s.finishX || (s.W || 1180) - 64, y: H / 2, r: 200 + 40 * p, col: "#ffffff", a: 0.35 + 0.3 * p });
  }
  return out;
}

function rgba(hex, a){
  var h = String(hex || "#ffffff").replace("#", "");
  if(h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  var n = parseInt(h, 16);
  if(!isFinite(n)) return "rgba(255,255,255," + a + ")";
  return "rgba(" + ((n >> 16) & 255) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")";
}

function shapeLight(c, l, col, a, W, H){
  if(a <= 0) return;
  if(l.kind === "flash"){ c.fillStyle = rgba(col, a); c.fillRect(0, 0, W, H); return; }
  if(l.kind === "pool"){
    var g = c.createRadialGradient(l.x, l.y, 0, l.x, l.y, l.r);
    g.addColorStop(0, rgba(col, a)); g.addColorStop(0.55, rgba(col, a * 0.45)); g.addColorStop(1, rgba(col, 0));
    c.fillStyle = g; c.beginPath(); c.arc(l.x, l.y, l.r, 0, Math.PI * 2); c.fill();
    return;
  }
  /* cone: a fan of light from the headlamp, fading with distance */
  var half = l.len * l.spread, lg = c.createLinearGradient(l.x, l.y, l.x + l.len, l.y);
  lg.addColorStop(0, rgba(col, a)); lg.addColorStop(0.5, rgba(col, a * 0.35)); lg.addColorStop(1, rgba(col, 0));
  c.fillStyle = lg; c.beginPath(); c.moveTo(l.x, l.y - 4); c.lineTo(l.x + l.len, l.y - half); c.lineTo(l.x + l.len, l.y + half); c.lineTo(l.x, l.y + 4); c.closePath(); c.fill();
  var hg = c.createRadialGradient(l.x, l.y, 0, l.x, l.y, 26);
  hg.addColorStop(0, rgba(col, a)); hg.addColorStop(1, rgba(col, 0));
  c.fillStyle = hg; c.beginPath(); c.arc(l.x, l.y, 26, 0, Math.PI * 2); c.fill();
}

var layer = null;
function render(c, W, H, lights, dark){
  if(typeof document === "undefined") return;
  if(!layer) layer = document.createElement("canvas");
  if(layer.width !== W || layer.height !== H){ layer.width = W; layer.height = H; }
  var lc = layer.getContext("2d");
  lc.globalCompositeOperation = "source-over"; lc.clearRect(0, 0, W, H);
  lc.fillStyle = "rgba(6,2,20," + clamp(dark, 0, 0.95) + ")"; lc.fillRect(0, 0, W, H);
  lc.globalCompositeOperation = "destination-out";
  lights.forEach(function(l){ shapeLight(lc, l, "#ffffff", l.a, W, H); });
  lc.globalCompositeOperation = "source-over";
  c.drawImage(layer, 0, 0);
  c.save(); c.globalCompositeOperation = "lighter";
  lights.forEach(function(l){ shapeLight(c, l, l.col, l.kind === "flash" ? l.a * 0.45 : l.a * 0.22, W, H); });
  c.restore();
}

var TypeRexLight = { ambient: ambient, lamps: lamps, build: build, render: render, rgba: rgba, FINISH_HZ: FINISH_HZ };
if(typeof module !== "undefined" && module.exports) module.exports = TypeRexLight;
else root.TypeRexLight = TypeRexLight;
})(this);
