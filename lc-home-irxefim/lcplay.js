/* ==========================================================
   LC at home - the activity play layer, his own version
   Same learning as the HQs (same activities, same questions,
   same steps), told a different way: each part of an activity
   is a small brick model on a booklet strip. Every right answer
   snaps the next brick on; the last question of a part (the
   boss round in the HQs) adds the gold top brick. At the end of
   a part the finished model is shown with its bag number.
   No sparks, no Bonnie, no rival. Replaces /egw/play.js and
   /egw/fun.js on LC's pages (the engine skips loading those
   when window.HQPlay already exists). ASCII only.
   ========================================================== */
(function(){
"use strict";
var INK = "#12304a";
var C = { teal: "#007291", orange: "#ef7724", yellow: "#f4c430", white: "#f4f8fb", grey: "#8c979b", cyan: "#20adca", glass: "#bfe6ef" };
/* small models, built bottom up: [w, d, h(plates), x, y, z, colour] */
var MODELS = [
  { name: "Rocket", b: [[2,2,1,0,0,0,"grey"],[2,2,3,0,1,0,"white"],[2,2,3,0,4,0,"teal"],[1,1,3,-1,1,0,"orange"],[1,1,3,2,1,1,"orange"],[2,2,3,0,7,0,"white"],[2,2,3,0,10,0,"glass"],[2,2,3,0,13,0,"orange"]] },
  { name: "Robot", b: [[1,2,3,0,0,0,"grey"],[1,2,3,2,0,0,"grey"],[3,2,3,0,3,0,"teal"],[3,2,3,0,6,0,"teal"],[1,1,3,-1,6,0,"orange"],[1,1,3,3,6,1,"orange"],[2,2,3,0,9,0,"white"],[1,1,3,1,12,1,"yellow"]] },
  { name: "Rover", b: [[4,2,1,0,1,0,"grey"],[1,1,3,-1,0,0,"grey"],[1,1,3,4,0,1,"grey"],[4,2,3,0,2,0,"white"],[2,2,3,1,5,0,"teal"],[1,2,3,0,5,0,"glass"],[1,1,3,3,5,0,"orange"],[2,1,1,1,8,0,"yellow"]] },
  { name: "Tower", b: [[3,3,1,0,0,0,"grey"],[2,2,3,0,1,0,"teal"],[2,2,3,0,4,0,"white"],[2,2,3,0,7,0,"teal"],[2,2,3,0,10,0,"glass"],[2,2,1,0,13,0,"orange"],[1,1,3,0,14,0,"white"],[1,1,3,1,14,1,"yellow"]] }
];
function shade(hex, f){
  var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  function c(v){ return Math.max(0, Math.min(255, Math.round(f > 0 ? v + (255 - v) * f : v * (1 + f)))); }
  return "rgb(" + c(r) + "," + c(g) + "," + c(b) + ")";
}
var S = 15, PH = 0.4;
function P(x, y, z, ox, oy){ return [(ox + (x - z) * 0.866 * S).toFixed(1), (oy + (x + z) * 0.5 * S - y * S).toFixed(1)]; }
function brick(b, ox, oy, mode, cls){
  /* mode: "on" built, "ghost" still to come, "gold" the top brick */
  var w = b[0], d = b[1], h = b[2] * PH * 3 / 3 * (1 / 1), x = b[3], y = b[4] * PH, z = b[5];
  h = b[2] * PH;
  var col = mode === "gold" ? "#f4c430" : C[b[6]] || "#888", ghost = mode === "ghost";
  var line = ghost ? "#9fb6c6" : INK, dash = "";
  function poly(pts, fill){ return '<polygon points="' + pts.map(function(p){ return P(p[0] + x, p[1] + y, p[2] + z, ox, oy).join(","); }).join(" ") + '" fill="' + fill + '" stroke="' + line + '" stroke-width="1.5" stroke-linejoin="round"' + dash + '/>'; }
  var top = ghost ? "#eef4f8" : shade(col, 0.3), right = ghost ? "#dde8ef" : col, left = ghost ? "#d0dee8" : shade(col, -0.25);
  if(b[6] === "glass" && !ghost){ top = "#e8f7fb"; right = "#bfe6ef"; left = "#9fd3e0"; }
  var s = '<g' + (cls ? ' class="' + cls + '"' : '') + '>' + poly([[w, 0, 0], [w, 0, d], [w, h, d], [w, h, 0]], right) + poly([[0, 0, d], [w, 0, d], [w, h, d], [0, h, d]], left) + poly([[0, h, 0], [w, h, 0], [w, h, d], [0, h, d]], top);
  if(!ghost) for(var i = 0; i < w; i++) for(var k = 0; k < d; k++){
    var a = P(x + i + 0.5, y + h, z + k + 0.5, ox, oy);
    s += '<ellipse cx="' + a[0] + '" cy="' + a[1] + '" rx="3.6" ry="2" fill="' + top + '" stroke="' + INK + '" stroke-width="1.1"/>';
  }
  return s + '</g>';
}
function modelSVG(m, built, gold, fresh, big){
  var out = "", n = m.b.length;
  m.b.forEach(function(b, i){
    var mode = i < built ? (gold && i === n - 1 ? "gold" : "on") : "ghost";
    /* big (the end of a part): every brick drops in, one after another */
    var cls = big ? "lcp-drop lcp-seq" : (i === fresh ? "lcp-drop" : "");
    out += brick(b, 72, 108, mode, cls).replace('<g class="lcp-drop lcp-seq">', '<g class="lcp-drop lcp-seq" style="animation-delay:' + (i * 0.12).toFixed(2) + 's">');
  });
  return '<svg viewBox="' + fitBox(m) + '"' + (big ? ' class="big"' : '') + ' aria-hidden="true">' + out + '</svg>';
}
/* a square picture box that holds the whole model (every brick, studs and outline), so nothing is cut off */
function fitBox(m){
  var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  m.b.forEach(function(b){
    var w = b[0], d = b[1], h = b[2] * PH, x = b[3], y = b[4] * PH, z = b[5];
    [0, w].forEach(function(dx){ [0, d].forEach(function(dz){ [0, h].forEach(function(dy){
      var p = P(x + dx, y + dy, z + dz, 72, 108), px = +p[0], py = +p[1];
      if(px < x0) x0 = px; if(px > x1) x1 = px; if(py < y0) y0 = py; if(py > y1) y1 = py;
    }); }); });
  });
  y0 -= 4; /* studs stand a little proud of the top */
  var side = Math.max(x1 - x0, y1 - y0) + 10, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  return [(cx - side / 2).toFixed(1), (cy - side / 2).toFixed(1), side.toFixed(1), side.toFixed(1)].join(" ");
}

/* how many bricks each part of this activity has, kept on the device with the activity's own saves */
var KEY = (window.HQ && window.HQ.prefix || "b5.lchome.") + "build." + location.pathname.replace(/^.*\//, "").replace(/\.html$/, "") + ".v1";
function load(){ try{ return JSON.parse(localStorage.getItem(KEY) || "{}"); }catch(e){ return {}; } }
function save(o){ try{ localStorage.setItem(KEY, JSON.stringify(o)); }catch(e){} }
var store = load(), cur = { k: 0, boss: false, card: null };
function partOf(k){ var p = store[k] || (store[k] = { n: 0, gold: false }); return p; }
function modelOf(k){ return MODELS[k % MODELS.length]; }

/* sound: the same brick click as the space port */
var AC = null;
function click(hi){
  try{
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    var o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime;
    o.type = "triangle"; o.frequency.setValueAtTime(hi ? 960 : 520, t); o.frequency.exponentialRampToValueAtTime(hi ? 620 : 300, t + 0.08);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + 0.14);
  }catch(e){}
}

var css = document.createElement("style");
css.textContent =
  ".lcp-strip{display:flex;align-items:center;gap:16px;margin:0 0 14px;padding:6px 28px;border-bottom:2px solid " + INK + ";background:linear-gradient(#e8f1f6,#dbe8f0)}" +
  ".lcp-strip svg{width:132px;height:132px;flex:none}" +
  ".lcp-strip .lcp-bagno{margin-left:auto;display:flex;align-items:center;gap:8px}" +
  ".lcp-strip .lcp-bagno svg{width:44px;height:52px}" +
  ".lcp-strip .lcp-count{display:flex;gap:4px;flex-wrap:wrap;max-width:240px}" +
  ".lcp-strip .lcp-count i{width:18px;height:12px;border:2px solid " + INK + ";background:#f4f8fb}" +
  ".lcp-strip .lcp-count i.on{background:#007291}.lcp-strip .lcp-count i.gold{background:#f4c430}" +
  ".lcp-drop{animation:lcpDrop .38s cubic-bezier(.2,.9,.3,1.3)}" +
  ".lcp-mini{position:fixed !important;z-index:2147482500 !important;top:6px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:6px;height:54px;padding:0 12px 0 4px;background:#f4f8fb;border:2px solid " + INK + ";box-shadow:0 3px 0 " + INK + ";border-radius:3px}" +
  ".lcp-mini[hidden]{display:none !important}" +
  ".lcp-mini svg{width:50px;height:50px;flex:none}" +
  ".lcp-mini b{font:800 1.5rem/1 'Barlow Condensed',sans-serif;color:" + INK + "}.lcp-mini b span{color:#007291;font-size:1.8rem}" +
  ".lcp-mini.lcp-pop{animation:lcpPop .45s cubic-bezier(.2,.9,.3,1.4)}@keyframes lcpPop{0%{transform:translateX(-50%) scale(1)}40%{transform:translateX(-50%) scale(1.25)}100%{transform:translateX(-50%) scale(1)}}" +
  ".lcp-flybrick{position:fixed !important;z-index:2147482600 !important;width:50px;height:42px;pointer-events:none;filter:drop-shadow(0 5px 0 rgba(18,48,74,.28)) drop-shadow(0 0 10px rgba(255,255,255,.9))}.lcp-flybrick svg{width:50px;height:42px;display:block}" +
  "@media (min-width:900px){.lcp-mini{top:4px;height:60px}.lcp-mini svg{width:56px;height:56px}.lcp-mini b{font-size:1.7rem}.lcp-mini b span{font-size:2rem}}" +
  "@keyframes lcpDrop{0%{transform:translateY(-40px);opacity:0}70%{transform:translateY(3px);opacity:1}100%{transform:none}}" +
  ".lcp-strip.wob svg{animation:lcpWob .4s ease}@keyframes lcpWob{25%{transform:rotate(-3deg)}75%{transform:rotate(3deg)}}" +
  ".lcp-end{display:flex;align-items:center;gap:18px;margin:16px 28px 0;padding:14px;background:#e8f1f6;border:2px solid " + INK + "}" +
  ".lcp-end svg.big{width:190px;height:190px;flex:none}" +
  ".lcp-endname{display:flex;flex-direction:column;align-items:flex-start;gap:6px}.lcp-endname svg{width:46px;height:54px}" +
  ".lcp-seq{animation-fill-mode:both}" +
  ".lcp-end b{font:800 1.9rem/1.05 'Barlow Condensed','Arial Narrow',sans-serif;color:" + INK + "}" +
  "@media (max-width:600px){.lcp-strip{padding:8px 14px}.lcp-strip svg{width:84px;height:84px}.lcp-end{margin:14px 14px 0}}" +
  "@media (prefers-reduced-motion:reduce){.lcp-drop,.lcp-strip.wob svg,.lcp-mini.lcp-pop{animation:none}}";
(document.head || document.documentElement).appendChild(css);

function bagSVG(n){
  return '<svg viewBox="0 0 46 54" aria-hidden="true"><path d="M7 17h32l4 34H3z" fill="#ef7724" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<path d="M15 17v-5a8 8 0 0 1 16 0v5" fill="none" stroke="' + INK + '" stroke-width="2.4"/>' +
    '<text x="23" y="44" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="19" fill="#fff">' + n + '</text></svg>';
}
function drawStrip(fresh){
  var card = cur.card; if(!card) return;
  var strip = card.querySelector(".lcp-strip");
  if(!strip){ strip = document.createElement("div"); strip.className = "lcp-strip"; card.insertBefore(strip, card.firstChild); }
  var p = partOf(cur.k), m = modelOf(cur.k), n = m.b.length, built = Math.min(n, p.n);
  var pips = ""; for(var i = 0; i < n; i++) pips += '<i class="' + (i < built ? (p.gold && i === n - 1 ? "gold" : "on") : "") + '"></i>';
  strip.setAttribute("aria-label", built + " of " + n + " bricks");
  strip.innerHTML = modelSVG(m, built, p.gold, fresh) + '<span class="lcp-bagno">' + bagSVG(cur.k + 1) + '</span>';
}

/* the part's model, always in view: pinned in the middle of the top bar */
function miniEl(){
  var el = document.querySelector(".lcp-mini");
  if(!el){ el = document.createElement("div"); el.className = "lcp-mini"; el.setAttribute("role", "img"); document.body.appendChild(el); }
  return el;
}
function drawMini(fresh){
  var el = miniEl(), p = partOf(cur.k), m = modelOf(cur.k), n = m.b.length, built = Math.min(n, p.n);
  el.hidden = false;
  el.setAttribute("aria-label", m.name + ": " + built + " of " + n + " bricks");
  el.innerHTML = modelSVG(m, built, p.gold, fresh) + '<b><span>' + built + '</span>/' + n + '</b>';
}
/* a right answer: a brick of the model's own colour pops out of the answer and flies up into the model */
function fly(fresh){
  window.__lcpFlew = (window.__lcpFlew || 0) + 1;
  var m = modelOf(cur.k), b = m.b[fresh] || m.b[0], col = (cur.gold && fresh === m.b.length - 1) ? "#f4c430" : (b && C[b[6]]) || "#007291";
  var from = document.querySelector(".lcq-slot .lcq-tile.lcq-ok, .lcq-ok, #checkBtn, #nextBtn"), to = miniEl();
  var still = false; try{ still = matchMedia("(prefers-reduced-motion: reduce)").matches; }catch(e){}
  function land(){ drawMini(fresh); to.classList.remove("lcp-pop"); void to.offsetWidth; to.classList.add("lcp-pop"); click(true); }
  if(!from || still || !document.body.animate){ land(); return; }
  var a = from.getBoundingClientRect(), z = to.getBoundingClientRect();
  if(a.bottom < 0 || a.top > innerHeight) a = { left: innerWidth / 2 - 20, top: innerHeight * 0.6, width: 40, height: 30 };
  var fx = document.createElement("div"); fx.className = "lcp-flybrick";
  /* a solid 3D brick (top, front and side faces) so even a white or grey brick reads against the page */
  var tp = shade(col, 0.3), sd = shade(col, -0.25), K = 'stroke="#12304a" stroke-width="2" stroke-linejoin="round"';
  if(col === "#ffffff" || col === "#fff"){ tp = "#ffffff"; sd = "#c9d6df"; }
  fx.innerHTML = '<svg viewBox="0 0 50 42" aria-hidden="true">' +
    '<path d="M3 15 L13 5 L47 5 L37 15 Z" fill="' + tp + '" ' + K + '/>' +
    '<path d="M37 15 L47 5 L47 27 L37 37 Z" fill="' + sd + '" ' + K + '/>' +
    '<rect x="3" y="15" width="34" height="22" fill="' + col + '" ' + K + '/>' +
    '<ellipse cx="17" cy="10" rx="5" ry="2.4" fill="' + col + '" ' + K + '/><ellipse cx="33" cy="10" rx="5" ry="2.4" fill="' + col + '" ' + K + '/>' +
    '<path d="M7 19 L7 32" stroke="#ffffff" stroke-opacity=".55" stroke-width="2.4" stroke-linecap="round"/></svg>';
  var sx = a.left + a.width / 2 - 25, sy = a.top + a.height / 2 - 21, ex = z.left + 34 - 25, ey = z.top + z.height / 2 - 21;
  fx.style.left = sx + "px"; fx.style.top = sy + "px";
  document.body.appendChild(fx);
  var dx = ex - sx, dy = ey - sy, an = fx.animate([
    { transform: "translate(0,0) scale(.6) rotate(0deg)", opacity: 0 },
    { transform: "translate(0,-26px) scale(1.25) rotate(-10deg)", opacity: 1, offset: .18 },
    { transform: "translate(" + (dx * .55) + "px," + (dy * .55 - 40) + "px) scale(1.05) rotate(8deg)", offset: .6 },
    { transform: "translate(" + dx + "px," + dy + "px) scale(.5) rotate(0deg)", opacity: 1 }
  ], { duration: 760, easing: "cubic-bezier(.3,.7,.4,1)" });
  an.onfinish = function(){ fx.remove(); land(); };
}

function step(card, info){
  cur.card = card; cur.k = info.k || 0; cur.boss = !!info.boss;
  var old = card.querySelector(".hp-scene"); if(old) old.remove();
  drawStrip(-1); drawMini(-1);
}
function result(info){
  var p = partOf(cur.k), m = modelOf(cur.k), n = m.b.length;
  if(info.status === "right1" || info.status === "right2"){
    var fresh = Math.min(n - 1, p.n);
    if(info.boss){ p.n = n; p.gold = true; fresh = n - 1; } else p.n = Math.min(n - 1, p.n + 1);
    cur.gold = p.gold;
    save(store); drawStrip(fresh); fly(fresh);
  }else{
    var s = cur.card && cur.card.querySelector(".lcp-strip");
    if(s){ s.classList.remove("wob"); void s.offsetWidth; s.classList.add("wob"); }
  }
}
function chunkEnd(card, info){
  var k = info.k || 0, p = partOf(k), m = modelOf(k);
  var mi = document.querySelector(".lcp-mini"); if(mi) mi.hidden = true;
  if(!p.gold){ p.n = m.b.length; p.gold = false; save(store); }
  [].forEach.call(card.querySelectorAll(".hp-trot,.hp-unlock,.hp-endhost,.lcp-end"), function(el){ el.remove(); });
  /* "chunk" is our word, not LC's */
  [].forEach.call(card.querySelectorAll("h1,h2,h3,p,b,strong"), function(el){ if(/^\s*Chunk done\.?\s*$/.test(el.textContent)) el.textContent = "Part done."; });
  var end = document.createElement("div"); end.className = "lcp-end";
  end.innerHTML = modelSVG(m, m.b.length, p.gold, -1, true) + '<span class="lcp-endname">' + bagSVG(k + 1) + '<b>' + m.name + ' built</b></span>';
  var wrap = card.querySelector(".stampwrap");
  if(wrap) wrap.parentNode.insertBefore(end, wrap.nextSibling); else card.appendChild(end);
  click(true);
}
window.HQPlay = { unit: function(){ return "Part"; }, step: step, result: result, chunkEnd: chunkEnd, click: click,
  world: { id: "lc", unit: "Part", game: "", unlocks: [] }, worlds: {}, rival: null, v: 1 };
})();
