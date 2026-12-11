/* ==========================================================
   LC at home: the hands-on tools themselves (11 Dec 2026)
   Drawn under the question by LCTools.mount, from the plan that
   lctools.js makes for each question. Booklet look: ink outlines,
   teal, orange and yellow, big numbers, very few words. Every tool
   answers a tap; none of them gives the answer away.
   ASCII only.
   ========================================================== */
(function(){
"use strict";
if(!window.LCTools) return;
var d = document, INK = "#12304a", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#f4c430", RULE = "#8fa9bb", SHEET = "#f4f8fb", CALL = "#e8f1f6";
var NS = "http://www.w3.org/2000/svg";

function el(tag, cls, html){ var e = d.createElement(tag); if(cls) e.className = cls; if(html != null) e.innerHTML = html; return e; }
function btn(cls, html, label, fn){ var b = el("button", "lct-b " + (cls || ""), html); b.type = "button"; if(label) b.setAttribute("aria-label", label); b.addEventListener("click", function(e){ e.preventDefault(); fn(e, b); }); return b; }
function click(hi, n){ try{ if(window.HQPlay && HQPlay.click) HQPlay.click(hi, n); }catch(e){} }
function say(t){ try{ if(window.B5Speak && B5Speak.ok){ B5Speak.stop(); B5Speak.say(String(t)); return; } var s = window.speechSynthesis; if(s && window.SpeechSynthesisUtterance){ s.cancel(); s.speak(new SpeechSynthesisUtterance(String(t))); } }catch(e){} }
function narrow(){ return (window.innerWidth || 1000) < 640; }
function still(){ try{ return matchMedia("(prefers-reduced-motion: reduce)").matches; }catch(e){ return false; } }
function pop(n){ if(still() || !n || !n.animate) return; n.animate([{ transform: "scale(1)" }, { transform: "scale(1.12)" }, { transform: "scale(1)" }], { duration: 260 }); }
function wob(n){ if(still() || !n || !n.animate) return; n.animate([{ transform: "none" }, { transform: "rotate(-4deg)" }, { transform: "rotate(4deg)" }, { transform: "none" }], { duration: 360 }); }
function stepper(val, min, max, on, label){
  var w = el("div", "lct-step"); w.setAttribute("role", "group"); if(label) w.setAttribute("aria-label", label);
  var v = el("b", "lct-stepv", String(val));
  w.appendChild(btn("lct-mini", "&minus;", "less", function(){ if(val > min){ val--; v.textContent = val; on(val); click(false); } }));
  w.appendChild(v);
  w.appendChild(btn("lct-mini", "+", "more", function(){ if(val < max){ val++; v.textContent = val; on(val); click(true); } }));
  return w;
}
var X = "&times;", DIV = "&divide;";

/* ---------- little pictures ---------- */
function brickSVG(col, w, h){
  w = w || 30; h = h || 22;
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" aria-hidden="true"><rect x="' + (w * 0.18) + '" y="1.5" width="' + (w * 0.2) + '" height="' + (h * 0.22) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="1.5"/>' +
    '<rect x="' + (w * 0.62) + '" y="1.5" width="' + (w * 0.2) + '" height="' + (h * 0.22) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="1.5"/>' +
    '<rect x="1.5" y="' + (h * 0.28) + '" width="' + (w - 3) + '" height="' + (h * 0.68) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="1.8"/></svg>';
}
var TAB = {
  array: '<svg viewBox="0 0 40 40"><g fill="#f4c430" stroke="#12304a" stroke-width="2"><rect x="5" y="6" width="9" height="9"/><rect x="16" y="6" width="9" height="9"/><rect x="27" y="6" width="9" height="9"/><rect x="5" y="17" width="9" height="9"/><rect x="16" y="17" width="9" height="9"/><rect x="27" y="17" width="9" height="9"/></g><path d="M5 33h31" stroke="#12304a" stroke-width="2.4"/></svg>',
  numline: '<svg viewBox="0 0 40 40"><path d="M3 28h34M8 24v8M20 24v8M32 24v8" stroke="#12304a" stroke-width="2.4"/><path d="M8 22q6 -14 12 0M20 22q6 -14 12 0" fill="none" stroke="#ef7724" stroke-width="2.4"/></svg>',
  grid: '<svg viewBox="0 0 40 40"><g stroke="#12304a" stroke-width="1.6" fill="#fff"><rect x="5" y="5" width="10" height="10"/><rect x="15" y="5" width="10" height="10" fill="#f4c430"/><rect x="25" y="5" width="10" height="10"/><rect x="5" y="15" width="10" height="10" fill="#f4c430"/><rect x="15" y="15" width="10" height="10"/><rect x="25" y="15" width="10" height="10" fill="#f4c430"/><rect x="5" y="25" width="10" height="10"/><rect x="15" y="25" width="10" height="10" fill="#f4c430"/><rect x="25" y="25" width="10" height="10"/></g></svg>',
  factor: '<svg viewBox="0 0 40 40"><g stroke="#12304a" stroke-width="1.8" fill="#007291"><rect x="4" y="8" width="8" height="8"/><rect x="12" y="8" width="8" height="8"/><rect x="20" y="8" width="8" height="8"/><rect x="4" y="16" width="8" height="8"/><rect x="12" y="16" width="8" height="8"/><rect x="20" y="16" width="8" height="8"/></g><rect x="4" y="26" width="8" height="8" fill="#ef7724" stroke="#12304a" stroke-width="1.8"/></svg>',
  family: '<svg viewBox="0 0 40 40"><path d="M20 5L36 34H4z" fill="#e8f1f6" stroke="#12304a" stroke-width="2.4" stroke-linejoin="round"/><circle cx="20" cy="13" r="4" fill="#f4c430" stroke="#12304a" stroke-width="1.6"/><circle cx="11" cy="29" r="4" fill="#fff" stroke="#12304a" stroke-width="1.6"/><circle cx="29" cy="29" r="4" fill="#fff" stroke="#12304a" stroke-width="1.6"/></svg>',
  scale: '<svg viewBox="0 0 40 40"><path d="M4 26h32" stroke="#12304a" stroke-width="2.4"/><path d="M6 18v8M14 22v4M22 18v8M30 22v4" stroke="#12304a" stroke-width="2.4"/><path d="M18 8l4 6 4-6z" fill="#ef7724"/></svg>',
  clock: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="#fff" stroke="#12304a" stroke-width="2.4"/><path d="M20 20V9M20 20l7 4" stroke="#12304a" stroke-width="2.6" stroke-linecap="round"/><path d="M20 5a15 15 0 0 1 13 7.5" fill="none" stroke="#ef7724" stroke-width="4"/></svg>',
  counter: '<svg viewBox="0 0 40 40"><path d="M8 10v20M14 10v20M20 10v20M26 10v20M5 26l25 -12" stroke="#12304a" stroke-width="2.6" stroke-linecap="round"/></svg>',
  money: '<svg viewBox="0 0 40 40"><circle cx="15" cy="20" r="10" fill="#f4c430" stroke="#12304a" stroke-width="2.2"/><circle cx="26" cy="22" r="9" fill="#d9dee3" stroke="#12304a" stroke-width="2.2"/></svg>',
  strip: '<svg viewBox="0 0 40 40"><rect x="3" y="13" width="14" height="14" fill="#fff" stroke="#12304a" stroke-width="2"/><path d="M6 23l4 -8 4 8M7.5 20h5" fill="none" stroke="#007291" stroke-width="2"/><rect x="20" y="13" width="12" height="14" fill="#fff" stroke="#12304a" stroke-width="2"/><circle cx="36" cy="25" r="2.6" fill="#ef7724"/></svg>',
  umbrella: '<svg viewBox="0 0 40 40"><path d="M4 18a16 12 0 0 1 32 0z" fill="#007291" stroke="#12304a" stroke-width="2"/><path d="M20 18v14a3 3 0 0 1 -6 0" fill="none" stroke="#12304a" stroke-width="2.2"/><path d="M8 26v3M30 26v3" stroke="#5aa5c4" stroke-width="2.4" stroke-linecap="round"/></svg>',
  colour: '<svg viewBox="0 0 40 40"><rect x="4" y="8" width="32" height="7" fill="#f4c430"/><rect x="4" y="18" width="24" height="7" fill="#9fd3e0"/><rect x="4" y="28" width="28" height="7" fill="#ffd2b0"/></svg>',
  pointer: '<svg viewBox="0 0 40 40"><rect x="3" y="22" width="12" height="10" fill="#fff" stroke="#12304a" stroke-width="2"/><rect x="25" y="22" width="12" height="10" fill="#fff" stroke="#12304a" stroke-width="2"/><path d="M31 20q-11 -16 -22 0" fill="none" stroke="#ef7724" stroke-width="2.6"/><path d="M9 20l-3 -5M9 20l5 -3" stroke="#ef7724" stroke-width="2.6" stroke-linecap="round"/></svg>',
  factop: '<svg viewBox="0 0 40 40"><rect x="3" y="14" width="15" height="18" fill="#007291" stroke="#12304a" stroke-width="2"/><path d="M6 22l3 3 6 -6" fill="none" stroke="#fff" stroke-width="2.4"/><ellipse cx="29" cy="20" rx="9" ry="7" fill="#fff" stroke="#12304a" stroke-width="2"/><circle cx="24" cy="31" r="2" fill="#fff" stroke="#12304a" stroke-width="1.6"/></svg>',
  cards: '<svg viewBox="0 0 40 40"><rect x="5" y="8" width="18" height="24" fill="#fff" stroke="#12304a" stroke-width="2" transform="rotate(-8 14 20)"/><rect x="17" y="8" width="18" height="24" fill="#f4c430" stroke="#12304a" stroke-width="2" transform="rotate(6 26 20)"/></svg>',
  frame: '<svg viewBox="0 0 40 40"><path d="M5 32L13 10h8L13 32z" fill="none" stroke="#12304a" stroke-width="2.4"/><path d="M24 32l7 -20 7 20z" fill="none" stroke="#007291" stroke-width="2.6"/></svg>',
  views: '<svg viewBox="0 0 40 40"><path d="M6 20l14 -10 14 10v14H6z" fill="#fff" stroke="#12304a" stroke-width="2.2"/><circle cx="20" cy="5" r="3" fill="#ef7724"/></svg>',
  breathe: '<svg viewBox="0 0 40 40"><rect x="7" y="7" width="26" height="26" fill="none" stroke="#12304a" stroke-width="2.4"/><circle cx="7" cy="7" r="4" fill="#ef7724"/></svg>',
  lens: '<svg viewBox="0 0 40 40"><circle cx="17" cy="17" r="11" fill="#e8f1f6" stroke="#12304a" stroke-width="3"/><path d="M25 25l10 10" stroke="#12304a" stroke-width="4" stroke-linecap="round"/></svg>'
};

/* ---------- 1. bricks in rows, dealing, packing ---------- */
function tArray(host, p){
  if(p.share) return tShare(host, p.share, p.k);
  if(p.pack) return tPack(host, p.pack, p.g);
  var r = Math.max(1, Math.min(12, p.r || 3)), c = Math.max(1, Math.min(12, p.c || 5)), lit = 0;
  var top = el("div", "lct-row"), board = el("div", "lct-arr"), tot = el("div", "lct-total");
  if(p.free){
    top.appendChild(stepper(r, 1, 12, function(v){ r = v; draw(); }, "rows"));
    top.appendChild(el("span", "lct-x", X));
    top.appendChild(stepper(c, 1, 12, function(v){ c = v; draw(); }, "in each row"));
  }else top.innerHTML = '<span class="lct-fact">' + r + ' rows of ' + c + '</span>';
  host.appendChild(top); host.appendChild(board); host.appendChild(tot);
  function draw(){
    lit = 0; board.innerHTML = "";
    var size = Math.max(14, Math.min(30, Math.floor(260 / c)));
    for(var i = 0; i < r; i++){
      var row = el("button", "lct-arow"); row.type = "button"; row.setAttribute("aria-label", "row " + (i + 1));
      var bricks = "";
      for(var j = 0; j < c; j++) bricks += brickSVG(YELLOW, size, Math.round(size * 0.74));
      row.innerHTML = '<span class="lct-bricks">' + bricks + '</span><b class="lct-run"></b>';
      (function(row, i){ row.onclick = function(){ if(i !== lit) { wob(board.children[lit] || row); click(false); return; } light(row); }; })(row, i);
      board.appendChild(row);
    }
    tot.innerHTML = "";
  }
  function light(row){
    lit++; row.classList.add("on");
    row.querySelector(".lct-run").textContent = String(lit * c);
    [].forEach.call(row.querySelectorAll("rect"), function(x){ x.setAttribute("fill", TEAL); });
    tot.innerHTML = lit === r ? '<b>' + (r * c) + '</b>' : "";
    click(true, lit); pop(row.querySelector(".lct-run"));
  }
  draw();
}
function tShare(host, n, k){
  n = Math.min(n, 60); k = Math.max(1, Math.min(k, 8));
  var left = n, pile = el("div", "lct-pile"), boxes = el("div", "lct-boxes"), bs = [];
  for(var i = 0; i < k; i++){ var b = el("div", "lct-box", '<div class="lct-in"></div><b>0</b>'); boxes.appendChild(b); bs.push(b); }
  var row = el("div", "lct-row");
  row.appendChild(btn("lct-go", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 14h10l4 -4M14 6l4 4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Deal</span>', "Deal one into each", deal));
  row.appendChild(btn("lct-quiet", "&#8634;", "Start again", function(){ left = n; bs.forEach(function(b){ b.querySelector(".lct-in").innerHTML = ""; b.querySelector("b").textContent = "0"; }); drawPile(); }));
  host.appendChild(pile); host.appendChild(boxes); host.appendChild(row);
  function drawPile(){ var h = ""; for(var j = 0; j < left; j++) h += brickSVG(YELLOW, 18, 13); pile.innerHTML = h + '<b class="lct-left">' + left + '</b>'; }
  function deal(){
    if(left < k){ wob(pile); click(false); return; }
    bs.forEach(function(b){ var inn = b.querySelector(".lct-in"); inn.insertAdjacentHTML("beforeend", brickSVG(TEAL, 18, 13)); var c = inn.children.length; b.querySelector("b").textContent = String(c); pop(b); });
    left -= k; drawPile(); click(true, (n - left) / k);
  }
  drawPile();
}
function tPack(host, n, g){
  n = Math.min(n, 60); g = Math.max(1, g);
  var left = n, packs = el("div", "lct-boxes lct-packs"), pile = el("div", "lct-pile"), count = el("div", "lct-total");
  var row = el("div", "lct-row");
  row.appendChild(btn("lct-go", '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="8" width="16" height="12" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M4 8l3 -4h10l3 4" fill="none" stroke="currentColor" stroke-width="2.4"/></svg><span>Pack ' + g + '</span>', "Make a pack", pack));
  row.appendChild(btn("lct-quiet", "&#8634;", "Start again", function(){ left = n; packs.innerHTML = ""; drawPile(); count.innerHTML = ""; }));
  host.appendChild(pile); host.appendChild(packs); host.appendChild(row); host.appendChild(count);
  function drawPile(){ var h = ""; for(var j = 0; j < left; j++) h += brickSVG(YELLOW, 18, 13); pile.innerHTML = h + '<b class="lct-left">' + left + '</b>'; }
  function pack(){
    if(!left){ wob(packs); click(false); return; }
    var take = Math.min(g, left), b = el("div", "lct-box"), h = "";
    for(var j = 0; j < take; j++) h += brickSVG(TEAL, 18, 13);
    for(j = take; j < g; j++) h += '<span class="lct-ghost">' + brickSVG("#ffffff", 18, 13) + '</span>';
    b.innerHTML = '<div class="lct-in">' + h + '</div><b>' + (packs.children.length + 1) + '</b>';
    packs.appendChild(b); left -= take; drawPile(); pop(b); click(take === g, packs.children.length);
  }
  drawPile();
}

/* ---------- 2. number line with hops ---------- */
function tNumline(host, p){
  var from = p.from, to = p.to, step = p.step || 1, n = Math.round((to - from) / step);
  if(n > 30){ step = Math.ceil((to - from) / 20); n = Math.round((to - from) / step); }
  var W = narrow() ? 380 : 560, H = 124, x0 = 22, x1 = W - 22, at = null, hops = 0;
  var wrap = el("div", "lct-svgwrap"), svg = d.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 " + W + " " + H); svg.setAttribute("class", "lct-svg");
  function X(v){ return x0 + (v - from) / (to - from) * (x1 - x0); }
  var h = '<g class="lct-arcs"></g>';
  if(p.temp) h += '<defs><linearGradient id="lctTemp" x1="0" x2="1"><stop offset="0" stop-color="#5aa5c4"/><stop offset="1" stop-color="#ef7724"/></linearGradient></defs><rect x="' + x0 + '" y="78" width="' + (x1 - x0) + '" height="8" fill="url(#lctTemp)"/>';
  h += '<path d="M' + x0 + ' 82H' + x1 + '" stroke="' + INK + '" stroke-width="3"/>';
  for(var i = 0; i <= n; i++){
    var v = from + i * step, x = X(v);
    h += '<g class="lct-tick" data-v="' + v + '" tabindex="0" role="button" aria-label="' + v + '"><rect x="' + (x - 12) + '" y="60" width="24" height="58" fill="transparent"/>' +
      '<path d="M' + x + ' 72v20" stroke="' + INK + '" stroke-width="2.4"/><text x="' + x + '" y="112" text-anchor="middle">' + v + (p.temp ? "&#176;" : "") + '</text></g>';
  }
  (p.mark || []).forEach(function(m){ var x = X(m); h += '<path d="M' + x + ' 70v-18l14 6 -14 6" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.6"/>'; });
  h += '<circle class="lct-hopper" cx="' + x0 + '" cy="70" r="9" fill="' + YELLOW + '" stroke="' + INK + '" stroke-width="2.4" visibility="hidden"/>';
  svg.innerHTML = h; wrap.appendChild(svg); host.appendChild(wrap);
  var info = el("div", "lct-total"); host.appendChild(info);
  var row = el("div", "lct-row"); row.appendChild(btn("lct-quiet", "&#8634;", "Start again", function(){ at = null; hops = 0; svg.querySelector(".lct-arcs").innerHTML = ""; svg.querySelector(".lct-hopper").setAttribute("visibility", "hidden"); info.innerHTML = ""; })); host.appendChild(row);
  [].forEach.call(svg.querySelectorAll(".lct-tick"), function(g){
    function go(){
      var v = +g.getAttribute("data-v"), hp = svg.querySelector(".lct-hopper");
      if(at !== null && v !== at){
        var a = X(at), b = X(v), mid = (a + b) / 2, up = Math.min(50, 14 + Math.abs(b - a) * 0.25);
        svg.querySelector(".lct-arcs").insertAdjacentHTML("beforeend", '<path d="M' + a + ' 70Q' + mid + ' ' + (70 - up * 1.6) + ' ' + b + ' 70" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="6 4"/>' +
          '<text x="' + mid + '" y="' + (62 - up * 0.8) + '" text-anchor="middle" class="lct-jump">' + (v > at ? "+" : "&minus;") + Math.abs(v - at) + '</text>');
        hops++;
        info.innerHTML = hops > 1 ? "" : "";
      }
      at = v; hp.setAttribute("cx", X(v)); hp.setAttribute("visibility", "visible"); click(true, hops); pop(hp);
    }
    g.addEventListener("click", go); g.addEventListener("keydown", function(e){ if(e.key === "Enter" || e.key === " "){ e.preventDefault(); go(); } });
  });
}

/* ---------- 3. number grid ---------- */
function tGrid(host, p){
  var max = p.max || 100, start = max === 100 ? 1 : 1;
  var row = el("div", "lct-row lct-wrap");
  var mults = (p.mult || [2]).slice(); [2, 5, 10].forEach(function(m){ if(mults.indexOf(m) < 0 && max === 100 && mults.length < 3) mults.push(m); });
  mults.sort(function(a, b){ return a - b; });
  var on = {};
  mults.forEach(function(m){
    row.appendChild(btn("lct-chip lct-m" + (mults.indexOf(m) % 3), '<b>' + m + 's</b>', "show the multiples of " + m, function(e, b){ on[m] = !on[m]; b.classList.toggle("on", on[m]); paint(); click(on[m]); }));
  });
  host.appendChild(row);
  if(p.years){ host.appendChild(el("div", "lct-note", '<span class="lct-year">20<b>24</b></span> <svg viewBox="0 0 24 12" width="30" aria-hidden="true"><path d="M2 6h18M15 2l5 4 -5 4" fill="none" stroke="#12304a" stroke-width="2"/></svg> <b class="lct-year"><b>24</b></b>')); }
  var g = el("div", "lct-grid"); g.style.gridTemplateColumns = "repeat(10, 1fr)";
  var cells = [];
  for(var v = start; v <= max; v++){
    var c = el("button", "lct-cell", String(v)); c.type = "button"; c.dataset.v = v;
    c.onclick = function(){ this.classList.toggle("ring"); click(this.classList.contains("ring")); };
    g.appendChild(c); cells.push(c);
  }
  host.appendChild(g);
  function paint(){
    cells.forEach(function(c){
      var v = +c.dataset.v, k = -1;
      mults.forEach(function(m, i){ if(on[m] && v % m === 0) k = i; });
      c.className = c.className.replace(/\s*lct-c\d/g, "") + (k >= 0 ? " lct-c" + k : "");
    });
  }
}

/* ---------- 4. factor rectangles ---------- */
function tFactor(host, p){
  var n = Math.max(2, Math.min(48, p.n || 12)), w = 1, found = {};
  var row = el("div", "lct-row"); row.appendChild(el("span", "lct-fact", '<b>' + n + '</b>'));
  row.appendChild(el("span", "lct-lab", '<svg viewBox="0 0 30 20" width="34" aria-hidden="true"><g fill="#f4c430" stroke="#12304a" stroke-width="1.6"><rect x="2" y="6" width="8" height="8"/><rect x="11" y="6" width="8" height="8"/><rect x="20" y="6" width="8" height="8"/></g></svg>'));
  row.appendChild(stepper(w, 1, n, function(v){ w = v; draw(); }, "how many in each row"));
  host.appendChild(row);
  var board = el("div", "lct-fboard"), pairs = el("div", "lct-pairs");
  host.appendChild(board); host.appendChild(pairs);
  function draw(){
    var rows = Math.floor(n / w), rest = n % w, size = Math.max(12, Math.min(24, Math.floor(280 / w))), h = "";
    for(var i = 0; i < rows; i++){ h += '<div class="lct-frow">'; for(var j = 0; j < w; j++) h += brickSVG(TEAL, size, Math.round(size * 0.74)); h += '</div>'; }
    if(rest){ h += '<div class="lct-frow lct-rest">'; for(j = 0; j < rest; j++) h += brickSVG(ORANGE, size, Math.round(size * 0.74)); for(j = rest; j < w; j++) h += '<span class="lct-ghost">' + brickSVG("#ffffff", size, Math.round(size * 0.74)) + '</span>'; h += '</div>'; }
    board.innerHTML = h;
    if(!rest && !found[w]){ found[w] = rows; var c = el("span", "lct-pair", rows + " " + X + " " + w); pairs.appendChild(c); pop(c); click(true, Object.keys(found).length); }
    else if(rest) click(false);
  }
  draw();
}

/* ---------- 5. fact family triangle ---------- */
function tFamily(host, p){
  var a = p.a, b = p.b, c = p.c, hide = null;
  var wrap = el("div", "lct-fam");
  wrap.innerHTML = '<svg viewBox="0 0 220 170" class="lct-svg" aria-hidden="true"><path d="M110 12L208 158H12z" fill="' + CALL + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><path d="M50 112h120" stroke="' + RULE + '" stroke-width="2" stroke-dasharray="6 5"/></svg>';
  var spots = [["c", c, 110, 52], ["a", a, 58, 136], ["b", b, 162, 136]];
  spots.forEach(function(sp){
    var k = btn("lct-fnum lct-f" + sp[0], String(sp[1]), "cover " + sp[1], function(){ hide = hide === sp[0] ? null : sp[0]; paint(); click(true); });
    k.style.left = (sp[2] / 220 * 100) + "%"; k.style.top = (sp[3] / 170 * 100) + "%"; k.dataset.w = sp[0];
    wrap.appendChild(k);
  });
  var facts = el("div", "lct-facts");
  host.appendChild(wrap); host.appendChild(facts);
  function v(k){ return hide === k ? '<i class="lct-q">?</i>' : String({ a: a, b: b, c: c }[k]); }
  function paint(){
    [].forEach.call(wrap.querySelectorAll(".lct-fnum"), function(x){ x.classList.toggle("covered", x.dataset.w === hide); });
    facts.innerHTML = '<span>' + v("a") + ' ' + X + ' ' + v("b") + ' = ' + v("c") + '</span><span>' + v("b") + ' ' + X + ' ' + v("a") + ' = ' + v("c") + '</span>' +
      '<span>' + v("c") + ' ' + DIV + ' ' + v("a") + ' = ' + v("b") + '</span><span>' + v("c") + ' ' + DIV + ' ' + v("b") + ' = ' + v("a") + '</span>';
  }
  paint();
}

/* ---------- 6. scale: what is each gap worth? ---------- */
function figLabels(body){
  var f = body && body.querySelector(".fig, .prompt"); if(!f) return [];
  var vals = [].map.call(f.querySelectorAll("svg text"), function(t){ var m = (t.textContent || "").match(/^-?\d+(?:\.\d+)?/); return m ? +m[0] : null; })
    .filter(function(v){ return v != null; });
  var u = vals.filter(function(v, i){ return vals.indexOf(v) === i; }).sort(function(x, y){ return x - y; });
  return u;
}
function tScale(host, p, body){
  var labs = figLabels(body), lo = 0, step = 10;
  if(labs.length >= 2){
    var diffs = {}; for(var i = 1; i < labs.length; i++){ var df = labs[i] - labs[i - 1]; if(df > 0) diffs[df] = (diffs[df] || 0) + 1; }
    var best = Object.keys(diffs).sort(function(x, y){ return diffs[y] - diffs[x]; })[0];
    if(best){ step = +best; lo = labs[0]; }
  }
  var gaps = 2, shown = {};
  var row = el("div", "lct-row");
  row.appendChild(el("span", "lct-lab", '<svg viewBox="0 0 44 20" width="46" aria-hidden="true"><path d="M3 14h38M3 8v12M22 11v6M41 8v12" stroke="#12304a" stroke-width="2.2"/><path d="M8 5h9M27 5h9" stroke="#ef7724" stroke-width="2.4"/></svg>'));
  row.appendChild(stepper(gaps, 1, 10, function(v){ gaps = v; shown = {}; draw(); }, "gaps between two labels"));
  var wrap = el("div", "lct-svgwrap"), info = el("div", "lct-total");
  host.appendChild(row); host.appendChild(wrap); host.appendChild(info);
  function draw(){
    var W = narrow() ? 380 : 560, H = 110, x0 = 24, x1 = W - 24, spans = 2, n = gaps * spans;
    var h = '<path d="M' + x0 + ' 60H' + x1 + '" stroke="' + INK + '" stroke-width="3"/>';
    for(var i = 0; i <= n; i++){
      var x = x0 + (x1 - x0) * i / n, big = i % gaps === 0, v = lo + step * i / gaps, vs = String(Math.round(v * 100) / 100);
      h += '<g class="lct-tick" data-i="' + i + '" role="button" tabindex="0" aria-label="' + (big ? vs : "a small mark") + '"><rect x="' + (x - 14) + '" y="30" width="28" height="70" fill="transparent"/>' +
        '<path d="M' + x + ' ' + (big ? 38 : 46) + 'V60" stroke="' + INK + '" stroke-width="' + (big ? 3 : 2.2) + '"/>' +
        (big ? '<text x="' + x + '" y="88" text-anchor="middle" class="lct-big">' + vs + '</text>' : (shown[i] ? '<text x="' + x + '" y="88" text-anchor="middle" class="lct-shown">' + vs + '</text>' : '<circle cx="' + x + '" cy="78" r="4" fill="' + RULE + '"/>')) + '</g>';
    }
    wrap.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="lct-svg">' + h + '</svg>';
    [].forEach.call(wrap.querySelectorAll(".lct-tick"), function(g){
      function go(){ var i = +g.getAttribute("data-i"); if(i % gaps === 0){ click(false); return; } shown[i] = 1; draw(); click(true, Object.keys(shown).length); }
      g.addEventListener("click", go); g.addEventListener("keydown", function(e){ if(e.key === "Enter" || e.key === " "){ e.preventDefault(); go(); } });
    });
  }
  draw();
}

/* ---------- 7. clock ---------- */
function tClock(host, p){
  var m0 = (function(s){ var m = String(s || "3:00").match(/(\d+):(\d+)/); return m ? (+m[1] % 12) * 60 + +m[2] : 180; })(p.start);
  var step = p.step || 5, jumps = 0;
  var face = el("div", "lct-clockwrap"), info = el("div", "lct-total");
  var row = el("div", "lct-row");
  row.appendChild(btn("lct-quiet", "&minus;" + step, "back " + step + " minutes", function(){ if(jumps > 0){ jumps--; draw(); click(false); } }));
  row.appendChild(btn("lct-go", "+" + step, "on " + step + " minutes", function(){ if(jumps < 48){ jumps++; draw(); click(true, jumps); } }));
  host.appendChild(face); host.appendChild(row); host.appendChild(info);
  function hand(len, ang, wdt, col){ var a = (ang - 90) * Math.PI / 180; return '<path d="M80 80L' + (80 + Math.cos(a) * len).toFixed(1) + ' ' + (80 + Math.sin(a) * len).toFixed(1) + '" stroke="' + col + '" stroke-width="' + wdt + '" stroke-linecap="round"/>'; }
  function draw(){
    var now = m0 + jumps * step, h = '<circle cx="80" cy="80" r="70" fill="#fff" stroke="' + INK + '" stroke-width="4"/>';
    if(jumps){ var a0 = (m0 % 60) * 6, a1 = a0 + jumps * step * 6; if(a1 - a0 >= 360) h += '<circle cx="80" cy="80" r="56" fill="none" stroke="' + ORANGE + '" stroke-width="12" opacity=".55"/>';
      else { var r = 56, s0 = (a0 - 90) * Math.PI / 180, s1 = (a1 - 90) * Math.PI / 180; h += '<path d="M' + (80 + r * Math.cos(s0)).toFixed(1) + ' ' + (80 + r * Math.sin(s0)).toFixed(1) + 'A' + r + ' ' + r + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 1 ' + (80 + r * Math.cos(s1)).toFixed(1) + ' ' + (80 + r * Math.sin(s1)).toFixed(1) + '" fill="none" stroke="' + ORANGE + '" stroke-width="12" opacity=".55"/>'; } }
    for(var i = 0; i < 60; i++){ var an = i * 6 * Math.PI / 180, big = i % 5 === 0; h += '<path d="M' + (80 + Math.sin(an) * (big ? 58 : 63)).toFixed(1) + ' ' + (80 - Math.cos(an) * (big ? 58 : 63)).toFixed(1) + 'L' + (80 + Math.sin(an) * 67).toFixed(1) + ' ' + (80 - Math.cos(an) * 67).toFixed(1) + '" stroke="' + INK + '" stroke-width="' + (big ? 3 : 1.2) + '"/>'; }
    for(i = 1; i <= 12; i++){ var aa = i * 30 * Math.PI / 180; h += '<text x="' + (80 + Math.sin(aa) * 46).toFixed(1) + '" y="' + (86 - Math.cos(aa) * 46).toFixed(1) + '" text-anchor="middle" class="lct-cn">' + i + '</text>'; }
    h += hand(32, (now % 720) / 2, 6, INK) + hand(52, (now % 60) * 6, 4, TEAL) + '<circle cx="80" cy="80" r="5" fill="' + INK + '"/>';
    var hh = Math.floor(now / 60) % 12 || 12, mm = now % 60;
    face.innerHTML = '<svg viewBox="0 0 160 160" class="lct-clock" aria-label="' + hh + ':' + (mm < 10 ? "0" : "") + mm + '">' + h + '</svg><b class="lct-digital">' + hh + ':' + (mm < 10 ? "0" : "") + mm + '</b>';
    info.innerHTML = jumps ? '<span class="lct-jumps">' + new Array(Math.min(jumps, 24) + 1).join('<i></i>') + '</span><b>' + (jumps * step) + ' min</b>' : "";
  }
  draw();
}

/* ---------- 8. tally counter ---------- */
function tCounter(host, p){
  var n = 0, tally = el("div", "lct-tally"), info = el("div", "lct-total");
  var row = el("div", "lct-row");
  row.appendChild(btn("lct-go lct-big1", '<svg viewBox="0 0 30 30" aria-hidden="true"><path d="M15 6v18M6 15h18" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>', "count one more", function(){ n++; draw(); click(true, n); }));
  row.appendChild(btn("lct-quiet", "&#8630;", "take one off", function(){ if(n){ n--; draw(); click(false); } }));
  host.appendChild(row); host.appendChild(tally); host.appendChild(info);
  function draw(){
    var h = "", groups = Math.floor(n / 5), rest = n % 5;
    for(var g = 0; g < groups; g++) h += '<svg viewBox="0 0 44 40" class="lct-gate" aria-hidden="true"><path d="M6 4v32M14 4v32M22 4v32M30 4v32M2 30L38 8" stroke="' + INK + '" stroke-width="3.4" stroke-linecap="round"/></svg>';
    if(rest){ h += '<svg viewBox="0 0 44 40" class="lct-gate" aria-hidden="true">'; for(var i = 0; i < rest; i++) h += '<path d="M' + (6 + i * 8) + ' 4v32" stroke="' + INK + '" stroke-width="3.4" stroke-linecap="round"/>'; h += '</svg>'; }
    tally.innerHTML = h || '<span class="lct-empty"></span>';
    info.innerHTML = n ? '<b>' + n + '</b>' + (p.per ? ' <span>' + X + ' ' + p.per + ' = <b>' + (n * p.per) + '</b></span>' : "") : "";
  }
  draw();
}

/* ---------- 9. coins ---------- */
function tMoney(host){
  var total = 0, purse = el("div", "lct-purse"), info = el("div", "lct-total");
  var row = el("div", "lct-row lct-wrap");
  [[200, "&pound;2", "#f4c430", 26], [100, "&pound;1", "#e0c070", 23], [50, "50p", "#d9dee3", 22], [20, "20p", "#d9dee3", 18], [10, "10p", "#d9dee3", 16]].forEach(function(c){
    row.appendChild(btn("lct-coin", '<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="' + c[3] + '" fill="' + c[2] + '" stroke="#12304a" stroke-width="2.6"/><text x="30" y="35" text-anchor="middle" class="lct-cv">' + c[1] + '</text></svg>', c[1].replace("&pound;", "pound "), function(){
      total += c[0]; var k = el("span", "lct-incoin", '<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="' + c[3] + '" fill="' + c[2] + '" stroke="#12304a" stroke-width="2.6"/><text x="30" y="35" text-anchor="middle" class="lct-cv">' + c[1] + '</text></svg>'); purse.appendChild(k); pop(k); draw(); click(true, purse.children.length);
    }));
  });
  row.appendChild(btn("lct-quiet", "&#8634;", "empty the purse", function(){ total = 0; purse.innerHTML = ""; draw(); }));
  host.appendChild(row); host.appendChild(purse); host.appendChild(info);
  function draw(){ info.innerHTML = total ? '<b>' + (total >= 100 ? "&pound;" + (total / 100).toFixed(total % 100 ? 2 : 0) : total + "p") + '</b>' : ""; }
}

/* ---------- 10. sentence strip: capitals and full stops ---------- */
var CAPKEY = '<div class="lct-capkey" aria-hidden="true">' +
  '<span><b>A</b>.</span><span><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" fill="#f4c430" stroke="#12304a" stroke-width="2"/><path d="M4 22a8 8 0 0 1 16 0" fill="#007291" stroke="#12304a" stroke-width="2"/></svg></span>' +
  '<span><svg viewBox="0 0 24 24"><path d="M3 12l9 -8 9 8v9H3z" fill="#fff" stroke="#12304a" stroke-width="2"/><rect x="10" y="14" width="4" height="7" fill="#ef7724"/></svg></span>' +
  '<span><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" fill="#fff" stroke="#12304a" stroke-width="2"/><path d="M3 9h18" stroke="#ef7724" stroke-width="3"/></svg></span><span><b>I</b></span></div>';
function tStrip(host, p){
  var words = String(p.sentence || "").split(/\s+/).filter(Boolean), stops = {};
  var strip = el("div", "lct-strip"), info = el("div", "lct-total");
  host.appendChild(el("div", "lct-row", CAPKEY));
  words.forEach(function(w, i){
    var bare = w.replace(/[.!?]$/, ""), end = w.slice(bare.length);
    var t = el("button", "lct-word", bare); t.type = "button"; t.dataset.w = bare;
    t.onclick = function(){ var up = !t.classList.contains("cap"); t.classList.toggle("cap", up); t.textContent = up ? bare.charAt(0).toUpperCase() + bare.slice(1) : bare; click(up); count(); pop(t); };
    strip.appendChild(t);
    if(i < words.length - 1 || !end){
      var g = el("button", "lct-gap", ""); g.type = "button"; g.setAttribute("aria-label", "full stop here?");
      g.onclick = function(){ stops[i] = !stops[i]; g.classList.toggle("stop", stops[i]); g.innerHTML = stops[i] ? "<b>.</b>" : ""; click(stops[i]); count(); };
      strip.appendChild(g);
    }else strip.appendChild(el("span", "lct-end", end));
  });
  host.appendChild(strip); host.appendChild(info);
  function count(){
    var caps = strip.querySelectorAll(".lct-word.cap").length, st = strip.querySelectorAll(".lct-gap.stop").length;
    info.innerHTML = (caps ? '<span class="lct-cnt"><b class="lct-capA">A</b> ' + caps + '</span>' : "") + (st ? '<span class="lct-cnt"><b class="lct-dot">.</b> ' + st + '</span>' : "");
  }
}

/* ---------- 11. umbrella: the big idea over the details ---------- */
function tUmbrella(host, p){
  var ss = p.sentences || [], big = -1;
  var top = el("div", "lct-umb");
  top.innerHTML = '<svg viewBox="0 0 300 110" class="lct-svg" aria-hidden="true"><path d="M20 80a130 70 0 0 1 260 0" fill="' + TEAL + '" stroke="' + INK + '" stroke-width="3"/><path d="M20 80q32 -14 65 0q32 -14 65 0q33 -14 65 0q32 -14 65 0" fill="' + TEAL + '" stroke="' + INK + '" stroke-width="3"/><path d="M150 12v-8" stroke="' + INK + '" stroke-width="3"/></svg><div class="lct-canopy"></div>';
  var drops = el("div", "lct-drops");
  host.appendChild(top); host.appendChild(drops);
  ss.forEach(function(s, i){
    var c = el("button", "lct-drop", s); c.type = "button";
    c.onclick = function(){
      if(big === i){ big = -1; drops.insertBefore(c, drops.children[i] || null); c.classList.remove("big"); click(false); return; }
      if(big >= 0){ var old = top.querySelector(".lct-drop"); if(old){ old.classList.remove("big"); drops.appendChild(old); } }
      big = i; c.classList.add("big"); top.querySelector(".lct-canopy").appendChild(c); click(true); pop(c);
    };
    drops.appendChild(c);
  });
}

/* ---------- 12. colour pens: ideas, clues, sentences ---------- */
var PENS = [YELLOW, "#9fd3e0", "#ffc9a3"];
function tColour(host, p){
  var ss = p.sentences || [], pen = 0;
  var row = el("div", "lct-row");
  (p.detective ? [0] : [0, 1, 2]).forEach(function(k){
    row.appendChild(btn("lct-pen" + (k === 0 ? " on" : ""), '<svg viewBox="0 0 40 24" aria-hidden="true"><path d="M3 18L28 4l8 6 -25 14H3z" fill="' + PENS[k] + '" stroke="#12304a" stroke-width="2"/></svg>', "pen " + (k + 1), function(e, b){ pen = k; [].forEach.call(row.querySelectorAll(".lct-pen"), function(x){ x.classList.remove("on"); }); b.classList.add("on"); click(true); }));
  });
  if(p.detective) row.insertAdjacentHTML("afterbegin", '<span class="lct-lab">' + TAB.lens + '</span>');
  host.appendChild(row);
  var box = el("div", "lct-lines" + (p.detective ? " lct-words" : ""));
  ss.forEach(function(s, i){
    if(p.detective){
      var line = el("div", "lct-line");
      s.split(/\s+/).forEach(function(w){ var t = el("button", "lct-w", w); t.type = "button"; t.onclick = function(){ var on = t.style.background ? "" : PENS[pen]; t.style.background = on; click(!!on); }; line.appendChild(t); line.appendChild(d.createTextNode(" ")); });
      box.appendChild(line);
    }else{
      var b = el("button", "lct-sline", (p.sentencesOnly ? '<b class="lct-no">' + (i + 1) + '</b>' : "") + s); b.type = "button";
      b.onclick = function(){ var c = PENS[pen]; b.style.background = b.style.background && b.dataset.p === String(pen) ? "" : c; b.dataset.p = String(pen); click(true); };
      box.appendChild(b);
    }
  });
  host.appendChild(box);
}

/* ---------- 13. pointer: what does it point back to? ---------- */
function tPointer(host, p){
  var words = (p.words || []).slice(0, 40), from = null, links = [];
  var box = el("div", "lct-ptr"), svg = d.createElementNS(NS, "svg"); svg.setAttribute("class", "lct-ptrsvg"); svg.setAttribute("aria-hidden", "true");
  var line = el("div", "lct-ptrwords");
  words.forEach(function(w, i){
    var t = el("button", "lct-w", w); t.type = "button";
    t.onclick = function(){
      if(from === null){ from = t; t.classList.add("from"); click(true); return; }
      if(from === t){ from.classList.remove("from"); from = null; return; }
      links.push([from, t]); from.classList.remove("from"); from.classList.add("linked"); t.classList.add("linked"); from = null; drawLinks(); click(true, links.length);
    };
    line.appendChild(t); line.appendChild(d.createTextNode(" "));
  });
  box.appendChild(svg); box.appendChild(line); host.appendChild(box);
  var row = el("div", "lct-row"); row.appendChild(btn("lct-quiet", "&#8634;", "clear the arrows", function(){ links = []; [].forEach.call(line.querySelectorAll(".linked"), function(x){ x.classList.remove("linked"); }); drawLinks(); })); host.appendChild(row);
  function drawLinks(){
    var r = box.getBoundingClientRect(), h = "";
    svg.setAttribute("viewBox", "0 0 " + Math.max(1, r.width) + " " + Math.max(1, r.height));
    links.forEach(function(l){
      var a = l[0].getBoundingClientRect(), b = l[1].getBoundingClientRect();
      var ax = a.left - r.left + a.width / 2, ay = a.top - r.top + 2, bx = b.left - r.left + b.width / 2, by = b.top - r.top + 2;
      var my = Math.min(ay, by) - 18;
      h += '<path d="M' + ax + ' ' + ay + 'C' + ax + ' ' + my + ' ' + bx + ' ' + my + ' ' + bx + ' ' + by + '" fill="none" stroke="' + ORANGE + '" stroke-width="3"/><circle cx="' + bx + '" cy="' + by + '" r="4.5" fill="' + ORANGE + '"/>';
    });
    svg.innerHTML = h;
  }
  window.addEventListener("resize", drawLinks);
}

/* ---------- 14. fact or opinion ---------- */
var CHECK_ICONS = [
  '<svg viewBox="0 0 30 30"><ellipse cx="15" cy="15" rx="12" ry="7" fill="#fff" stroke="#12304a" stroke-width="2"/><circle cx="15" cy="15" r="4" fill="#12304a"/></svg>',
  '<svg viewBox="0 0 30 30"><rect x="3" y="10" width="24" height="10" fill="#f4c430" stroke="#12304a" stroke-width="2"/><path d="M8 10v4M13 10v6M18 10v4M23 10v6" stroke="#12304a" stroke-width="1.6"/></svg>',
  '<svg viewBox="0 0 30 30"><path d="M5 22h20l-3 -9H8z" fill="#d9dee3" stroke="#12304a" stroke-width="2"/><circle cx="15" cy="9" r="3" fill="#ef7724"/></svg>',
  '<svg viewBox="0 0 30 30"><text x="15" y="21" text-anchor="middle" font-size="14" font-weight="800" fill="#12304a">123</text></svg>'
];
function tFactop(host){
  var w = el("div", "lct-fo");
  var fact = el("div", "lct-pot lct-fact", '<div class="lct-potlid"><svg viewBox="0 0 30 30" aria-hidden="true"><path d="M6 15l6 6 12 -12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg></div><div class="lct-ics">' + CHECK_ICONS.join("") + '</div>');
  var op = el("div", "lct-pot lct-op", '<div class="lct-potlid"><svg viewBox="0 0 40 30" aria-hidden="true"><ellipse cx="22" cy="12" rx="15" ry="10" fill="#fff" stroke="#12304a" stroke-width="2"/><circle cx="8" cy="25" r="3" fill="#fff" stroke="#12304a" stroke-width="2"/></svg></div><div class="lct-clues"></div>');
  ["best", "amazing", "boring", "brilliant", "I think", "should", "lovely", "too cold"].forEach(function(c){
    op.querySelector(".lct-clues").appendChild(btn("lct-clue", c, c, function(e, b){ say(c); b.classList.toggle("on"); click(true); }));
  });
  [].forEach.call(fact.querySelectorAll(".lct-ics svg"), function(s, i){ s.setAttribute("role", "button"); s.setAttribute("tabindex", "0"); s.setAttribute("aria-label", ["see it", "measure it", "weigh it", "count it"][i]); s.addEventListener("click", function(){ say(["You could see it.", "You could measure it.", "You could weigh it.", "You could count it."][i]); pop(s); }); });
  w.appendChild(fact); w.appendChild(op); host.appendChild(w);
}

/* ---------- 15. picture cards ---------- */
function I(svg){ return '<svg viewBox="0 0 48 48" aria-hidden="true">' + svg + '</svg>'; }
var S = 'stroke="#12304a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
var ICONS = {
  ruler: I('<rect x="4" y="18" width="40" height="12" fill="#f4c430" ' + S + '/><path d="M10 18v5M16 18v7M22 18v5M28 18v7M34 18v5M40 18v7" ' + S + '/>'),
  scales: I('<path d="M8 36h32l-4 -12H12z" fill="#d9dee3" ' + S + '/><circle cx="24" cy="16" r="6" fill="#fff" ' + S + '/><path d="M24 16l3 -3" ' + S + '/>'),
  jug: I('<path d="M12 10h20l-2 30H14z" fill="#fff" ' + S + '/><path d="M13 24h18l-1 16H14z" fill="#9fd3e0"/><path d="M32 14q8 2 6 10q-1 4 -6 4" fill="none" ' + S + '/><path d="M12 10h20l-2 30H14z" fill="none" ' + S + '/>'),
  clock: I('<circle cx="24" cy="24" r="17" fill="#fff" ' + S + '/><path d="M24 24V13M24 24l8 4" ' + S + '/>'),
  thermo: I('<rect x="20" y="6" width="8" height="28" rx="4" fill="#fff" ' + S + '/><circle cx="24" cy="38" r="6" fill="#ef7724" ' + S + '/><path d="M24 20v14" stroke="#ef7724" stroke-width="4"/>'),
  eye: I('<path d="M4 24q20 -18 40 0q-20 18 -40 0z" fill="#fff" ' + S + '/><circle cx="24" cy="24" r="6" fill="#12304a"/>'),
  eyedown: I('<path d="M4 20q20 -14 40 0" fill="none" ' + S + '/><circle cx="24" cy="24" r="6" fill="#12304a"/><path d="M10 34h28" stroke="#007291" stroke-width="4"/>'),
  stop: I('<circle cx="24" cy="38" r="5" fill="#12304a"/>'),
  q: I('<path d="M16 14a8 8 0 1 1 10 8q-2 1 -2 5" fill="none" stroke="#12304a" stroke-width="4.5" stroke-linecap="round"/><circle cx="24" cy="38" r="3.4" fill="#12304a"/>'),
  ex: I('<path d="M24 6v22" stroke="#12304a" stroke-width="6" stroke-linecap="round"/><circle cx="24" cy="38" r="4" fill="#12304a"/>'),
  flat: I('<path d="M6 30h36" stroke="#007291" stroke-width="4" stroke-linecap="round"/>'),
  rise: I('<path d="M6 34h20q10 0 16 -18" fill="none" stroke="#ef7724" stroke-width="4" stroke-linecap="round"/><path d="M36 14l6 2 0 6" fill="none" stroke="#ef7724" stroke-width="4" stroke-linecap="round"/>'),
  happy: I('<circle cx="24" cy="24" r="18" fill="#f4c430" ' + S + '/><circle cx="18" cy="20" r="2.4" fill="#12304a"/><circle cx="30" cy="20" r="2.4" fill="#12304a"/><path d="M15 28q9 9 18 0" fill="none" ' + S + '/>'),
  sad: I('<circle cx="24" cy="24" r="18" fill="#9fd3e0" ' + S + '/><circle cx="18" cy="20" r="2.4" fill="#12304a"/><circle cx="30" cy="20" r="2.4" fill="#12304a"/><path d="M15 33q9 -8 18 0" fill="none" ' + S + '/>'),
  angry: I('<circle cx="24" cy="24" r="18" fill="#ffb39b" ' + S + '/><path d="M14 16l8 4M34 16l-8 4" ' + S + '/><circle cx="18" cy="22" r="2.2" fill="#12304a"/><circle cx="30" cy="22" r="2.2" fill="#12304a"/><path d="M16 33h16" ' + S + '/>'),
  scared: I('<circle cx="24" cy="24" r="18" fill="#e8f1f6" ' + S + '/><circle cx="18" cy="20" r="3.4" fill="#fff" ' + S + '/><circle cx="30" cy="20" r="3.4" fill="#fff" ' + S + '/><ellipse cx="24" cy="32" rx="4" ry="5" fill="#12304a"/>'),
  excited: I('<circle cx="24" cy="24" r="18" fill="#ffd86b" ' + S + '/><path d="M14 20l4 -3 4 3M26 20l4 -3 4 3" fill="none" ' + S + '/><path d="M14 27q10 12 20 0z" fill="#12304a"/>'),
  calm: I('<circle cx="24" cy="24" r="18" fill="#c9e8d6" ' + S + '/><path d="M15 21q3 2 6 0M27 21q3 2 6 0" fill="none" ' + S + '/><path d="M18 30q6 4 12 0" fill="none" ' + S + '/>'),
  bunTop: I('<path d="M6 26q0 -16 18 -16t18 16z" fill="#e0a85a" ' + S + '/><path d="M16 16l2 1M26 14l2 1M32 19l2 1" ' + S + '/>'),
  filling: I('<rect x="6" y="18" width="36" height="12" rx="3" fill="#7a4a2a" ' + S + '/><path d="M6 17q6 -5 12 0t12 0t12 0" fill="#7dc36b" ' + S + '/>'),
  bunBot: I('<path d="M6 20h36v6q0 8 -8 8H14q-8 0 -8 -8z" fill="#e0a85a" ' + S + '/>'),
  para: I('<path d="M8 10h32M8 16h32M8 22h22" ' + S + '/><path d="M14 30h26M8 36h32M8 42h18" stroke="#007291" stroke-width="2.4" stroke-linecap="round"/>'),
  newpara: I('<path d="M8 10h32M8 16h20" ' + S + '/><path d="M12 30h28M8 36h32" stroke="#ef7724" stroke-width="2.4" stroke-linecap="round"/><path d="M4 24h6" stroke="#ef7724" stroke-width="3"/>'),
  place: I('<path d="M24 42s-12 -14 -12 -22a12 12 0 0 1 24 0c0 8 -12 22 -12 22z" fill="#ef7724" ' + S + '/><circle cx="24" cy="20" r="4" fill="#fff"/>'),
  topic: I('<rect x="8" y="8" width="32" height="32" rx="3" fill="#f4c430" ' + S + '/><path d="M16 18h16M16 26h10" ' + S + '/>'),
  plus: I('<path d="M24 10v28M10 24h28" stroke="#007291" stroke-width="5" stroke-linecap="round"/>'),
  zig: I('<path d="M6 30l12 -12 10 10 14 -14" fill="none" stroke="#ef7724" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>'),
  reason: I('<path d="M10 24h22" stroke="#12304a" stroke-width="4" stroke-linecap="round"/><path d="M28 16l8 8 -8 8" fill="none" stroke="#12304a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8" cy="24" r="4" fill="#f4c430" ' + S + '/>'),
  steps: I('<path d="M6 40h10v-10h10v-10h10v-10h6" fill="none" ' + S + '/><circle cx="40" cy="8" r="3" fill="#ef7724"/>'),
  me: I('<circle cx="24" cy="16" r="8" fill="#f4c430" ' + S + '/><path d="M8 42a16 16 0 0 1 32 0z" fill="#007291" ' + S + '/>'),
  them: I('<circle cx="16" cy="18" r="6" fill="#d9dee3" ' + S + '/><circle cx="32" cy="18" r="6" fill="#d9dee3" ' + S + '/><path d="M4 40a12 12 0 0 1 24 0M20 40a12 12 0 0 1 24 0" fill="#fff" ' + S + '/>'),
  letter: I('<rect x="6" y="10" width="36" height="28" fill="#fff" ' + S + '/><path d="M6 12l18 14 18 -14" fill="none" ' + S + '/>'),
  diary: I('<rect x="10" y="6" width="28" height="36" fill="#007291" ' + S + '/><rect x="16" y="12" width="16" height="8" fill="#fff"/><path d="M10 6v36" stroke="#ef7724" stroke-width="4"/>'),
  instr: I('<rect x="8" y="6" width="32" height="36" fill="#fff" ' + S + '/><text x="14" y="20" font-size="9" font-weight="800" fill="#ef7724">1</text><text x="14" y="30" font-size="9" font-weight="800" fill="#ef7724">2</text><text x="14" y="40" font-size="9" font-weight="800" fill="#ef7724">3</text><path d="M21 17h14M21 27h14M21 37h10" ' + S + '/>'),
  travel: I('<path d="M6 38q10 -20 18 -8t18 -22" fill="none" stroke="#12304a" stroke-width="2.4" stroke-dasharray="4 4"/><circle cx="6" cy="38" r="4" fill="#007291"/><circle cx="24" cy="30" r="4" fill="#f4c430" ' + S + '/><circle cx="42" cy="8" r="4" fill="#ef7724"/>'),
  title: I('<rect x="6" y="6" width="36" height="10" fill="#12304a"/><path d="M8 24h32M8 30h32M8 36h20" stroke="#8fa9bb" stroke-width="2.4"/>'),
  heading: I('<rect x="6" y="8" width="22" height="7" fill="#007291"/><path d="M8 22h32M8 28h28" stroke="#8fa9bb" stroke-width="2.4"/><rect x="6" y="34" width="18" height="6" fill="#007291"/>'),
  bullets: I('<circle cx="10" cy="14" r="3" fill="#12304a"/><circle cx="10" cy="24" r="3" fill="#12304a"/><circle cx="10" cy="34" r="3" fill="#12304a"/><path d="M18 14h22M18 24h22M18 34h16" ' + S + '/>'),
  caption: I('<rect x="8" y="6" width="32" height="24" fill="#9fd3e0" ' + S + '/><path d="M14 26l8 -10 6 7 4 -4 6 7" fill="none" ' + S + '/><path d="M10 38h28" stroke="#8fa9bb" stroke-width="3"/>'),
  bold: I('<text x="24" y="34" text-anchor="middle" font-size="26" font-weight="900" fill="#12304a">B</text>'),
  first: I('<text x="24" y="33" text-anchor="middle" font-size="22" font-weight="800" fill="#007291">1st</text>'),
  next: I('<path d="M8 24h28M28 14l10 10 -10 10" fill="none" stroke="#12304a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'),
  last: I('<path d="M10 40V8l26 8 -26 8" fill="#ef7724" ' + S + '/>'),
  tri: I('<path d="M24 8l18 32H6z" fill="none" stroke="#007291" stroke-width="4" stroke-linejoin="round"/>'),
  squareb: I('<path d="M10 10h28v28H10z" fill="none" stroke="#12304a" stroke-width="4"/>'),
  wide: I('<path d="M24 8L40 40H8z" fill="#f4c430" ' + S + '/>'),
  heavy: I('<rect x="10" y="20" width="28" height="20" fill="#3d5a70" ' + S + '/><path d="M18 20v-6h12v6" fill="none" ' + S + '/>'),
  plan: I('<rect x="6" y="6" width="36" height="36" fill="#fff" ' + S + '/><path d="M24 6v20M6 26h18" ' + S + '/><path d="M30 42h8" stroke="#fff" stroke-width="4"/>'),
  door: I('<path d="M8 38h10M30 38h10" ' + S + '/><path d="M18 38a12 12 0 0 1 12 -12" fill="none" stroke="#ef7724" stroke-width="2.4"/><path d="M18 38v-12" stroke="#ef7724" stroke-width="2.4"/>'),
  window: I('<path d="M6 24h36" ' + S + '/><path d="M14 21h20v6H14z" fill="#9fd3e0" ' + S + '/>'),
  mountain: I('<path d="M4 40l14 -24 8 10 6 -8 12 22z" fill="#9fb9ca" ' + S + '/><circle cx="18" cy="16" r="3" fill="#ef7724"/>'),
  scroll: I('<rect x="10" y="8" width="28" height="32" fill="#f6e7c1" ' + S + '/><path d="M16 16h16M16 22h16M16 28h10" stroke="#8a6a3a" stroke-width="2"/>'),
  phone: I('<rect x="14" y="6" width="20" height="36" rx="3" fill="#fff" ' + S + '/><circle cx="24" cy="37" r="2" fill="#12304a"/><path d="M18 12h12" ' + S + '/>'),
  heart: I('<path d="M24 40s-16 -10 -16 -22a8 8 0 0 1 16 -4a8 8 0 0 1 16 4c0 12 -16 22 -16 22z" fill="#ef7724" ' + S + '/>'),
  tummy: I('<ellipse cx="24" cy="26" rx="14" ry="12" fill="#f6d1b0" ' + S + '/><path d="M18 24q6 6 12 0" fill="none" stroke="#ef7724" stroke-width="2.4"/>'),
  face: I('<circle cx="24" cy="24" r="16" fill="#ffb39b" ' + S + '/><path d="M14 30q4 -2 6 0M28 30q4 -2 6 0" stroke="#ef7724" stroke-width="2.4"/>'),
  green: I('<rect x="14" y="4" width="20" height="40" rx="6" fill="#3d5a70" ' + S + '/><circle cx="24" cy="34" r="5" fill="#3fb36b"/><circle cx="24" cy="24" r="5" fill="#556"/><circle cx="24" cy="14" r="5" fill="#556"/>'),
  amber: I('<rect x="14" y="4" width="20" height="40" rx="6" fill="#3d5a70" ' + S + '/><circle cx="24" cy="34" r="5" fill="#556"/><circle cx="24" cy="24" r="5" fill="#f4c430"/><circle cx="24" cy="14" r="5" fill="#556"/>'),
  red: I('<rect x="14" y="4" width="20" height="40" rx="6" fill="#3d5a70" ' + S + '/><circle cx="24" cy="34" r="5" fill="#556"/><circle cx="24" cy="24" r="5" fill="#556"/><circle cx="24" cy="14" r="5" fill="#e04b3a"/>'),
  ring1: I('<circle cx="24" cy="24" r="8" fill="#3fb36b" ' + S + '/>'),
  ring2: I('<circle cx="24" cy="24" r="14" fill="#f4c430" ' + S + '/><circle cx="24" cy="24" r="8" fill="#3fb36b" ' + S + '/>'),
  ring3: I('<circle cx="24" cy="24" r="20" fill="#ef7724" ' + S + '/><circle cx="24" cy="24" r="14" fill="#f4c430" ' + S + '/><circle cx="24" cy="24" r="8" fill="#3fb36b" ' + S + '/>'),
  helmet: I('<path d="M8 30a16 16 0 0 1 32 0z" fill="#ef7724" ' + S + '/><path d="M6 30h36" ' + S + '/>'),
  harness: I('<path d="M16 6v20l8 8 8 -8V6" fill="none" stroke="#007291" stroke-width="4"/><path d="M24 34v8" ' + S + '/><circle cx="24" cy="42" r="3" fill="#f4c430" ' + S + '/>'),
  instructor: I('<circle cx="24" cy="12" r="6" fill="#f4c430" ' + S + '/><path d="M12 42v-14a12 8 0 0 1 24 0v14" fill="#007291" ' + S + '/><path d="M18 30h12" stroke="#fff" stroke-width="3"/>'),
  bigmove: I('<circle cx="24" cy="8" r="4" fill="#12304a"/><path d="M24 12v14M10 16l14 4 14 -6M24 26l-10 14M24 26l12 12" ' + S + '/>'),
  smallmove: I('<path d="M14 36V18M20 34V12M26 34V12M32 36V18" stroke="#f6d1b0" stroke-width="5" stroke-linecap="round"/><path d="M14 36V18M20 34V12M26 34V12M32 36V18" stroke="#12304a" stroke-width="1.4" stroke-linecap="round" fill="none"/>'),
  practice: I('<rect x="8" y="10" width="32" height="30" fill="#fff" ' + S + '/><path d="M8 18h32" ' + S + '/><path d="M14 26l3 3 5 -6M26 26l3 3 5 -6M14 35l3 3 5 -6" fill="none" stroke="#3fb36b" stroke-width="2.4"/>'),
  gentle: I('<path d="M6 34q9 -12 18 0t18 0" fill="none" stroke="#007291" stroke-width="4" stroke-linecap="round"/>'),
  tool: I('<circle cx="16" cy="24" r="8" fill="#9fd3e0" ' + S + '/><circle cx="32" cy="24" r="8" fill="#9fd3e0" ' + S + '/><path d="M24 22v4" ' + S + '/>'),
  ask: I('<path d="M6 10h30v20H18l-8 8v-8H6z" fill="#fff" ' + S + '/><text x="21" y="26" text-anchor="middle" font-size="16" font-weight="900" fill="#ef7724">?</text>'),
  pay: I('<circle cx="24" cy="24" r="16" fill="#f4c430" ' + S + '/><text x="24" y="31" text-anchor="middle" font-size="18" font-weight="900" fill="#12304a">&#163;</text>'),
  skills: I('<path d="M24 6l5 11 12 1 -9 8 3 12 -11 -6 -11 6 3 -12 -9 -8 12 -1z" fill="#f4c430" ' + S + '/>'),
  work: I('<rect x="8" y="16" width="32" height="24" fill="#007291" ' + S + '/><path d="M18 16v-6h12v6" fill="none" ' + S + '/>'),
  bus: I('<rect x="6" y="10" width="36" height="24" rx="4" fill="#ef7724" ' + S + '/><rect x="10" y="14" width="10" height="8" fill="#fff"/><rect x="24" y="14" width="10" height="8" fill="#fff"/><circle cx="14" cy="36" r="4" fill="#12304a"/><circle cx="34" cy="36" r="4" fill="#12304a"/>'),
  train: I('<rect x="10" y="6" width="28" height="30" rx="6" fill="#007291" ' + S + '/><rect x="14" y="10" width="20" height="10" fill="#fff"/><path d="M14 42l4 -6M34 42l-4 -6" ' + S + '/>'),
  ferry: I('<path d="M4 30h40l-6 10H10z" fill="#fff" ' + S + '/><rect x="14" y="20" width="18" height="10" fill="#007291" ' + S + '/><path d="M2 44q6 -4 12 0t12 0t12 0t12 0" fill="none" stroke="#5aa5c4" stroke-width="2.4"/>'),
  walk: I('<circle cx="26" cy="8" r="4" fill="#12304a"/><path d="M26 12l-4 14 6 6v10M22 26l-6 14M24 16l8 6M24 16l-8 4" ' + S + '/>'),
  single: I('<path d="M6 24h30" stroke="#12304a" stroke-width="4"/><path d="M30 16l10 8 -10 8" fill="none" stroke="#12304a" stroke-width="4" stroke-linejoin="round"/>'),
  ret: I('<path d="M8 18h30M40 30H10" stroke="#12304a" stroke-width="4"/><path d="M32 10l8 8 -8 8M16 22l-8 8 8 8" fill="none" stroke="#ef7724" stroke-width="4" stroke-linejoin="round"/>'),
  signNo: I('<circle cx="24" cy="24" r="18" fill="#fff" stroke="#e04b3a" stroke-width="6"/><path d="M14 14l20 20" stroke="#e04b3a" stroke-width="5"/>'),
  signMust: I('<circle cx="24" cy="24" r="18" fill="#2a6fd6" ' + S + '/><path d="M16 24h14M24 16l8 8 -8 8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'),
  signWarn: I('<path d="M24 6l20 34H4z" fill="#fff" stroke="#e04b3a" stroke-width="5" stroke-linejoin="round"/><path d="M24 18v10" stroke="#12304a" stroke-width="4"/><circle cx="24" cy="33" r="2.4" fill="#12304a"/>'),
  signInfo: I('<rect x="6" y="10" width="36" height="28" fill="#2a6fd6" ' + S + '/><text x="24" y="32" text-anchor="middle" font-size="20" font-weight="900" fill="#fff">i</text>'),
  parking: I('<rect x="8" y="8" width="32" height="32" fill="#2a6fd6" ' + S + '/><text x="24" y="34" text-anchor="middle" font-size="24" font-weight="900" fill="#fff">P</text>'),
  toilet: I('<rect x="6" y="8" width="36" height="32" fill="#fff" ' + S + '/><circle cx="17" cy="15" r="3" fill="#12304a"/><circle cx="31" cy="15" r="3" fill="#12304a"/><path d="M17 19v14M31 19l-5 10h10z" ' + S + '/><path d="M24 10v28" stroke="#8fa9bb" stroke-width="2"/>'),
  road: I('<path d="M16 4L8 44M32 4l8 40" ' + S + '/><path d="M24 8v6M24 20v6M24 32v6" stroke="#f4c430" stroke-width="3"/>'),
  corner: I('<path d="M4 20h24v24M4 28h16v16" fill="none" ' + S + '/><circle cx="32" cy="14" r="4" fill="#ef7724"/>'),
  glass: I('<rect x="10" y="8" width="28" height="32" fill="#cfeaf3" ' + S + '/><path d="M16 14l6 -4M16 22l12 -8" stroke="#fff" stroke-width="3"/>'),
  rubber: I('<path d="M14 6h10v24h14v10H14z" fill="#3d5a70" ' + S + '/>'),
  metal: I('<path d="M8 32l8 -14h20l-8 14z" fill="#b8c3cc" ' + S + '/><path d="M8 32h20l8 -14" fill="none" ' + S + '/>'),
  wood: I('<rect x="6" y="14" width="36" height="20" fill="#c98b54" ' + S + '/><path d="M10 20q8 -3 16 0t14 0M10 28q8 -3 16 0t14 0" fill="none" stroke="#8a5530" stroke-width="2"/>'),
  plastic: I('<path d="M18 6h12v6l4 6v24H14V18l4 -6z" fill="#9fd3e0" ' + S + '/>'),
  paper: I('<path d="M10 6h20l8 8v28H10z" fill="#fff" ' + S + '/><path d="M30 6v8h8" fill="none" ' + S + '/>'),
  wool: I('<circle cx="24" cy="24" r="16" fill="#e8a0b4" ' + S + '/><path d="M12 18q12 6 24 0M10 26q14 6 28 0M14 34q10 4 20 0" fill="none" stroke="#12304a" stroke-width="1.6"/>'),
  drop: I('<path d="M24 6s12 14 12 22a12 12 0 0 1 -24 0c0 -8 12 -22 12 -22z" fill="#5aa5c4" ' + S + '/>'),
  seethru: I('<rect x="8" y="8" width="32" height="32" fill="#e8f1f6" stroke="#12304a" stroke-width="2.4" stroke-dasharray="4 3"/><circle cx="24" cy="24" r="6" fill="#f4c430"/>'),
  bendy: I('<path d="M8 36q8 -26 32 -24" fill="none" stroke="#3d5a70" stroke-width="7" stroke-linecap="round"/>'),
  hard: I('<rect x="10" y="14" width="28" height="22" fill="#8fa9bb" ' + S + '/><path d="M16 6l4 6M32 6l-4 6" ' + S + '/>'),
  magnet: I('<path d="M10 8v16a14 14 0 0 0 28 0V8h-8v16a6 6 0 0 1 -12 0V8z" fill="#e04b3a" ' + S + '/><path d="M10 8h8v6h-8zM30 8h8v6h-8z" fill="#d9dee3" ' + S + '/>'),
  tree: I('<circle cx="24" cy="18" r="12" fill="#3fb36b" ' + S + '/><rect x="21" y="28" width="6" height="14" fill="#8a5530" ' + S + '/>'),
  factory: I('<path d="M6 42V22l10 6v-6l10 6v-6l10 6V10h6v32z" fill="#b8c3cc" ' + S + '/>'),
  sun: I('<circle cx="24" cy="24" r="9" fill="#f4c430" ' + S + '/><path d="M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M10 38l4 -4M34 14l4 -4" ' + S + '/>'),
  rain: I('<path d="M12 26a8 8 0 0 1 2 -16a10 10 0 0 1 20 2a7 7 0 0 1 2 14z" fill="#fff" ' + S + '/><path d="M16 32l-2 6M24 32l-2 6M32 32l-2 6" stroke="#5aa5c4" stroke-width="3" stroke-linecap="round"/>'),
  cold: I('<path d="M24 6v36M8 15l32 18M8 33l32 -18" stroke="#5aa5c4" stroke-width="3.4" stroke-linecap="round"/>'),
  coat: I('<path d="M16 8l8 6 8 -6 8 6 -4 8v18H12V22l-4 -8z" fill="#007291" ' + S + '/>'),
  map: I('<path d="M4 10l13 -4 14 4 13 -4v32l-13 4 -14 -4 -13 4z" fill="#fff" ' + S + '/><path d="M17 6v32M31 10v32" ' + S + '/><circle cx="24" cy="22" r="3" fill="#ef7724"/>'),
  hazard: I('<path d="M24 6l20 34H4z" fill="#f4c430" ' + S + '/><path d="M24 18v10" stroke="#12304a" stroke-width="4"/><circle cx="24" cy="33" r="2.4" fill="#12304a"/>'),
  tell: I('<path d="M6 10h30v20H18l-8 8v-8H6z" fill="#fff" ' + S + '/><circle cx="34" cy="38" r="6" fill="#3fb36b" ' + S + '/>'),
  owl: I('<ellipse cx="24" cy="28" rx="14" ry="16" fill="#c98b54" ' + S + '/><circle cx="18" cy="22" r="5" fill="#fff" ' + S + '/><circle cx="30" cy="22" r="5" fill="#fff" ' + S + '/><path d="M22 30l2 3 2 -3z" fill="#ef7724"/>'),
  warning: I('<path d="M24 8l18 30H6z" fill="#ef7724" ' + S + '/><path d="M24 20v8" stroke="#fff" stroke-width="4"/><circle cx="24" cy="33" r="2.4" fill="#fff"/>'),
  moral: I('<path d="M24 6l4 10h10l-8 7 3 11 -9 -6 -9 6 3 -11 -8 -7h10z" fill="#3fb36b" ' + S + '/>'),
  long: I('<path d="M8 40V12l14 -6 14 6v28z" fill="#c9b89a" ' + S + '/><path d="M18 40V28h8v12" fill="#8a6a3a"/>'),
  now: I('<rect x="14" y="6" width="20" height="36" rx="3" fill="#007291" ' + S + '/><rect x="17" y="11" width="14" height="22" fill="#fff"/>'),
  comma: I('<circle cx="24" cy="22" r="5" fill="#12304a"/><path d="M28 22q0 10 -8 14" fill="none" stroke="#12304a" stroke-width="4" stroke-linecap="round"/>'),
  apos: I('<text x="10" y="34" font-size="22" font-weight="800" fill="#12304a">do</text><path d="M36 10q2 8 -4 12" fill="none" stroke="#ef7724" stroke-width="4" stroke-linecap="round"/>'),
  capA: I('<text x="24" y="36" text-anchor="middle" font-size="30" font-weight="900" fill="#007291">A</text>'),
  day: I('<rect x="6" y="8" width="36" height="32" fill="#fff" ' + S + '/><path d="M6 16h36" stroke="#ef7724" stroke-width="5"/>'),
  name: I('<circle cx="24" cy="16" r="8" fill="#f4c430" ' + S + '/><path d="M8 42a16 16 0 0 1 32 0z" fill="#007291" ' + S + '/>'),
  i: I('<text x="24" y="38" text-anchor="middle" font-size="34" font-weight="900" fill="#12304a">I</text>'),
  greet: I('<text x="8" y="28" font-size="14" font-weight="800" fill="#007291">Dear</text><path d="M8 34h32" stroke="#8fa9bb" stroke-width="2.4"/>'),
  signoff: I('<path d="M8 14h32" stroke="#8fa9bb" stroke-width="2.4"/><text x="8" y="36" font-size="12" font-weight="800" fill="#ef7724">Love from</text>'),
  bulb: I('<path d="M16 28a12 12 0 1 1 16 0c-2 2 -3 4 -3 7H19c0 -3 -1 -5 -3 -7z" fill="#f4c430" ' + S + '/><path d="M19 40h10M21 44h6" ' + S + '/>'),
  fuel: I('<path d="M8 34a16 16 0 0 1 32 0" fill="none" ' + S + '/><path d="M24 34l9 -10" stroke="#ef7724" stroke-width="3.4" stroke-linecap="round"/><text x="8" y="44" font-size="9" font-weight="800" fill="#12304a">E</text><text x="36" y="44" font-size="9" font-weight="800" fill="#12304a">F</text>')
};
var DECKS = {
  units: [["ruler", "cm, m, km", "Centimetres, metres and kilometres measure how long."], ["scales", "g, kg", "Grams and kilograms measure how heavy."], ["jug", "ml, l", "Millilitres and litres measure how much liquid."], ["clock", "min, h", "Minutes and hours measure how long it takes."], ["thermo", "&#176;C", "Degrees measure how hot."]],
  reading: [["ruler", "Start at 0", "Line one end up with the zero mark."], ["eyedown", "Eyes level", "Bend down so your eyes are level with the top."]],
  fuel: [["fuel", "E to F", "E is empty, F is full. Halfway between is half a tank."]],
  commas: [["comma", ",", "Commas go between things in a list."], ["plus", "and", "The last two things are joined with and."]],
  apostrophe: [["apos", "do not, don't", "The apostrophe sits where letters are missing."], ["i", "I am, I'm", "I am squeezes into I'm."]],
  capitals: [["capA", "Start", "Every sentence starts with a capital."], ["name", "Names", "People's names start with a capital."], ["place", "Places", "Places start with a capital."], ["day", "Days", "Days of the week start with a capital."], ["i", "I", "I on its own is always a capital."]],
  marks: [["stop", "Telling", "A full stop ends a telling sentence."], ["q", "Asking", "A question mark ends an asking sentence. Your voice goes up."], ["ex", "Strong feeling", "An exclamation mark shows a strong feeling, or a shout."], ["rise", "Voice goes up", "Questions often make your voice go up at the end."]],
  feelings: [["calm", "Calm", "Calm sentences end with a full stop."], ["excited", "Excited", "Excitement can end with an exclamation mark."], ["angry", "Cross", "A shout or a cross voice can end with one too."], ["scared", "Shocked", "Surprise or shock can too."]],
  faces: [["happy", "Happy", "Smiling, grinning, laughing."], ["sad", "Sad", "Quiet, looking down, slow."], ["angry", "Angry", "Slamming, stomping, shouting."], ["scared", "Scared or nervous", "Shaking, heart thumping, holding back."], ["excited", "Excited", "Bouncing, can't wait, rushing."]],
  burger: [["bunTop", "Point", "Say what you think."], ["filling", "Evidence", "Copy the words from the text that show it."], ["bunBot", "Explain", "Say how the words show it: This shows..."]],
  paragraph: [["para", "One idea", "A paragraph is a group of sentences about one idea."], ["newpara", "New idea", "Start a new paragraph when the idea changes."], ["clock", "New time", "or when the time changes."], ["place", "New place", "or when the place changes."], ["topic", "Topic first", "The first sentence often says what it is about."]],
  links: [["plus", "and, also", "Adds on another idea."], ["zig", "but, however", "Shows a surprise or a change."], ["reason", "because, so", "Gives a reason."], ["next", "first, then, finally", "Shows when things happen."]],
  person: [["me", "I, we, my", "First person: the writer was there."], ["them", "he, she, they", "Not first person: about someone else."]],
  timewords: [["first", "First", "The first thing."], ["next", "Then, next", "What came after."], ["clock", "After that, later", "Later still."], ["last", "Finally", "The last thing."]],
  formats: [["letter", "Letter", "Dear... Love from. Written to someone."], ["diary", "Diary", "A day and a date. I felt. Written for me."], ["instr", "Instructions", "Numbered steps. Bossy words: put, turn, go."], ["travel", "Travelogue", "I or we, stop by stop, what I saw."]],
  letter: [["greet", "Greeting", "Dear and a name at the top."], ["letter", "Middle", "The message in the middle."], ["signoff", "Sign off", "Love from, and your name, at the end."]],
  instructions: [["first", "What you need", "A list of things to get ready."], ["instr", "Steps", "Numbered steps in order."], ["next", "Bossy words", "Start with a doing word: put, turn, fill."]],
  layout: [["title", "Title", "The big words at the top. What it is all about."], ["heading", "Headings", "Small titles over each part."], ["bullets", "Bullet points", "Separate things. The order does not matter."], ["instr", "Numbered steps", "Do them in order."], ["caption", "Caption", "Words under a picture."], ["bold", "Bold", "Thick letters: notice this."]],
  forces: [["heavy", "Weight", "Weight pushes down on the legs."], ["tri", "Triangles", "Triangles keep their shape."], ["wide", "Wide base", "A wide base is hard to tip."]],
  plansymbols: [["door", "Door", "A gap in the wall and a curve for the swing."], ["window", "Window", "Thin lines across the wall."], ["plan", "Wall", "Thick lines are walls."]],
  steps: [["steps", "Small steps", "Break it into small steps, one at a time."], ["first", "First", "Start with the first step."], ["next", "Then", "Then the next one."], ["last", "Last", "The last step finishes it."]],
  story: [["mountain", "Story", "Start, a problem, an ending."], ["warning", "Warning", "What could go wrong."], ["moral", "Message", "What the story teaches us."], ["phone", "Urban myth", "A friend of a friend. Nobody can check."], ["scroll", "Old myth", "From long ago. Explains the world."]],
  thennow: [["scroll", "Then", "Old myths, told long ago."], ["now", "Now", "Urban myths, passed on today."], ["moral", "Both", "Both are told as if they are true."]],
  weather: [["sun", "Sunny", "Sun cream, a hat, water."], ["rain", "Rain", "A waterproof jacket."], ["cold", "Cold", "Hat, gloves, a warm layer."], ["coat", "Layers", "Layers you can take off."]],
  hazards: [["hazard", "Hazard", "Something that could hurt you."], ["map", "Plan", "Plan the route and stick to it."], ["phone", "Tell someone", "Someone at home has your route and time."]],
  zones: [["ring1", "Comfort", "Easy. I know how."], ["ring2", "Stretch", "A bit wobbly, and I learn the most here."], ["ring3", "Panic", "Too much. Step back to stretch."]],
  safety: [["instructor", "Instructor", "The instructor keeps everyone safe."], ["helmet", "Helmet", "Protects your head."], ["harness", "Harness and clips", "Always clipped on."]],
  moves: [["bigmove", "Big moves", "Arms, legs, whole body."], ["smallmove", "Small moves", "Fingers and hands. Fiddly."], ["practice", "Practise", "A little, often."]],
  warmups: [["gentle", "Gentle", "Start small and easy."], ["bigmove", "Getting bigger", "Then bigger moves."], ["smallmove", "Hands", "Shake out and wiggle fingers before fiddly work."]],
  helpers: [["tool", "Tools help", "A tool can make a job easier."], ["steps", "Small steps", "Break it into small steps."], ["practice", "Practise", "A little, often."]],
  questions: [["ask", "What do you do?", "Open questions find out the most."], ["work", "Where?", "Where the job happens."], ["skills", "Skills", "What you need to be good at."], ["pay", "Pay", "How much it earns."]],
  jobs: [["work", "What you do", "The jobs you do each day."], ["place", "Where", "Where you work."], ["skills", "Skills", "What you need to learn."], ["pay", "Pay", "How much you earn."]],
  transport: [["bus", "Bus", "Bus stop. Roads, around town."], ["train", "Train", "Station. Rails, further away."], ["ferry", "Ferry", "Port. Over water."], ["walk", "Walk or cycle", "No pollution."]],
  tickets: [["single", "Single", "One way only."], ["ret", "Return", "There and back."]],
  mapkey: [["road", "Road", "Find the road name along it."], ["corner", "Corner", "Where two roads meet."], ["map", "Map", "Look for the symbol."]],
  signs: [["signNo", "Red circle", "Must not."], ["signMust", "Blue circle", "Must do."], ["signWarn", "Triangle", "Warning, take care."], ["signInfo", "Blue box", "Information."], ["parking", "P", "Parking."], ["toilet", "Toilets", "Toilets."]],
  materials: [["glass", "Glass", "Hard, see through."], ["rubber", "Rubber", "Bendy, waterproof."], ["metal", "Metal", "Strong, hard, gets hot."], ["wood", "Wood", "Strong, does not get hot fast."], ["plastic", "Plastic", "Light, waterproof."], ["paper", "Paper", "Soaks up water, tears."], ["wool", "Wool", "Warm, soft, soaks up water."]],
  natural: [["tree", "Natural", "Comes from nature: wood, wool, stone."], ["factory", "Made by people", "Made in a factory: plastic, glass."], ["next", "Raw to made", "Raw material becomes a thing."]],
  signals: [["tummy", "Tummy", "Tight or fluttery."], ["heart", "Heart", "Beating fast."], ["face", "Face", "Hot face."], ["walk", "Step away", "Wanting to step away."]],
  inference: [["eyedown", "Clue", "Look for clues in the picture or the words."], ["me", "What you know", "Add what you know about the world."], ["bulb", "Idea", "Clue plus what you know gives you an idea."]],
  traffic: [["green", "Yes", "I want to."], ["amber", "Not sure", "Pause and check in with yourself."], ["red", "No", "No is enough on its own."]]
};
function tCards(host, p){
  var deck = DECKS[p.deck] || DECKS.steps;
  var row = el("div", "lct-cards");
  deck.forEach(function(c){
    var b = el("button", "lct-card", '<span class="lct-ci">' + (ICONS[c[0]] || "") + '</span><b>' + c[1] + '</b><span class="lct-cs">' + c[2] + '</span>');
    b.type = "button";
    b.onclick = function(){ var open = !b.classList.contains("open"); [].forEach.call(row.querySelectorAll(".lct-card"), function(x){ x.classList.remove("open"); }); b.classList.toggle("open", open); if(open){ say(c[1].replace(/&[^;]+;/g, "") + ". " + c[2]); } click(open); pop(b); };
    row.appendChild(b);
  });
  host.appendChild(row);
}

/* ---------- 16. push and tip tests ---------- */
function tFrame(host, p){
  var mode = p.mode || "both", row = el("div", "lct-frames");
  if(mode === "push" || mode === "both"){
    row.appendChild(el("div", "lct-frame", '<svg viewBox="0 0 120 110" class="lct-svg"><g class="lct-sq"><path d="M20 100V30h70v70" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/><path d="M20 30h70" stroke="' + INK + '" stroke-width="6"/></g><path d="M10 104h100" stroke="' + RULE + '" stroke-width="4"/></svg>'));
    row.appendChild(el("div", "lct-frame", '<svg viewBox="0 0 120 110" class="lct-svg"><g class="lct-tr"><path d="M20 100L55 30l35 70z" fill="none" stroke="' + TEAL + '" stroke-width="6" stroke-linejoin="round"/></g><path d="M10 104h100" stroke="' + RULE + '" stroke-width="4"/></svg>'));
  }
  if(mode === "tip" || mode === "both"){
    row.appendChild(el("div", "lct-frame", '<svg viewBox="0 0 120 110" class="lct-svg"><g class="lct-thin"><rect x="50" y="20" width="20" height="82" fill="' + YELLOW + '" stroke="' + INK + '" stroke-width="3"/></g><path d="M10 104h100" stroke="' + RULE + '" stroke-width="4"/></svg>'));
    row.appendChild(el("div", "lct-frame", '<svg viewBox="0 0 120 110" class="lct-svg"><g class="lct-wide"><path d="M20 102L48 22h24l28 80z" fill="' + YELLOW + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/></g><path d="M10 104h100" stroke="' + RULE + '" stroke-width="4"/></svg>'));
  }
  host.appendChild(row);
  var b = el("div", "lct-row");
  b.appendChild(btn("lct-go", '<svg viewBox="0 0 30 30" aria-hidden="true"><path d="M4 15h14M12 8l8 7 -8 7" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 6v18" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg><span>Push</span>', "Push them", function(){
    host.classList.remove("pushed"); void host.offsetWidth; host.classList.add("pushed"); click(true);
  }));
  host.appendChild(b);
}

/* ---------- 17. plan or elevation ---------- */
function tViews(host){
  var w = el("div", "lct-views"), view = "front";
  var house = '<svg viewBox="0 0 160 120" class="lct-svg"><path d="M30 60l50 -36 50 36v50H30z" fill="#fff" stroke="' + INK + '" stroke-width="3"/><rect x="45" y="76" width="22" height="34" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.4"/><rect x="92" y="72" width="24" height="18" fill="#9fd3e0" stroke="' + INK + '" stroke-width="2.4"/></svg>';
  var plan = '<svg viewBox="0 0 160 120" class="lct-svg"><rect x="30" y="16" width="100" height="88" fill="#fff" stroke="' + INK + '" stroke-width="5"/><path d="M80 16v52M30 60h50" stroke="' + INK + '" stroke-width="3"/><path d="M45 104h22" stroke="#fff" stroke-width="7"/><path d="M45 104a22 22 0 0 1 22 -22" fill="none" stroke="' + ORANGE + '" stroke-width="2.4"/><path d="M130 40v24" stroke="#9fd3e0" stroke-width="7"/></svg>';
  var pic = el("div", "lct-viewpic", house);
  var row = el("div", "lct-row");
  var above = btn("lct-chip", '<svg viewBox="0 0 30 30" width="28" aria-hidden="true"><path d="M3 12q12 -10 24 0q-12 10 -24 0z" fill="#fff" stroke="#12304a" stroke-width="2"/><circle cx="15" cy="12" r="3.4" fill="#12304a"/><path d="M15 18v10M11 24l4 4 4 -4" fill="none" stroke="#ef7724" stroke-width="2.4"/></svg><b>From above</b>', "From above", function(){ set("above"); });
  var front = btn("lct-chip on", '<svg viewBox="0 0 30 30" width="28" aria-hidden="true"><path d="M3 15q12 -10 24 0q-12 10 -24 0z" fill="#fff" stroke="#12304a" stroke-width="2"/><circle cx="15" cy="15" r="3.4" fill="#12304a"/></svg><b>From the front</b>', "From the front", function(){ set("front"); });
  row.appendChild(front); row.appendChild(above);
  w.appendChild(pic); host.appendChild(row); host.appendChild(w);
  function set(v){ view = v; pic.innerHTML = v === "above" ? plan : house; front.classList.toggle("on", v === "front"); above.classList.toggle("on", v === "above"); pop(pic); click(true); }
}

/* ---------- 18. box breathing ---------- */
function tBreathe(host){
  var box = el("div", "lct-breath", '<svg viewBox="0 0 160 160" class="lct-svg"><rect x="30" y="30" width="100" height="100" fill="' + CALL + '" stroke="' + INK + '" stroke-width="4"/>' +
    '<path d="M30 130V30" stroke="' + TEAL + '" stroke-width="7" opacity=".0" class="s0"/><path d="M30 30h100" stroke="' + YELLOW + '" stroke-width="7" opacity=".0" class="s1"/><path d="M130 30v100" stroke="' + ORANGE + '" stroke-width="7" opacity=".0" class="s2"/><path d="M130 130H30" stroke="' + YELLOW + '" stroke-width="7" opacity=".0" class="s3"/>' +
    '<circle class="lct-bdot" cx="30" cy="130" r="9" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.4"/><text x="80" y="92" text-anchor="middle" class="lct-bn">4</text></svg>');
  var row = el("div", "lct-row"), timer = null, t = 0;
  var go = btn("lct-go", ICON_PLAY + '<span>Breathe</span>', "start breathing", function(){ if(timer){ stop(); return; } t = 0; tick(); timer = setInterval(tick, 1000); go.innerHTML = ICON_STOP + '<span>Stop</span>'; });
  row.appendChild(go); host.appendChild(box); host.appendChild(row);
  function stop(){ clearInterval(timer); timer = null; go.innerHTML = ICON_PLAY + '<span>Breathe</span>'; }
  function tick(){
    var side = Math.floor(t / 4) % 4, k = t % 4 + 1, f = (t % 4 + 1) / 4, dot = box.querySelector(".lct-bdot"), pts = [[30, 130, 30, 30], [30, 30, 130, 30], [130, 30, 130, 130], [130, 130, 30, 130]][side];
    dot.setAttribute("cx", pts[0] + (pts[2] - pts[0]) * f); dot.setAttribute("cy", pts[1] + (pts[3] - pts[1]) * f);
    for(var i = 0; i < 4; i++) box.querySelector(".s" + i).setAttribute("opacity", i === side ? "1" : ".15");
    box.querySelector(".lct-bn").textContent = String(k);
    t++; if(t >= 32) stop();
  }
}
var ICON_STOP = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" fill="currentColor"/></svg>';
var ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5l12 7 -12 7z" fill="currentColor"/></svg>';

/* ---------- 19. magnifying lens over the picture ---------- */
function tLens(host, p, body){
  var f = null;
  [].some.call(body ? body.querySelectorAll(":scope > .fig svg, :scope > .prompt svg") : [], function(x){ var r = x.getBoundingClientRect(); if(r.width > 140 && !x.closest("button")){ f = x; return true; } return false; });
  var row = el("div", "lct-row");
  if(!f){ host.appendChild(el("div", "lct-note", TAB.lens)); return; }
  var on = false, lens = null;
  var b = btn("lct-go", TAB.lens + '<span>Look closer</span>', "magnifying glass", function(){ on = !on; b.classList.toggle("on", on); if(on) make(); else if(lens){ lens.remove(); lens = null; } click(on); });
  row.appendChild(b); host.appendChild(row);
  function make(){
    var holder = f.parentNode; holder.style.position = "relative";
    lens = el("div", "lct-lens"); var clone = f.cloneNode(true); lens.appendChild(clone); holder.appendChild(lens);
    var r = f.getBoundingClientRect(); clone.style.width = (r.width * 2) + "px"; clone.style.height = (r.height * 2) + "px";
    function move(x, y){ var rr = f.getBoundingClientRect(), lx = x - rr.left, ly = y - rr.top; lens.style.left = (lx - 70) + "px"; lens.style.top = (ly - 70) + "px"; clone.style.transform = "translate(" + (-lx * 2 + 70) + "px," + (-ly * 2 + 70) + "px)"; }
    var rr0 = f.getBoundingClientRect(); move(rr0.left + rr0.width / 2, rr0.top + rr0.height / 2);
    holder.addEventListener("pointermove", function(e){ if(lens) move(e.clientX, e.clientY); });
    holder.addEventListener("pointerdown", function(e){ if(lens) move(e.clientX, e.clientY); });
  }
}

/* ---------- 20. key words (never planned, kept as a safe default) ---------- */
function tKeywords(host, p, body, s){
  var t = window.LCTools._text(s && s.q).split(/\s+/).filter(function(w){ return w.length > 4; }).slice(0, 6);
  var row = el("div", "lct-row lct-wrap");
  t.forEach(function(w){ row.appendChild(btn("lct-clue", w, w, function(){ say(w); })); });
  host.appendChild(row);
}

var DRAW = { array: tArray, numline: tNumline, grid: tGrid, factor: tFactor, family: tFamily, scale: tScale, clock: tClock, counter: tCounter, money: tMoney,
  strip: tStrip, umbrella: tUmbrella, colour: tColour, pointer: tPointer, factop: tFactop, cards: tCards, frame: tFrame, views: tViews, breathe: tBreathe, lens: tLens, keywords: tKeywords };

/* put the tool under the question (and its picture), above the answer bricks */
function mount(body, id, s){
  if(!body || !s) return null;
  [].forEach.call(body.querySelectorAll(":scope > .lct"), function(x){ x.remove(); });
  var p = null; try{ p = window.LCTools.plan(id, s); }catch(e){ p = null; }
  if(!p || !DRAW[p.tool]) return null;
  /* a passage pinned in the side panel is not in the question itself: read it from the page */
  if(/^(lens|colour|umbrella|pointer)$/.test(p.tool) && !(p.sentences && p.sentences.length)){
    var src = d.getElementById("psgBody") || body.querySelector(".a2task");
    var txt = src ? (src.textContent || "").replace(/\s+/g, " ").trim() : "";
    var ss = (txt.match(/[^.!?]+[.!?]+/g) || []).map(function(x){ return x.trim(); }).filter(function(x){ return x.length > 2; }).slice(0, 8);
    if(ss.length){
      p = p.tool === "lens" ? { tool: "colour", detective: true, sentences: ss } : Object.assign({}, p, { sentences: ss });
      if(p.tool === "pointer") p.words = ss.join(" ").split(/\s+/).slice(0, 40);
    }else if(p.tool === "lens") p = { tool: "cards", deck: "inference" };
  }
  var card = el("div", "lct lct-t-" + p.tool + (p.deck ? " lct-d-" + p.deck : ""));
  card.setAttribute("role", "group"); card.setAttribute("aria-label", "A tool to help");
  card.dataset.tool = p.tool;
  var tab = el("div", "lct-tab", TAB[p.tool] || TAB.cards); tab.setAttribute("aria-hidden", "true");
  var inner = el("div", "lct-body");
  card.appendChild(tab); card.appendChild(inner);
  var after = body.querySelector(":scope > .fig") || body.querySelector(":scope > .prompt");
  if(after && after.nextSibling) body.insertBefore(card, after.nextSibling); else body.appendChild(card);
  try{ DRAW[p.tool](inner, p, body, s); }catch(e){ card.remove(); return null; }
  return p;
}
window.LCTools.mount = mount;
window.LCTools.decks = DECKS;
})();
