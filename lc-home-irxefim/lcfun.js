/* ==========================================================
   LC at home: answer games and a help ladder (10 Dec 2026)

   LC works on his own at home, so every question is something to
   do with his hands, not a form to fill in, and help is always one
   tap away. This is LC's own window.HQFun for /egw/engine.js (the
   engine calls step, miss, result, chunkEnd). It draws its own
   controls over the engine's and drives the engine's hidden ones,
   so marking, saving and evidence stay exactly the engine's.

     mc, multi   bricks: tap or drag a brick into the slot
     sort        crates: tap a card, tap a crate (or drag it)
     order       a stack: tap bricks in order, 1 at the bottom
     match       link up: each tile goes to the next empty row
     num         a big keypad
     text        word bricks to build the answer (letters for
                 spelling), typing and Speak it still work

   Help ladder, one rung per tap: Remind me (the idea card from this
   part), Clue, Take one away, Show me. Each rung used is counted
   for the day (LCDay.noteHelp) so Jay can see how independent he
   was. Loaded on LC's pages before engine.js. ASCII only.
   ========================================================== */
(function(){
"use strict";
if(window.HQFun) return;

var HQ = window.HQ || {}, PREFIX = HQ.prefix || "b5.lchome.", DAYPAGE = PREFIX === "b5.lchome.";
var d = document;
var SEEN_KEY = PREFIX + "lcq.seen.v1";
/* which activity this page is (a2-<id>.html on the day, h-<id>.html in the hangar) */
var ACT = ((location.pathname.match(/\/(?:a2|h)-([a-z0-9\-]+)\.html/) || [])[1]) || "";

function el(tag, cls, html){ var e = d.createElement(tag); if(cls) e.className = cls; if(html != null) e.innerHTML = html; return e; }
function still(){ try{ return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }catch(e){ return false; } }
function coarse(){ try{ return window.matchMedia && matchMedia("(pointer: coarse)").matches; }catch(e){ return false; } }
function strip(html){ var t = d.createElement("div"); t.innerHTML = String(html == null ? "" : html); return (t.textContent || "").replace(/\s+/g, " ").trim(); }
function same(html){ var t = d.createElement("div"); t.innerHTML = String(html == null ? "" : html); return t.innerHTML; }
function readJ(k, dflt){ try{ var v = JSON.parse(localStorage.getItem(k) || "null"); return v == null ? dflt : v; }catch(e){ return dflt; } }
function writeJ(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
function sound(hi){ try{ if(window.HQPlay && HQPlay.click) HQPlay.click(hi); }catch(e){} }
function seeded(str){
  var h = 2166136261;
  for(var i = 0; i < str.length; i++){ h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return function(){ h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
}
function shuffle(a, key){ var r = seeded(key), o = a.slice(); for(var i = o.length - 1; i > 0; i--){ var j = Math.floor(r() * (i + 1)); var t = o[i]; o[i] = o[j]; o[j] = t; } return o; }
function say(text){
  text = strip(text); if(!text) return;
  try{
    if(window.B5Speak && B5Speak.ok){ B5Speak.stop(); B5Speak.say(text); return; }
    var s = window.speechSynthesis; if(s && window.SpeechSynthesisUtterance){ s.cancel(); s.speak(new SpeechSynthesisUtterance(text)); }
  }catch(e){}
}
function noteHelp(kind){ if(DAYPAGE && window.LCDay && LCDay.noteHelp) try{ LCDay.noteHelp(kind); }catch(e){} }

var ICON = {
  spk: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  help: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M9.2 9.3a2.9 2.9 0 1 1 4 2.7c-.8.4-1.2 1-1.2 1.8v.6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="17.4" r="1.4" fill="currentColor"/></svg>',
  back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h11v12H9l-6-6z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 9.5l5 5M17 9.5l-5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  undo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7L4 12l5 5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 12h10a6 6 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" transform="translate(0 -6)"/></svg>',
  bulb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 14a6 6 0 1 1 8 0c-.9.8-1.3 1.6-1.3 2.6H9.3c0-1-.4-1.8-1.3-2.6z" fill="#f4c430" stroke="currentColor" stroke-width="2"/><path d="M9.5 19.5h5M10.5 22h3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H3zM21 5h-7a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h7z" fill="#e8f1f6" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  away: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="8" width="18" height="10" fill="#e6edf2" stroke="currentColor" stroke-width="2"/><path d="M8 4l8 18" stroke="#ef7724" stroke-width="2.6" stroke-linecap="round"/></svg>',
  hand: '<svg viewBox="0 0 40 48" aria-hidden="true"><path d="M14 22V6a3 3 0 0 1 6 0v12l1-1a3 3 0 0 1 5 1v1a3 3 0 0 1 5 1v1a3 3 0 0 1 5 2v9c0 8-5 14-13 14-6 0-9-3-12-8l-6-9a3 3 0 0 1 4-4z" fill="#fff" stroke="#12304a" stroke-width="2.4" stroke-linejoin="round"/></svg>'
};

/* ---------- pieces ---------- */
function speaker(text){
  var b = el("span", "lcq-spk", ICON.spk);
  b.setAttribute("role", "button"); b.setAttribute("tabindex", "0"); b.setAttribute("aria-label", "Hear it");
  function go(e){ e.stopPropagation(); e.preventDefault(); say(text); }
  b.addEventListener("pointerdown", function(e){ e.stopPropagation(); });
  b.addEventListener("click", go);
  b.addEventListener("keydown", function(e){ if(e.key === "Enter" || e.key === " ") go(e); });
  return b;
}
function tile(html, k, cls){
  var t = el("div", "lcq-tile" + (cls ? " " + cls : ""));
  t.setAttribute("role", "button"); t.tabIndex = 0; t.dataset.k = String(k);
  t.innerHTML = '<span class="lcq-tx">' + html + '</span>';
  if(strip(html)) t.appendChild(speaker(html));
  return t;
}
/* move a node to a new parent and animate it from where it was (so it flies) */
function moveTo(node, parent, before){
  var a = node.getBoundingClientRect();
  if(before && before.parentNode !== parent) before = null;
  parent.insertBefore(node, before || null);
  if(still() || !node.animate) return;
  var b = node.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top;
  if(!a.width || (Math.abs(dx) < 1 && Math.abs(dy) < 1)) return;
  node.animate([
    { transform: "translate(" + dx + "px," + dy + "px)" },
    { transform: "translate(0,-4px) scale(1.03,.96)", offset: .82 },
    { transform: "none" }
  ], { duration: 320, easing: "cubic-bezier(.2,.8,.3,1)" });
}
function wobble(node){ if(still() || !node.animate) return; node.animate([{ transform: "none" }, { transform: "rotate(-3deg)" }, { transform: "rotate(3deg)" }, { transform: "rotate(-1.5deg)" }, { transform: "none" }], { duration: 420 }); }
function pop(node){ if(still() || !node.animate) return; node.animate([{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }], { duration: 300 }); }

/* tap, or drag onto a target. opts: tap(), drop(target), targets(), locked() */
function grab(t, opts){
  t.addEventListener("pointerdown", function(e){
    if((e.button && e.button > 0) || opts.locked()) return;
    var sx = e.clientX, sy = e.clientY, dragging = false, ghost = null, over = null, r = t.getBoundingClientRect();
    function hit(x, y){
      var ts = opts.targets();
      for(var i = 0; i < ts.length; i++){ var b = ts[i].getBoundingClientRect(); if(x >= b.left && x <= b.right && y >= b.top && y <= b.bottom) return ts[i]; }
      return null;
    }
    function mv(ev){
      var dx = ev.clientX - sx, dy = ev.clientY - sy;
      if(!dragging && Math.abs(dx) + Math.abs(dy) > 12){
        dragging = true;
        ghost = t.cloneNode(true); ghost.classList.add("lcq-ghost");
        ghost.style.width = r.width + "px"; ghost.style.left = r.left + "px"; ghost.style.top = r.top + "px";
        d.body.appendChild(ghost); t.classList.add("lcq-lifted");
      }
      if(dragging){
        ghost.style.transform = "translate(" + dx + "px," + dy + "px) rotate(-2deg)";
        var h = hit(ev.clientX, ev.clientY);
        if(h !== over){ if(over) over.classList.remove("lcq-over"); over = h; if(over) over.classList.add("lcq-over"); }
        if(ev.cancelable) ev.preventDefault();
      }
    }
    function up(){
      d.removeEventListener("pointermove", mv); d.removeEventListener("pointerup", up); d.removeEventListener("pointercancel", up);
      if(over) over.classList.remove("lcq-over");
      if(dragging){
        ghost.remove(); t.classList.remove("lcq-lifted");
        t._noTap = true; setTimeout(function(){ t._noTap = false; }, 60);
        if(over) opts.drop(over);
      }
    }
    d.addEventListener("pointermove", mv, { passive: false }); d.addEventListener("pointerup", up); d.addEventListener("pointercancel", up);
  });
  t.addEventListener("click", function(){ if(t._noTap || opts.locked()) return; opts.tap(); });
  t.addEventListener("keydown", function(e){ if((e.key === "Enter" || e.key === " ") && !opts.locked()){ e.preventDefault(); opts.tap(); } });
}

/* the little hand that shows how, once per kind of question */
function demo(kind, wrap, from, to){
  if(still() || !from || !to) return;
  var seen = readJ(SEEN_KEY, {}); if(seen[kind]) return;
  seen[kind] = 1; writeJ(SEEN_KEY, seen);
  var hand = el("div", "lcq-hand", ICON.hand); wrap.appendChild(hand);
  var w = wrap.getBoundingClientRect(), a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
  var ax = a.left - w.left + a.width / 2, ay = a.top - w.top + a.height / 2, bx = b.left - w.left + b.width / 2, by = b.top - w.top + b.height / 2;
  if(!hand.animate){ hand.remove(); return; }
  var an = hand.animate([
    { transform: "translate(" + ax + "px," + ay + "px)", opacity: 0 },
    { transform: "translate(" + ax + "px," + ay + "px)", opacity: 1, offset: .15 },
    { transform: "translate(" + ax + "px," + (ay + 6) + "px) scale(.9)", offset: .3 },
    { transform: "translate(" + bx + "px," + by + "px)", offset: .75 },
    { transform: "translate(" + bx + "px," + (by + 6) + "px) scale(.9)", opacity: 1, offset: .9 },
    { transform: "translate(" + bx + "px," + by + "px)", opacity: 0 }
  ], { duration: 2200, iterations: 2, easing: "ease-in-out" });
  an.onfinish = function(){ hand.remove(); };
  wrap.addEventListener("pointerdown", function(){ hand.remove(); }, { once: true });
}

/* ---------- the question in play ---------- */
var S = null;            /* { s, i, k, body, api, h (handler), wrap } */
var LEARN = {};          /* the idea card for each part, for Remind me */

function nudge(msg){
  var host = S && S.h && S.h.wrap; if(!host) return;
  var n = host.querySelector(".lcq-say");
  if(!n){ n = el("div", "lcq-say"); n.setAttribute("aria-live", "polite"); host.appendChild(n); }
  n.textContent = msg; wobble(n);
}
function glow(){
  var c = d.getElementById("checkBtn");
  if(c) c.classList.toggle("lcq-go", !!(S && S.h && S.h.ready && S.h.ready() && !S.api.resolved()));
}

/* Check: an empty answer gets a nudge and costs nothing; some games hand their answer to the engine first */
d.addEventListener("click", function(e){
  var t = e.target && e.target.closest ? e.target : null;
  if(!t || !S || !S.h) return;
  if(t.closest("#checkBtn")){
    if(S.h.ready && !S.h.ready()){ e.stopPropagation(); e.preventDefault(); nudge(S.h.emptyMsg || "Pop an answer in first."); return; }
    if(S.h.before) S.h.before();
  }
}, true);

/* ---------- multiple choice and pick more than one: bricks into slots ---------- */
function hChoice(s, body){
  var box = body.querySelector(".choices"); if(!box) return null;
  var multi = s.type === "multi", need = multi ? (s.answers || []).length || 2 : 1;
  var eng = {}, order = [];
  [].forEach.call(box.querySelectorAll("button[data-k]"), function(b){ eng[b.dataset.k] = b; order.push(b.dataset.k); });
  if(!order.length) return null;
  box.classList.add("lcq-hid"); if(multi) box.classList.add("lcq-multi");
  var right = multi ? (s.answers || []).map(String) : [String(s.answer)];
  var wrap = el("div", "lcq lcq-choice");
  var plate = el("div", "lcq-plate"), tray = el("div", "lcq-tray");
  var slots = [];
  for(var n = 0; n < need; n++){ var sl = el("div", "lcq-slot"); sl.dataset.n = n; plate.appendChild(sl); slots.push(sl); }
  wrap.appendChild(plate); wrap.appendChild(tray);
  box.parentNode.insertBefore(wrap, box.nextSibling);
  var tiles = {}, inSlot = slots.map(function(){ return null; }), out = {}, lock = {};
  order.forEach(function(k){
    var t = tile(eng[k].innerHTML, k); tiles[k] = t; tray.appendChild(t);
    grab(t, {
      locked: function(){ return S.api.resolved() || out[k] || lock[k]; },
      tap: function(){ toggle(k); },
      targets: function(){ return slots.concat([tray]); },
      drop: function(tg){ if(tg === tray){ if(inSlot.indexOf(k) >= 0) toggle(k); } else put(k, +tg.dataset.n); }
    });
  });
  slots.forEach(function(sl, n){ sl.addEventListener("click", function(e){ if(e.target === sl && !S.api.resolved()){ var free = order.filter(function(k){ return inSlot.indexOf(k) < 0 && !out[k]; }); if(!free.length) return; pop(tray); } }); });
  function trayBefore(k){ var at = order.indexOf(k); for(var j = at + 1; j < order.length; j++){ if(tiles[order[j]].parentNode === tray) return tiles[order[j]]; } return null; }
  function back(k){ var n = inSlot.indexOf(k); if(n >= 0) inSlot[n] = null; moveTo(tiles[k], tray, trayBefore(k)); }
  function put(k, n){
    if(out[k] || lock[k] || S.api.resolved()) return;
    if(n == null || n < 0){ n = inSlot.indexOf(null); if(n < 0){ if(multi){ nudge("The slots are full. Tap one to take it out."); return; } n = 0; } }
    if(lock[inSlot[n]]) { n = inSlot.indexOf(null); if(n < 0) return; }
    var was = inSlot.indexOf(k); if(was >= 0) inSlot[was] = null;
    var old = inSlot[n]; if(old != null && old !== k) back(old);
    inSlot[n] = k; moveTo(tiles[k], slots[n]); sound(true);
    push(); glow();
  }
  function toggle(k){
    if(inSlot.indexOf(k) >= 0){ back(k); sound(false); push(); glow(); }
    else put(k);
  }
  function push(){
    if(!multi){ var k = inSlot[0]; if(k != null && !eng[k].classList.contains("picked")) eng[k].click(); return; }
    order.forEach(function(k){ var want = inSlot.indexOf(k) >= 0, has = eng[k].classList.contains("picked"); if(want !== has) eng[k].click(); });
  }
  function settle(final){
    order.forEach(function(k){
      var e = eng[k], t = tiles[k];
      t.classList.remove("lcq-ok", "lcq-no", "lcq-given");
      if(e.classList.contains("ok")){
        lock[k] = true; t.classList.add("lcq-ok");
        if(inSlot.indexOf(k) < 0){ var n = inSlot.indexOf(null); if(n < 0){ n = 0; while(n < inSlot.length && lock[inSlot[n]]) n++; if(n >= inSlot.length) n = 0; if(inSlot[n] != null) back(inSlot[n]); } inSlot[n] = k; moveTo(t, slots[n]); if(!e.classList.contains("picked")) t.classList.add("lcq-given"); }
        pop(t);
      }else if(e.classList.contains("no") || (final && inSlot.indexOf(k) >= 0)){
        out[k] = true; t.classList.add("lcq-out");
        if(inSlot.indexOf(k) >= 0){ back(k); }
        wobble(t);
        if(multi && !final && e.classList.contains("picked")) e.click();
      }
    });
    glow();
  }
  /* coming back to a question already started or done */
  order.forEach(function(k){ if(eng[k].classList.contains("picked") && inSlot.indexOf(null) >= 0){ inSlot[inSlot.indexOf(null)] = k; slots[inSlot.indexOf(k)].appendChild(tiles[k]); } });
  return {
    wrap: wrap, kind: "choice",
    ready: function(){ return inSlot.indexOf(null) < 0; },
    emptyMsg: need > 1 ? "Fill every slot first. You need " + need + "." : "Pop a brick in the slot first.",
    miss: function(){ settle(false); },
    result: function(){ settle(true); },
    restore: function(){ if(order.some(function(k){ return eng[k].classList.contains("ok"); })) settle(true); },
    away: function(){
      var c = order.filter(function(k){ return right.indexOf(k) < 0 && !out[k]; });
      var live = order.filter(function(k){ return !out[k]; }).length;
      /* never narrow it down to just the answer: that would be the answer */
      if(!c.length || live - 1 < need + 1) return false;
      var k = c[Math.floor(Math.random() * c.length)];
      out[k] = true; tiles[k].classList.add("lcq-out"); if(inSlot.indexOf(k) >= 0){ back(k); push(); } wobble(tiles[k]); glow();
      return true;
    },
    demo: function(){ demo("choice", wrap, tiles[order[0]], slots[0]); },
    debug: function(){ return { right: right, wrong: order.filter(function(k){ return right.indexOf(k) < 0; }) }; }
  };
}

/* ---------- sort: cards into crates ---------- */
function hSort(s, body){
  var pool = body.querySelector(".pool"), bins = body.querySelectorAll(".bins .bin"); if(!pool || !bins.length) return null;
  var engCards = [].slice.call(body.querySelectorAll(".scard")), map = [];
  (s.cards || []).forEach(function(c, k){
    var want = same(c[0]);
    for(var j = 0; j < engCards.length; j++){ if(engCards[j] && engCards[j].innerHTML === want){ map[k] = engCards[j]; engCards[j] = null; break; } }
  });
  if(map.length !== (s.cards || []).length || map.some(function(x){ return !x; })) return null;
  pool.classList.add("lcq-hid"); pool.parentNode.querySelector(".bins").classList.add("lcq-hid");
  var wrap = el("div", "lcq lcq-sort"), mpool = el("div", "lcq-pool"), crates = el("div", "lcq-crates");
  var crateEls = [].map.call(bins, function(bn, b){
    var name = s.buckets[b], c = el("div", "lcq-crate lcq-c" + (b % 4));
    var head = el("div", "lcq-cratename", '<span>' + name + '</span>'); head.appendChild(speaker(name));
    c.appendChild(head); c.appendChild(el("div", "lcq-cratebody")); c.dataset.b = b; crates.appendChild(c);
    return c;
  });
  wrap.appendChild(mpool); wrap.appendChild(crates);
  pool.parentNode.insertBefore(wrap, pool);
  var mine = {}, lock = {}, sel = -1, tiles = [];
  var ord = shuffle(s.cards.map(function(c, k){ return k; }), "sort:" + strip(s.q));
  ord.forEach(function(k){
    var t = tile(s.cards[k][0], k, "lcq-card"); tiles[k] = t; mpool.appendChild(t);
    grab(t, {
      locked: function(){ return S.api.resolved() || (lock[k] && sel < 0); },
      tap: function(){
        if(lock[k]){ if(sel >= 0) place(sel, mine[k]); return; }
        /* a card is waiting: tapping anything in a crate means "this crate" */
        if(mine[k] !== undefined){ if(sel >= 0 && sel !== k) place(sel, mine[k]); else unplace(k); return; }
        select(sel === k ? -1 : k);
      },
      targets: function(){ return crateEls.concat([mpool]); },
      drop: function(tg){ if(tg === mpool) unplace(k); else place(k, +tg.dataset.b); }
    });
  });
  crateEls.forEach(function(c, b){ c.addEventListener("click", function(e){ if(e.target.closest(".lcq-tile") || S.api.resolved()) return; if(sel >= 0) place(sel, b); else if(mpool.children.length) nudge("Tap a card first, then its crate."); }); });
  function select(k){
    sel = k;
    tiles.forEach(function(t, j){ t.classList.toggle("lcq-sel", j === k); });
    crates.classList.toggle("lcq-wait", k >= 0);
    if(k >= 0) sound(false);
  }
  function engPlace(k, b){
    var e = map[k];
    if(e.closest(".bin")) e.click();
    if(b == null) return;
    e.click(); bins[b].click();
  }
  function poolBefore(k){ var at = ord.indexOf(k); for(var j = at + 1; j < ord.length; j++){ if(tiles[ord[j]].parentNode === mpool) return tiles[ord[j]]; } return null; }
  function place(k, b){ if(lock[k] || S.api.resolved()) return; mine[k] = b; moveTo(tiles[k], crateEls[b].querySelector(".lcq-cratebody")); engPlace(k, b); select(-1); sound(true); glow(); left(); }
  function unplace(k){ if(lock[k] || S.api.resolved()) return; delete mine[k]; moveTo(tiles[k], mpool, poolBefore(k)); engPlace(k, null); select(-1); glow(); left(); }
  function left(){ mpool.classList.toggle("lcq-empty", !mpool.querySelector(".lcq-tile")); }
  function settle(){
    s.cards.forEach(function(c, k){
      var e = map[k], t = tiles[k], bn = e.closest(".bin");
      t.classList.remove("lcq-ok", "lcq-no");
      if(e.classList.contains("ok")){
        lock[k] = true; t.classList.add("lcq-ok");
        var b = bn ? [].indexOf.call(bins, bn) : c[1];
        mine[k] = b; if(t.parentNode !== crateEls[b].querySelector(".lcq-cratebody")) moveTo(t, crateEls[b].querySelector(".lcq-cratebody"));
      }else if(e.classList.contains("no")){
        delete mine[k]; moveTo(t, mpool, poolBefore(k)); wobble(t);
      }
    });
    select(-1); left(); glow();
  }
  /* back to a sort already done or started */
  s.cards.forEach(function(c, k){ var bn = map[k].closest(".bin"); if(bn){ mine[k] = [].indexOf.call(bins, bn); crateEls[mine[k]].querySelector(".lcq-cratebody").appendChild(tiles[k]); } });
  left();
  return {
    wrap: wrap, kind: "sort",
    ready: function(){ return s.cards.every(function(c, k){ return mine[k] !== undefined; }); },
    emptyMsg: "Put every card in a crate first.",
    miss: settle, result: settle,
    restore: function(){ if(map.some(function(e){ return e.classList.contains("ok"); })) settle(); },
    away: function(){
      var c = s.cards.map(function(x, k){ return k; }).filter(function(k){ return !lock[k] && mine[k] !== s.cards[k][1]; });
      if(!c.length) return false;
      var k = c[0]; place(k, s.cards[k][1]); lock[k] = true; tiles[k].classList.add("lcq-ok"); pop(tiles[k]);
      return true;
    },
    demo: function(){ demo("sort", wrap, tiles[ord[0]], crateEls[0]); },
    debug: function(){
      var place = {}; s.cards.forEach(function(c, k){ var bn = map[k].closest(".bin"); if(bn) place[k] = [].indexOf.call(bins, bn); });
      return { place: place };
    }
  };
}

/* ---------- order: build the stack ---------- */
function hOrder(s, body){
  var list = body.querySelector(".orderlist"); if(!list) return null;
  var items = s.items || [], want = items.map(same);
  function engOrder(){
    var used = {};
    return [].map.call(list.querySelectorAll("li .otext"), function(x){
      for(var k = 0; k < want.length; k++){ if(!used[k] && want[k] === x.innerHTML){ used[k] = 1; return k; } }
      return -1;
    });
  }
  var start = engOrder(); if(start.indexOf(-1) >= 0) return null;
  list.classList.add("lcq-hid");
  var wrap = el("div", "lcq lcq-order"), stack = el("div", "lcq-stack"), tray = el("div", "lcq-tray");
  var n = items.length, places = [];
  for(var p = 0; p < n; p++){
    var pl = el("div", "lcq-place"); pl.dataset.p = p;
    pl.innerHTML = '<span class="lcq-step">' + (p + 1) + '</span><span class="lcq-hold"></span>';
    stack.appendChild(pl); places.push(pl);
  }
  wrap.appendChild(stack); wrap.appendChild(tray);
  list.parentNode.insertBefore(wrap, list.nextSibling);
  var tiles = [], at = places.map(function(){ return null; }), lock = {};
  start.forEach(function(k){
    var t = tile(items[k], k); tiles[k] = t; tray.appendChild(t);
    grab(t, {
      locked: function(){ return S.api.resolved() || lock[k]; },
      tap: function(){ if(at.indexOf(k) >= 0) back(k); else put(k); },
      targets: function(){ return places.concat([tray]); },
      drop: function(tg){ if(tg === tray){ if(at.indexOf(k) >= 0) back(k); } else put(k, +tg.dataset.p); }
    });
  });
  function hold(p){ return places[p].querySelector(".lcq-hold"); }
  function trayBefore(k){ var o = start.indexOf(k); for(var j = o + 1; j < start.length; j++){ if(tiles[start[j]].parentNode === tray) return tiles[start[j]]; } return null; }
  function back(k){ if(lock[k] || S.api.resolved()) return; var p = at.indexOf(k); if(p >= 0) at[p] = null; moveTo(tiles[k], tray, trayBefore(k)); sound(false); glow(); }
  function put(k, p){
    if(lock[k] || S.api.resolved()) return;
    if(p == null){ p = at.indexOf(null); if(p < 0) return; }
    if(at[p] != null && lock[at[p]]) return;
    var was = at.indexOf(k); if(was >= 0) at[was] = null;
    if(at[p] != null && at[p] !== k){ var o = at[p]; at[p] = null; moveTo(tiles[o], tray, trayBefore(o)); }
    at[p] = k; moveTo(tiles[k], hold(p)); sound(true); glow();
  }
  /* hand the stack to the engine: move each item up with its own arrows */
  function push(){
    if(at.indexOf(null) >= 0) return;
    for(var p = 0; p < n; p++){
      var guard = 0;
      while(guard++ < 40){
        var now = engOrder(), q = now.indexOf(at[p]);
        if(q <= p) break;
        var lis = list.querySelectorAll("li"), up = lis[q] && lis[q].querySelector(".obtn");
        if(!up) break; up.click();
      }
    }
  }
  function settle(final){
    var lis = list.querySelectorAll("li"), now = engOrder();
    if(final){
      now.forEach(function(k, p){ if(at[p] !== k){ var w = at.indexOf(k); if(w >= 0) at[w] = null; at[p] = k; moveTo(tiles[k], hold(p)); } });
    }
    now.forEach(function(k, p){
      var li = lis[p], t = tiles[k];
      if(!li) return;
      if(li.classList.contains("ok")){ lock[k] = true; t.classList.add("lcq-ok"); }
      else if(li.classList.contains("no") && !final){ at[at.indexOf(k)] = null; moveTo(t, tray, trayBefore(k)); wobble(t); }
    });
    glow();
  }
  return {
    wrap: wrap, kind: "order",
    ready: function(){ return at.indexOf(null) < 0; },
    emptyMsg: "Stack every brick first.",
    before: push,
    miss: function(){ settle(false); },
    result: function(){ settle(true); },
    restore: function(){ if(list.querySelector("li.ok")) settle(true); },
    away: function(){
      for(var p = 0; p < n; p++){
        if(at[p] === p && lock[p]) continue;
        if(at[p] === p){ lock[p] = true; tiles[p].classList.add("lcq-ok"); pop(tiles[p]); return true; }
        if(at[p] != null && !lock[at[p]]){ var o = at[p]; at[p] = null; moveTo(tiles[o], tray, trayBefore(o)); }
        if(at[p] != null) continue;
        put(p, p); lock[p] = true; tiles[p].classList.add("lcq-ok"); pop(tiles[p]);
        return true;
      }
      return false;
    },
    demo: function(){ demo("order", wrap, tiles[start[0]], places[0]); },
    debug: function(){ return { items: items, at: at.slice() }; }
  };
}

/* ---------- match: link each one up ---------- */
function hMatch(s, body){
  var grid = body.querySelector(".matchgrid"); if(!grid) return null;
  var sels = [].slice.call(grid.querySelectorAll("select")), pairs = s.pairs || [];
  if(sels.length !== pairs.length) return null;
  grid.classList.add("lcq-hid");
  var wrap = el("div", "lcq lcq-match"), rowsEl = el("div", "lcq-rows"), tray = el("div", "lcq-tray");
  var rows = pairs.map(function(pr, r){
    var row = el("div", "lcq-row"); row.dataset.r = r;
    var left = el("div", "lcq-left", '<span class="lcq-tx">' + pr[0] + '</span>'); left.appendChild(speaker(pr[0]));
    row.appendChild(left);
    row.appendChild(el("span", "lcq-link", '<svg viewBox="0 0 30 16" aria-hidden="true"><path d="M2 8h22M18 2l7 6-7 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'));
    row.appendChild(el("div", "lcq-socket"));
    rowsEl.appendChild(row); return row;
  });
  wrap.appendChild(rowsEl); wrap.appendChild(tray);
  grid.parentNode.insertBefore(wrap, grid.nextSibling);
  var ord = shuffle(pairs.map(function(p, k){ return k; }), "match:" + strip(s.q));
  var tiles = [], at = pairs.map(function(){ return null; }), lock = {}, active = 0;
  ord.forEach(function(k){
    var t = tile(pairs[k][1], k); tiles[k] = t; tray.appendChild(t);
    grab(t, {
      locked: function(){ return S.api.resolved() || lock[k]; },
      tap: function(){ var r = at.indexOf(k); if(r >= 0) back(k, true); else put(k); },
      targets: function(){ return rows.concat([tray]); },
      drop: function(tg){ if(tg === tray){ if(at.indexOf(k) >= 0) back(k); } else put(k, +tg.dataset.r); }
    });
  });
  rows.forEach(function(row, r){ row.addEventListener("click", function(e){ if(e.target.closest(".lcq-tile") || e.target.closest(".lcq-spk") || S.api.resolved() || at[r] != null) return; setActive(r); }); });
  function setActive(r){ active = r; rows.forEach(function(x, j){ x.classList.toggle("lcq-active", j === r && at[j] == null && !S.api.resolved()); }); }
  function nextEmpty(){ if(at[active] == null) return active; var e = at.indexOf(null); return e; }
  function trayBefore(k){ var o = ord.indexOf(k); for(var j = o + 1; j < ord.length; j++){ if(tiles[ord[j]].parentNode === tray) return tiles[ord[j]]; } return null; }
  function setSel(r, k){ var v = k == null ? "" : strip(pairs[k][1]); sels[r].value = v; try{ sels[r].dispatchEvent(new Event("change", { bubbles: true })); }catch(e){} }
  function back(k, makeActive){
    if(lock[k] || S.api.resolved()) return;
    var r = at.indexOf(k); if(r >= 0){ at[r] = null; setSel(r, null); if(makeActive) active = r; }
    moveTo(tiles[k], tray, trayBefore(k)); sound(false); setActive(nextEmpty() < 0 ? 0 : nextEmpty()); glow();
  }
  function put(k, r){
    if(lock[k] || S.api.resolved()) return;
    if(r == null){ r = nextEmpty(); if(r < 0) return; }
    if(at[r] != null && lock[at[r]]) return;
    var was = at.indexOf(k); if(was >= 0){ at[was] = null; setSel(was, null); }
    if(at[r] != null && at[r] !== k){ var o = at[r]; at[r] = null; moveTo(tiles[o], tray, trayBefore(o)); }
    at[r] = k; setSel(r, k); moveTo(tiles[k], rows[r].querySelector(".lcq-socket")); sound(true);
    var e = at.indexOf(null); setActive(e < 0 ? r : e); glow();
  }
  function settle(final){
    sels.forEach(function(se, r){
      if(final){
        /* the engine filled in the right ones: put the matching tile there */
        var v = se.value, k = at[r];
        if(k == null || strip(pairs[k][1]) !== v){
          if(k != null){ at[r] = null; moveTo(tiles[k], tray, trayBefore(k)); }
          var c = ord.filter(function(j){ return at.indexOf(j) < 0 && strip(pairs[j][1]) === v; })[0];
          if(c != null){ var w = at.indexOf(c); if(w >= 0) at[w] = null; at[r] = c; moveTo(tiles[c], rows[r].querySelector(".lcq-socket")); }
        }
      }
      var t = at[r] != null ? tiles[at[r]] : null;
      if(se.classList.contains("ok") && t){ lock[at[r]] = true; t.classList.add("lcq-ok"); rows[r].classList.add("lcq-done"); }
      else if(se.classList.contains("no") && t && !final){ var k2 = at[r]; at[r] = null; moveTo(t, tray, trayBefore(k2)); wobble(t); }
    });
    var e = at.indexOf(null); setActive(e < 0 ? 0 : e); glow();
  }
  /* back to a match already started or done */
  sels.forEach(function(se, r){ if(!se.value) return; var c = ord.filter(function(j){ return at.indexOf(j) < 0 && strip(pairs[j][1]) === se.value; })[0]; if(c != null){ at[r] = c; rows[r].querySelector(".lcq-socket").appendChild(tiles[c]); } });
  setActive(at.indexOf(null) < 0 ? 0 : at.indexOf(null));
  return {
    wrap: wrap, kind: "match",
    ready: function(){ return at.indexOf(null) < 0; },
    emptyMsg: "Fill every row first.",
    miss: function(){ settle(false); },
    result: function(){ settle(true); },
    restore: function(){ if(sels.some(function(x){ return x.classList.contains("ok"); })) settle(true); },
    away: function(){
      for(var r = 0; r < pairs.length; r++){
        var k = at[r]; if(k != null && lock[k]) continue;
        var want = strip(pairs[r][1]);
        if(k != null && strip(pairs[k][1]) === want){ lock[k] = true; tiles[k].classList.add("lcq-ok"); pop(tiles[k]); return true; }
        var c = ord.filter(function(j){ return !lock[j] && strip(pairs[j][1]) === want; })[0];
        if(c == null) continue;
        put(c, r); lock[c] = true; tiles[c].classList.add("lcq-ok"); pop(tiles[c]);
        return true;
      }
      return false;
    },
    demo: function(){ demo("match", wrap, tiles[ord[0]], rows[0].querySelector(".lcq-socket")); },
    debug: function(){ return { at: at.slice() }; }
  };
}

/* ---------- numbers: a big keypad ---------- */
function hNum(s, body){
  var boxes = body.querySelector(".numboxes"); if(!boxes) return null;
  var ins = [].slice.call(boxes.querySelectorAll("input")); if(!ins.length) return null;
  var spec = s.boxes || [];
  var dec = spec.some(function(b){ return String(b.show != null ? b.show : b.a).indexOf(".") >= 0 || (b.alts || []).some(function(x){ return String(x).indexOf(".") >= 0; }); });
  var neg = spec.some(function(b){ return +b.a < 0; });
  var wrap = el("div", "lcq lcq-num");
  var pad = el("div", "lcq-pad");
  var keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", dec ? "." : (neg ? "-" : ""), "0", "back"];
  keys.forEach(function(k){
    if(!k){ pad.appendChild(el("span", "lcq-gap")); return; }
    var b = el("button", "lcq-key" + (k === "back" ? " lcq-backkey" : ""), k === "back" ? ICON.back : k);
    b.type = "button"; b.dataset.key = k; b.setAttribute("aria-label", k === "back" ? "Rub out" : k);
    b.addEventListener("pointerdown", function(e){ e.preventDefault(); });
    b.addEventListener("click", function(){ press(k); });
    pad.appendChild(b);
  });
  if(neg && dec){ var m = el("button", "lcq-key", "-"); m.type = "button"; m.dataset.key = "-"; m.onclick = function(){ press("-"); }; pad.appendChild(m); }
  wrap.appendChild(pad);
  boxes.parentNode.insertBefore(wrap, boxes.nextSibling);
  var active = 0;
  ins.forEach(function(x, j){
    if(coarse()) x.setAttribute("inputmode", "none");
    x.addEventListener("focus", function(){ active = j; mark(); });
    x.addEventListener("click", function(){ active = j; mark(); });
    x.addEventListener("input", glow);
  });
  function mark(){ ins.forEach(function(x, j){ x.classList.toggle("lcq-on", j === active && ins.length > 1); }); }
  mark();
  function press(k){
    if(S.api.resolved()) return;
    var x = ins[active]; if(!x) return;
    if(k === "back") x.value = x.value.slice(0, -1);
    else if(x.value.length < 12) x.value += k;
    x.classList.remove("no", "ok");
    try{ x.dispatchEvent(new Event("input", { bubbles: true })); }catch(e){}
    sound(k !== "back"); pop(x); glow();
  }
  return {
    wrap: wrap, kind: "num",
    ready: function(){ return ins.every(function(x){ return !!x.value.trim(); }); },
    emptyMsg: "Tap the numbers to fill the box first.",
    away: function(){
      for(var j = 0; j < ins.length; j++){
        if(ins[j].classList.contains("ok")) continue;
        var a = String(spec[j] && (spec[j].show != null ? spec[j].show : spec[j].a)).replace(/[^0-9.\-]/g, "");
        if(a.replace(/[.\-]/g, "").length < 2) continue;
        var first = a.charAt(0) === "-" ? a.slice(0, 2) : a.charAt(0);
        ins[j].value = first; active = j; mark(); pop(ins[j]); glow();
        return { note: "It starts with " + first + ". It has " + a.replace(/[.\-]/g, "").length + " digits." };
      }
      return false;
    },
    debug: function(){ return { values: ins.map(function(x){ return x.value; }) }; }
  };
}

/* ---------- short answers: word bricks (letters for spelling) ---------- */
function words(t){ return strip(t).split(/\s+/).map(function(w){ return w.replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, ""); }).filter(Boolean); }
function hText(s, body){
  var ta = body.querySelector(".shortans"); if(!ta) return null;
  var need = s.need || [], exact = !!s.exact, bank = [], key = "text:" + strip(s.q), fromPassage = false;
  if(exact){
    var target = String((need[0] || [])[0] || "");
    if(!target) return null;
    var letters = target.split("").filter(function(ch){ return ch !== " "; });
    var spare = "aeilnorst".split("").filter(function(ch){ return target.toLowerCase().indexOf(ch) < 0; }).slice(0, 2);
    bank = shuffle(letters.concat(spare), key);
  }else{
    /* word bricks: the key words, mixed in with words from the passage and a few joining words,
       so he has to find the right ones (the model answer is never laid out for him) */
    var seen = {}, list = [], keyw = [];
    function add(w, arr){ var l = w.toLowerCase(); if(!w || seen[l]) return false; seen[l] = 1; (arr || list).push(w); return true; }
    need.forEach(function(g){ if(g && g[0]) words(g[0]).forEach(function(w){ add(w, keyw); }); });
    var src = body.querySelector(".a2task") || d.getElementById("psgBody");
    var psg = src && !(src.closest && src.closest(".hidden")) ? words(src.textContent || "") : [];
    fromPassage = psg.length >= 6;
    var pool = fromPassage ? psg.filter(function(w){ return w.length > 2; }) : (s.model ? words(s.model) : []);
    (s.slips || []).forEach(function(sl){ var g = Array.isArray(sl) ? sl[0] : null; if(Array.isArray(g) && g[0]) pool = words(g[0]).concat(pool); });
    var picked = 0;
    shuffle(pool, key + ":pool").forEach(function(w){ if(picked < 9 && add(w)) picked++; });
    ["it", "is", "about", "because", "the", "and", "they", "was"].forEach(function(w){ if(list.length + keyw.length < 15) add(w); });
    if(keyw.length + list.length < 3) return null;
    bank = shuffle(keyw.concat(list), key);
  }
  var wrap = el("div", "lcq lcq-text" + (exact ? " lcq-spell" : ""));
  var bankEl = el("div", "lcq-bank");
  var undo = el("button", "lcq-undo", ICON.undo + "<span>Undo</span>"); undo.type = "button";
  var bar = el("div", "lcq-bankbar"); bar.appendChild(undo);
  wrap.appendChild(bankEl); wrap.appendChild(bar);
  ta.parentNode.insertBefore(wrap, ta.nextSibling);
  ta.setAttribute("placeholder", exact ? "Tap the letters, or type" : "Tap the word bricks, or type");
  var trail = [];
  bank.forEach(function(w, j){
    var c = el("button", "lcq-chip", w); c.type = "button"; c.dataset.w = w; c.dataset.j = j;
    c.addEventListener("click", function(){
      if(S.api.resolved()) return;
      var v = ta.value, piece = exact ? w : ((v && !/\s$/.test(v) ? " " : "") + w);
      ta.value = v + piece; trail.push(piece);
      if(exact){ c.disabled = true; c.classList.add("lcq-used"); }
      ta.classList.remove("no", "ok");
      try{ ta.dispatchEvent(new Event("input", { bubbles: true })); }catch(e){}
      sound(true); pop(c); glow();
    });
    bankEl.appendChild(c);
  });
  undo.addEventListener("click", function(){
    if(S.api.resolved()) return;
    var v = ta.value, last = trail[trail.length - 1];
    if(last != null && v.slice(-last.length) === last){ ta.value = v.slice(0, -last.length); trail.pop(); }
    else { ta.value = exact ? v.slice(0, -1) : v.replace(/\s*\S+\s*$/, ""); trail = []; }
    if(exact){ var have = ta.value.split(""); [].forEach.call(bankEl.querySelectorAll(".lcq-chip"), function(c){ c.disabled = false; c.classList.remove("lcq-used"); }); have.forEach(function(ch){ var c = [].filter.call(bankEl.querySelectorAll(".lcq-chip:not(.lcq-used)"), function(x){ return x.dataset.w === ch; })[0]; if(c){ c.disabled = true; c.classList.add("lcq-used"); } }); }
    sound(false); glow();
  });
  ta.addEventListener("input", glow);
  return {
    wrap: wrap, kind: "text",
    ready: function(){ return !!ta.value.trim(); },
    emptyMsg: exact ? "Tap the letters to spell it first." : "Tap some word bricks first, or type.",
    away: function(){
      if(exact){
        var target = String((need[0] || [])[0] || ""); if(target.length < 4) return false;
        var start = target.slice(0, Math.ceil(target.length / 3));
        ta.value = start; trail = [start];
        [].forEach.call(bankEl.querySelectorAll(".lcq-chip"), function(c){ c.disabled = false; c.classList.remove("lcq-used"); });
        start.split("").forEach(function(ch){ var c = [].filter.call(bankEl.querySelectorAll(".lcq-chip:not(.lcq-used)"), function(x){ return x.dataset.w === ch; })[0]; if(c){ c.disabled = true; c.classList.add("lcq-used"); } });
        glow(); return { note: "It starts " + start + "..." };
      }
      var keys = (need[0] || []).map(function(w){ return String(w).toLowerCase(); }), hit = 0;
      [].forEach.call(bankEl.querySelectorAll(".lcq-chip"), function(c){ var w = c.dataset.w.toLowerCase(); if(keys.some(function(k){ return k === w || k.split(" ")[0] === w; })){ c.classList.add("lcq-key-word"); pop(c); hit++; } });
      return hit ? { note: "The glowing brick is a key word." } : false;
    },
    debug: function(){ return { bank: bank.slice(), fromPassage: fromPassage }; }
  };
}

var MAKERS = { mc: hChoice, multi: hChoice, sort: hSort, order: hOrder, match: hMatch, num: hNum, text: hText };

/* ---------- the help ladder ----------
   Remind me and Clue are free, any time. Take one away opens after a first go.
   There is no Show me: the engine shows the answer after two real goes, and a
   question that needed that comes back later. After a slip the question
   narrows by itself (one wrong answer goes) and the clue appears, unasked. */
var RUNG = {
  remind: { icon: ICON.book, word: "Remind me" },
  clue: { icon: ICON.bulb, word: "Clue" },
  away: { icon: ICON.away, word: "Take one away" },
  auto: { icon: ICON.away, word: "One less to choose from" },
  wait: { icon: ICON.help, word: "Have a go first" }
};
function ladder(info){
  var nav = d.querySelector("#qCard .qnav"), check = d.getElementById("checkBtn");
  if(!nav || !check) return;
  var rungs = [];
  if(LEARN[info.k]) rungs.push("remind");
  rungs.push("clue");
  if(S.h && S.h.away) rungs.push("away");
  var done = {};
  var btn = el("button", "btn lcq-helpbtn"); btn.type = "button";
  var box = el("div", "lcq-helpbox hidden"); box.setAttribute("aria-live", "polite");
  var host = S.h && S.h.wrap ? S.h.wrap : null;
  if(host) host.parentNode.insertBefore(box, host); else S.body.appendChild(box);
  function next(){ for(var j = 0; j < rungs.length; j++) if(!done[rungs[j]]) return rungs[j]; return null; }
  function draw(){
    var n = next(), waiting = n === "away" && !S.tried;
    btn.dataset.rung = n || "done";
    var used = rungs.filter(function(r){ return done[r]; }).length;
    btn.innerHTML = ICON.help + '<span>' + (used ? "More help" : "Help") + '</span><span class="lcq-pips">' +
      rungs.map(function(r){ return '<i class="' + (done[r] ? "on" : "") + '"></i>'; }).join("") + '</span>';
    btn.disabled = !n || waiting || S.api.resolved();
    btn.setAttribute("aria-label", !n ? "No more help on this one" : waiting ? "Have a go first, then more help opens" : "Help: " + RUNG[n].word);
    var w = box.querySelector(".lcq-h-wait");
    if(waiting && used && !w) show("wait", "<p>Then I can take one away.</p>");
    if(!waiting && w) w.remove();
  }
  function show(kind, html){
    box.classList.remove("hidden");
    var part = el("div", "lcq-hpart lcq-h-" + kind, '<div class="lcq-hh">' + RUNG[kind].icon + '<b>' + RUNG[kind].word + '</b></div>' + (html || ""));
    var txt = strip(html);
    if(txt && kind !== "wait"){ var sp = speaker(txt); sp.classList.add("lcq-hspk"); part.querySelector(".lcq-hh").appendChild(sp); }
    box.appendChild(part); pop(part);
    if(txt && kind === "clue" && d.querySelector(".lcr-btn[aria-pressed=true]")) say(txt);
    return part;
  }
  function clue(){
    done.clue = true;
    show("clue", '<p>' + (S.s.hint || "Read the question again, slowly. Tap the speaker to hear it.") + '</p>');
  }
  btn.addEventListener("click", function(){
    if(S.api.resolved()) return;
    var kind = next(); if(!kind) return;
    if(kind === "away" && !S.tried) return;
    done[kind] = true; S.helped = true;
    if(kind === "remind"){
      var L = LEARN[info.k];
      show("remind", '<div class="lcq-remind">' + (L.fig ? '<div class="lcq-rfig">' + L.fig + '</div>' : "") + '<p class="lcq-rt">' + (L.title || "") + '</p>' + (L.html ? '<div class="lcq-rh">' + L.html + '</div>' : "") + '</div>');
      noteHelp("remind");
    }else if(kind === "clue"){
      clue(); noteHelp("clue");
    }else if(kind === "away"){
      var r = S.h.away();
      if(r){ show("away", r.note ? '<p>' + r.note + '</p>' : ""); noteHelp("away"); }
    }
    sound(false); draw();
  });
  nav.insertBefore(btn, check);
  S.helpBtn = btn; S.helpBox = box; S.redraw = draw;
  /* after a slip: narrow the question and give the clue, without being asked */
  S.afterSlip = function(){
    var r = S.h && S.h.away ? S.h.away(true) : null;
    if(r) show("auto", r.note ? '<p>' + r.note + '</p>' : "");
    if(!done.clue) clue();
    draw();
  };
  draw();
}

/* ---------- the passage stays in view ----------
   A question with a text keeps that text (and the question) pinned under the
   top bar while he scrolls down to answer. One tap makes it bigger to read. */
var PIN_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function pin(body){
  var pr = body && body.querySelector(":scope > .prompt");
  if(!pr || !pr.querySelector(".a2task") || pr.querySelector(".lcq-psgtog")) return;
  pr.classList.add("lcq-stick");
  var t = el("button", "lcq-psgtog", PIN_ICON); t.type = "button";
  t.setAttribute("aria-label", "Make the text bigger"); t.setAttribute("aria-expanded", "false");
  t.addEventListener("click", function(){
    var big = pr.classList.toggle("lcq-big");
    t.setAttribute("aria-expanded", big ? "true" : "false");
    t.setAttribute("aria-label", big ? "Make the text smaller" : "Make the text bigger");
    sound(false);
  });
  pr.appendChild(t);
}

/* ---------- the engine's calls ---------- */
function clear(){
  [].forEach.call(d.querySelectorAll(".lcq-helpbtn"), function(b){ b.remove(); });
  var c = d.getElementById("checkBtn"); if(c) c.classList.remove("lcq-go");
  S = null;
}
/* the activity pictures: if a drawing runs past its picture box, widen the box so nothing is cut off */
function fitPics(root){
  [].forEach.call((root || d).querySelectorAll(".fig svg[viewBox], .a2startfig svg[viewBox], .a2preview svg[viewBox], #qBody svg[viewBox]"), function(svg){
    if(svg.dataset.fit || !svg.getClientRects().length || svg.closest(".lct, .lcq, .lcp-strip, .lcp-end")) return;
    var vb = svg.viewBox.baseVal, b; if(!vb || !vb.width) return;
    try{ b = svg.getBBox(); }catch(e){ return; }
    if(!b.width) return;
    var m = 3, x0 = Math.min(vb.x, b.x - m), y0 = Math.min(vb.y, b.y - m), x1 = Math.max(vb.x + vb.width, b.x + b.width + m), y1 = Math.max(vb.y + vb.height, b.y + b.height + m);
    svg.dataset.fit = "1";
    if(x0 < vb.x - 0.5 || y0 < vb.y - 0.5 || x1 > vb.x + vb.width + 0.5 || y1 > vb.y + vb.height + 0.5) svg.setAttribute("viewBox", [x0, y0, x1 - x0, y1 - y0].map(function(v){ return +v.toFixed(1); }).join(" "));
  });
}
setTimeout(function(){ fitPics(); }, 300);
d.addEventListener("click", function(){ setTimeout(function(){ fitPics(); }, 60); }, true);

function step(info){
  clear();
  setTimeout(function(){ fitPics(info.body); }, 0);
  var s = info.s || {};
  if(s.type === "learn"){
    LEARN[info.k] = { title: s.title || "", html: s.html || (s.routes && s.routes[0] && s.routes[0].html) || "", fig: s.fig || (s.routes && s.routes[0] && s.routes[0].fig) || "" };
    return;
  }
  var make = MAKERS[s.type];
  S = { s: s, i: info.i, k: info.k, body: info.body, api: info.api || { resolved: function(){ return false; } } };
  /* a question already tried once (coming back to it): the engine has its Show me button showing */
  var sb = d.getElementById("showBtn");
  S.tried = !!(sb && !sb.classList.contains("hidden"));
  S.helped = S.tried;
  var h = null;
  if(make) try{ h = make(s, info.body); }catch(e){ h = null; }
  S.h = h;
  if(h){ info.body.classList.add("lcq-on"); if(h.restore) h.restore(); }
  /* a hands-on tool matched to the question (lctools.js, lckit.js) */
  if(window.LCTools && LCTools.mount && ["write", "widget", "unlock"].indexOf(s.type) < 0){
    try{ S.tool = LCTools.mount(info.body, ACT, s); }catch(e){}
  }
  if(["write", "widget", "unlock"].indexOf(s.type) < 0) ladder(info);
  pin(info.body);
  glow();
  if(h && h.demo && !S.api.resolved()) setTimeout(function(){ if(S && S.h === h) h.demo(); }, 450);
}
function miss(info){
  if(!S) return;
  S.tried = true; S.helped = true;
  if(S.h && S.h.miss) try{ S.h.miss(info); }catch(e){}
  if(S.afterSlip) try{ S.afterSlip(); }catch(e){}
  glow();
}
function result(info){
  if(!S) return;
  if(S.h && S.h.result) try{ S.h.result(info); }catch(e){}
  if(S.redraw) S.redraw();
  if(DAYPAGE && window.LCDay && LCDay.noteResult && info && info.status) try{ LCDay.noteResult(info.status, !!S.helped); }catch(e){}
  glow();
}

/* a few activities draw their own widgets with words inside the code (clean.js cannot reach those):
   Bonnie becomes Pip there too, as the words appear */
function scrub(root){
  if(!root) return;
  if(root.nodeType === 3){ if(/Bonnie/.test(root.nodeValue)) root.nodeValue = root.nodeValue.replace(/\bBonnie\b/g, "Pip"); return; }
  if(root.nodeType !== 1) return;
  if(root.getAttribute && /Bonnie/.test(root.getAttribute("aria-label") || "")) root.setAttribute("aria-label", root.getAttribute("aria-label").replace(/\bBonnie\b/g, "Pip"));
  var w = d.createTreeWalker(root, 4), n;
  while((n = w.nextNode())){ if(/Bonnie/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/\bBonnie\b/g, "Pip"); }
  [].forEach.call(root.querySelectorAll ? root.querySelectorAll("[aria-label*=Bonnie]") : [], function(x){ x.setAttribute("aria-label", x.getAttribute("aria-label").replace(/\bBonnie\b/g, "Pip")); });
}
if(window.MutationObserver) try{
  new MutationObserver(function(list){ list.forEach(function(m){ if(m.type === "characterData") scrub(m.target); else [].forEach.call(m.addedNodes, scrub); }); })
    .observe(d.documentElement, { childList: true, subtree: true, characterData: true });
}catch(e){}

window.LCAnswer = { _debug: function(){ var o = S && S.h && S.h.debug ? S.h.debug() : {}; if(S){ o.kind = S.h && S.h.kind; o.type = S.s.type; o.resolved = S.api.resolved(); o.tool = S.tool ? S.tool.tool : null; o.deck = S.tool ? S.tool.deck || null : null; } return o; }, makers: MAKERS };
window.HQFun = { step: step, miss: miss, result: result, chunkEnd: function(card, info){ clear(); if(window.LCMini) try{ LCMini.offer(card, info); }catch(e){} }, types: {}, v: 1 };
})();
