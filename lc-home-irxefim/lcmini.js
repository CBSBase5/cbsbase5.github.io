/* ==========================================================
   LC at home: a mini challenge at the end of each part (11 Dec 2026)

   Optional, about 30 seconds, no reading. Three games take turns by part:
     stack   tap to drop the sliding brick on the tower; what hangs over falls off
     dock    steer the little ship to catch bricks and dodge space rocks
     sort    tap the crate that matches the falling brick (colour and stud count)
   Beat your best. One more go is allowed, then it is back to learning.
   Each play is logged for the day (LCDay.noteMini) so the time stays honest.
   Offered from LCFun's chunkEnd. ASCII only.
   ========================================================== */
(function(){
"use strict";
if(window.LCMini) return;

var HQ = window.HQ || {}, PREFIX = HQ.prefix || "b5.lchome.", DAYPAGE = PREFIX === "b5.lchome.";
var KEY = PREFIX + "mini.v1", GAMES = ["stack", "dock", "sort"], DUR = 30;
var C = { page: "#d6e4ee", sheet: "#f4f8fb", ink: "#12304a", ink2: "#3d5a70", teal: "#007291", orange: "#ef7724", yellow: "#f4c430", rule: "#8fa9bb", white: "#ffffff", rock: "#9aa9b5" };
var d = document;

function el(tag, cls, html){ var e = d.createElement(tag); if(cls) e.className = cls; if(html != null) e.innerHTML = html; return e; }
function readJ(k, dflt){ try{ var v = JSON.parse(localStorage.getItem(k) || "null"); return v == null ? dflt : v; }catch(e){ return dflt; } }
function writeJ(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
function click(hi){ try{ if(window.HQPlay && HQPlay.click) HQPlay.click(hi); }catch(e){} }
function best(g){ return +(readJ(KEY, {})[g] || 0); }

/* ---------- pictures for the buttons and cards ---------- */
var PIC = {
  stack: '<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="10" y="78" width="100" height="6" fill="#8fa9bb"/>' +
    '<rect x="30" y="62" width="60" height="16" fill="#007291" stroke="#12304a" stroke-width="2.5"/><rect x="34" y="46" width="52" height="16" fill="#ef7724" stroke="#12304a" stroke-width="2.5"/>' +
    '<rect x="38" y="30" width="44" height="16" fill="#f4c430" stroke="#12304a" stroke-width="2.5"/><rect x="58" y="8" width="44" height="16" fill="#fff" stroke="#12304a" stroke-width="2.5"/>' +
    '<path d="M18 16h30M40 10l8 6-8 6" fill="none" stroke="#12304a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  dock: '<svg viewBox="0 0 120 90" aria-hidden="true"><circle cx="26" cy="22" r="9" fill="#9aa9b5" stroke="#12304a" stroke-width="2.5"/>' +
    '<rect x="70" y="14" width="22" height="13" fill="#f4c430" stroke="#12304a" stroke-width="2.5"/><rect x="40" y="40" width="22" height="13" fill="#007291" stroke="#12304a" stroke-width="2.5"/>' +
    '<path d="M60 58l16 22H44z" fill="#fff" stroke="#12304a" stroke-width="2.5" stroke-linejoin="round"/><circle cx="60" cy="70" r="4" fill="#007291"/><path d="M54 82l6 6 6-6" fill="#ef7724"/></svg>',
  sort: '<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="48" y="10" width="24" height="14" fill="#ef7724" stroke="#12304a" stroke-width="2.5"/>' +
    '<path d="M60 30v12M54 37l6 6 6-6" fill="none" stroke="#12304a" stroke-width="2.5" stroke-linecap="round"/>' +
    '<rect x="8" y="56" width="30" height="26" fill="#007291" stroke="#12304a" stroke-width="2.5"/><rect x="45" y="56" width="30" height="26" fill="#ef7724" stroke="#12304a" stroke-width="2.5"/><rect x="82" y="56" width="30" height="26" fill="#f4c430" stroke="#12304a" stroke-width="2.5"/></svg>'
};
var ICON = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg>',
  again: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2-5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M4 3v5h5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  done: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg>',
  brick: '<svg viewBox="0 0 28 22" aria-hidden="true"><rect x="5" y="3" width="6" height="4" fill="#f4c430" stroke="#12304a" stroke-width="1.8"/><rect x="17" y="3" width="6" height="4" fill="#f4c430" stroke="#12304a" stroke-width="1.8"/><rect x="2" y="7" width="24" height="13" fill="#f4c430" stroke="#12304a" stroke-width="2"/></svg>'
};

var CSS = '' +
'.lcm{position:fixed !important;inset:0;z-index:2147483200 !important;background:' + C.page + ';display:flex;flex-direction:column;touch-action:none;user-select:none;-webkit-user-select:none}' +
'.lcm.hidden{display:none}' +
'.lcm canvas{flex:1;display:block;width:100%;min-height:0;cursor:pointer}' +
'.lcm-top{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;gap:14px;padding:12px 14px;pointer-events:none}' +
'.lcm-top > *{pointer-events:auto}' +
'.lcm-x{width:48px;height:48px;display:grid;place-items:center;background:' + C.sheet + ';color:' + C.ink + ';border:2px solid ' + C.ink + ';box-shadow:0 4px 0 ' + C.ink + ';border-radius:3px;cursor:pointer}' +
'.lcm-x svg{width:24px;height:24px}' +
'.lcm-best{margin-left:auto;display:flex;align-items:center;gap:8px;padding:6px 12px;font:800 1.6rem/1 "Barlow Condensed",sans-serif;color:' + C.ink + ';background:' + C.sheet + ';border:2px solid ' + C.ink + '}' +
'.lcm-best svg{width:30px;height:24px}' +
'.lcm-card{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(88vw,380px);padding:22px;text-align:center;background:' + C.sheet + ';border:2px solid ' + C.ink + ';box-shadow:0 8px 0 ' + C.ink + '}' +
'.lcm-card.hidden{display:none}' +
'.lcm-pic svg{width:180px;height:135px;display:block;margin:0 auto 12px}' +
'.lcm-score{font:800 5rem/1 "Barlow Condensed",sans-serif;color:' + C.ink + ';display:flex;align-items:center;justify-content:center;gap:10px}' +
'.lcm-score svg{width:56px;height:44px}' +
'.lcm-new{display:inline-block;margin:6px 0 4px;padding:4px 12px;font:800 1.4rem/1 "Barlow Condensed",sans-serif;color:' + C.ink + ';background:' + C.yellow + ';border:2px solid ' + C.ink + '}' +
'.lcm-new.hidden{display:none}' +
'.lcm-btns{display:flex;justify-content:center;gap:12px;margin-top:16px}' +
'.lcm-btn{display:inline-flex;align-items:center;gap:10px;min-height:58px;padding:10px 22px;font:800 1.7rem/1 "Barlow Condensed",sans-serif;color:#fff;background:' + C.orange + ';border:2px solid ' + C.ink + ';box-shadow:0 6px 0 ' + C.ink + ';border-radius:3px;cursor:pointer}' +
'.lcm-btn svg{width:26px !important;height:26px !important;flex:none}' +
'.lcm-btn:active{transform:translateY(4px);box-shadow:0 2px 0 ' + C.ink + '}' +
'.lcm-btn.lcm-done{background:' + C.teal + '}' +
'.lcm-btn.hidden{display:none}' +
'.lcm-btn:focus-visible,.lcm-x:focus-visible,.lcm-offer:focus-visible{outline:4px solid ' + C.orange + ';outline-offset:3px}' +
'.lcm-offer{display:flex;align-items:center;gap:14px;width:100%;max-width:420px;margin:18px auto 0;padding:10px 16px 10px 10px;text-align:left;font:800 1.6rem/1 "Barlow Condensed",sans-serif;color:' + C.ink + ';background:#fff;border:2px solid ' + C.ink + ';box-shadow:0 6px 0 ' + C.ink + ';border-radius:3px;cursor:pointer}' +
'.lcm-offer svg{width:84px;height:63px;flex:none;background:' + C.page + ';border:2px solid ' + C.rule + '}' +
'.lcm-offer small{display:flex;align-items:center;gap:6px;margin-top:6px;font:700 1.05rem/1 "Atkinson Hyperlegible",sans-serif;color:' + C.ink2 + '}' +
'.lcm-offer small svg{width:22px;height:18px;background:none;border:0}' +
'.lcm-offer.lcm-used{opacity:.55;box-shadow:0 3px 0 ' + C.ink + '}';

/* ---------- the overlay ---------- */
var ui = null, cv, cx, W = 0, H = 0, DPR = 1, raf = 0, last = 0, st = null, offerBtn = null;
var cssDone = false;
function css(){ if(cssDone) return; cssDone = true; var c = el("style"); c.textContent = CSS; d.head.appendChild(c); }
function build(){
  if(ui) return;
  css();
  ui = el("div", "lcm hidden"); ui.setAttribute("role", "dialog"); ui.setAttribute("aria-label", "Mini challenge");
  cv = el("canvas"); ui.appendChild(cv); cx = cv.getContext("2d");
  var top = el("div", "lcm-top");
  var x = el("button", "lcm-x", ICON.close); x.type = "button"; x.setAttribute("aria-label", "Close");
  x.onclick = close;
  var bst = el("div", "lcm-best"); bst.setAttribute("aria-label", "Your best");
  top.appendChild(x); top.appendChild(bst); ui.appendChild(top);
  var start = el("div", "lcm-card lcm-start", '<div class="lcm-pic"></div><div class="lcm-btns"><button type="button" class="lcm-btn lcm-go">' + ICON.play + '<span>Play</span></button></div>');
  var end = el("div", "lcm-card lcm-end hidden", '<div class="lcm-score"></div><div class="lcm-new hidden">New best</div><div class="lcm-btns">' +
    '<button type="button" class="lcm-btn lcm-again">' + ICON.again + '<span>Again</span></button>' +
    '<button type="button" class="lcm-btn lcm-done">' + ICON.done + '<span>Done</span></button></div>');
  ui.appendChild(start); ui.appendChild(end);
  start.querySelector(".lcm-go").onclick = go;
  end.querySelector(".lcm-again").onclick = function(){ st.plays++; showCard("start"); go(); };
  end.querySelector(".lcm-done").onclick = close;
  d.body.appendChild(ui);
  cv.addEventListener("pointerdown", function(e){ if(!st || !st.playing) return; var r = cv.getBoundingClientRect(); st.taps++; G[st.game].tap(e.clientX - r.left, e.clientY - r.top); st.px = e.clientX - r.left; e.preventDefault(); });
  cv.addEventListener("pointermove", function(e){ if(!st || !st.playing) return; var r = cv.getBoundingClientRect(); if(e.buttons || e.pointerType === "mouse") st.px = e.clientX - r.left; });
  d.addEventListener("keydown", function(e){
    if(!st || ui.classList.contains("hidden")) return;
    if(e.key === "Escape"){ close(); return; }
    if(!st.playing) return;
    if(e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === " " || e.key === "Enter" || e.key === "ArrowDown"){
      e.preventDefault(); st.taps++; G[st.game].key(e.key);
    }
  });
  window.addEventListener("resize", size);
}
function size(){
  if(!ui) return;
  DPR = Math.min(2, window.devicePixelRatio || 1);
  W = cv.clientWidth || window.innerWidth; H = cv.clientHeight || window.innerHeight;
  cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  cx.setTransform(DPR, 0, 0, DPR, 0, 0);
  if(st && st.ready && !st.playing){ G[st.game].reset(); }
  if(st && st.ready) draw();
}
function showCard(which){
  ui.querySelector(".lcm-start").classList.toggle("hidden", which !== "start");
  ui.querySelector(".lcm-end").classList.toggle("hidden", which !== "end");
}
function drawBest(){ ui.querySelector(".lcm-best").innerHTML = ICON.brick + '<span>' + best(st.game) + '</span>'; }

function open(game, k){
  build();
  if(GAMES.indexOf(game) < 0) game = GAMES[0];
  st = { game: game, k: k || 0, playing: false, t: 0, score: 0, taps: 0, plays: 1, px: null };
  ui.querySelector(".lcm-pic").innerHTML = PIC[game];
  ui.classList.remove("hidden"); d.documentElement.style.overflow = "hidden";
  showCard("start"); size(); G[game].reset(); st.ready = true; drawBest(); draw();
  try{ ui.querySelector(".lcm-go").focus({ preventScroll: true }); }catch(e){}
}
function go(){
  showCard(""); st.playing = true; st.t = 0; st.score = 0; st.started = Date.now();
  G[st.game].reset(); last = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  click(true);
}
function loop(ts){
  if(!st || !st.playing) return;
  var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016; last = ts;
  st.t += dt;
  G[st.game].update(dt);
  draw();
  if(st.t >= DUR){ finish(st.score); return; }
  raf = requestAnimationFrame(loop);
}
function finish(score){
  if(!st) return;
  var wasPlaying = st.playing;
  st.playing = false; cancelAnimationFrame(raf);
  st.score = Math.max(0, Math.round(+score || 0));
  var all = readJ(KEY, {}), old = +(all[st.game] || 0), isNew = st.score > old;
  if(isNew){ all[st.game] = st.score; writeJ(KEY, all); }
  if(wasPlaying && DAYPAGE && window.LCDay && LCDay.noteMini) try{ LCDay.noteMini(Math.max(1, Math.round((Date.now() - (st.started || Date.now())) / 1000))); }catch(e){}
  var end = ui.querySelector(".lcm-end");
  end.querySelector(".lcm-score").innerHTML = ICON.brick + '<span>' + st.score + '</span>';
  end.querySelector(".lcm-new").classList.toggle("hidden", !isNew);
  end.querySelector(".lcm-again").classList.toggle("hidden", st.plays >= 2);
  showCard("end"); drawBest(); draw();
  click(isNew);
  try{ end.querySelector(st.plays >= 2 ? ".lcm-done" : ".lcm-again").focus({ preventScroll: true }); }catch(e){}
}
function close(){
  if(st && st.playing){ finish(st.score); }
  if(ui) ui.classList.add("hidden");
  d.documentElement.style.overflow = "";
  cancelAnimationFrame(raf);
  if(offerBtn && st && st.plays){ offerBtn.classList.add("lcm-used"); }
  try{ var n = d.getElementById("nextChunkBtn"); if(n) n.focus({ preventScroll: true }); }catch(e){}
}

/* ---------- drawing ---------- */
function brick(x, y, w, h, col, studs){
  var sw = Math.max(5, h * 0.42), sh = Math.max(3, h * 0.22);
  var n = studs || Math.max(1, Math.min(8, Math.floor(w / (h * 1.15))));
  cx.lineWidth = 2; cx.strokeStyle = C.ink;
  for(var i = 0; i < n; i++){
    var sx = x + (w / n) * (i + 0.5) - sw / 2;
    cx.fillStyle = col; cx.fillRect(sx, y - sh, sw, sh); cx.strokeRect(sx, y - sh, sw, sh);
  }
  cx.fillStyle = col; cx.fillRect(x, y, w, h); cx.strokeRect(x, y, w, h);
  cx.fillStyle = "rgba(255,255,255,.28)"; cx.fillRect(x + 3, y + 3, w - 6, Math.max(2, h * 0.14));
}
function dots(){
  cx.fillStyle = C.page; cx.fillRect(0, 0, W, H);
  cx.fillStyle = "rgba(143,169,187,.35)";
  for(var y = 26; y < H; y += 30) for(var x = 15 + ((y / 30) % 2) * 15; x < W; x += 30){ cx.beginPath(); cx.arc(x, y, 2.2, 0, 6.3); cx.fill(); }
}
function hud(){
  if(!st.playing) return;
  /* time: a bar of bricks along the bottom that empties */
  var left = Math.max(0, 1 - st.t / DUR), bw = Math.min(W - 40, 520), bx = (W - bw) / 2, by = H - 22;
  cx.fillStyle = C.sheet; cx.fillRect(bx, by, bw, 12); cx.strokeStyle = C.ink; cx.lineWidth = 2; cx.strokeRect(bx, by, bw, 12);
  cx.fillStyle = left < 0.2 ? C.orange : C.teal; cx.fillRect(bx + 2, by + 2, (bw - 4) * left, 8);
  /* score */
  cx.font = '800 46px "Barlow Condensed", sans-serif'; cx.textAlign = "center"; cx.textBaseline = "top";
  cx.fillStyle = C.ink; cx.fillText(String(st.score), W / 2, 14);
}
function draw(){ if(!cx || !st) return; dots(); G[st.game].draw(); hud(); }
function rnd(a, b){ return a + Math.random() * (b - a); }

/* ---------- the games ---------- */
var COLS = [C.teal, C.orange, C.yellow, C.white];
var G = {};

/* stack: tap to drop the sliding brick */
G.stack = (function(){
  var g = {}, tower, cur, cam, falls, bh;
  g.reset = function(){
    bh = Math.max(24, Math.min(40, H * 0.055));
    var w0 = Math.min(W * 0.5, 260);
    tower = [{ x: (W - w0) / 2, w: w0, c: C.ink2 }];
    cam = 0; falls = []; spawn();
  };
  function baseY(){ return H - 70; }
  function yOf(i){ return baseY() - (i + 1) * bh + cam; }
  function spawn(){
    var top = tower[tower.length - 1], sp = Math.min(520, 150 + tower.length * 14);
    cur = { x: Math.random() < 0.5 ? -top.w : W, w: top.w, dir: 1, sp: sp, c: COLS[tower.length % COLS.length] };
    cur.dir = cur.x < 0 ? 1 : -1;
  }
  g.update = function(dt){
    if(!cur) return;
    cur.x += cur.dir * cur.sp * dt;
    if(cur.x > W - cur.w * 0.2){ cur.dir = -1; } if(cur.x < -cur.w * 0.8){ cur.dir = 1; }
    var want = Math.max(0, (tower.length - Math.floor((H * 0.5) / bh)) * bh);
    cam += (want - cam) * Math.min(1, dt * 4);
    falls.forEach(function(f){ f.vy += 900 * dt; f.y += f.vy * dt; f.r += f.vr * dt; });
    falls = falls.filter(function(f){ return f.y < H + 60; });
  };
  g.tap = function(){
    var top = tower[tower.length - 1], a = Math.max(cur.x, top.x), b = Math.min(cur.x + cur.w, top.x + top.w), y = yOf(tower.length);
    if(b - a <= 6){ falls.push({ x: cur.x, y: y, w: cur.w, c: cur.c, vy: 0, r: 0, vr: rnd(-2, 2) }); click(false); spawn(); return; }
    var perfect = Math.abs(cur.x - top.x) < 6;
    if(perfect){ a = top.x; b = top.x + top.w; st.score += 1; }
    else{
      if(cur.x < a) falls.push({ x: cur.x, y: y, w: a - cur.x, c: cur.c, vy: 0, r: 0, vr: -2 });
      if(cur.x + cur.w > b) falls.push({ x: b, y: y, w: cur.x + cur.w - b, c: cur.c, vy: 0, r: 0, vr: 2 });
    }
    var w = b - a;
    if(w < 26){ a -= (40 - w) / 2; w = 40; }
    tower.push({ x: a, w: w, c: cur.c, land: 1 }); st.score += 1; click(true); spawn();
  };
  g.key = function(){ g.tap(); };
  g.draw = function(){
    cx.fillStyle = C.rule; cx.fillRect(0, baseY() + cam, W, 8);
    tower.forEach(function(t, i){ var y = yOf(i); if(y > -bh && y < H) brick(t.x, y, t.w, bh, t.c); });
    falls.forEach(function(f){ cx.save(); cx.translate(f.x + f.w / 2, f.y + bh / 2); cx.rotate(f.r); brick(-f.w / 2, -bh / 2, f.w, bh, f.c); cx.restore(); });
    if(st.playing && cur) brick(cur.x, yOf(tower.length) - 8, cur.w, bh, cur.c);
  };
  return g;
})();

/* dock: steer to catch bricks, dodge rocks */
G.dock = (function(){
  var g = {}, ship, items, spawnT, stun, sw;
  g.reset = function(){ sw = Math.max(58, Math.min(80, W * 0.15)); ship = { x: W / 2, tilt: 0 }; items = []; spawnT = 0; stun = 0; if(st) st.px = null; };
  g.update = function(dt){
    var speed = 1 + st.t / 22;
    spawnT -= dt;
    if(spawnT <= 0){
      spawnT = Math.max(0.32, 0.8 - st.t / 60);
      var rock = Math.random() < 0.32 + st.t / 120;
      items.push({ x: rnd(30, W - 30), y: -30, vy: rnd(150, 220) * speed, rock: rock, c: COLS[Math.floor(Math.random() * 3)], r: rnd(14, 22), spin: rnd(-2, 2), a: 0 });
    }
    stun = Math.max(0, stun - dt);
    if(st.px != null && !stun){ var nx = ship.x + (st.px - ship.x) * Math.min(1, dt * 10); ship.tilt = (nx - ship.x) / 12; ship.x = nx; }
    else ship.tilt *= 0.85;
    ship.x = Math.max(sw / 2, Math.min(W - sw / 2, ship.x));
    var sy = H - 90;
    items.forEach(function(it){
      it.y += it.vy * dt; it.a += it.spin * dt;
      if(!it.gone && Math.abs(it.y - sy) < 26 && Math.abs(it.x - ship.x) < sw * 0.6){
        it.gone = true;
        if(it.rock){ stun = 0.6; click(false); } else { st.score++; click(true); }
      }
    });
    items = items.filter(function(it){ return !it.gone && it.y < H + 40; });
  };
  g.tap = function(x){ st.px = x; };
  g.key = function(k){ if(k === "ArrowLeft") st.px = Math.max(0, (st.px == null ? ship.x : st.px) - W * 0.18); else if(k === "ArrowRight") st.px = Math.min(W, (st.px == null ? ship.x : st.px) + W * 0.18); };
  g.draw = function(){
    items.forEach(function(it){
      cx.save(); cx.translate(it.x, it.y); cx.rotate(it.a);
      if(it.rock){
        cx.fillStyle = C.rock; cx.strokeStyle = C.ink; cx.lineWidth = 2.4; cx.beginPath();
        for(var i = 0; i < 8; i++){ var an = i / 8 * 6.283, rr = it.r * (0.8 + ((i * 7) % 3) * 0.12); cx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); }
        cx.closePath(); cx.fill(); cx.stroke();
      }else brick(-16, -8, 32, 16, it.c, 2);
      cx.restore();
    });
    var sy = H - 90, x = ship.x, wob = stun ? Math.sin(st.t * 40) * 4 : 0;
    cx.save(); cx.translate(x + wob, sy); cx.rotate(ship.tilt * 0.08);
    cx.fillStyle = C.orange; cx.beginPath(); cx.moveTo(-8, 22); cx.lineTo(0, 30 + Math.sin(st.t * 30) * 4); cx.lineTo(8, 22); cx.fill();
    cx.fillStyle = "#fff"; cx.strokeStyle = C.ink; cx.lineWidth = 2.6;
    cx.beginPath(); cx.moveTo(0, -sw * 0.45); cx.lineTo(sw / 2, 22); cx.lineTo(-sw / 2, 22); cx.closePath(); cx.fill(); cx.stroke();
    cx.fillStyle = C.teal; cx.beginPath(); cx.arc(0, 4, sw * 0.12, 0, 6.3); cx.fill(); cx.stroke();
    cx.restore();
  };
  return g;
})();

/* sort: tap the crate that matches (colour and stud count) */
G.sort = (function(){
  var g = {}, cur, flying, cw, ch, cy;
  var KINDS = [{ c: C.teal, n: 1 }, { c: C.orange, n: 2 }, { c: C.yellow, n: 3 }];
  g.reset = function(){ cw = Math.min(W / 3 - 16, 170); ch = Math.max(60, Math.min(90, H * 0.12)); cy = H - 60 - ch; flying = []; next(); };
  function crateX(i){ var gap = (W - cw * 3) / 4; return gap + i * (cw + gap); }
  function next(){ var sp = 70 + (st ? st.t : 0) * 6; cur = { k: Math.floor(Math.random() * 3), x: W / 2, y: 70, vy: sp }; }
  g.update = function(dt){
    if(cur){ cur.y += cur.vy * dt; if(cur.y > cy - 30){ flying.push({ k: cur.k, x: cur.x, y: cur.y, tx: cur.x + rnd(-200, 200), ty: H + 40, t: 0, bad: true }); click(false); next(); } }
    flying.forEach(function(f){ f.t += dt * 2.6; });
    flying = flying.filter(function(f){ return f.t < 1; });
  };
  function send(i){
    if(!cur) return;
    var good = i === cur.k;
    flying.push({ k: cur.k, x: cur.x, y: cur.y, tx: crateX(i) + cw / 2, ty: good ? cy + ch * 0.4 : cy - 80, t: 0, bad: !good });
    if(good){ st.score++; click(true); } else click(false);
    next();
  }
  g.tap = function(x){ var i = Math.max(0, Math.min(2, Math.floor(x / (W / 3)))); send(i); };
  g.key = function(k){ send(k === "ArrowLeft" ? 0 : k === "ArrowRight" ? 2 : 1); };
  g.draw = function(){
    cx.strokeStyle = C.rule; cx.lineWidth = 3; cx.setLineDash([8, 8]); cx.beginPath(); cx.moveTo(W / 2, 60); cx.lineTo(W / 2, cy - 20); cx.stroke(); cx.setLineDash([]);
    KINDS.forEach(function(kd, i){
      var x = crateX(i);
      cx.fillStyle = kd.c; cx.strokeStyle = C.ink; cx.lineWidth = 2.6; cx.fillRect(x, cy, cw, ch); cx.strokeRect(x, cy, cw, ch);
      cx.fillStyle = "rgba(18,48,74,.18)"; for(var s = 1; s < 4; s++) cx.fillRect(x + (cw / 4) * s - 1, cy + 6, 2, ch - 12);
      for(var j = 0; j < kd.n; j++){ cx.fillStyle = "#fff"; var dx = x + cw / 2 + (j - (kd.n - 1) / 2) * 22; cx.beginPath(); cx.arc(dx, cy + ch / 2, 7, 0, 6.3); cx.fill(); cx.stroke(); }
    });
    function piece(k, x, y, sc){ var kd = KINDS[k], w = 70 * sc, h = 30 * sc; brick(x - w / 2, y - h / 2, w, h, kd.c, kd.n); }
    flying.forEach(function(f){ var e = 1 - Math.pow(1 - f.t, 2); piece(f.k, f.x + (f.tx - f.x) * e, f.y + (f.ty - f.y) * e - Math.sin(f.t * 3.14) * 60, 1 - f.t * 0.3); });
    if(cur && st.playing) piece(cur.k, cur.x, cur.y, 1);
  };
  return g;
})();

/* ---------- offered at the end of a part ---------- */
function offer(card, info){
  if(!card) return;
  css();
  [].forEach.call(card.querySelectorAll(".lcm-offer"), function(x){ x.remove(); });
  var k = (info && info.k) || 0, game = GAMES[k % GAMES.length];
  var b = el("button", "lcm-offer", PIC[game] + '<span>Mini challenge<small>' + ICON.brick + '<span>' + best(game) + '</span></small></span>');
  b.type = "button"; b.setAttribute("aria-label", "Mini challenge, about 30 seconds");
  b.onclick = function(){ offerBtn = b; open(game, k); };
  var end = card.querySelector(".lcp-end"), wrap = card.querySelector(".stampwrap");
  var after = end || wrap;
  if(after) after.parentNode.insertBefore(b, after.nextSibling); else card.appendChild(b);
}

window.LCMini = {
  open: open, offer: offer, close: close, games: GAMES,
  state: function(){ return st ? { game: st.game, playing: st.playing, t: st.t, score: st.score, taps: st.taps, plays: st.plays } : {}; },
  _finish: function(n){ if(st){ st.playing = true; finish(n); } }
};
})();
