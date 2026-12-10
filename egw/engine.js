/* ==========================================================
   EGW's GCSE HQ - activity engine
   Every activity page in /egw/ hands this a list of steps and
   the engine does the rest: one step at a time, two tries with
   a nudge in between, a worked answer if it is still not there,
   autosave, a "how it went" page, and send to Jay.

   Use:
     EGW.run({
       id: "maths-money",            // storage key b5.egw.<id>.v1
       title: "Money maths",
       subject: "Maths",
       blurb: "One line for the start card",
       mins: 40,                     // rough time, shown on start card
       steps: [ ...see below... ]
     });

   Step types (all take topic, and optional stretch:true):
     learn  {title, html, fig}                     unscored explainer
     mc     {q, fig, options:[], answer:i, hint, why}
     multi  {q, fig, options:[], answers:[i,j], hint, why}
     num    {q, fig, boxes:[{label, a, tol, pre, post, alts}], hint, why}
     text   {q, fig, need:[[any of these],[and any of these]], model, hint, why}
            add exact:true to need the whole answer to match (spelling)
     sort   {q, buckets:[], cards:[[text, bucketIndex]], hint, why}
     order  {q, items:[in the right order], hint, why}
     match  {q, pairs:[[left, right]], hint, why}
     write  {q, fig, starters:[], checklist:[], minWords}  sent to Jay, unmarked
     mark   {q, fig, jay:[lines of Jay's answer], wrong:i or -1 if all right,
             max: marks available, award: marks it deserves, hint, why}
            "Mark Jay's work": she taps where Jay first goes wrong (or says
            it is all right), then gives it a mark.
     unlock {q, code:"7294", hint, why}  the final door in an escape room

   Escape rooms: add  escape: { digits:["7","2","9","4"], intro:"html" }
   to the config. Every chunk except the last is a room; finishing a
   room reveals its digit. The last chunk holds the unlock step.
   A clock is offered on the start card, off unless she turns it on.

   Packs can word their own chunk ending with
     chunkMsg: function(k, topic, n){ return {stamp, head, text, wide}; }
   (wide:true draws a rubber stamp instead of the round number).
     widget {title, html, mount:function(el, api)}  custom interactive
            api.data   object saved with the page
            api.save() save api.data
            api.done(result)  result: "right1" | "right2" | "shown" | "done"
   ========================================================== */

var EGW = (function(){
"use strict";

/* Which HQ this is. EGW's pages have no config; another student's
   HQ sets window.HQ in its conf.js before this file loads. */
var HQ = window.HQ || { who: "EGW", prefix: "b5.egw.", base: "/egw/" };
var HQNAME = HQ.hq || "GCSE HQ";
var PREFIX = HQ.prefix;
var cfg, steps, state, key;

/* ---------- Autumn 2 activities (opt-in: a2:true in the config) ----------
   The October 2026 design rules, switched on per activity:
     levels:   [{id, name, line}] x3, student-chosen, switchable any time.
               Any step can carry lv:{mild:{...}, spicy:{...}} overrides.
               First open takes ?lv= from the folder link, then the last
               level picked in this HQ, then the middle one.
     themes:   {id:{name, w:{word: "..."}}} and themeFor:{LC:"id"}; every
               [[word]] in a step is swapped for the theme's word.
     sure:     an optional "how sure are you?" tap before Check; a
               confident slip is flagged for a second look and for Jay.
     slips:    on a step, names the likely slip for a wrong answer:
               mc {optionIndex: "..."}, num [[value, "..."]] or
               [[box, value, "..."]], text [[["words"], "..."]], any: "..."
     explain:  true on a step offers "How did you get that?" after it lands.
     routes:   on a learn step, [{name, html, fig}] tabs (read it, see it).
     realWorld:{title, html, fig} on the finish card.
     make:     {title, intro, fields:[{id,label,ph,max}], svg:fn(vals, who)}
               something the student makes at the end to save or send.
     .egg      any element with class "egg" and data-egg="..." in a
               picture is a hidden surprise: tap it, never scored.
   Read it to me stays LC only on these activities. */
var A2LV = null, A2TH = null, A2RAW = null, sureNow = null;
var PATH = /[?&]path=1(&|$)/.test(location.search);
/* on the path, the end of an activity offers the next step and nothing else to choose */
function pathNext(){
  var host = $("pathNext"); if(!host) return;
  host.innerHTML = '<p class="tiny">Finding your next step...</p>';
  function show(){
    window.HQPath.next(cfg.id).then(function(r){
      var it = r.item;
      host.innerHTML = it ?
        '<a class="btn pathgo" href="' + it.go + '">Next step: ' + stripTags(it.title) + '</a><p class="tiny">Step ' + Math.min(r.done + 1, r.all.length) + ' of ' + r.all.length + ' on your path. Stopping here is completely fine too.</p>' :
        '<p class="lead"><b>That is your whole path done.</b> Everything is still in your HQ to come back to.</p>';
    }).catch(function(){ host.innerHTML = ""; });
  }
  if(window.HQPath) show();
  else { var sc = document.createElement("script"); sc.src = "/data/hqpath.js?v=2"; sc.onload = show; document.head.appendChild(sc); }
}
var A2LEVELS = [{ id: "mild", name: "Mild" }, { id: "medium", name: "Medium" }, { id: "spicy", name: "Spicy" }];
function a2(){ return !!(cfg && cfg.a2); }
/* ---------- easy read (LC, 30 Oct 2026) ----------
   LC has significant dyslexia, so his HQ (window.HQ.easyRead) gets
   very little text: a short start screen, no optional writing extras,
   bigger chunks of audio, and plain words. Any step, version, level
   or the activity itself can carry ez: { ...same keys, shorter words }
   (q, html, title, hint, why, model, wrong, routes, blurb, realWorld,
   make, escape...). Only LC's HQ uses them; everyone else sees the
   original. On a level other than the first, only that level's own
   ez is used, so plain words never land on the wrong level. */
var EASY = !!(window.HQ && window.HQ.easyRead);
function isPlain(v){ return v && typeof v === "object" && Object.getPrototypeOf(v) === Object.prototype; }
function mergeEz(a, b){
  if(b === undefined || b === null) return a;
  if(Array.isArray(a) && Array.isArray(b)) return a.map(function(x, i){ return i < b.length ? mergeEz(x, b[i]) : x; });
  if(isPlain(a) && typeof b === "string" && "html" in a){ var r = {}; Object.keys(a).forEach(function(k){ r[k] = a[k]; }); r.html = b; return r; }
  if(isPlain(a) && isPlain(b)){ var o = {}; Object.keys(a).forEach(function(k){ o[k] = a[k]; }); Object.keys(b).forEach(function(k){ o[k] = mergeEz(a[k], b[k]); }); return o; }
  return b;
}
function ezStep(s){ if(!EASY || !s || !s.ez) return s; var o = mergeEz(s, s.ez); delete o.ez; return o; }
function reads(){ return !!HQ.readAloud && (!a2() || HQ.who === "LC"); }
function lvList(){
  var L = (cfg.levels && cfg.levels.length) ? cfg.levels : A2LEVELS;
  /* a level can be just for some HQs (1 Dec 2026: Extra spicy, GCSE Higher pitch, for EGW and LP) */
  return L.filter(function(l){ return !l.only || l.only.indexOf(String(HQ.who || "").toUpperCase()) >= 0; });
}
/* a step's version for the level in play; Extra spicy falls back to Spicy where a step has no extra version */
function lvOf(lv){ return lv ? (lv[A2LV] || (A2LV === "extra" ? lv.spicy : null) || null) : null; }
function lvName(id){ var l = lvList().filter(function(x){ return x.id === id; })[0]; return l ? l.name : id; }
function tok(v){
  if(typeof v === "string"){
    var th = cfg.themes && A2TH && cfg.themes[A2TH];
    return v.indexOf("[[") < 0 ? v : v.replace(/\[\[([a-zA-Z0-9_]+)\]\]/g, function(m, k){
      if(th && th.w && th.w[k] != null) return th.w[k];
      /* [[Place]] is [[place]] with a capital letter, for the start of a sentence */
      var lo = k.charAt(0).toLowerCase() + k.slice(1);
      if(th && th.w && th.w[lo] != null){ var t = String(th.w[lo]); return t.charAt(0).toUpperCase() + t.slice(1); }
      return k;
    });
  }
  if(Array.isArray(v)) return v.map(tok);
  if(v && typeof v === "object" && Object.getPrototypeOf(v) === Object.prototype){
    var o = {}; Object.keys(v).forEach(function(k){ o[k] = tok(v[k]); }); return o;
  }
  return v;
}
function resolveStep(s){
  var o = {};
  Object.keys(s).forEach(function(k){ if(k !== "lv") o[k] = s[k]; });
  var sl = lvOf(s.lv);
  if(sl) Object.keys(sl).forEach(function(k){ if(k !== "topic") o[k] = sl[k]; });
  /* vary: other versions of the same question; each fresh go takes the next one, so a replay gets new questions.
     A version can carry its own lv overrides too. */
  var vv = null;
  if(Array.isArray(s.vary) && s.vary.length){
    vv = s.vary[((state && state.round) || 0) % (s.vary.length + 1) - 1];
    /* a version written without this level's own wording leaves that level on its original question */
    if(vv && lvOf(s.lv) && !lvOf(vv.lv)) vv = null;
    if(vv){ Object.keys(vv).forEach(function(k){ if(k !== "topic" && k !== "type" && k !== "lv") o[k] = vv[k]; });
      var vl = lvOf(vv.lv); if(vl) Object.keys(vl).forEach(function(k){ if(k !== "topic" && k !== "type") o[k] = vl[k]; }); }
  }
  delete o.vary;
  var ez = null;
  if(EASY){
    var mild = !a2() || A2LV === lvList()[0].id;
    var lvEz = vv ? (lvOf(vv.lv) && lvOf(vv.lv).ez) : (lvOf(s.lv) && lvOf(s.lv).ez);
    ez = lvEz || (mild ? (vv ? vv.ez : s.ez) : null) || null;
  }
  delete o.ez;
  var out = {};
  Object.keys(o).forEach(function(k){ out[k] = typeof o[k] === "function" ? o[k] : tok(o[k]); });
  if(ez) out = mergeEz(out, tok(ez));
  return out;
}
function a2Pick(){
  var ids = lvList().map(function(x){ return x.id; });
  var q = (location.search.match(/[?&]lv=([a-z]+)/) || [])[1];
  var hqLast = null; try{ hqLast = localStorage.getItem(PREFIX + "a2level.v1"); }catch(e){}
  A2LV = [state.level, q, hqLast].concat(EASY ? [ids[0]] : [ids[1], ids[0]]).filter(function(x){ return x && ids.indexOf(x) >= 0; })[0];
  var tids = cfg.themes ? Object.keys(cfg.themes) : [];
  A2TH = [state.theme, (cfg.themeFor || {})[HQ.who], tids[0]].filter(function(x){ return x && tids.indexOf(x) >= 0; })[0] || null;
  state.level = A2LV; if(A2TH) state.theme = A2TH;
}
function a2Resolve(){
  steps = A2RAW.map(resolveStep);
  /* a second look holds only some steps, so the texts come from the whole activity */
  /* a second look holds frozen copies of its questions, so each keeps the text it was made with */
  if(!cfg.review) attachPassages(steps);
}
/* a fresh go: keeps the level; the next round takes each step's next vary version, and, unless the
   student picked a theme themselves, dresses it up as the next theme so names and places change too */
function freshRound(){
  var rnd = (state.round || 0) + 1, kLv = state.level, kTh = state.theme, picked = state.thPick;
  if(!picked && kTh && cfg.themes){ var ids = Object.keys(cfg.themes); if(ids.length > 1) kTh = ids[(ids.indexOf(kTh) + 1) % ids.length]; }
  state = fresh(); state.round = rnd; state.level = kLv; if(kTh) state.theme = kTh; if(picked) state.thPick = 1;
}
function a2Set(level, theme){
  if(level){ A2LV = level; state.level = level; try{ localStorage.setItem(PREFIX + "a2level.v1", level); }catch(e){} }
  if(theme){ A2TH = theme; state.theme = theme; state.thPick = 1; }
  a2Resolve(); makeChunks(); save();
  a2DrawBars();
  if(!$("qCard").classList.contains("hidden")) go(state.pos);
  else if(!$("startCard").classList.contains("hidden")) showStart();
}
function a2BarHtml(where){
  var h1 = '<div class="a2bar a2bar-' + where + '" role="group" aria-label="Level"><span class="a2lab">' + (where === "start" ? "Pick your level" : "Level") + '</span>';
  lvList().forEach(function(l){ h1 += '<button type="button" class="a2chip" data-lv="' + l.id + '" aria-pressed="false">' + l.name + '</button>'; });
  h1 += '</div>';
  if(cfg.themes && Object.keys(cfg.themes).length > 1){
    h1 += '<div class="a2bar a2bar-' + where + '" role="group" aria-label="Theme"><span class="a2lab">' + (where === "start" ? "Dress it up as" : "Theme") + '</span>';
    Object.keys(cfg.themes).forEach(function(t){ h1 += '<button type="button" class="a2chip a2th" data-th="' + t + '" aria-pressed="false">' + cfg.themes[t].name + '</button>'; });
    h1 += '</div>';
  }
  return h1;
}
function a2DrawBars(){
  [].forEach.call(document.querySelectorAll(".a2chip[data-lv]"), function(b){ b.setAttribute("aria-pressed", b.dataset.lv === A2LV ? "true" : "false"); });
  [].forEach.call(document.querySelectorAll(".a2chip[data-th]"), function(b){ b.setAttribute("aria-pressed", b.dataset.th === A2TH ? "true" : "false"); });
  var ln = $("a2LvLine"), l = lvList().filter(function(x){ return x.id === A2LV; })[0];
  if(ln) ln.textContent = l && l.line ? l.line : "Switch whenever you like. Nothing is lost.";
}
function a2Wire(){
  document.addEventListener("click", function(e){
    var b = e.target.closest && e.target.closest(".a2chip");
    if(b){ if(b.dataset.lv) a2Set(b.dataset.lv, null); else if(b.dataset.th) a2Set(null, b.dataset.th); return; }
    var egg = e.target.closest && e.target.closest("#egwApp .egg");
    if(egg) a2Egg(egg);
  });
  document.addEventListener("keydown", function(e){
    if(e.key !== "Enter" && e.key !== " ") return;
    var egg = e.target.closest && e.target.closest("#egwApp .egg");
    if(egg){ e.preventDefault(); a2Egg(egg); }
  });
}
function a2Egg(el){
  var msg = el.getAttribute("data-egg") || "You found something.";
  state.eggs = state.eggs || {};
  var k = msg.slice(0, 40);
  var first = !state.eggs[k];
  state.eggs[k] = new Date().toISOString(); save();
  var t = $("a2Toast");
  if(!t){ t = h("div", "a2toast"); t.id = "a2Toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
  t.innerHTML = '<b>' + (first ? "Found one." : "Still here.") + '</b> ' + msg;
  t.classList.add("on");
  clearTimeout(a2Egg.tm); a2Egg.tm = setTimeout(function(){ t.classList.remove("on"); }, 4200);
  confetti(el, 12);
}
/* the likely slip behind a wrong answer, if the step names one */
function slipFor(s, v){
  var sl = s.slips;
  if(!sl) return "";
  try{
    if(s.type === "mc" && sl[v] != null && !Array.isArray(sl)) return sl[v];
    /* multi (1 Dec 2026): {optionIndex: "..."} for a wrong pick, and miss: "..." when a right one is left out */
    if(s.type === "multi" && !Array.isArray(sl) && Array.isArray(v)){
      for(var m = 0; m < v.length; m++) if((s.answers || []).indexOf(v[m]) < 0 && sl[v[m]] != null) return sl[v[m]];
      if(sl.miss && (s.answers || []).some(function(k){ return v.indexOf(k) < 0; })) return sl.miss;
    }
    if(s.type === "num" && Array.isArray(sl) && v && v.v){
      for(var j = 0; j < sl.length; j++){
        var r = sl[j], box = r.length === 3 ? r[0] : -1, val = r.length === 3 ? r[1] : r[0], say = r[r.length - 1];
        var vals = [].concat(val);
        var check = box >= 0 ? [v.v[box]] : v.v;
        for(var c = 0; c < check.length; c++){
          var got = parseNum(check[c]);
          for(var q = 0; q < vals.length; q++) if(!isNaN(got) && Math.abs(got - vals[q]) < 1e-9 + Math.abs(vals[q]) * 1e-9) return say;
        }
      }
    }
    if(s.type === "text" && Array.isArray(sl)){
      var t = " " + norm(v) + " ";
      for(var i = 0; i < sl.length; i++){
        var ws = [].concat(sl[i][0]);
        for(var w = 0; w < ws.length; w++) if(t.indexOf(norm(ws[w])) >= 0) return sl[i][1];
      }
    }
  }catch(e){}
  return (!Array.isArray(sl) && sl.any) || "";
}

/* ---------- small helpers ---------- */
function $(id){ return document.getElementById(id); }
function h(tag, cls, html){
  var e = document.createElement(tag);
  if(cls) e.className = cls;
  if(html !== undefined) e.innerHTML = html;
  return e;
}
function stripTags(s){
  var d = document.createElement("div");
  d.innerHTML = String(s);
  return (d.textContent || "").replace(/\s+/g, " ").trim();
}
function norm(s){
  return String(s).toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[^a-z0-9.'\/ ]/g, " ")
    .replace(/\s+/g, " ").trim();
}
function pick(a){ return a[Math.floor(Math.random() * a.length)]; }

/* Numbers: accepts 1,250  1250  12.5%  3/4  2 1/2  -4  .5 and a pound sign */
function parseNum(s){
  s = String(s).trim().replace(/[\u2212\u2013]/g, "-").replace(/[\u00a3$,%]/g, "").replace(/\s+/g, " ");
  s = s.replace(/^[a-z]\s*=\s*/i, "");
  /* trailing units, including ones with a slash like km/h or g/cm3, and the pi sign */
  s = s.replace(/(\s*[a-z\u00b0\u00b2\u00b3\u03c0]+(\s*\/\s*[a-z\u00b2\u00b3]+)?)+$/i, "").trim();
  /* 35 000 written with a space for thousands */
  if(/^-?\d{1,3}( \d{3})+(\.\d+)?$/.test(s)) s = s.replace(/ /g, "");
  var mixed = s.match(/^(-?\d+)\s+(\d+)\/(\d+)$/);
  if(mixed){
    var w = parseFloat(mixed[1]), f = parseFloat(mixed[2]) / parseFloat(mixed[3]);
    return w < 0 ? w - f : w + f;
  }
  var frac = s.match(/^(-?\d*\.?\d+)\/(\d*\.?\d+)$/);
  if(frac) return parseFloat(frac[1]) / parseFloat(frac[2]);
  if(/^-?\d*\.?\d+$/.test(s)) return parseFloat(s);
  return NaN;
}

var GOOD = ["Spot on.", "Yes, that is it.", "Nailed it.", "Exactly right.", "That is the one.", "Yep, you have got it."];
var NUDGE = ["Not quite yet.", "Close, but not there yet.", "Nearly. Have another look."];

/* ---------- storage ---------- */
function load(){
  try{
    var r = localStorage.getItem(key);
    if(r){ var d = JSON.parse(r); if(d && d.answers) return d; }
  }catch(e){}
  return null;
}
function fresh(){
  return { pos: 0, answers: {}, widgets: {}, started: new Date().toISOString() };
}
function save(){
  state.summary = summary();
  state.updated = new Date().toISOString();
  try{ localStorage.setItem(key, JSON.stringify(state)); }catch(e){}
}

/* ---------- time on task ----------
   Counts seconds while the page is on screen and the student has tapped,
   typed or scrolled in the last two minutes. Saved once a minute while
   active, so the sheet can say "about 18 minutes" without a score. */
var lastInput = Date.now(), activeAcc = 0, lastSaveSecs = 0;
function noteInput(){ lastInput = Date.now(); }
["pointerdown", "keydown", "scroll", "touchstart"].forEach(function(ev){ document.addEventListener(ev, noteInput, { passive: true, capture: true }); });
setInterval(function(){
  if(!state || document.hidden || Date.now() - lastInput > 120000) return;
  state.secs = (state.secs || 0) + 5;
  if(state.secs - lastSaveSecs >= 60 && (state.pos > 0 || Object.keys(state.answers || {}).length)){ lastSaveSecs = state.secs; save(); }
}, 5000);

function scored(s){ return ["learn", "write"].indexOf(s.type) < 0 && !(s.type === "widget" && s.unscored); }

/* ---------- second look ----------
   A question that needed Show me or a second go comes back a couple
   of days later. Right first time on a second look pushes it further
   out (2, then 5, then 12 days); after that it drops off the list.
   Stretch questions, widgets and writing are left out. */
var REVIEW_KEY = PREFIX + "review.v1";
var REVIEW_GAP = [0, 2, 5, 12];
function dayStr(d){
  var m = d.getMonth() + 1, dd = d.getDate();
  return d.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (dd < 10 ? "0" : "") + dd;
}
function addDays(n){ var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return dayStr(d); }
function loadReview(){
  try{ var r = localStorage.getItem(REVIEW_KEY); var d = r ? JSON.parse(r) : null; if(d && d.items) return d; }catch(e){}
  return { items: {} };
}
function saveReview(d){ d.updated = new Date().toISOString(); try{ localStorage.setItem(REVIEW_KEY, JSON.stringify(d)); }catch(e){} }
function reviewable(s){ return !!s && !s.stretch && ["mc", "multi", "num", "sort", "order", "match", "text", "mark"].indexOf(s.type) >= 0; }
function noteForReview(i, status){
  var s = steps[i];
  if(cfg.review || !reviewable(s) || (status !== "shown" && status !== "right2")) return;
  var d = loadReview(), k = cfg.id + ":" + i;
  if(d.items[k]) return;
  d.items[k] = { id: cfg.id, i: i, box: 1, due: addDays(REVIEW_GAP[1]), added: addDays(0),
    title: cfg.title, subject: cfg.subject, topic: stripTags(s.topic), q: stripTags(s.q || "").slice(0, 90) };
  saveReview(d);
}
function reviewResult(orig, status){
  var d = loadReview(), k = cfg.id + ":" + orig, it = d.items[k];
  if(!it) return;
  it.last = addDays(0); it.seen = (it.seen || 0) + 1;
  if(status === "right1"){
    it.box++;
    if(it.box >= REVIEW_GAP.length){ delete d.items[k]; d.learnt = (d.learnt || 0) + 1; }
    else it.due = addDays(REVIEW_GAP[it.box]);
  }else{
    if(status === "shown") it.box = 1;
    it.due = addDays(REVIEW_GAP[1]);
  }
  saveReview(d);
}
/* the nearest learn card before a question, for a reminder */
function findLearn(all, i){
  for(var j = i - 1; j >= 0 && all[j].topic === all[i].topic; j--){
    if(all[j].type === "learn") return { title: all[j].title, html: all[j].html, fig: all[j].fig };
  }
  return null;
}

/* ---------- the text beside the question (Dec 2026) ----------
   Students lost the text when a question came a few screens after it.
   Each step gets _psg: null, or { title, html, p } for the panel beside it.
   - Hand built pages: cfg.passages = { id: { title, html } } (html can be
     per level { mild, medium, spicy, extra }), and a step says
     passage: "id", { id: "id", p: [3, 4] } (paragraphs to light up),
     ["a", "b"] (both), or false (none).
   - Autumn 2 packs: pin: true on the step holding the real text (its
     .a2task blocks; pin: "fig" uses its figure). The pinned step and the
     later steps in the same topic show it, until a step with its own text
     that is not pinned. pinTitle names it; worked examples stay unpinned. */
function psgLevel(html){
  if(!html || typeof html === "string") return html || "";
  return html[A2LV] || (A2LV === "extra" ? html.spicy : null) ||
    html[Object.keys(html).filter(function(k){ return html[k]; })[0]] || "";
}
/* pin: true takes the .a2task boxes; pin: ".class" takes the boxes with that class (a recipe, a menu) */
function psgSel(t){ return typeof t.pin === "string" && t.pin.charAt(0) === "." ? t.pin : ".a2task"; }
function psgTasks(s, sel){
  var box = document.createElement("div");
  box.innerHTML = String(s.html || "") + String(s.q || "");
  return [].map.call(box.querySelectorAll(sel || ".a2task"), function(el){ return el.outerHTML; }).join("");
}
function psgOwn(s){ return /class="a2task/.test(String(s.html || "") + String(s.q || "")); }
var psgPinned = {};
function psgLookup(ref){
  var all = {}, ids = Array.isArray(ref) ? ref : [typeof ref === "object" ? ref.id : ref];
  Object.keys(psgPinned).forEach(function(k){ all[k] = psgPinned[k]; });
  Object.keys(cfg.passages || {}).forEach(function(k){ all[k] = { title: cfg.passages[k].title, html: tok(psgLevel(cfg.passages[k].html)) }; });
  var found = ids.map(function(id){ return all[id] ? { title: all[id].title || "The text", html: all[id].html } : null; })
    .filter(function(x){ return x; });
  if(!found.length) return null;
  var html = found.length === 1 ? found[0].html :
    found.map(function(f){ return '<h4 class="psg-sub">' + f.title + '</h4>' + f.html; }).join("");
  return { title: found.length === 1 ? found[0].title : "Both texts",
    html: html, p: (ref && ref.p) ? ref.p.slice() : [] };
}
/* A card with ways in (routes: Read it, See it) keeps its text where it is,
   and the questions after it get the text from its first way in that has one. */
function psgPin(t){
  var html = t.pin === "fig" ? String(t.fig || "") : psgTasks(t, psgSel(t)), routes = false;
  if(!html && t.pin !== "fig" && Array.isArray(t.routes)){
    t.routes.forEach(function(r){ if(!html && r){ html = psgTasks(r, psgSel(t)); routes = !!html; } });
  }
  return html ? { title: t.pinTitle || "The text", html: html, p: [], routes: routes } : null;
}
/* keepText: the step's own box is a prompt, not a text, so the pinned text stays.
   Widgets draw their own text, so they only get a panel when asked (passage). */
function psgFor(list, i){
  var s = list[i];
  if(s.passage === false) return null;
  if(s.passage) return psgLookup(s.passage);
  if(s.type === "widget") return null;
  for(var j = i; j >= 0 && list[j].topic === s.topic; j--){
    var t = list[j];
    /* a pinned step with no text at this level hands on to the pin before it */
    if(t.pin){ var x = psgPin(t); if(x && x.routes && j === i) return null; if(x) return x; continue; }
    if(psgOwn(t) && !t.keepText) return null;
  }
  return null;
}
/* pinId: a pinned text other topics can ask for by name (passage: "id") */
function psgStrip(s){
  var o = {};
  Object.keys(s).forEach(function(k){ o[k] = s[k]; });
  if(s.pin === "fig"){ delete o.fig; return o; }
  var sel = psgSel(s);
  ["html", "q"].forEach(function(k){
    if(typeof o[k] !== "string") return;
    var box = document.createElement("div");
    box.innerHTML = o[k];
    var hits = box.querySelectorAll(sel);
    if(!hits.length) return;
    [].forEach.call(hits, function(el){ el.remove(); });
    o[k] = box.innerHTML;
  });
  return o;
}
function attachPassages(list){
  psgPinned = {};
  list.forEach(function(t){ if(t.pin && t.pinId){ var x = psgPin(t); if(x) psgPinned[t.pinId] = x; } });
  for(var i = 0; i < list.length; i++) list[i]._psg = psgFor(list, i);
  return list;
}
/* The panel: beside the question from 900px wide, a slide in "Text" tab below that.
   It lives in #psgRow with #qCard, so the play layer's scenes inside the card are untouched. */
var PSG_CSS =
  "#psgRow{grid-column:1/-1;min-width:0}#psgRow>#qCard{grid-column:auto;min-width:0}" +
  ".psg{display:flex;flex-direction:column;padding:0;overflow:hidden}" +
  ".psg-top{display:flex;align-items:center;gap:8px;padding:14px 18px 8px}" +
  ".psg-title{font-family:var(--display);font-size:1.05rem;flex:1;display:flex;align-items:center;gap:8px}" +
  ".psg-title svg{flex:none}" +
  ".psg-close{display:none;font:inherit;font-weight:700;border:0;border-radius:999px;padding:7px 14px;background:var(--accent-soft);color:var(--ink);cursor:pointer}" +
  ".psg-body{position:relative;overflow:auto;padding:4px 18px 18px;line-height:1.6;overscroll-behavior:contain}" +
  ".psg-body p{margin:0 0 10px}.psg-body .psg-sub{margin:12px 0 6px;font-family:var(--display)}" +
  ".psg-body .a2task{border:0;background:none;padding:0;margin:0 0 10px}" +
  ".psg-body .extract{max-height:none;overflow:visible}" +
  ".psg-body .psg-hi{background:var(--accent-soft);box-shadow:-8px 0 0 var(--accent-soft),8px 0 0 var(--accent-soft);border-left:4px solid var(--accent);border-radius:3px;padding-left:6px}" +
  ".psgtab{position:fixed;left:12px;bottom:12px;z-index:60;display:none;align-items:center;gap:6px;font-family:var(--display);font-weight:700;font-size:1rem;" +
    "border:0;border-radius:999px;padding:11px 16px 11px 13px;background:var(--accent);color:var(--ink);box-shadow:0 6px 18px rgba(0,0,0,.3);cursor:pointer}" +
  "@media (min-width:900px){" +
    "html.psg-on .qwrap{max-width:1180px}" +
    "html.psg-on #psgRow{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:14px;align-items:start}" +
    ".psg{position:sticky;top:12px;max-height:calc(100vh - 24px)}" +
  "}" +
  "@media (max-width:899.98px){" +
    ".psg{position:fixed;top:0;left:0;bottom:0;z-index:70;width:min(88vw,440px);border-radius:0 var(--r) var(--r) 0;transform:translateX(-105%);transition:transform .25s ease;animation:none;max-height:none}" +
    ".psg.open{transform:none}.psg-close{display:inline-block}" +
    "html.psg-on .psgtab{display:inline-flex}html.psg-on .psgtab.hide{display:none}" +
  "}" +
  "@media (prefers-reduced-motion:reduce){.psg{transition:none}}";
var PSG_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
var psgNow = "";
function psgSetup(){
  if(!$("psgCss")){ var st = h("style"); st.id = "psgCss"; st.textContent = PSG_CSS; document.head.appendChild(st); }
  var card = $("qCard"), row = h("div", "psgrow");
  row.id = "psgRow";
  card.parentNode.insertBefore(row, card);
  var aside = h("aside", "card psg hidden",
    '<div class="psg-top"><b class="psg-title" id="psgTitle"></b><button type="button" class="psg-close">Close</button></div>' +
    '<div class="psg-body" id="psgBody"></div>');
  aside.id = "psgPanel";
  aside.setAttribute("aria-label", "The text");
  row.appendChild(aside);
  row.appendChild(card);
  var tab = h("button", "psgtab hidden", PSG_ICON + "<span>Text</span>");
  tab.type = "button"; tab.id = "psgTab";
  tab.setAttribute("aria-controls", "psgPanel");
  row.appendChild(tab);
  tab.onclick = function(){ psgOpen(true); };
  aside.querySelector(".psg-close").onclick = function(){ psgOpen(false); };
}
function psgOpen(on){
  var a = $("psgPanel"), t = $("psgTab");
  if(!a) return;
  a.classList.toggle("open", !!on);
  if(t){ t.classList.toggle("hide", !!on); t.setAttribute("aria-expanded", on ? "true" : "false"); }
  if(on) try{ a.querySelector(".psg-close").focus({ preventScroll: true }); }catch(e){}
}
function showPassage(ps){
  var a = $("psgPanel"), t = $("psgTab");
  if(!a) return;
  var on = !!(ps && ps.html);
  document.documentElement.classList.toggle("psg-on", on);
  a.classList.toggle("hidden", !on);
  t.classList.toggle("hidden", !on);
  if(!on){ psgOpen(false); psgNow = ""; return; }
  var same = psgNow === ps.html, b = $("psgBody");
  if(!same){
    psgOpen(false);
    $("psgTitle").innerHTML = PSG_ICON + "<span>" + ps.title + "</span>";
    b.innerHTML = ps.html;
    [].forEach.call(a.querySelectorAll(".psg-top .readme"), function(x){ x.remove(); });
    if(reads()) addReader(a.querySelector(".psg-top"), b);
    b.scrollTop = 0;
  }
  psgNow = ps.html;
  /* paragraphs count by their printed number where the text has one (span.ln, as in the GCSE extracts), otherwise in order */
  var paras = [].slice.call(b.querySelectorAll("p")), numbered = !!b.querySelector("p .ln");
  paras.forEach(function(el, n){
    var ln = el.querySelector(".ln"), num = numbered ? (ln ? +(ln.textContent.match(/\d+/) || [0])[0] : 0) : n + 1;
    el.classList.toggle("psg-hi", ps.p.indexOf(num) >= 0);
  });
  var hi = b.querySelector(".psg-hi");
  if(hi) b.scrollTop = Math.max(0, hi.offsetTop - 12);
}

/* Sparks: everything you do earns some. Learning from Show me still counts. */
var SPARK = { right1: 10, right2: 6, shown: 3, done: 8 };
/* plus any combo or boss bonus the play layer earned on that answer */
function sparkOf(a){ return a ? (SPARK[a.status] || 0) + (a.bonus && (a.status === "right1" || a.status === "right2") ? a.bonus : 0) : 0; }

function summary(){
  var total = 0, marked = 0, got1 = 0, got2 = 0, shown = 0, done = 0, skipped = 0, sparks = 0;
  steps.forEach(function(s, i){
    var a = state.answers[i];
    if(s.type === "learn") return;
    total++;
    if(scored(s)) marked++;
    if(!a) return;
    sparks += sparkOf(a);
    if(a.status === "right1"){ got1++; done++; }
    else if(a.status === "right2"){ got2++; done++; }
    else if(a.status === "shown"){ shown++; done++; }
    else if(a.status === "done"){ done++; }
    else if(a.status === "skipped"){ skipped++; }
  });
  var ch = chunks.map(function(c){ return chunkState(c); });
  /* per chunk: [first go, second go, Show me, skipped, questions] */
  var ct = chunks.map(function(c){
    var t = [0, 0, 0, 0, 0];
    for(var i = c.from; i <= c.to; i++){
      if(steps[i].type === "learn") continue;
      t[4]++;
      var a = state.answers[i];
      if(!a) continue;
      if(a.status === "right1") t[0]++;
      else if(a.status === "right2") t[1]++;
      else if(a.status === "shown") t[2]++;
      else if(a.status === "skipped") t[3]++;
    }
    return t;
  });
  /* evidence for Jay (read by the shared memory sheet, never shown to the student as a score):
     secs on screen and active, how sure the student was, how many times they explained their thinking,
     and what they made at the end */
  var sure = { certain: 0, think: 0, guess: 0 }, explained = 0;
  Object.keys(state.answers).forEach(function(i){
    var a = state.answers[i]; if(!a) return;
    if(a.sure && sure[a.sure] != null) sure[a.sure]++;
    if(a.why && String(a.why).trim()) explained++;
  });
  /* their best "how did you get that?" in their own words: the longest one, kept short */
  var quote = "";
  Object.keys(state.answers).forEach(function(i){
    var a = state.answers[i], w = a && a.why ? String(a.why).replace(/\s+/g, " ").trim() : "";
    if(w.length > quote.length) quote = w;
  });
  if(quote.length > 200) quote = quote.slice(0, 197).replace(/\s+\S*$/, "") + "...";
  var madeText = "";
  if(a2() && cfg.make && state.make){
    madeText = (cfg.make.fields || []).map(function(fl){ var v = String(state.make[fl.id] || "").trim(); return v ? stripTags(tok(fl.label || fl.id)) + ": " + v : ""; }).filter(Boolean).join(" | ").slice(0, 600);
  }
  return { id: cfg.id, subject: cfg.subject, chunkTally: ct, escaped: !!state.escaped, bestTime: state.bestTime || 0, total: total, marked: marked, done: done, got1: got1, got2: got2, shown: shown, skipped: skipped,
           sparks: sparks, best: state.best || 0,
           chunkStates: ch, chunkNames: chunks.map(function(c){ return stripTags(c.topic); }),
           chunks: ch.length, chunksDone: ch.filter(function(x){ return x === "done"; }).length,
           finished: !!state.finished, title: cfg.title,
           level: a2() ? A2LV : undefined, flagged: a2() ? flaggedList() : undefined,
           theme: a2() && A2TH && cfg.themes && cfg.themes[A2TH] ? cfg.themes[A2TH].name : undefined,
           secs: state.secs || 0, round: state.round || 0, sure: sure, explained: explained,
           made: madeText || undefined, madeId: state.madeId || undefined, mins: cfg.mins || undefined,
           levelName: a2() && A2LV ? lvName(A2LV) : undefined, quote: quote || undefined,
           helped: Array.isArray(state.helped) && state.helped.length ? state.helped.slice(0, 8) : undefined,
           cards: cardList(), cardErr: state.cardErr || undefined, detail: a2() && !cfg.review ? (todayDetail() || undefined) : undefined };
}
/* questions answered with "certain" that slipped on the first go */
function flaggedList(){
  var out = [];
  steps.forEach(function(s, i){
    var a = state.answers[i];
    if(a && a.flag) out.push(stripTags(s.q || s.title || "").slice(0, 80));
  });
  return out;
}

/* ---------- chunks ----------
   A chunk is a run of steps that share a topic. Each one is a
   small sitting: a learn card or two and a few questions. */
var chunks = [], chunkOf = [];
function makeChunks(){
  chunks = []; chunkOf = [];
  if(cfg.review){
    if(steps.length) chunks.push({ topic: "Second look", from: 0, to: steps.length - 1 });
    steps.forEach(function(s, i){ chunkOf[i] = 0; });
    return;
  }
  steps.forEach(function(s, i){
    var last = chunks[chunks.length - 1];
    if(!last || last.topic !== s.topic){
      last = { topic: s.topic, from: i, to: i };
      chunks.push(last);
    }
    last.to = i;
    chunkOf[i] = chunks.length - 1;
  });
}
function chunkState(c){
  var any = false, all = true, hasQ = false;
  for(var i = c.from; i <= c.to; i++){
    if(steps[i].type === "learn"){ if(state.answers[i]) any = true; continue; }
    hasQ = true;
    var a = state.answers[i];
    if(a) any = true;
    if(!a || !(resolved(i) || a.status === "skipped")) all = false;
  }
  if(!hasQ) return any ? "done" : "new";
  return all && any ? "done" : any ? "started" : "new";
}
function chunkQs(c){
  var n = 0;
  for(var i = c.from; i <= c.to; i++) if(steps[i].type !== "learn") n++;
  return n;
}

/* ---------- page scaffold ---------- */
function build(){
  var root = $("egwApp");
  root.innerHTML =
    '<div class="board">' +
      '<div class="card w12" id="startCard">' +
        '<span class="kicker">' + cfg.subject + (cfg.mins && !EASY ? ' &middot; about ' + cfg.mins + ' minutes in all' : '') + '</span>' +
        (cfg.escape ?
          '<h3>Escape room</h3>' +
          '<div class="lead escapeintro">' + (cfg.escape.intro || cfg.blurb) + '</div>' +
          '<ul class="howlist">' +
            '<li><b>' + (chunks.length - 1) + ' rooms</b>, each hiding one digit of the final code. Any order. It saves itself.</li>' +
            '<li><b>Two goes</b> at each question, and <b>Show me</b> whenever you want it. You still get the digit.</li>' +
            '<li>A clock is <b id="clockState">off</b>. <button class="linkish" id="clockBtn" type="button">Turn it on</button> if you fancy racing yourself.</li>' +
          '</ul>'
        :
          '<h3>Learn a bit, try a bit</h3>' +
          '<p class="lead">' + cfg.blurb + '</p>' +
          (cfg.startFig ? '<div class="fig a2startfig">' + tok(cfg.startFig) + '</div>' : '') +
          '<ul class="howlist">' +
            '<li><b>' + chunks.length + ' short ' + unitsWord() + (a2() ? ', about five minutes each' : '') + '.</b> Any order, any day. It saves itself.</li>' +
            '<li><b>Two goes</b> at each question, and <b>Show me</b> whenever you want it.</li>' +
            (a2() ? '<li>Every activity ends with something you make, and there may be a surprise or two hidden on the way.</li>' :
            '<li><span class="stretch">Stretch</span> questions are optional extras.</li>') +
          '</ul>') +
        (a2() ? '<div class="a2set">' + a2BarHtml("start") + '<p class="tiny" id="a2LvLine"></p></div>' : '') +
        '<div class="qnav" style="margin-top:4px">' +
          '<button class="btn" id="beginBtn">Begin with chunk 1</button>' +
          '<button class="btn btn-quiet hidden" id="resumeBtn">Carry on where I left off</button>' +
        '</div>' +
        '<p class="chiplabel">Or pick a chunk</p>' +
        '<div class="chunkmap" id="chunkMap"></div>' +
        '<p class="tiny" id="startStats"></p>' +
      '</div>' +
      '<div class="card w12 hidden" id="qCard">' +
        '<div class="qtop">' +
          '<span class="chunklabel" id="chunkLabel"></span>' +
          '<span class="chips"><span class="chipstat hidden" id="lockChip"></span><span class="chipstat hidden" id="clockChip"></span><span class="chipstat" id="streakChip"></span><span class="chipstat" id="sparkChip"></span></span>' +
        '</div>' +
        (a2() ? '<details class="a2qset"><summary>Level and theme</summary>' + a2BarHtml("q") + '</details>' : '') +
        '<div class="dots" id="dots"></div>' +
        '<div class="qprogress"><span id="progFill"></span></div>' +
        '<div class="qtop" style="margin-bottom:6px"><span class="kicker" id="qTopic" style="margin:0"></span><span class="qcount" id="qCount"></span></div>' +
        '<div id="qBody"></div>' +
        '<div class="fb hidden" id="qFb" aria-live="polite"></div>' +
        '<div class="qnav">' +
          '<button class="btn btn-quiet" id="backBtn">Back</button>' +
          '<button class="btn btn-quiet" id="skipBtn">' + (EASY ? 'Skip' : 'Skip for now') + '</button>' +
          '<button class="btn btn-quiet hidden" id="showBtn">Show me</button>' +
          '<button class="btn" id="checkBtn">Check</button>' +
          '<button class="btn btn-orange hidden" id="nextBtn">Next</button>' +
        '</div>' +
      '</div>' +
      '<div class="card w12 hidden" id="chunkCard">' +
        '<div class="stampwrap">' +
          '<div class="stamp" id="stampNum"></div>' +
          '<h3 id="chunkDoneH"></h3>' +
          '<p id="chunkDoneP"></p>' +
        '</div>' +
        '<div class="tally" id="chunkTally"></div>' +
        '<div class="qnav" style="justify-content:center">' +
          '<button class="btn" id="nextChunkBtn"></button>' +
          '<button class="btn btn-quiet" id="breakBtn">Stop here for now</button>' +
        '</div>' +
        '<p class="tiny" style="text-align:center;margin-top:12px">Stopping is completely fine. Everything is saved on this device.</p>' +
        '<details class="chunksend" id="chunkSend"><summary>Want Jay to see how this chunk went? Only if you like.</summary><div id="chunkSendHost"></div></details>' +
      '</div>' +
      '<div class="card w12 hidden" id="resultCard">' +
        '<div id="pathNext" class="pathnext"></div>' +
        '<span class="kicker">How it went</span>' +
        '<h3 id="scoreLine"></h3>' +
        '<p class="lead" id="scoreNote"></p>' +
        '<div class="tally" id="tally"></div>' +
        '<div class="topicbar" id="topicBars"></div>' +
        '<div id="a2Real"></div>' +
        '<div id="a2Make"></div>' +
        '<div id="a2Further"></div>' +
        '<details class="review"><summary>See each question</summary><div id="reviewList"></div></details>' +
        '<div class="qnav" style="margin-top:18px">' +
          '<button class="btn btn-quiet" id="againBtn">Back to the chunks</button>' +
          '<button class="btn btn-quiet" id="freshBtn">Start fresh</button>' +
          '<a class="btn" href="' + HQ.base + '">Back to ' + HQNAME + '</a>' +
        '</div>' +
        '<div id="sendHost"></div>' +
        '<details class="chunksend hidden" id="makeQ"><summary>Make a question for Base 5? Only if you like.</summary>' +
          '<p class="tiny">Something from this activity that someone else could have a go at. Jay reads it first, then it turns up in other people\'s daily drops, with no name on it.</p>' +
          '<label class="tiny" for="makeQq">Your question</label><textarea id="makeQq" maxlength="400" rows="2" style="width:100%;box-sizing:border-box;font:inherit;padding:8px;border-radius:10px"></textarea>' +
          '<label class="tiny" for="makeQa">The answer (or leave it empty)</label><input id="makeQa" maxlength="300" type="text" style="width:100%;box-sizing:border-box;font:inherit;padding:8px;border-radius:10px">' +
          '<div class="qnav" style="margin-top:10px"><button class="btn" type="button" id="makeQgo">Send it to Jay</button></div><p class="tiny" id="makeQmsg" aria-live="polite"></p>' +
        '</details>' +
      '</div>' +
    '</div>';

  $("beginBtn").onclick = function(){
    if(state.answers && Object.keys(state.answers).length){
      if(!confirm("Start again from the beginning? Your answers and sparks on this activity will be cleared.")) return;
      freshRound();
      if(a2()){ a2Pick(); a2Resolve(); makeChunks(); } save();
    }
    go(0);
  };
  $("resumeBtn").onclick = function(){ go(Math.min(state.pos || 0, steps.length - 1)); };
  psgSetup();
  $("backBtn").onclick = function(){ if(state.pos > 0) go(state.pos - 1); else showStart(); };
  $("skipBtn").onclick = function(){
    var s = steps[state.pos];
    if(s.type !== "learn" && !resolved(state.pos)){
      state.answers[state.pos] = { status: "skipped" };
      state.streak = 0;
      save();
    }
    advance();
  };
  $("nextBtn").onclick = advance;
  $("checkBtn").onclick = function(){ check(false); };
  $("showBtn").onclick = function(){ check(true); };
  $("againBtn").onclick = showStart;
  $("breakBtn").onclick = showStart;
  $("freshBtn").onclick = function(){
    if(!confirm("Clear everything on this activity and start fresh?")) return;
    freshRound();
    if(a2()){ a2Pick(); a2Resolve(); makeChunks(); } save(); showStart();
  };

  if(cfg.escape){
    var drawClockState = function(){
      $("clockState").textContent = state.clock ? "on" : "off";
      $("clockBtn").textContent = state.clock ? "Turn it off" : "Turn it on";
    };
    $("clockBtn").onclick = function(){ state.clock = !state.clock; save(); drawClockState(); };
    drawClockState();
    setInterval(tickClock, 1000);
  }

  if(window.Base5Send){
    Base5Send.mount($("sendHost"), {
      tool: HQNAME + ": " + (cfg.review ? "Second look, " : "") + cfg.title,
      filename: HQ.who.toLowerCase() + "-" + cfg.id,
      getText: function(){ return reportText() + jayCodeText(); }
    });
    Base5Send.mount($("chunkSendHost"), {
      tool: HQNAME + ": " + cfg.title + ", chunk " + (lastChunk + 1),
      filename: HQ.who.toLowerCase() + "-" + cfg.id + "-chunk",
      getText: function(){ return chunkText(lastChunk) + jayCodeText(); }
    });
  }
}

function drawChunkMap(){
  var map = $("chunkMap");
  map.innerHTML = "";
  chunks.forEach(function(c, k){
    var st = chunkState(c);
    var b = h("button", "chunk " + st);
    b.type = "button";
    var n = chunkQs(c);
    var label = cfg.escape ? (k === chunks.length - 1 ? "&#9906;" : (st === "done" ? escDigit(k) : "?")) : (k + 1);
    b.innerHTML = '<span class="cn"><span>' + label + '</span></span><span><b>' + c.topic + '</b><small>' +
      (n ? n + " question" + (n === 1 ? "" : "s") : "a quick read") + " &middot; " +
      ({ "new": "not started", started: "started", done: "done" })[st] + '</small></span>';
    b.onclick = function(){ go(c.from); };
    map.appendChild(b);
  });
}

function showOnly(id){
  ["startCard", "qCard", "chunkCard", "resultCard"].forEach(function(x){
    $(x).classList.toggle("hidden", x !== id);
  });
  if(id !== "qCard") showPassage(null);
  if($("psgRow")) $("psgRow").classList.toggle("hidden", id !== "qCard");
  window.scrollTo(0, 0);
}

function showStart(){
  showOnly("startCard");
  if(cfg.review) return;
  var any = !!(state.answers && Object.keys(state.answers).length);
  $("resumeBtn").classList.toggle("hidden", !any);
  $("beginBtn").textContent = EASY ? (any ? "Start again" : "Start") : any ? "Start again from scratch" : (cfg.escape ? "Enter the first room" : "Begin with " + unitWord().toLowerCase() + " 1");
  if(EASY) $("resumeBtn").textContent = "Carry on";
  $("beginBtn").className = any ? "btn btn-quiet" : "btn";
  $("resumeBtn").className = any ? "btn" : "btn btn-quiet hidden";
  drawChunkMap();
  var sm = summary();
  $("startStats").innerHTML = any ? sm.chunksDone + " of " + sm.chunks + " chunks done &middot; " + sm.sparks + " sparks &middot; best streak " + sm.best : "";
}

function resolved(i){
  var a = state.answers[i];
  return !!(a && ["right1", "right2", "shown", "done"].indexOf(a.status) >= 0);
}

function advance(){
  var i = state.pos;
  if(i >= steps.length - 1){ finish(); return; }
  if(chunkOf[i + 1] !== chunkOf[i] && steps[i].type !== "learn"){ chunkDone(chunkOf[i]); return; }
  go(i + 1);
}

/* ---------- escape rooms ---------- */
function escDigit(k){ return cfg.escape && cfg.escape.digits ? String(cfg.escape.digits[k] || "?") : "?"; }
function roomsFound(){
  var out = [];
  for(var k = 0; k < chunks.length - 1; k++) out.push(chunkState(chunks[k]) === "done" ? escDigit(k) : null);
  return out;
}
function fmtTime(sec){ sec = Math.max(0, Math.round(sec || 0)); var m = Math.floor(sec / 60), s2 = sec % 60; return m + ":" + (s2 < 10 ? "0" : "") + s2; }
function tickClock(){
  if(!cfg.escape || !state.clock || state.escaped) return;
  if(document.hidden || $("qCard").classList.contains("hidden")) return;
  state.elapsed = (state.elapsed || 0) + 1;
  var c = $("clockChip");
  c.innerHTML = '<span class="ico">&#9201;</span>' + fmtTime(state.elapsed);
  if(state.elapsed % 10 === 0) save();
}
function drawLock(){
  if(!cfg.escape) return;
  var found = roomsFound();
  var lc = $("lockChip");
  lc.classList.remove("hidden");
  lc.innerHTML = '<span class="ico">&#128274;</span>' + found.map(function(d){ return d === null ? "_" : d; }).join(" ");
  var cc = $("clockChip");
  cc.classList.toggle("hidden", !state.clock);
  if(state.clock) cc.innerHTML = '<span class="ico">&#9201;</span>' + fmtTime(state.elapsed);
}

/* ---------- the little celebration between chunks ---------- */
var CHEERS = ["Chunk done.", "That is one more in the bag.", "Done and dusted.", "Look at that.", "Another one sorted."];
/* ---------- sending progress to Jay ----------
   Every send (a finished chunk or a whole activity) can end with the
   progress code for Jay's view, so Jay's view stays up to date however
   the student chooses to send. Off in an HQ with no Jay's view. */
var lastChunk = 0, codeCache = "";
function wantCode(){ return HQ.jayView !== false; }
function refreshCode(){
  if(!wantCode() || !window.EGWPROG) return;
  try{ EGWPROG.encode("JAY", EGWPROG.report()).then(function(c){ codeCache = c; }, function(){}); }catch(e){}
}
function jayCodeText(){
  if(!wantCode() || !window.EGWPROG) return "";
  var code = codeCache;
  if(!code){ try{ code = EGWPROG.encodeSync("JAY", EGWPROG.report()); }catch(e){ return ""; } }
  return "\n\n== For Jay's view ==\nPaste this whole email into Jay's view to update it.\n" + code;
}
function loadProgress(){
  if(!wantCode() || window.EGWPROG) { refreshCode(); return; }
  var sc = document.createElement("script");
  sc.src = "/egw/progress.js?v=9";
  sc.onload = refreshCode;
  document.head.appendChild(sc);
}
function chunkText(k){
  var c = chunks[k], lines = [];
  lines.push(cfg.subject + ": " + cfg.title + ", chunk " + (k + 1) + " of " + chunks.length + ": " + stripTags(c.topic));
  var n = 0;
  for(var i = c.from; i <= c.to; i++){
    var s = steps[i];
    if(s.type === "learn") continue;
    n++;
    var a = state.answers[i], st = a ? a.status : "not tried";
    var lab = { right1: "first go", right2: "second go", shown: "Show me", done: "done", skipped: "skipped", trying: "started" }[st] || "not tried";
    lines.push("Q" + n + (s.stretch ? " (stretch)" : "") + ": " + lab + "  |  " + stripTags(s.q || s.title || "").slice(0, 90));
    if(s.type === "write" && a && a.value && a.value.text){ lines.push(""); lines.push(a.value.text); lines.push(""); }
    if(s.type === "text" && a && a.value) lines.push("   answer: " + String(a.value).replace(/\s+/g, " "));
  }
  var sm = summary();
  lines.push("");
  lines.push("Whole activity so far: " + sm.chunksDone + " of " + sm.chunks + " chunks done, " + sm.sparks + " sparks.");
  return lines.join("\n");
}

function chunkDone(k){
  var c = chunks[k];
  lastChunk = k;
  if($("chunkSend")) $("chunkSend").open = false;
  refreshCode();
  var g1 = 0, g2 = 0, sh = 0, sk = 0, sp = 0;
  for(var i = c.from; i <= c.to; i++){
    var a = state.answers[i];
    if(!a || steps[i].type === "learn") continue;
    sp += sparkOf(a);
    if(a.status === "right1") g1++;
    else if(a.status === "right2") g2++;
    else if(a.status === "shown") sh++;
    else if(a.status === "skipped") sk++;
  }
  showOnly("chunkCard");
  $("stampNum").className = "stamp";
  if(cfg.chunkMsg){
    /* a pack can word its own chunk ending: {stamp, head, text, wide} */
    var cm = cfg.chunkMsg(k, stripTags(c.topic), chunks.length) || {};
    $("stampNum").textContent = cm.stamp || String(k + 1);
    if(cm.wide) $("stampNum").className = "stamp wide";
    $("chunkDoneH").textContent = cm.head || pick(CHEERS);
    $("chunkDoneP").textContent = (cm.text || "") + (sk ? " You skipped " + sk + "; they will be there whenever you fancy them." : "");
  }else if(cfg.escape){
    $("stampNum").textContent = escDigit(k);
    $("chunkDoneH").textContent = pick(["Lock open.", "A digit drops out.", "Room cleared.", "Click. Something unlocks."]);
    $("chunkDoneP").textContent = "Room " + (k + 1) + ": " + stripTags(c.topic) + ". The digit is " + escDigit(k) + ". " +
      "The final door needs every digit; the padlock at the top keeps track for you.";
  }else{
    $("stampNum").textContent = String(k + 1);
    $("chunkDoneH").textContent = pick(CHEERS);
    $("chunkDoneP").textContent = unitWord() + " " + (k + 1) + " of " + chunks.length + ": " + stripTags(c.topic).replace(/[.?!]+$/, "") + ". " +
      (sk ? "You skipped " + sk + "; they will be there whenever you fancy them." : "Nothing skipped.") +
      (cfg.extra || HQ.sky === false ? "" : " A new star is lit in your sky.");
  }
  $("chunkTally").innerHTML = '<div class="tbox big"><b>+' + sp + '</b><span>sparks</span></div>' +
    (g1 ? tallyBox(g1, "first go") : "") + (g2 ? tallyBox(g2, "second go") : "") + (sh ? tallyBox(sh, "learnt from Show me") : "");
  var nk = k + 1;
  $("nextChunkBtn").textContent = "Next: " + stripTags(chunks[nk].topic);
  $("nextChunkBtn").onclick = function(){ go(chunks[nk].from); };
  confetti($("stampNum"), 26);
  state.pos = chunks[nk].from; save();
  sendChunkCard(k);
  if(P() && !cfg.escape) try{ P().chunkEnd($("chunkCard"), { k: k, n: chunks.length }); }catch(e){}
  if(F() && !cfg.review) try{ F().chunkEnd($("chunkCard"), { k: k, n: chunks.length, subject: cfg.subject || "", id: cfg.id, topic: stripTags(c.topic || "") }); }catch(e){}
}

/* ---------- chunk evidence cards (23 Nov 2026) ----------
   When a chunk of an Autumn 2 activity is finished, a picture of it
   (each question, what the student answered, how it landed and their
   own explanation) quietly goes to Jay's Drive through the shared
   memory and onto that day's BridgeLink Buddy note as a photo, so the
   evidence slide shows the actual learning rather than a count.
   Nothing new is shown to the student. Signed in only: guests and
   second looks are left out, and nothing is lost if it cannot send.
   One card per chunk per day; doing the chunk again replaces it.
   The same specifics go into the note text (todayDetail, below). */
/* only where the work itself syncs to the student's HQ: their own device, or Jay's laptop while they are driving */
function cardOk(){ return a2() && !cfg.review && !!HQ.who && !!(window.B5Site && B5Site.call && B5Site.syncUrl && !B5Site.guest && window.B5Sync && B5Sync.on); }
function plainOf(v){ return stripTags(tok(String(v == null ? "" : v)).replace(/<\/?(br|p|div|li|ul|ol|h[1-6]|table|tr|td)\b[^>]*>/gi, " $&")); }
function cut(t, n){ t = String(t || "").replace(/\s+/g, " ").trim(); return t.length > n ? t.slice(0, n - 3).replace(/\s+\S*$/, "") + "..." : t; }
function optText(s, k){
  var o = s.options && s.options[k]; if(o == null) return "";
  var t = plainOf(o);
  return t || "picture option " + (k + 1);
}
/* what the student actually gave, in plain words */
function answerOf(s, a, i){
  if(!a) return "";
  var v = a.value;
  try{
    switch(s.type){
      case "mc": return v != null && v >= 0 ? optText(s, v) : "";
      case "multi": return (v || []).map(function(k){ return optText(s, k); }).join("; ");
      case "num":
        if(!v) return "";
        var b = (s.boxes || []).map(function(bx, k){
          var t = String((v.v || [])[k] || "").trim(); if(!t) return "";
          return (bx.label ? plainOf(bx.label) + " " : "") + (bx.pre ? plainOf(bx.pre) : "") + t + (bx.post ? " " + plainOf(bx.post) : "");
        }).filter(String).join(", ");
        return b + (v.w && String(v.w).trim() ? " (working: " + String(v.w).replace(/\s+/g, " ").trim() + ")" : "");
      case "text": return String(v || "").replace(/\s+/g, " ").trim();
      case "write": return v && v.text ? String(v.text).replace(/\s+/g, " ").trim() : "";
      case "sort":
        if(!v) return "";
        return (s.buckets || []).map(function(bn, b){
          var cs = (s.cards || []).map(function(c, k){ return v[k] === b ? plainOf(c[0]) : ""; }).filter(String);
          return cs.length ? plainOf(bn) + ": " + cs.join(", ") : "";
        }).filter(String).join(" | ");
      case "order": return (v || []).map(function(k, n){ return (n + 1) + ") " + plainOf(s.items[k]); }).join("  ");
      case "match": return (s.pairs || []).map(function(p, k){ return plainOf(p[0]) + " = " + ((v || [])[k] || "?"); }).join("; ");
      case "mark":
        if(!v) return "";
        return (v.l === -1 ? "said Jay got it all right" : v.l >= 0 ? "spotted Jay's slip on line " + (v.l + 1) : "") + (v.m >= 0 ? ", gave " + v.m + " of " + s.max + " marks" : "");
      case "unlock": return String(v || "");
      case "widget": return s.report ? String(s.report(state.widgets[i] || {}) || "") : "";
    }
  }catch(e){}
  return "";
}
/* the right answer, for a question that needed Show me (simple types only) */
function rightOf(s){
  try{
    if(s.type === "mc") return optText(s, s.answer);
    if(s.type === "multi") return (s.answers || []).map(function(k){ return optText(s, k); }).join("; ");
    if(s.type === "num") return (s.boxes || []).map(function(bx){ return (bx.label ? plainOf(bx.label) + " " : "") + (bx.pre ? plainOf(bx.pre) : "") + String(bx.show != null ? bx.show : bx.a) + (bx.post ? " " + plainOf(bx.post) : ""); }).join(", ");
    if(s.type === "text" && s.model) return plainOf(s.model);
  }catch(e){}
  return "";
}
var LANDED = { right1: "right first go", right2: "right on a second go", shown: "learnt from Show me", done: "done", skipped: "skipped", trying: "started" };
var SUREW = { certain: "felt sure", think: "thought so", guess: "had a guess" };
function chunkRows(k){
  var c = chunks[k], rows = [], n = 0;
  for(var i = c.from; i <= c.to; i++){
    var s = steps[i]; if(s.type === "learn") continue;
    n++;
    var a = state.answers[i] || null;
    rows.push({ i: i, n: n, q: plainOf(s.q || s.title || s.html || ""), ans: answerOf(s, a, i), st: a ? a.status : "",
      right: a && a.status === "shown" ? rightOf(s) : "", why: a && a.why ? String(a.why).replace(/\s+/g, " ").trim() : "",
      sure: a && a.sure ? SUREW[a.sure] || "" : "", stretch: !!s.stretch, write: s.type === "write", day: a ? a.day || "" : "" });
  }
  return rows;
}
/* specifics for the Buddy note: only questions answered today, grouped by chunk */
function todayDetail(){
  if(!chunks.length) return "";
  var today = dayStr(new Date()), out = [];
  chunks.forEach(function(c, k){
    var bits = chunkRows(k).filter(function(r){ return r.day === today && r.st && r.st !== "skipped" && r.st !== "trying"; }).map(function(r){
      return "'" + cut(r.q, 80) + "' " + (r.write ? "wrote '" + cut(r.ans, 120) + "'" : (r.ans ? "answered " + cut(r.ans, 70) : "")) +
        (r.write ? "" : (r.ans ? ", " : "") + (LANDED[r.st] || r.st)) + (r.right ? " (answer: " + cut(r.right, 40) + ")" : "");
    });
    if(bits.length) out.push((chunks.length > 1 ? "Chunk " + (k + 1) + ", " : "") + cut(plainOf(c.topic), 50) + ": " + bits.join("; "));
  });
  return cut(out.join(". "), 1600);
}
function cardList(){
  var out = [];
  Object.keys(state.cards || {}).forEach(function(k){ var c = state.cards[k]; if(c && c.id) out.push([+k + 1, c.id, c.day || ""]); });
  return out.length ? out : undefined;
}
function xmlEsc(t){ return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
/* rough wrap by character count (the picture is drawn without web fonts) */
function wrapLines(t, max, most){
  var words = String(t || "").split(" "), lines = [], line = "";
  words.forEach(function(w){
    while(w.length > max){ if(line){ lines.push(line); line = ""; } lines.push(w.slice(0, max)); w = w.slice(max); }
    if(!line) line = w; else if((line + " " + w).length <= max) line += " " + w; else { lines.push(line); line = w; }
  });
  if(line) lines.push(line);
  if(lines.length > most){ lines = lines.slice(0, most); lines[most - 1] = cut(lines[most - 1] + " ...", max); if(!/\.\.\.$/.test(lines[most - 1])) lines[most - 1] = lines[most - 1].slice(0, max - 3) + "..."; }
  return lines;
}
function chunkCardSvg(k){
  var c = chunks[k], rows = chunkRows(k), W = 1600, P = 64, F = "Atkinson Hyperlegible, Verdana, Arial, sans-serif";
  var TEAL = "#007291", ORANGE = "#ef7724", INK = "#1f2a30", GREY = "#5f6b73", PAPER = "#fef8f4";
  var chipW = 330, textW = W - P * 2 - chipW - 40;
  var perQ = Math.floor(textW / (30 * 0.56)), perA = Math.floor(textW / (26 * 0.56)), perW = Math.floor(textW / (24 * 0.56));
  var many = rows.length > 6, qMost = many ? 1 : 2, aMost = many ? 1 : 3;
  var now = new Date(), days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], mons = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var when = days[now.getDay()] + " " + now.getDate() + " " + mons[now.getMonth()] + " " + now.getFullYear() + ", " + (now.getHours() < 10 ? "0" : "") + now.getHours() + ":" + (now.getMinutes() < 10 ? "0" : "") + now.getMinutes();
  var tally = { right1: 0, right2: 0, shown: 0, skipped: 0, done: 0 };
  rows.forEach(function(r){ if(tally[r.st] != null) tally[r.st]++; });
  var tl = [];
  if(tally.right1) tl.push(tally.right1 + " right first go");
  if(tally.right2) tl.push(tally.right2 + " on a second go");
  if(tally.shown) tl.push(tally.shown + " learnt from Show me");
  if(tally.done) tl.push(tally.done + " written");
  if(tally.skipped) tl.push(tally.skipped + " skipped");
  var body = "", y = 300;
  rows.forEach(function(r){
    var ql = wrapLines("Q" + r.n + (r.stretch ? " (stretch)" : "") + ". " + r.q, perQ, qMost);
    var aText = r.st === "skipped" || !r.st ? "" : (r.write ? "Wrote: " : "Answered: ") + (r.ans || "(nothing typed)");
    var al = aText ? wrapLines(aText, perA, r.write ? aMost + 1 : aMost) : [];
    var rl = r.right ? wrapLines("Answer shown: " + r.right, perA, 1) : [];
    var wl = r.why && !many ? wrapLines("In their words: '" + r.why + "'", perW, 2) : [];
    var h = 26 + ql.length * 40 + al.length * 34 + rl.length * 34 + wl.length * 32 + 22;
    var g = '<rect x="' + P + '" y="' + y + '" width="' + (W - P * 2) + '" height="' + h + '" rx="18" fill="#ffffff" stroke="#e6ddd4" stroke-width="2"/>';
    var ty = y + 26;
    ql.forEach(function(l){ ty += 34; g += '<text x="' + (P + 28) + '" y="' + ty + '" font-size="30" font-weight="700" fill="' + INK + '">' + xmlEsc(l) + '</text>'; ty += 6; });
    al.forEach(function(l){ ty += 34; g += '<text x="' + (P + 28) + '" y="' + ty + '" font-size="26" fill="' + TEAL + '">' + xmlEsc(l) + '</text>'; });
    rl.forEach(function(l){ ty += 34; g += '<text x="' + (P + 28) + '" y="' + ty + '" font-size="26" fill="' + GREY + '">' + xmlEsc(l) + '</text>'; });
    wl.forEach(function(l){ ty += 32; g += '<text x="' + (P + 28) + '" y="' + ty + '" font-size="24" font-style="italic" fill="' + INK + '">' + xmlEsc(l) + '</text>'; });
    /* how it landed: teal for right, orange for Show me, grey otherwise; never red */
    var lab = r.st ? (LANDED[r.st] || r.st) : "not tried", fillC = "#eef1f2", txtC = GREY, strokeC = "#d5dbde";
    if(r.st === "right1"){ fillC = TEAL; txtC = "#ffffff"; strokeC = TEAL; }
    else if(r.st === "right2"){ fillC = "#e3f2f6"; txtC = TEAL; strokeC = TEAL; }
    else if(r.st === "shown"){ fillC = "#fdeee3"; txtC = "#a8480a"; strokeC = ORANGE; }
    else if(r.st === "done"){ fillC = "#e3f2f6"; txtC = TEAL; strokeC = TEAL; }
    var cx = W - P - chipW - 24, cy = y + 24;
    g += '<rect x="' + cx + '" y="' + cy + '" width="' + chipW + '" height="52" rx="26" fill="' + fillC + '" stroke="' + strokeC + '" stroke-width="2"/>' +
      '<text x="' + (cx + chipW / 2) + '" y="' + (cy + 35) + '" font-size="24" font-weight="700" text-anchor="middle" fill="' + txtC + '">' + xmlEsc(lab.charAt(0).toUpperCase() + lab.slice(1)) + '</text>';
    if(r.sure) g += '<text x="' + (cx + chipW / 2) + '" y="' + (cy + 86) + '" font-size="22" text-anchor="middle" fill="' + GREY + '">' + xmlEsc("Before checking: " + r.sure) + '</text>';
    body += g;
    y += h + 14;
  });
  var H = Math.max(900, y + 70);
  var lvl = A2LV ? lvName(A2LV) + " level" : "", th = A2TH && cfg.themes && cfg.themes[A2TH] ? cfg.themes[A2TH].name + " theme" : "";
  var right = [lvl, th].filter(String).join(", ");
  var head = '<rect x="0" y="0" width="' + W + '" height="250" fill="' + TEAL + '"/>' +
    '<rect x="0" y="250" width="' + W + '" height="10" fill="' + ORANGE + '"/>' +
    '<text x="' + P + '" y="66" font-size="24" font-weight="700" letter-spacing="3" fill="#ffd9bf">BASE 5 LEARNING EVIDENCE</text>' +
    '<text x="' + P + '" y="128" font-size="50" font-weight="700" fill="#ffffff">' + xmlEsc(cut(plainOf(cfg.title), 44)) + '</text>' +
    '<text x="' + P + '" y="180" font-size="30" fill="#ffffff">' + xmlEsc(cut((cfg.subject ? plainOf(cfg.subject) + ". " : "") + (cfg.escape ? "Room " : "Chunk ") + (k + 1) + " of " + chunks.length + ": " + plainOf(c.topic), 70)) + '</text>' +
    '<text x="' + P + '" y="224" font-size="26" fill="#cfe7ee">' + xmlEsc(rows.length + " question" + (rows.length === 1 ? "" : "s") + (tl.length ? ": " + tl.join(", ") : "")) + '</text>' +
    '<text x="' + (W - P) + '" y="110" font-size="72" font-weight="700" text-anchor="end" fill="#ffffff">' + xmlEsc(HQ.who) + '</text>' +
    '<text x="' + (W - P) + '" y="160" font-size="26" text-anchor="end" fill="#ffffff">' + xmlEsc(when) + '</text>' +
    (right ? '<text x="' + (W - P) + '" y="200" font-size="24" text-anchor="end" fill="#cfe7ee">' + xmlEsc(right) + '</text>' : "");
  var foot = '<text x="' + P + '" y="' + (H - 30) + '" font-size="20" fill="' + GREY + '">Drawn by the Base 5 site when the chunk was finished. Answers are the student\'s own; a second go shows the answer they landed on.</text>';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" font-family="' + F + '">' +
    '<rect width="' + W + '" height="' + H + '" fill="' + PAPER + '"/>' + head + body + foot + '</svg>';
}
function cardSig(k){
  return JSON.stringify(chunkRows(k).map(function(r){ return [r.st, r.ans, r.why, r.sure]; }));
}
function sendChunkCard(k){
  try{
    if(!cardOk() || k == null || !chunks[k]) return;
    var rows = chunkRows(k), today = dayStr(new Date());
    if(!rows.some(function(r){ return r.day === today && r.st && r.st !== "skipped" && r.st !== "trying"; })) return;
    var sig = cardSig(k), have = (state.cards || {})[k];
    if(have && have.sig === sig && have.day === today) return;
    var topic = plainOf(chunks[k].topic);
    svgToPngData(chunkCardSvg(k), function(data){
      if(!data) return;
      /* its own slug, so it never replaces the picture made at the end of the activity */
      B5Site.call("made", { who: HQ.who, slug: cfg.id + "-chunk" + (k + 1), chunk: k + 1, card: true,
        title: plainOf(cfg.title) + ", chunk " + (k + 1) + ": " + topic, png: data, text: cut(todayDetail(), 800) }).then(function(r){
        if(r && r.ok && r.id){ state.cards = state.cards || {}; state.cards[k] = { id: r.id, sig: sig, day: today }; delete state.cardErr; save(); }
        else { state.cardErr = String((r && r.error) || "no answer").slice(0, 120); save(); }
      }).catch(function(e){ state.cardErr = String((e && e.message) || "no answer").slice(0, 120); save(); });
    }, true);
  }catch(e){}
}

function confetti(from, n){
  try{
    if(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var r = from.getBoundingClientRect();
    var cols = ["#3a5cff", "#ff5d5d", "#ffd23f", "#19c39a", "#8a5cf6", "#22b8e6"];
    for(var k = 0; k < (n || 16); k++){
      var b = document.createElement("i");
      b.className = "bit";
      b.style.left = (r.left + r.width / 2) + "px";
      b.style.top = (r.top + r.height / 2) + "px";
      b.style.background = cols[k % cols.length];
      var ang = Math.random() * Math.PI * 2, dist = 70 + Math.random() * 130;
      b.style.setProperty("--dx", Math.round(Math.cos(ang) * dist) + "px");
      b.style.setProperty("--dy", Math.round(Math.sin(ang) * dist + 90) + "px");
      b.style.setProperty("--rot", Math.round(Math.random() * 720 - 360) + "deg");
      document.body.appendChild(b);
      setTimeout((function(el){ return function(){ el.remove(); }; })(b), 1100);
    }
  }catch(e){}
}

/* ---------- render one step ---------- */
var cur = null;   // live handle for the current step: {get:fn, mark:fn}

function drawChips(){
  var st = state.streak || 0;
  var sc = $("streakChip");
  if(P() && !cfg.review){
    /* combo meter: three pips fill with right first go answers, then sparks double */
    var pips = "";
    for(var q = 0; q < 3; q++) pips += '<i class="' + (q < st ? "on" : "") + '"></i>';
    sc.innerHTML = '<span class="hp-combo" title="Three right first go in a row doubles your sparks">' + pips + (st >= 3 ? '<b>x2</b>' : '') + '</span>';
    sc.setAttribute("aria-label", st >= 3 ? "Combo on: sparks doubled" : "Combo " + Math.min(st, 3) + " of 3");
    sc.classList.remove("hot", "hidden");
    sc.classList.toggle("hp-hot", st >= 3);
  }else{
    sc.innerHTML = '<span class="ico">&#9889;</span>' + st + ' in a row';
    sc.classList.toggle("hot", st >= 3);
    sc.classList.toggle("hidden", st < 2);
  }
  var sp = summary().sparks;
  $("sparkChip").innerHTML = '<span class="ico">&#10022;</span>' + sp + ' sparks';
  $("sparkChip").classList.toggle("hidden", !sp);
  drawLock();
}

function go(i){
  speakStop();
  state.pos = i; save();
  showOnly("qCard");

  var s = steps[i];
  var k = chunkOf[i], c = chunks[k];
  $("chunkLabel").innerHTML = cfg.review ? "Second look <span>" + (i + 1) + " of " + steps.length + "</span>" :
    cfg.escape ? (k === chunks.length - 1 ? "The final door" : "Room " + (k + 1) + " <span>of " + (chunks.length - 1) + "</span>") :
    unitWord() + " " + (k + 1) + " <span>of " + chunks.length + "</span>";
  var dots = "";
  for(var j = c.from; j <= c.to; j++) dots += '<i class="' + (j < i ? "past" : j === i ? "now" : "") + '"></i>';
  $("dots").innerHTML = dots;
  drawChips();
  $("qTopic").innerHTML = s.topic + (s.stretch ? ' <span class="stretch">Stretch</span>' : "");
  var qs = 0, me = 0;
  for(var m = c.from; m <= c.to; m++){ if(steps[m].type !== "learn"){ qs++; if(m <= i) me++; } }
  $("qCount").textContent = "";

  var body = $("qBody");
  body.innerHTML = "";
  var fb = $("qFb");
  fb.className = "fb hidden"; fb.innerHTML = "";

  cur = null;
  sureNow = null;
  var renderer = R[s.type];
  /* step types from the fun layer (/egw/fun.js): draw, find */
  /* a pinned text is drawn in the panel, not the card: take it out before the card is drawn */
  var drawn = (s.pin && s._psg) ? psgStrip(s) : s;
  if(!renderer && F() && F().types && F().types[s.type]) cur = F().types[s.type](drawn, body, i, funApi());
  else if(renderer) renderer(drawn, body, i);
  showPassage(s._psg);
  if(reads()) addReader(body, drawn !== s ? function(){ return [$("psgBody"), body]; } : body);
  if(EASY) autoRead(body);
  if(a2() && cfg.sure && scored(s) && s.type !== "widget" && !resolved(i) && !(state.answers[i] && state.answers[i].tries)){
    var sr = h("div", "a2sure");
    sr.innerHTML = '<span class="a2lab">' + (EASY ? 'How sure?' : 'How sure are you? <small>(only if you like)</small>') + '</span>' +
      '<button type="button" data-s="guess">Guessing</button><button type="button" data-s="think">Think so</button><button type="button" data-s="certain">Certain</button>';
    sr.onclick = function(e){
      var b = e.target.closest("button"); if(!b) return;
      sureNow = sureNow === b.dataset.s ? null : b.dataset.s;
      [].forEach.call(sr.querySelectorAll("button"), function(x){ x.setAttribute("aria-pressed", x.dataset.s === sureNow ? "true" : "false"); });
    };
    body.appendChild(sr);
  }
  if(cfg.review && s._remind){
    var rem = h("details", "working remind");
    rem.innerHTML = '<summary>Want a reminder? Tap for the idea behind this one.</summary>' +
      '<div class="remindbody"><b>' + s._remind.title + '</b>' + (s._remind.fig ? '<div class="fig">' + s._remind.fig + '</div>' : "") +
      '<div class="learnbody">' + s._remind.html + '</div></div>';
    body.appendChild(rem);
  }

  var a = state.answers[i];
  setButtons(s, i);
  /* an answer given at another level belongs to that level's version */
  var otherLv = a2() && a && a.lv && a.lv !== A2LV && A2RAW[i] && A2RAW[i].lv && (A2RAW[i].lv[a.lv] || A2RAW[i].lv[A2LV]);
  if(a && resolved(i) && s.type !== "learn" && s.type !== "write" && s.type !== "widget"){
    showFeedback(s, a.status, true);
    if(cur && cur.restore && !otherLv) cur.restore(a.value, true);
    if(otherLv) $("qFb").insertAdjacentHTML("afterbegin", '<p class="tiny a2was">You answered this one on ' + lvName(a.lv) + '. This is the ' + lvName(A2LV) + ' version.</p>');
  }else if(a && a.value !== undefined && cur && cur.restore && !otherLv){
    cur.restore(a.value, false);
  }
  if(a2() && a && (a.status === "right1" || a.status === "right2") && s.explain) a2Explain(s, i);
  if(P()) try{ P().step($("qCard"), { learn: s.type === "learn", boss: isBoss(i), body: body, i: i, k: k, n: chunks.length, fight: fight(k) }); }catch(e){}
  if(F()) try{
    var sts = [];
    for(var q2 = c.from; q2 <= c.to; q2++) sts.push({ learn: steps[q2].type === "learn", status: (state.answers[q2] || {}).status || "", boss: isBoss(q2) });
    F().step({ s: s, i: i, k: k, from: c.from, to: c.to, steps: sts, body: body, card: $("qCard"), resolved: resolved(i), boss: isBoss(i), api: funApi() });
  }catch(e){}
}
/* "How did you get that?" now and then, never required */
function a2Explain(s, i){
  if(EASY || $("a2Why")) return;
  var a = state.answers[i];
  var d = h("details", "a2why");
  d.id = "a2Why";
  if(a.why) d.open = true;
  d.innerHTML = '<summary>How did you get that? <small>Only if you like. Jay sees it if you send.</small></summary>' +
    '<textarea rows="2" maxlength="400" placeholder="I knew because..."></textarea>';
  var ta = d.querySelector("textarea");
  ta.value = a.why || "";
  ta.oninput = function(){ a.why = ta.value.slice(0, 400); save(); };
  $("qFb").appendChild(d);
}

/* ---------- read it to me (only in an HQ that asks for it) ----------
   A small button at the top of a card that reads out what is showing:
   the question and options, or the part of a learn card revealed so far. */
/* the speaking is done by /data/b5speak.js (prefers a voice on the device, so it works on school Chromebooks) */
function speakLoad(){
  if(window.B5Speak || document.querySelector('script[src^="/data/b5speak.js"]')) return;
  var sc = document.createElement("script"); sc.src = "/data/b5speak.js?v=2"; document.head.appendChild(sc);
}
var speakBtn = null;
function speakStop(){
  if(speakBtn){ speakBtn.classList.remove("on"); speakBtn = null; }
  if(window.B5Speak) window.B5Speak.stop(); else try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){}
}
function addReader(where, what){
  if(!window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
  speakLoad();
  var b = h("button", "readme", '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>Read it to me</span>');
  b.type = "button";
  b.onclick = function(){
    if(speakBtn === b){ speakStop(); return; }
    var txt = (typeof what === "function" ? what() : [what]).map(textOf).join(" ").replace(/_{2,}/g, " blank ").replace(/\s+/g, " ").trim();
    if(!txt) return;
    speakStop(); speakBtn = b; b.classList.add("on");
    var done = function(){ if(speakBtn === b){ b.classList.remove("on"); speakBtn = null; } };
    if(window.B5Speak){ window.B5Speak.say(txt, { onend: done }); return; }
    var u = new SpeechSynthesisUtterance(txt);
    u.lang = "en-GB"; u.rate = 0.92; u.onend = u.onerror = done;
    addReader.last = u; speechSynthesis.speak(u);
  };
  where.insertBefore(b, where.firstChild);
}
/* easy read: an "every one" switch beside the speaker reads each screen out as it opens */
function autoKey(){ return (window.HQ && window.HQ.prefix || "b5.") + "autoread.v1"; }
function autoOn(){ try{ return localStorage.getItem(autoKey()) === "1"; }catch(e){ return false; } }
function autoRead(where){
  if(!window.speechSynthesis) return;
  var rb = where.querySelector(".readme"); if(!rb) return;
  var t = h("button", "readauto", "");
  t.type = "button";
  function draw(){ var on = autoOn(); t.setAttribute("aria-pressed", on ? "true" : "false"); t.innerHTML = '<i aria-hidden="true"></i>' + (on ? "Every one: on" : "Every one"); t.title = on ? "Reading each screen out. Tap to stop." : "Read each screen out as it opens"; }
  t.onclick = function(){
    var on = !autoOn();
    try{ localStorage.setItem(autoKey(), on ? "1" : "0"); }catch(e){}
    draw();
    if(on){ if(speakBtn !== rb) rb.click(); } else speakStop();
  };
  draw();
  rb.parentNode.insertBefore(t, rb.nextSibling);
  if(autoOn()) setTimeout(function(){ if(document.body.contains(rb) && speakBtn !== rb) rb.click(); }, 350);
}
/* visible text only, skipping the reader button and pictures */
function textOf(el){
  var out = [];
  (function walk(n){
    if(n.nodeType === 3){ out.push(n.nodeValue); return; }
    if(n.nodeType !== 1) return;
    if(n.classList && (n.classList.contains("readme") || n.classList.contains("readauto"))) return;
    var tag = n.tagName.toLowerCase();
    if(tag === "svg" || tag === "script" || tag === "style") return;
    var cs = window.getComputedStyle ? getComputedStyle(n) : null;
    if(cs && (cs.display === "none" || cs.visibility === "hidden")) return;
    if(tag === "input" || tag === "textarea"){ return; }
    var block = cs && /block|flex|grid|list-item|table/.test(cs.display);
    if(block) out.push(". ");
    for(var c = n.firstChild; c; c = c.nextSibling) walk(c);
    if(block) out.push(". ");
  })(el);
  return out.join("").replace(/(\s*\.\s*){2,}/g, ". ").replace(/^\s*\.\s*/, "");
}

function setButtons(s, i){
  var done = resolved(i);
  var learn = s.type === "learn";
  var write = s.type === "write";
  var widget = s.type === "widget";
  var tried = !!(state.answers[i] && state.answers[i].tries);
  $("checkBtn").classList.toggle("hidden", !!(learn || write || widget || done));
  $("showBtn").classList.toggle("hidden", !!(learn || write || widget || done || !tried));
  $("nextBtn").classList.toggle("hidden", !(learn || done || write) || (learn && revealPending));
  $("skipBtn").classList.toggle("hidden", !!(learn || done));
  var lastInChunk = i === steps.length - 1 || chunkOf[i + 1] !== chunkOf[i];
  $("nextBtn").textContent = EASY ? (i === steps.length - 1 || lastInChunk ? "Done" : "Next") : learn ? "Got it, next" : (i === steps.length - 1 ? "Finish" : lastInChunk ? "Finish this chunk" : "Next");
  if(write) $("skipBtn").classList.add("hidden");
}

function fig(s){ return s.fig ? '<div class="fig">' + s.fig + '</div>' : ""; }
function prompt(s){ return '<div class="prompt">' + s.q + '</div>' + fig(s); }

/* Options are shown in a shuffled order that stays the same for this
   step every time (so a saved answer still lines up). s.fixed keeps
   the written order, for options that are naturally in order. */
function seeded(str){
  var h = 2166136261;
  for(var i = 0; i < str.length; i++){ h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return function(){ h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
}
function optionOrder(s){
  var ord = s.options.map(function(o, k){ return k; });
  if(s.fixed) return ord;
  var rnd = seeded(cfg.id + ":" + (s._orig !== undefined ? s._orig : state.pos) + ":" + s.options.length);
  for(var i = ord.length - 1; i > 0; i--){ var j = Math.floor(rnd() * (i + 1)); var t = ord[i]; ord[i] = ord[j]; ord[j] = t; }
  return ord;
}

var R = {};

/* Animated intro (play layer): the picture builds itself in, one line
   shows, and the rest waits behind "Tell me more". Next is never held
   back by it. */
function hpIntro(body, seen){
  var f = body.querySelector(".fig");
  if(f && !seen) f.classList.add("hp-intro");
  var lb = body.querySelector(".learnbody");
  if(!lb) return;
  var kids = [].slice.call(lb.children), total = 0;
  kids.forEach(function(el){ var m = (el.textContent || "").trim().match(/\S+/g); total += m ? m.length : 0; });
  if(kids.length < 2 || total <= (EASY ? 22 : 34)) return;
  lb.classList.add("hp-one");
  kids.slice(1).forEach(function(el){ el.classList.add("hidden"); });
  var more = h("button", "btn btn-quiet hp-more", EASY ? "More" : "Tell me more");
  more.type = "button";
  more.onclick = function(){
    kids.slice(1).forEach(function(el){ el.classList.remove("hidden"); el.classList.add("hp-fresh"); });
    more.remove();
  };
  lb.parentNode.insertBefore(more, lb.nextSibling);
}

/* Learn cards show one short bit at a time, so a long card is
   never a wall of text. "Show it all" is always there instead. */
var revealPending = false;
var BIT_WORDS = EASY ? 30 : 60;
R.learn = function(s, body, i){
  /* see: {name, html, fig} adds a second way in beside the card as written for this level (1 Dec 2026) */
  if(s.see && !(s.routes && s.routes.length)) s = Object.assign({}, s, { routes: [{ name: "Read it", html: s.html, fig: s.fig }, s.see] });
  if(s.routes && s.routes.length){
    /* two or more ways into the same idea: read it, see it, try it */
    body.innerHTML = '<h3 class="learnh">' + s.title + '</h3>' +
      '<div class="a2routes" role="tablist">' + s.routes.map(function(r, k){ return '<button type="button" role="tab" data-k="' + k + '" aria-selected="' + (k === 0) + '">' + r.name + '</button>'; }).join("") + '</div>' +
      '<div class="a2route"></div>';
    var host = body.querySelector(".a2route");
    var show = function(k){
      var r = s.routes[k];
      host.innerHTML = (r.fig ? '<div class="fig">' + r.fig + '</div>' : "") + '<div class="learnbody">' + (r.html || "") + '</div>';
      [].forEach.call(body.querySelectorAll(".a2routes button"), function(b){ b.setAttribute("aria-selected", +b.dataset.k === k ? "true" : "false"); });
    };
    body.querySelector(".a2routes").onclick = function(e){ var b = e.target.closest("button"); if(b) show(+b.dataset.k); };
    show(0);
    state.answers[i] = { status: "done" }; save();
    revealPending = false;
    return;
  }
  body.innerHTML = '<h3 class="learnh">' + s.title + '</h3>' +
    (s.fig ? '<div class="fig">' + s.fig + '</div>' : "") +
    '<div class="learnbody">' + s.html + '</div>';
  var seen = !!state.answers[i];
  state.answers[i] = { status: "done" }; save();
  revealPending = false;
  if(P()){ hpIntro(body, seen); return; }
  if(seen) return;
  var lb = body.querySelector(".learnbody");
  var kids = [].slice.call(lb.children);
  function wc(el){ var m = (el.textContent || "").trim().match(/\S+/g); return m ? m.length : 0; }
  var total = 0; kids.forEach(function(el){ total += wc(el); });
  if(kids.length < 2 || total <= BIT_WORDS + 30) return;
  var bits = [], curBit = [], words = 0;
  kids.forEach(function(el){
    var w = wc(el);
    if(curBit.length && words + w > BIT_WORDS){ bits.push(curBit); curBit = []; words = 0; }
    curBit.push(el); words += w;
  });
  if(curBit.length) bits.push(curBit);
  if(bits.length < 2) return;
  var shown = 1;
  var bar = h("div", "readon");
  var more = h("button", "btn", ""); more.type = "button";
  var all = h("button", "linkish", "Show it all"); all.type = "button";
  var dots = h("span", "rdots", "");
  bar.appendChild(more); bar.appendChild(dots); bar.appendChild(all);
  lb.parentNode.insertBefore(bar, lb.nextSibling);
  function draw(scroll){
    bits.forEach(function(b, k){ b.forEach(function(el){ el.classList.toggle("hidden", k >= shown); if(k === shown - 1 && scroll) el.classList.add("fresh"); }); });
    var d = "";
    for(var k = 0; k < bits.length; k++) d += '<i class="' + (k < shown ? "on" : "") + '"></i>';
    dots.innerHTML = d;
    more.textContent = "Read on";
    if(shown >= bits.length){
      bar.remove();
      revealPending = false;
      setButtons(s, i);
    }
    if(scroll && bits[shown - 1]) bits[shown - 1][0].scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  more.onclick = function(){ shown++; draw(true); };
  all.onclick = function(){ shown = bits.length; draw(false); };
  revealPending = true;
  draw(false);
};

/* short answers become big tiles (play layer): every option short, or a picture */
function tileUp(box, s){
  if(!P() || !s.options || s.options.length < 2 || s.options.length > 6) return;
  var ok = s.options.every(function(o){ var t = String(o); return t.indexOf("<svg") >= 0 || (stripTags(t).length <= 26 && t.indexOf("<br") < 0); });
  if(ok){ box.classList.add("tiles"); box.classList.add("n" + s.options.length); }
}

R.mc = function(s, body){
  body.innerHTML = prompt(s);
  var box = h("div", "choices");
  var picked = -1;
  var btns = {};
  optionOrder(s).forEach(function(k){
    var b = h("button", "", s.options[k]); b.type = "button"; b.dataset.k = k;
    b.onclick = function(){
      if(resolved(state.pos)) return;
      picked = k;
      Object.keys(btns).forEach(function(n){ btns[n].classList.toggle("picked", +n === k); });
    };
    btns[k] = b;
    box.appendChild(b);
  });
  tileUp(box, s);
  body.appendChild(box);
  cur = {
    get: function(){ return picked; },
    empty: function(){ return picked < 0; },
    right: function(){ return picked === s.answer; },
    mark: function(final){
      Object.keys(btns).forEach(function(key){
        var n = +key, c = btns[key];
        c.classList.remove("ok", "no");
        if(n === picked && picked !== s.answer) c.classList.add("no");
        if(final && n === s.answer) c.classList.add("ok");
        if(!final && n === picked && picked === s.answer) c.classList.add("ok");
      });
    },
    restore: function(v, fin){ picked = v; if(v >= 0 && btns[v]) btns[v].classList.add("picked"); if(fin) this.mark(true); }
  };
};

R.multi = function(s, body){
  body.innerHTML = prompt(s) + '<p class="tiny">Pick ' + s.answers.length + '.</p>';
  var box = h("div", "choices");
  var on = {};
  var btns = {};
  optionOrder(s).forEach(function(k){
    var b = h("button", "", s.options[k]); b.type = "button"; b.dataset.k = k;
    b.onclick = function(){
      if(resolved(state.pos)) return;
      on[k] = !on[k]; b.classList.toggle("picked", !!on[k]);
    };
    btns[k] = b;
    box.appendChild(b);
  });
  tileUp(box, s);
  body.appendChild(box);
  function list(){ return Object.keys(on).filter(function(k){ return on[k]; }).map(Number).sort(); }
  cur = {
    get: list,
    empty: function(){ return list().length === 0; },
    right: function(){ return list().join() === s.answers.slice().sort().join(); },
    mark: function(final){
      Object.keys(btns).forEach(function(key){
        var n = +key, c = btns[key];
        c.classList.remove("ok", "no");
        var should = s.answers.indexOf(n) >= 0;
        if(on[n] && !should) c.classList.add("no");
        if(on[n] && should) c.classList.add("ok");
        if(final && should) c.classList.add("ok");
      });
    },
    restore: function(v, fin){ (v || []).forEach(function(k){ on[k] = true; if(btns[k]) btns[k].classList.add("picked"); }); if(fin) this.mark(true); }
  };
};

R.num = function(s, body){
  body.innerHTML = prompt(s);
  var wrap = h("div", "numboxes");
  var ins = [];
  s.boxes.forEach(function(bx){
    var row = h("label", "numrow");
    row.innerHTML = (bx.label ? '<span class="nlab">' + bx.label + '</span>' : "") +
      (bx.pre ? '<span class="aff">' + bx.pre + '</span>' : "");
    var inp = h("input"); inp.type = "text"; inp.inputMode = "text"; inp.setAttribute("autocapitalize", "off"); inp.spellcheck = false; inp.autocomplete = "off";
    inp.setAttribute("aria-label", bx.label ? stripTags(bx.label) : "Your answer");
    inp.addEventListener("keydown", function(e){ if(e.key === "Enter") $("checkBtn").click(); });
    row.appendChild(inp);
    if(bx.post) row.appendChild(h("span", "aff", bx.post));
    wrap.appendChild(row); ins.push(inp);
  });
  body.appendChild(wrap);
  var work = h("details", "working");
  work.innerHTML = '<summary>Working space (optional)</summary><textarea rows="3" aria-label="Working"></textarea>';
  body.appendChild(work);
  var wta = work.querySelector("textarea");
  function okBox(k){
    var bx = s.boxes[k], v = parseNum(ins[k].value);
    if(isNaN(v)) return false;
    var tol = bx.tol !== undefined ? bx.tol : 0.0001;
    var targets = [bx.a].concat(bx.alts || []);
    return targets.some(function(t){ return Math.abs(v - t) <= tol; });
  }
  cur = {
    get: function(){ return { v: ins.map(function(x){ return x.value; }), w: wta.value }; },
    empty: function(){ return ins.some(function(x){ return !x.value.trim(); }); },
    right: function(){ return ins.every(function(x, k){ return okBox(k); }); },
    mark: function(final){
      ins.forEach(function(x, k){
        var ok = okBox(k);
        x.classList.toggle("ok", !!ok); x.classList.toggle("no", !ok);
        if(final && !ok){ x.value = String(s.boxes[k].show || s.boxes[k].a); x.classList.remove("no"); x.classList.add("given"); }
      });
    },
    restore: function(v, fin){
      if(!v) return;
      (v.v || []).forEach(function(t, k){ if(ins[k]) ins[k].value = t; });
      wta.value = v.w || ""; if(v.w) work.open = true;
      if(fin) this.mark(true);
    }
  };
};

R.text = function(s, body){
  body.innerHTML = prompt(s);
  var ta = h("textarea", "shortans"); ta.rows = 2; ta.setAttribute("aria-label", "Your answer");
  body.appendChild(ta);
  function hit(){
    var t = " " + norm(ta.value) + " ";
    /* exact: the whole answer must be one of the words (for spelling) */
    if(s.exact) return s.need.every(function(group){
      var x = function(v){ return norm(v).replace(/[.\s]+$/, ""); };
      return group.some(function(w){ return x(ta.value) === x(w); });
    });
    return s.need.every(function(group){
      /* match from the start of a word, so "all" does not hit "really" */
      return group.some(function(w){ return t.indexOf(" " + norm(w)) >= 0; });
    });
  }
  cur = {
    get: function(){ return ta.value; },
    empty: function(){ return !ta.value.trim(); },
    right: hit,
    mark: function(final){ ta.classList.toggle("ok", !!hit()); ta.classList.toggle("no", !hit() && !final); },
    restore: function(v){ ta.value = v || ""; }
  };
};

R.sort = function(s, body){
  body.innerHTML = prompt(s) + '<p class="tiny">Tap a card, then tap the box it belongs in. Tap a placed card to take it back out.</p>';
  var pool = h("div", "pool");
  var bins = h("div", "bins");
  var place = {}; // card index -> bucket index
  var sel = -1;
  var cardEls = [];
  var binEls = s.buckets.map(function(name, b){
    var bin = h("div", "bin");
    bin.innerHTML = '<div class="binname">' + name + '</div><div class="binbody"></div>';
    bin.onclick = function(e){
      if(resolved(state.pos)) return;
      if(e.target.closest(".scard")) return;
      if(sel >= 0){ place[sel] = b; sel = -1; draw(); }
    };
    bins.appendChild(bin);
    return bin;
  });
  var order = s.cards.map(function(c, k){ return k; });
  if(!s.keepOrder) order.sort(function(){ return Math.random() - 0.5; });
  order.forEach(function(k){
    var c = s.cards[k];
    var el = h("button", "scard", c[0]); el.type = "button";
    el.onclick = function(){
      if(resolved(state.pos)) return;
      if(place[k] !== undefined){ delete place[k]; sel = -1; }
      else sel = sel === k ? -1 : k;
      draw();
    };
    cardEls[k] = el;
  });
  function draw(){
    order.forEach(function(k){
      var el = cardEls[k];
      el.classList.toggle("sel", sel === k);
      var target = place[k] === undefined ? pool : binEls[place[k]].querySelector(".binbody");
      if(el.parentNode !== target) target.appendChild(el);
    });
    pool.classList.toggle("emptypool", Object.keys(place).length === s.cards.length);
  }
  body.appendChild(pool); body.appendChild(bins);
  draw();
  cur = {
    get: function(){ return JSON.parse(JSON.stringify(place)); },
    empty: function(){ return Object.keys(place).length < s.cards.length; },
    emptyMsg: "Pop every card into a box first.",
    right: function(){ return s.cards.every(function(c, k){ return place[k] === c[1]; }); },
    mark: function(final){
      s.cards.forEach(function(c, k){
        var el = cardEls[k];
        el.classList.remove("ok", "no");
        if(final){ place[k] = c[1]; el.classList.add("ok"); }
        else el.classList.add(place[k] === c[1] ? "ok" : "no");
      });
      if(final) draw();
    },
    restore: function(v, fin){ if(v){ place = v; draw(); } if(fin) this.mark(true); }
  };
};

R.order = function(s, body){
  body.innerHTML = prompt(s) + '<p class="tiny">Use the arrows to move things up and down until they are in order.</p>';
  var list = h("ol", "orderlist");
  var now = s.items.map(function(t, k){ return k; });
  var tries = 0;
  do { now.sort(function(){ return Math.random() - 0.5; }); tries++; }
  while(now.join() === s.items.map(function(t, k){ return k; }).join() && tries < 20);
  function draw(marks){
    list.innerHTML = "";
    now.forEach(function(k, pos){
      var li = h("li", marks ? (marks[pos] ? "ok" : "no") : "");
      li.innerHTML = '<span class="otext">' + s.items[k] + '</span>';
      var up = h("button", "obtn", "&uarr;"); up.type = "button"; up.setAttribute("aria-label", "Move up");
      var dn = h("button", "obtn", "&darr;"); dn.type = "button"; dn.setAttribute("aria-label", "Move down");
      up.disabled = pos === 0; dn.disabled = pos === now.length - 1;
      up.onclick = function(){ if(resolved(state.pos)) return; var t = now[pos - 1]; now[pos - 1] = now[pos]; now[pos] = t; draw(); };
      dn.onclick = function(){ if(resolved(state.pos)) return; var t = now[pos + 1]; now[pos + 1] = now[pos]; now[pos] = t; draw(); };
      li.appendChild(up); li.appendChild(dn);
      list.appendChild(li);
    });
  }
  draw();
  body.appendChild(list);
  cur = {
    get: function(){ return now.slice(); },
    empty: function(){ return false; },
    right: function(){ return now.every(function(k, p){ return k === p; }); },
    mark: function(final){
      if(final){ now = s.items.map(function(t, k){ return k; }); draw(now.map(function(){ return true; })); }
      else draw(now.map(function(k, p){ return k === p; }));
    },
    restore: function(v, fin){ if(v && v.length === now.length) now = v; draw(); if(fin) this.mark(true); }
  };
};

R.match = function(s, body){
  body.innerHTML = prompt(s);
  var rights = s.pairs.map(function(p){ return p[1]; });
  var opts = rights.slice().sort();
  var grid = h("div", "matchgrid");
  var sels = s.pairs.map(function(p){
    var row = h("div", "mrow");
    row.innerHTML = '<div class="mleft">' + p[0] + '</div>';
    var se = h("select");
    se.innerHTML = '<option value="">Choose...</option>' + opts.map(function(o){
      return '<option value="' + stripTags(o).replace(/"/g, "&quot;") + '">' + stripTags(o) + '</option>';
    }).join("");
    row.appendChild(se); grid.appendChild(row);
    return se;
  });
  body.appendChild(grid);
  cur = {
    get: function(){ return sels.map(function(x){ return x.value; }); },
    empty: function(){ return sels.some(function(x){ return !x.value; }); },
    right: function(){ return sels.every(function(x, k){ return x.value === stripTags(rights[k]); }); },
    mark: function(final){
      sels.forEach(function(x, k){
        var ok = x.value === stripTags(rights[k]);
        if(final && !ok){ x.value = stripTags(rights[k]); ok = true; }
        x.classList.toggle("ok", !!ok); x.classList.toggle("no", !ok);
      });
    },
    restore: function(v, fin){ (v || []).forEach(function(t, k){ if(sels[k]) sels[k].value = t; }); if(fin) this.mark(true); }
  };
};

R.write = function(s, body, i){
  body.innerHTML = prompt(s);
  if(s.starters && s.starters.length){
    body.appendChild(h("p", "tiny", "Stuck? Tap a starter to drop it in."));
    var chips = h("div", "starters");
    s.starters.forEach(function(t){
      var b = h("button", "", t); b.type = "button";
      b.onclick = function(){
        var was = ta.value;
        ta.value = was + (was && !/\s$/.test(was) ? " " : "") + t + " ";
        ta.focus(); keep();
      };
      chips.appendChild(b);
    });
    body.appendChild(chips);
  }
  var ta = h("textarea", "writebox"); ta.rows = 9; ta.setAttribute("aria-label", "Your writing");
  body.appendChild(ta);
  var wc = h("p", "tiny wc");
  body.appendChild(wc);
  var ticks = [];
  if(s.checklist && s.checklist.length){
    body.appendChild(h("p", "chiplabel", "Check it over"));
    var cl = h("div", "checklist");
    s.checklist.forEach(function(t, k){
      var lab = h("label", "");
      var cb = h("input"); cb.type = "checkbox";
      cb.onchange = keep;
      lab.appendChild(cb); lab.appendChild(h("span", "", t));
      cl.appendChild(lab); ticks.push(cb);
    });
    body.appendChild(cl);
  }
  var prev = state.answers[i] || {};
  if(prev.value){ ta.value = prev.value.text || ""; (prev.value.ticks || []).forEach(function(v, k){ if(ticks[k]) ticks[k].checked = v; }); }
  function words(){ var m = ta.value.trim().match(/\S+/g); return m ? m.length : 0; }
  function keep(){
    var n = words();
    wc.textContent = n + " word" + (n === 1 ? "" : "s") + (s.minWords ? " (aim for about " + s.minWords + ")" : "") + ". Saves as you type.";
    state.answers[i] = { status: n > 0 ? "done" : "skipped", value: { text: ta.value, ticks: ticks.map(function(t){ return t.checked; }) }, day: dayStr(new Date()) };
    save();
  }
  ta.addEventListener("input", keep);
  keep();
  if(!ta.value) delete state.answers[i];
};

/* Jay's face, drawn small: messy brown hair, big eyebrows */
var JAYFACE = '<svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">' +
  '<circle cx="20" cy="22" r="13" fill="#f3c9a4" stroke="#141a33" stroke-width="2"/>' +
  '<path d="M6 19 C5 8 14 4 20 6 C25 3 35 7 34 18 C31 13 28 15 25 11 C23 15 18 12 16 15 C13 12 10 16 6 19 Z" fill="#7a4b2a" stroke="#141a33" stroke-width="2" stroke-linejoin="round"/>' +
  '<path d="M12 19 L18 18 M22 18 L28 19" stroke="#3b2414" stroke-width="3" stroke-linecap="round"/>' +
  '<circle cx="15.5" cy="22.5" r="1.6" fill="#141a33"/><circle cx="24.5" cy="22.5" r="1.6" fill="#141a33"/>' +
  '<path d="M16 29 Q20 31.5 24 29" fill="none" stroke="#141a33" stroke-width="2" stroke-linecap="round"/></svg>';

R.mark = function(s, body){
  body.innerHTML = '<div class="prompt">' + s.q + '</div>' + fig(s);
  var card = h("div", "jaycard");
  card.innerHTML = '<div class="jayhead">' + JAYFACE + '<span><b>Jay&rsquo;s answer</b><small>' + (s.note || "Mark it like an examiner.") + '</small></span></div>';
  var list = h("ol", "jaylines");
  var lines = [];
  s.jay.forEach(function(t, k){
    var li = h("li", "", '<button type="button">' + t + '</button>');
    li.querySelector("button").onclick = function(){ if(resolved(state.pos)) return; pickLine = k; draw(); };
    list.appendChild(li); lines.push(li);
  });
  card.appendChild(list);
  body.appendChild(card);
  body.appendChild(h("p", "chiplabel", "1. Tap the line where Jay first goes wrong"));
  var allRight = h("button", "jayok", "Jay got it all right"); allRight.type = "button";
  allRight.onclick = function(){ if(resolved(state.pos)) return; pickLine = -1; draw(); };
  body.appendChild(allRight);
  body.appendChild(h("p", "chiplabel", "2. How many marks would you give, out of " + s.max + "?"));
  var mk = h("div", "markpick");
  var mbtn = [];
  for(var m = 0; m <= s.max; m++){
    (function(m){
      var b = h("button", "", String(m)); b.type = "button";
      b.onclick = function(){ if(resolved(state.pos)) return; pickMark = m; draw(); };
      mk.appendChild(b); mbtn.push(b);
    })(m);
  }
  body.appendChild(mk);
  var pickLine = -2, pickMark = -1;
  function draw(){
    lines.forEach(function(li, k){ li.classList.toggle("picked", pickLine === k); });
    allRight.classList.toggle("picked", pickLine === -1);
    mbtn.forEach(function(b, m){ b.classList.toggle("picked", pickMark === m); });
  }
  cur = {
    get: function(){ return { l: pickLine, m: pickMark }; },
    empty: function(){ return pickLine === -2 || pickMark < 0; },
    emptyMsg: "Pick a line (or Jay got it all right) and a mark first.",
    right: function(){ return pickLine === s.wrong && pickMark === s.award; },
    mark: function(final){
      lines.forEach(function(li, k){
        li.classList.remove("ok", "no");
        if(k === pickLine && k !== s.wrong) li.classList.add("no");
        if(k === s.wrong && (final || pickLine === k)) li.classList.add("ok");
      });
      allRight.classList.remove("ok", "no");
      if(pickLine === -1) allRight.classList.add(s.wrong === -1 ? "ok" : "no");
      if(final && s.wrong === -1) allRight.classList.add("ok");
      mbtn.forEach(function(b, m){
        b.classList.remove("ok", "no");
        if(m === pickMark && m !== s.award) b.classList.add("no");
        if(m === s.award && (final || pickMark === m)) b.classList.add("ok");
      });
    },
    restore: function(v, fin){ if(v){ pickLine = v.l; pickMark = v.m; draw(); } if(fin) this.mark(true); }
  };
};

R.unlock = function(s, body){
  var found = roomsFound();
  body.innerHTML = '<div class="prompt">' + s.q + '</div>';
  var got = h("div", "foundrow");
  got.innerHTML = found.map(function(d, k){
    return '<span class="found' + (d === null ? " missing" : "") + '"><small>' + stripTags(chunks[k].topic) + '</small><b>' + (d === null ? "?" : d) + '</b></span>';
  }).join("");
  body.appendChild(got);
  if(found.indexOf(null) >= 0) body.appendChild(h("p", "tiny", "A question mark means that room is not finished yet. You can go back for it any time, or try the door anyway."));
  var lock = h("div", "lockboxes");
  var ins = [];
  for(var k = 0; k < s.code.length; k++){
    var inp = h("input"); inp.type = "text"; inp.maxLength = 1; inp.autocomplete = "off"; inp.inputMode = "text";
    inp.setAttribute("aria-label", "Code character " + (k + 1));
    (function(k, inp){
      inp.addEventListener("input", function(){ if(inp.value && ins[k + 1]) ins[k + 1].focus(); });
      inp.addEventListener("keydown", function(e){
        if(e.key === "Backspace" && !inp.value && ins[k - 1]) ins[k - 1].focus();
        if(e.key === "Enter") $("checkBtn").click();
      });
    })(k, inp);
    lock.appendChild(inp); ins.push(inp);
  }
  body.appendChild(lock);
  function val(){ return ins.map(function(x){ return x.value.trim(); }).join(""); }
  cur = {
    get: val,
    empty: function(){ return val().length < s.code.length; },
    emptyMsg: "Fill every box in the lock first.",
    right: function(){ return val().toLowerCase() === String(s.code).toLowerCase(); },
    mark: function(final){
      var ok = val().toLowerCase() === String(s.code).toLowerCase();
      if(final && !ok) ins.forEach(function(x, k){ x.value = String(s.code).charAt(k); });
      ins.forEach(function(x){ x.classList.toggle("ok", ok || final); x.classList.toggle("no", !ok && !final); });
      if(ok || final){ state.escaped = true; save(); }
    },
    restore: function(v){ String(v || "").split("").forEach(function(c, k){ if(ins[k]) ins[k].value = c; }); }
  };
};

R.widget = function(s, body, i){
  body.innerHTML = (s.title ? '<h3 class="learnh">' + s.title + '</h3>' : "") + (s.html ? '<div class="prompt">' + s.html + '</div>' : "");
  var host = h("div", "widget");
  body.appendChild(host);
  if(!state.widgets[i]) state.widgets[i] = {};
  var api = {
    data: state.widgets[i],
    save: save,
    level: A2LV, theme: A2TH, who: HQ.who,
    tok: tok,
    done: function(result){
      var prev = state.answers[i];
      var first = !(prev && resolved(i));
      if(!(prev && resolved(i) && rank(prev.status) >= rank(result))) state.answers[i] = { status: result || "done", day: dayStr(new Date()) };
      if(first) bump(result || "done", host);
      save();
      setButtons(s, i);
      drawChips();
    },
    resolved: function(){ return resolved(i); }
  };
  s.mount(host, api);
};

function rank(st){ return { right1: 4, right2: 3, done: 2, shown: 1 }[st] || 0; }

/* ---------- checking ---------- */
function check(giveUp){
  var i = state.pos, s = steps[i];
  if(!cur) return;
  var a = state.answers[i] || { tries: 0 };
  if(!giveUp && cur.empty()){
    flash(EASY ? "Pick an answer first, or tap Skip." : (cur.emptyMsg || "Pop an answer in first, or tap Skip for now."));
    return;
  }
  var firstGo = !a.tries && a.status !== "trying";
  if(a2() && firstGo && sureNow && !giveUp){ a.sure = sureNow; delete a.flag; }
  if(a2()) a.lv = A2LV;
  var slip = "";
  if(giveUp){
    a.status = "shown";
  }else if(cur.right()){
    a.status = a.tries ? "right2" : "right1";
  }else{
    slip = a2() ? slipFor(s, cur.get()) : "";
    if(a2() && firstGo && a.sure === "certain") a.flag = true;
    a.tries = (a.tries || 0) + 1;
    if(a.tries >= 2) a.status = "shown";
    else a.status = "trying";
  }
  a.value = cur.get();
  a.day = dayStr(new Date());
  state.answers[i] = a;
  save();

  if(a.status === "trying"){
    cur.mark(false);
    var fb = $("qFb");
    fb.className = "fb nudge";
    fb.innerHTML = '<b>' + pick(NUDGE) + '</b> ' +
      (slip ? '<span class="a2slip">' + slip + '</span> ' + (s.hint ? '<span class="tiny">' + s.hint + '</span>' : '') :
        (s.hint || "Have another look at the question, then try again.")) +
      (a.flag ? '<br><span class="tiny">You were sure about that one, so it will come back for a second look. Being sure and slipping is how brains learn fastest.</span>' : '') +
      '<br><span class="tiny">Change your answer and press Check again, or tap Show me.</span>';
    setButtons(s, i);
    if(F()) try{ F().miss({ s: s, i: i, card: $("qCard") }); }catch(e){}
    return;
  }
  cur.mark(a.status === "shown");
  if(cfg.review) reviewResult(s._orig, a.status); else noteForReview(i, a.status);
  /* combo: three right first go in a row doubles the sparks for the next one; a boss round adds 5 */
  var combo = false, boss = isBoss(i);
  if(P()){
    delete a.bonus;
    if(a.status === "right1" && (state.streak || 0) >= 3){ a.bonus = SPARK.right1; combo = true; }
    if(boss && (a.status === "right1" || a.status === "right2")) a.bonus = (a.bonus || 0) + 5;
    if(!a.bonus) delete a.bonus;
    save();
  }
  bump(a.status, $("checkBtn"));
  if(P()) try{ P().result({ status: a.status, boss: boss, combo: combo || (a.status === "right1" && state.streak === 3), fight: fight(chunkOf[i]) }); }catch(e){}
  if(F()) try{ F().result({ status: a.status, s: s, i: i, card: $("qCard") }); }catch(e){}
  showFeedback(s, a.status, false);
  if(slip && a.status === "shown") $("qFb").insertAdjacentHTML("beforeend", '<p class="tiny a2slip">The likely slip: ' + slip + '</p>');
  if(a2() && (a.status === "right1" || a.status === "right2") && s.explain) a2Explain(s, i);
  setButtons(s, i);
  drawChips();
}

/* streak and confetti when something lands */
function bump(status, from){
  if(status === "right1"){
    state.streak = (state.streak || 0) + 1;
    if(state.streak > (state.best || 0)) state.best = state.streak;
  }else if(status !== "done"){
    state.streak = 0;
  }
  save();
  if(status === "right1" || status === "right2" || status === "done") confetti(from, status === "right1" && state.streak >= 3 ? 18 : 10);
}

function showFeedback(s, status, quiet){
  var fb = $("qFb");
  var head;
  if(status === "right1") head = '<b>' + (quiet ? "You got this one first go." : pick(GOOD)) + '</b>';
  else if(status === "right2") head = '<b>' + (quiet ? "Got there on the second go." : "Got there. Second go counts.") + '</b>';
  else head = '<b>Here is how this one works.</b>';
  var extra = "";
  if(status === "shown" && s.model) extra = '<div class="model"><span class="tiny">A good answer:</span> ' + s.model + '</div>';
  fb.className = "fb " + (status === "shown" ? "show" : "good");
  var aNow = state.answers[state.pos], bon = aNow && aNow.bonus && aNow.status === status ? aNow.bonus : 0;
  var plus = quiet ? "" : '<span class="plus">+' + ((SPARK[status] || 0) + bon) + ' sparks' + (bon ? '<span class="hp-x2">' + (bon >= SPARK.right1 ? 'combo' : 'boss') + '</span>' : '') + '</span>';
  var streak = !quiet && status === "right1" && state.streak >= 3 ? ' <span class="tiny">That is ' + state.streak + ' first go in a row.</span>' : "";
  fb.innerHTML = plus + head + streak + (s.why ? '<div class="why">' + s.why + '</div>' : "") + extra;
  if(reads()) addReader(fb, fb);
  if(EASY && !quiet && autoOn()) setTimeout(function(){ var rb = fb.querySelector(".readme"); if(rb && !fb.classList.contains("hidden")) rb.click(); }, 300);
}

function flash(msg){
  var fb = $("qFb");
  fb.className = "fb nudge";
  fb.innerHTML = msg;
}

/* ---------- results ---------- */
function makeQuestion(){
  if(EASY) return;
  var S = window.B5Site, box = $("makeQ");
  if(!box || !S || !S.call || !S.syncUrl || S.guest || !S.hq || S.bridgeDown()) return;
  box.classList.remove("hidden");
  $("makeQgo").onclick = function(){
    var q = $("makeQq").value.trim(), a = $("makeQa").value.trim(), m = $("makeQmsg"), b = this;
    if(!q){ m.textContent = "The question goes in the first box."; return; }
    b.disabled = true; m.textContent = "Sending...";
    S.call("question", { who: S.hq, subject: cfg.subject || "", from: cfg.title || "", q: q, a: a }).then(function(o){
      b.disabled = false;
      if(o && o.ok){ $("makeQq").value = ""; $("makeQa").value = ""; m.textContent = "Sent. Thank you. Jay will have a look."; }
      else m.textContent = "That did not send. You can try again later.";
    }).catch(function(){ b.disabled = false; m.textContent = "That did not send. You can try again later."; });
  };
}
function finish(){
  state.finished = true; save();
  if(!cfg.review && steps.length) sendChunkCard(chunkOf[steps.length - 1]);
  refreshCode();
  showOnly("resultCard");
  makeQuestion();
  if(PATH && !cfg.review) pathNext();
  if(cfg.review){ finishReview(); return; }
  var sm = summary();
  var marked = sm.got1 + sm.got2 + sm.shown;
  $("scoreLine").textContent = (sm.got1 + sm.got2) + " out of " + (marked || 0) + " worked out";
  if(cfg.escape && state.escaped){
    $("scoreLine").textContent = "You escaped" + (state.clock && state.elapsed ? " in " + fmtTime(state.elapsed) : "") + ".";
    if(state.clock && state.elapsed && (!state.bestTime || state.elapsed < state.bestTime)){ state.bestTime = state.elapsed; save(); }
  }
  var note;
  var pct = marked ? (sm.got1 + sm.got2) / marked : 0;
  if(cfg.escape && state.escaped) note = (cfg.escape.outro ? stripTags(cfg.escape.outro) + " " : "") + "Every room is still here if you want another go, or to beat your time.";
  else if(!marked) note = "Nothing answered yet, and that is fine. Dip back in whenever.";
  else if(pct >= 0.85) note = "That is strong. The stretch questions are where the higher grades live, so those are worth another look if any slipped.";
  else if(pct >= 0.6) note = "Solid. The sections below with shorter bars are the ones worth a second visit on another day.";
  else note = "Every Show me you used is something you now know more about than before. Coming back to this in a few days is exactly how revision sticks.";
  if(a2() && marked && pct >= 0.85) note = "That is strong. If that felt comfortable, the next level up is there whenever you fancy it.";
  $("scoreNote").textContent = note;
  if(a2()) a2Finish();
  if(a2()) try{ a2Further(); }catch(e){}

  $("tally").innerHTML =
    '<div class="tbox big"><b>' + sm.sparks + '</b><span>sparks</span></div>' +
    tallyBox(sm.best, "best streak") +
    tallyBox(sm.got1, "first go") + tallyBox(sm.got2, "second go") +
    tallyBox(sm.shown, "learnt from Show me") + tallyBox(sm.skipped, "skipped for now");

  var topics = {}, tOrder = [];
  steps.forEach(function(s, i){
    if(!scored(s)) return;
    if(!topics[s.topic]){ topics[s.topic] = { got: 0, n: 0 }; tOrder.push(s.topic); }
    var a = state.answers[i];
    if(a && ["right1", "right2", "shown"].indexOf(a.status) >= 0){
      topics[s.topic].n++;
      if(a.status !== "shown") topics[s.topic].got++;
    }
  });
  var bars = $("topicBars"); bars.innerHTML = "";
  tOrder.forEach(function(t){
    var o = topics[t];
    var p = o.n ? Math.round(o.got / o.n * 100) : 0;
    var col = !o.n ? "#d9d8e6" : p >= 75 ? "#1f9d63" : p >= 50 ? "#ffd23f" : "#ff5d5d";
    var row = h("div", "row");
    row.innerHTML = '<span class="name">' + t + '</span><span class="track"><span class="fill" style="width:' + (o.n ? Math.max(p, 4) : 0) + '%;background:' + col + '"></span></span><span class="score">' + (o.n ? o.got + "/" + o.n : "not tried") + '</span>';
    bars.appendChild(row);
  });

  var rl = $("reviewList"); rl.innerHTML = "";
  var n = 0;
  steps.forEach(function(s, i){
    if(s.type === "learn") return;
    n++;
    var a = state.answers[i];
    var st = a ? a.status : "not tried";
    var lab = { right1: "First go", right2: "Second go", shown: "Learnt from Show me", done: "Done", skipped: "Skipped", trying: "Started" }[st] || "Not tried";
    var cls = st === "right1" || st === "right2" || st === "done" ? "right" : "diff";
    var item = h("div", "review-item");
    item.innerHTML = '<span class="tag ' + cls + '">Q' + n + ' ' + lab + '.</span> ' + stripTags(s.q || s.title || s.html || "").slice(0, 140);
    var jump = h("button", "linkish", "Go to it"); jump.type = "button";
    jump.onclick = function(){ go(i); };
    item.appendChild(jump);
    rl.appendChild(item);
  });
  confetti($("scoreLine"), 30);
}

/* ---------- Autumn 2 finish: who helped (only if you like), and a line about Jay's note ---------- */
var HELPERS = ["EGW", "LP", "LW", "LC", "HK", "JT"];
/* HQ.helpers (Dec 2026) replaces the whole list, e.g. for LC at home: ["On my own", "With a grown up at home"] */
function a2Helped(){
  var host = $("a2With");
  if(!host){
    host = h("div", "a2with"); host.id = "a2With";
    var real = $("a2Real"); real.parentNode.insertBefore(host, real);
  }
  state.helped = Array.isArray(state.helped) ? state.helped : [];
  var who = Array.isArray(HQ.helpers) ? HQ.helpers.slice() : HELPERS.filter(function(x){ return x !== HQ.who; }).concat(["Jay", "HB", "Another adult"]);
  host.innerHTML = '<p class="a2note">' + (HQ.note || "Jay gets a short note about what you did here, so he can see your work. No scores.") + '</p>' +
    '<details class="a2helped"' + (state.helped.length ? " open" : "") + '><summary>Did anyone work on this with you? <small>Only if you like.</small></summary>' +
    '<div class="a2chips" role="group" aria-label="Who worked on this with you">' + who.map(function(w){
      return '<button type="button" data-w="' + w + '" aria-pressed="' + (state.helped.indexOf(w) >= 0) + '">' + w + '</button>';
    }).join("") + '</div></details>';
  [].forEach.call(host.querySelectorAll("[data-w]"), function(b){
    b.onclick = function(){
      var w = b.dataset.w, k = state.helped.indexOf(w);
      if(k >= 0) state.helped.splice(k, 1); else state.helped.push(w);
      b.setAttribute("aria-pressed", k < 0 ? "true" : "false");
      save();
    };
  });
}

/* ---------- Go further (1 Dec 2026) ----------
   An optional card on the finish screen for anyone who wants more: two or three harder questions that use the
   skill somewhere new, then one open challenge. Unscored, no sparks lost, nothing needed. A pack sets
     further: { title, intro, qs: [{ type: "mc"|"num"|"text", q, fig, options, answer, a, tol, need, model, why }],
                challenge: { title, html, ph } }
   Answers stay in the activity's save (state.further), so it follows the student. */
function a2Further(){
  var g = cfg.further, host = $("a2Further");
  if(!host) return;
  if(!g || !(g.qs || g.challenge)){ host.innerHTML = ""; return; }
  state.further = state.further || {};
  var qs = (g.qs || []).map(function(q){ var o = {}; Object.keys(q).forEach(function(k){ o[k] = lvOf(q.lv) && lvOf(q.lv)[k] !== undefined ? lvOf(q.lv)[k] : q[k]; }); return o; });
  var open = !!state.further.open;
  host.innerHTML = '<div class="a2further"><span class="kicker">Go further</span><h4>' + tok(g.title || "Fancy a harder one?") + '</h4>' +
    '<p class="lead">' + tok(g.intro || "Only if you want more. Nothing here counts against you.") + '</p>' +
    (open ? "" : '<button class="btn" type="button" id="gfOpen">Go further</button>') + '<div id="gfBody"></div></div>';
  if(!open){ $("gfOpen").onclick = function(){ state.further.open = 1; save(); a2Further(); }; return; }
  var body = $("gfBody"), html = "";
  qs.forEach(function(q, n){
    var done = state.further[n];
    html += '<div class="gfq" data-n="' + n + '"><p class="prompt"><b>' + (n + 1) + '.</b> ' + tok(q.q || "") + '</p>' + (q.fig ? '<div class="fig">' + tok(q.fig) + '</div>' : "");
    if(q.type === "mc"){
      /* a steady shuffle (the same order every visit), so the right answer is not always first */
      var ord = (q.options || []).map(function(o, k){ return k; }), hs = 0, qs2 = String(q.q || "") + n;
      for(var c2 = 0; c2 < qs2.length; c2++) hs = (hs * 31 + qs2.charCodeAt(c2)) >>> 0;
      for(var j = ord.length - 1; j > 0; j--){ hs = (hs * 1103515245 + 12345) >>> 0; var r = hs % (j + 1), tmp = ord[j]; ord[j] = ord[r]; ord[r] = tmp; }
      html += '<div class="choices">' + ord.map(function(k){ var o = q.options[k]; return '<button type="button" class="choice' + (done && done.v === k ? (k === q.answer ? " right" : " near") : "") + '" data-k="' + k + '">' + tok(o) + '</button>'; }).join("") + '</div>';
    }
    else html += '<div class="gfrow"><input type="text" aria-label="Your answer" value="' + (done ? String(done.v).replace(/"/g, "&quot;") : "") + '"><button type="button" class="btn btn-quiet gfcheck">Check</button></div>';
    html += '<div class="gffb">' + (done ? gfFeedback(q, done.ok) : "") + '</div></div>';
  });
  if(g.challenge){
    var c = g.challenge;
    html += '<div class="gfchal"><span class="kicker">Open challenge</span><h4>' + tok(c.title || "Your turn to lead") + '</h4><div class="learnbody">' + tok(c.html || "") + '</div>' +
      '<textarea rows="4" id="gfText" placeholder="' + tok(c.ph || "Your idea...").replace(/"/g, "&quot;") + '">' + (state.further.text ? String(state.further.text).replace(/</g, "&lt;") : "") + '</textarea><div id="gfSend"></div></div>';
  }
  body.innerHTML = html;
  [].forEach.call(body.querySelectorAll(".gfq"), function(el){
    var n = +el.getAttribute("data-n"), q = qs[n], fb = el.querySelector(".gffb");
    var mark = function(v){
      var ok = false;
      if(q.type === "mc") ok = v === q.answer;
      else if(q.type === "num"){ var x = parseNum(v), want = [q.a].concat(q.alts || []); ok = !isNaN(x) && want.some(function(w){ return Math.abs(x - w) <= (q.tol || 0) + 1e-9; }); }
      else { var t = " " + norm(v) + " "; ok = (q.need || []).every(function(grp){ return grp.some(function(w){ return t.indexOf(" " + norm(tok(w))) >= 0; }); }); }
      state.further[n] = { v: v, ok: ok }; save();
      fb.innerHTML = gfFeedback(q, ok);
      if(q.type === "mc") [].forEach.call(el.querySelectorAll(".choice"), function(b){ var k = +b.getAttribute("data-k"); b.classList.toggle("right", ok && k === v); b.classList.toggle("near", !ok && k === v); });
    };
    [].forEach.call(el.querySelectorAll(".choice"), function(b){ b.onclick = function(){ mark(+b.getAttribute("data-k")); }; });
    var inp = el.querySelector("input"), chk = el.querySelector(".gfcheck");
    if(chk) chk.onclick = function(){ if(String(inp.value).trim()) mark(inp.value.trim()); };
    if(inp) inp.onkeydown = function(e){ if(e.key === "Enter") chk.onclick(); };
  });
  var ta = $("gfText");
  if(ta){
    ta.oninput = function(){ state.further.text = ta.value.slice(0, 2000); save(); };
    if(window.Base5Send) try{ Base5Send.mount($("gfSend"), { tool: HQNAME + ": " + cfg.title + ", go further", filename: HQ.who.toLowerCase() + "-" + cfg.id + "-further", getText: function(){ return cfg.title + " - " + stripTags(tok((g.challenge && g.challenge.title) || "Open challenge")) + "\n\n" + (ta.value || "(left empty)"); } }); }catch(e){}
  }
}
function gfFeedback(q, ok){
  return '<p class="' + (ok ? "gfok" : "gfnear") + '"><b>' + (ok ? "Yes." : "Not quite, and that is fine: it is a hard one.") + '</b> ' + tok(q.why || (q.model ? "One way: " + q.model : "")) + '</p>';
}

/* ---------- Autumn 2 finish: where you'd use this, and something to make ---------- */
function a2Finish(){
  var mq = document.querySelector("#makeQ summary");
  if(mq) mq.textContent = "Teach it back? Write your own question for someone else. Only if you like.";
  var rw = cfg.realWorld, rh = $("a2Real");
  a2Helped();
  rh.innerHTML = rw ? '<div class="a2real"><span class="kicker">Where you would use this</span><h4>' + tok(rw.title || "") + '</h4>' +
    (rw.fig ? '<div class="fig">' + tok(rw.fig) + '</div>' : "") + '<div class="learnbody">' + tok(rw.html || "") + '</div></div>' : "";
  var mk = cfg.make, host = $("a2Make");
  if(!mk){ host.innerHTML = ""; return; }
  state.make = state.make || {};
  var who = { who: HQ.who, level: A2LV, theme: A2TH, themeName: cfg.themes && A2TH ? cfg.themes[A2TH].name : "" };
  var fields = (mk.fields || []).map(tok);
  host.innerHTML = '<div class="a2make"><span class="kicker">Make something</span><h4>' + tok(mk.title || "Make a card") + '</h4>' +
    (mk.intro ? '<p>' + tok(mk.intro) + '</p>' : "") +
    '<div class="a2fields">' + fields.map(function(f){
      var ph = String(f.ph || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
      var big = (f.max || 60) > 80;
      return '<label><span>' + f.label + '</span>' + (big ? '<textarea rows="2" data-f="' + f.id + '" maxlength="' + (f.max || 200) + '" placeholder="' + ph + '"></textarea>' :
        '<input type="text" data-f="' + f.id + '" maxlength="' + (f.max || 60) + '" placeholder="' + ph + '">') + '</label>';
    }).join("") + '</div>' +
    '<div class="a2preview" aria-live="polite"></div>' +
    '<div class="qnav"><button type="button" class="btn" id="a2Save">Save it as a picture</button>' +
    '<button type="button" class="btn btn-quiet" id="a2Fill">Fill the gaps for me</button></div>' +
    '<p class="tiny">Put it on the wall, keep it, or send it to Jay. Pictures go to Jay by email: save it, then attach it.</p>' +
    '<div id="a2MakeSend"></div></div>';
  var prev = host.querySelector(".a2preview");
  var ins = [].slice.call(host.querySelectorAll("[data-f]"));
  function vals(){ var o = {}; fields.forEach(function(f){ o[f.id] = (state.make[f.id] || "").trim(); }); return o; }
  function draw(){
    var v = vals(), shown = {};
    fields.forEach(function(f){ shown[f.id] = v[f.id] || f.ph || ""; });
    try{ prev.innerHTML = mk.svg(shown, who); }catch(e){ prev.innerHTML = ""; }
  }
  /* Once every gap is filled, the finished card quietly goes to Jay's Drive as a picture
     (through the shared memory, so it works only when the student is signed in; nothing is
     lost if it cannot). One copy per version of the card; a changed card replaces it. */
  var madeTimer = null;
  function madeKey(){ var v = vals(); return fields.map(function(f){ return v[f.id]; }).join("|"); }
  function keepMade(){
    if(!window.B5Site || !B5Site.call || !HQ.who) return;
    var v = vals(); if(fields.some(function(f){ return !v[f.id]; })) return;
    var k = madeKey(); if(state.madeKey === k) return;
    var svg = prev.querySelector("svg"); if(!svg) return;
    svgToPngData(svg.outerHTML, function(data){
      if(!data) return;
      B5Site.call("made", { who: HQ.who, slug: cfg.id, title: cfg.title, name: HQ.who.toLowerCase() + "-" + cfg.id + ".png", png: data, text: summary().made || "" }).then(function(r){
        if(r && r.ok && r.id){ state.madeId = r.id; state.madeKey = k; save(); }
      }).catch(function(){});
    });
  }
  function madeSoon(){ clearTimeout(madeTimer); madeTimer = setTimeout(keepMade, 15000); }
  ins.forEach(function(el){
    el.value = state.make[el.dataset.f] || "";
    el.oninput = function(){ state.make[el.dataset.f] = el.value; save(); draw(); madeSoon(); };
  });
  $("a2Fill").onclick = function(){
    fields.forEach(function(f){ if(!(state.make[f.id] || "").trim() && f.ph) state.make[f.id] = f.ph; });
    ins.forEach(function(el){ el.value = state.make[el.dataset.f] || ""; });
    save(); draw(); madeSoon();
  };
  madeSoon();
  $("a2Save").onclick = function(){
    var svg = prev.querySelector("svg");
    if(svg) svgToPng(svg.outerHTML, HQ.who.toLowerCase() + "-" + cfg.id + ".png");
  };
  draw();
  if(window.Base5Send){
    Base5Send.mount($("a2MakeSend"), {
      tool: HQNAME + ": " + cfg.title + ", what I made",
      filename: HQ.who.toLowerCase() + "-" + cfg.id + "-made",
      getText: function(){
        var v = vals();
        return cfg.title + ": " + (mk.title ? stripTags(tok(mk.title)) : "what I made") + "\n\n" +
          fields.map(function(f){ return stripTags(f.label) + ": " + (v[f.id] || "(left empty)"); }).join("\n");
      }
    });
  }
}
/* the same picture as a data URL, for sending rather than saving */
function svgToPngData(svg, cb, jpeg){
  try{
    var m = svg.match(/viewBox="\s*([-\d.]+)[\s,]+([-\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/);
    var W = m ? +m[3] : 800, H = m ? +m[4] : 600, k = W > 900 ? 1 : 1.5;
    if(!/xmlns=/.test(svg)) svg = svg.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
    svg = svg.replace(/<svg([^>]*)>/, function(t, at){
      at = at.replace(/\s(width|height)="[^"]*"/g, "");
      return "<svg" + at + ' width="' + W * k + '" height="' + H * k + '">';
    });
    var img = new Image();
    img.onload = function(){
      try{
        var c = document.createElement("canvas");
        c.width = W * k; c.height = H * k;
        var x = c.getContext("2d");
        x.fillStyle = "#ffffff"; x.fillRect(0, 0, c.width, c.height);
        x.drawImage(img, 0, 0, c.width, c.height);
        /* jpeg: a chunk picture, kept small because it may have to live in a Sheet */
        if(jpeg){ cb(c.toDataURL("image/jpeg", 0.85)); return; }
        var d = c.toDataURL("image/png");
        cb(d.length < 900000 ? d : c.toDataURL("image/jpeg", 0.8));
      }catch(e){ cb(null); }
    };
    img.onerror = function(){ cb(null); };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }catch(e){ cb(null); }
}
function svgToPng(svg, name){
  try{
    var m = svg.match(/viewBox="\s*([-\d.]+)[\s,]+([-\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/);
    var W = m ? +m[3] : 800, H = m ? +m[4] : 600, k = 2;
    if(!/xmlns=/.test(svg)) svg = svg.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
    svg = svg.replace(/<svg([^>]*)>/, function(t, at){
      at = at.replace(/\s(width|height)="[^"]*"/g, "");
      return "<svg" + at + ' width="' + W * k + '" height="' + H * k + '">';
    });
    var img = new Image();
    img.onload = function(){
      var c = document.createElement("canvas");
      c.width = W * k; c.height = H * k;
      var x = c.getContext("2d");
      x.fillStyle = "#ffffff"; x.fillRect(0, 0, c.width, c.height);
      x.drawImage(img, 0, 0, c.width, c.height);
      c.toBlob(function(b){
        if(!b) return;
        var a = document.createElement("a");
        a.href = URL.createObjectURL(b); a.download = name;
        document.body.appendChild(a); a.click();
        setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 1500);
      }, "image/png");
    };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }catch(e){}
}

function finishReview(){
  var g1 = 0, g2 = 0, sh = 0, sk = 0;
  steps.forEach(function(s, i){
    var a = state.answers[i];
    if(!a) return;
    if(a.status === "right1") g1++; else if(a.status === "right2") g2++;
    else if(a.status === "shown") sh++; else if(a.status === "skipped") sk++;
  });
  var n = g1 + g2 + sh;
  $("scoreLine").textContent = n ? (g1 + g2) + " out of " + n + " this time" : "Nothing answered, and that is fine";
  $("scoreNote").textContent = "Anything you got first go will come back once more, further apart, then drop off the list. " +
    "Anything that needed Show me or a second go will come back in a couple of days.";
  $("tally").innerHTML = (g1 ? tallyBox(g1, "first go") : "") + (g2 ? tallyBox(g2, "second go") : "") +
    (sh ? tallyBox(sh, "learnt from Show me") : "") + (sk ? tallyBox(sk, "skipped for now") : "");
  $("topicBars").innerHTML = "";
  $("reviewList").innerHTML = "";
  document.querySelector("#resultCard details.review").classList.add("hidden");
  $("againBtn").classList.add("hidden");
  $("freshBtn").classList.add("hidden");
  if(n) confetti($("scoreLine"), 20);
}

function tallyBox(n, label){
  return '<div class="tbox"><b>' + n + '</b><span>' + label + '</span></div>';
}

function reportText(){
  var sm = summary();
  var lines = [];
  lines.push(cfg.subject + ": " + (cfg.review ? "Second look, " : "") + cfg.title);
  lines.push("First go: " + sm.got1 + ", second go: " + sm.got2 + ", learnt from Show me: " + sm.shown + ", skipped: " + sm.skipped + " (of " + sm.marked + " marked questions)");
  lines.push("Sparks: " + sm.sparks + ", best streak: " + sm.best + ", chunks done: " + sm.chunksDone + " of " + sm.chunks);
  if(a2()){
    lines.push("Level: " + lvName(A2LV) + (A2TH && cfg.themes ? ", theme: " + cfg.themes[A2TH].name : ""));
    if(sm.flagged && sm.flagged.length) lines.push("Sure, but slipped (worth a chat): " + sm.flagged.length);
  }
  lines.push("");
  var n = 0, lastTopic = "";
  steps.forEach(function(s, i){
    if(s.type === "learn") return;
    n++;
    if(s.topic !== lastTopic){ lines.push("== " + s.topic + " =="); lastTopic = s.topic; }
    var a = state.answers[i];
    var st = a ? a.status : "not tried";
    var lab = { right1: "first go", right2: "second go", shown: "Show me", done: "done", skipped: "skipped", trying: "started" }[st] || "not tried";
    lines.push("Q" + n + (s.stretch ? " (stretch)" : "") + ": " + lab + (a && a.flag ? " (was certain)" : "") + "  |  " + stripTags(s.q || s.title || "").slice(0, 90));
    if(a && a.why) lines.push("   how I got it: " + String(a.why).replace(/\s+/g, " "));
    if(s.type === "write" && a && a.value && a.value.text){
      lines.push("");
      lines.push(a.value.text);
      lines.push("");
    }
    if(s.type === "num" && a && a.value && a.value.w){
      lines.push("   working: " + a.value.w.replace(/\s+/g, " "));
    }
    if(s.type === "text" && a && a.value){
      lines.push("   answer: " + String(a.value).replace(/\s+/g, " "));
    }
    if(s.type === "widget" && s.report){
      var r = s.report(state.widgets[i] || {});
      if(r) lines.push("   " + r);
    }
  });
  return lines.join("\n");
}

/* ---------- second look start card ---------- */
function buildReviewStart(){
  var sc = $("startCard");
  var n = steps.length;
  sc.innerHTML = '<span class="kicker">' + cfg.subject + ' &middot; second look</span>' +
    '<h3>A second look</h3>' +
    (n ? '<p class="lead">' + n + ' question' + (n === 1 ? "" : "s") + ' from <b>' + cfg.title + '</b> that needed Show me or a second go last time. ' +
      'Same as before: two goes, and Show me whenever you want it.</p>' +
      '<p class="tiny">Each one has a reminder of the idea tucked underneath, if you would like it.</p>' +
      '<div class="qnav"><button class="btn" id="beginBtn">Start</button><a class="btn btn-quiet" href="' + HQ.base + '">Not now</a></div>'
    : '<p class="lead">Nothing from this activity is waiting for a second look right now.</p>' +
      '<div class="qnav"><a class="btn" href="' + HQ.base + cfg.id + '.html">Open the activity</a><a class="btn btn-quiet" href="' + HQ.base + '">Back to HQ</a></div>');
  if(n) $("beginBtn").onclick = function(){ go(0); };
}

/* ---------- the play layer (4 Nov 2026) ----------
   /egw/play.js draws each HQ's world, boss rounds, Bonnie and the
   game unlock bar (Jay's picks from the HQ activities audit). It is
   only decoration: if it does not arrive within 2.5 seconds the
   activity starts as before. */
function P(){ return window.HQPlay || null; }
/* the fun layer (15 Nov 2026): /egw/fun.js adds play modes (tap, fling,
   arcade), funny fails, the trail map, a silly answer, drawing on the
   picture and Find it. Also only decoration, apart from its two step
   types (draw, find), which need it. */
function F(){ return window.HQFun || null; }
function funApi(){
  return {
    check: function(){ var b = $("checkBtn"); if(b && !b.classList.contains("hidden")) check(false); },
    resolved: function(){ return resolved(state.pos); },
    easy: EASY, id: cfg && cfg.id, subject: cfg && cfg.subject || "",
    review: !!(cfg && cfg.review), escape: !!(cfg && cfg.escape)
  };
}
function unitWord(){ var p = P(); return p && p.unit ? p.unit() : "Chunk"; }
function unitsWord(){ var u = unitWord().toLowerCase(); return u === "chunk" ? "chunks" : u + "s"; }
/* the showdown (1 Dec 2026): the last chunk of an activity with three or more chunks is a face-off against a
   rival from the HQ's world. Each marked question is a move: right knocks the rival back, a slip or Show me just
   gets a laugh from them. Nobody loses: the rival always goes down in the end. play.js draws it. */
function fight(k){
  if(!P() || !cfg || cfg.review || cfg.escape || chunks.length < 3 || k !== chunks.length - 1) return null;
  var c = chunks[k], total = 0, hits = 0, tried = 0;
  for(var j = c.from; j <= c.to; j++){
    var t = steps[j]; if(!scored(t) || t.type === "widget" || t.type === "unlock" || t.stretch) continue;
    total++; var a = state.answers[j]; if(!a) continue;
    if(a.status === "right1" || a.status === "right2"){ hits++; tried++; } else if(a.status === "shown" || a.status === "skipped") tried++;
  }
  return total >= 2 ? { total: total, hits: hits, tried: tried } : null;
}
/* the boss round: the last marked question of a chunk with at least two */
function isBoss(i){
  if(!P() || !cfg || cfg.review || cfg.escape || !steps[i]) return false;
  var s = steps[i], c = chunks[chunkOf[i]];
  if(!c || !scored(s) || s.type === "widget" || s.type === "unlock" || s.stretch) return false;
  var last = -1, n = 0;
  for(var j = c.from; j <= c.to; j++){ var t = steps[j]; if(scored(t) && t.type !== "widget" && t.type !== "unlock" && !t.stretch){ last = j; n++; } }
  return n >= 2 && last === i;
}

/* ---------- start ---------- */
function run(c){
  if(!window.HQPlay && !run.asked){
    run.asked = true;
    var sc = document.createElement("script"), started = false, left = 2;
    var start = function(){ if(started) return; started = true; run(c); };
    var one = function(){ if(--left <= 0) start(); };
    sc.src = "/egw/play.js?v=4";
    sc.onload = sc.onerror = one;
    var fs = document.createElement("script");
    fs.src = "/egw/fun.js?v=2";
    fs.onload = fs.onerror = one;
    setTimeout(start, 2500);
    document.head.appendChild(sc);
    document.head.appendChild(fs);
    return;
  }
  var reviewMode = (location.hash || "") === "#review";
  if(EASY && c.ez){ var ce = c.ez; c = mergeEz(c, ce); delete c.ez; }
  if(EASY && !c.a2 && c.steps){ var cs = {}; Object.keys(c).forEach(function(k){ cs[k] = c[k]; }); cs.steps = c.steps.map(ezStep); c = cs; }
  if(EASY && !document.getElementById("ezcss")){
    document.documentElement.classList.add("ez");
    var ezc = document.createElement("style"); ezc.id = "ezcss";
    ezc.textContent =
      "html.ez #startCard>h3,html.ez #startCard>.lead:not(.escapeintro),html.ez #startCard .howlist,html.ez #startCard .chiplabel,html.ez #startStats,html.ez #a2LvLine," +
      "html.ez .chunksend,html.ez #chunkCard>p.tiny,html.ez #makeQ,html.ez .a2was{display:none !important}" +
      "html.ez .readme{font-size:1rem;padding:9px 14px;gap:8px;display:inline-flex;margin:0 0 12px 0;vertical-align:top}html.ez .readme svg{width:22px;height:22px}" +
      "html.ez .chunkmap small{display:none}html.ez .fb .readme{margin:8px 0 0}" +
      "html.ez .readauto{display:inline-flex;align-items:center;gap:7px;margin:0 0 12px 8px;padding:8px 12px;border-radius:999px;border:2px solid currentColor;background:transparent;color:inherit;font:inherit;font-weight:700;font-size:.92rem;cursor:pointer;opacity:.85;vertical-align:top}" +
      "html.ez .readauto i{width:30px;height:16px;border-radius:99px;background:rgba(127,127,127,.35);position:relative;flex:none}" +
      "html.ez .readauto i:after{content:'';position:absolute;top:2px;left:2px;width:12px;height:12px;border-radius:50%;background:#fff;transition:left .15s}" +
      "html.ez .readauto[aria-pressed=true]{opacity:1}html.ez .readauto[aria-pressed=true] i{background:#39d98a}html.ez .readauto[aria-pressed=true] i:after{left:16px}" +
      "html.ez .learnbody,html.ez .prompt,html.ez .why{line-height:1.7;word-spacing:.08em}html.ez .learnbody p,html.ez .prompt p{max-width:58ch}";
    document.head.appendChild(ezc);
  }
  if(c.a2){
    /* level and theme come from the activity's own save, even in a second look */
    cfg = c;
    var mainSave = null;
    try{ mainSave = JSON.parse(localStorage.getItem(PREFIX + c.id + ".v1") || "null"); }catch(e){}
    state = mainSave && mainSave.answers ? mainSave : fresh();
    a2Pick();
    A2RAW = c.steps;
    document.documentElement.classList.add("a2");
  }
  if(reviewMode){
    var d = loadReview(), today = addDays(0), list = [];
    Object.keys(d.items).forEach(function(k){
      var it = d.items[k];
      if(it.id === c.id && it.due <= today && reviewable(c.steps[it.i])) list.push(it);
    });
    list.sort(function(a, b){ return a.i - b.i; });
    cfg = {}; Object.keys(c).forEach(function(k){ cfg[k] = c[k]; });
    cfg.review = true;
    var lvSave = A2LV, thSave = A2TH;
    var srcSteps = attachPassages(c.a2 ? c.steps.map(resolveStep) : c.steps);
    steps = list.map(function(it){
      var copy = {}, src = srcSteps[it.i];
      Object.keys(src).forEach(function(k){ copy[k] = src[k]; });
      copy._orig = it.i;
      copy._remind = findLearn(srcSteps, it.i);
      return copy;
    });
    key = PREFIX + c.id + ".review.v1";
    state = fresh();
    if(c.a2){ A2RAW = steps.map(function(s){ return s; }); state.level = lvSave; state.theme = thSave; }
  }else{
    cfg = c; steps = attachPassages(c.steps); key = PREFIX + c.id + ".v1";
    state = load() || fresh();
    if(c.a2){ a2Pick(); a2Resolve(); }
  }
  if(!state.widgets) state.widgets = {};
  try{ localStorage.setItem("base5.who.v1", HQ.who); }catch(e){}
  document.title = c.title + " - " + HQ.who + " " + HQNAME;
  makeChunks();
  build();
  if(c.a2){ a2Wire(); a2DrawBars(); }
  loadProgress();
  if(cfg.review) buildReviewStart();
  showStart();
  save();
  /* chunks finished today whose picture never reached Drive (sheet down, or no Drive permission yet) try again, quietly */
  if(a2() && !cfg.review) setTimeout(function(){
    try{ chunks.forEach(function(c, k){ if(chunkState(c) === "done") sendChunkCard(k); }); }catch(e){}
  }, 6000);
  window.addEventListener("hashchange", function(){
    if(((location.hash || "") === "#review") !== !!cfg.review) location.reload();
  });
  if(cfg.review) return;
  /* /egw/page.html#chunk-3 opens straight onto chunk 3 */
  var m = (location.hash || "").match(/^#chunk-(\d+)$/);
  var allDoneNow = chunks.length && chunks.every(function(c){ return chunkState(c) === "done"; });
  if(m && PATH && allDoneNow && !state.finished) finish();
  else if(m && chunks[+m[1] - 1]) go(chunks[+m[1] - 1].from);
  /* opened from the Start button (?path=1): no menu, straight into the first chunk not done.
     30 Nov 2026: if every chunk is already done (the student left before the last Next), it goes to the finish card,
     so it counts as finished and they can make their card, instead of starting chunk 1 all over again. */
  else if(PATH){
    var first = -1;
    for(var ck = 0; ck < chunks.length; ck++){ if(chunkState(chunks[ck]) !== "done"){ first = ck; break; } }
    if(first < 0 && chunks.length && !state.finished && !cfg.review) finish();
    else go(chunks[first] ? chunks[first].from : 0);
  }
  window.addEventListener("hashchange", function(){
    var h = (location.hash || "").match(/^#chunk-(\d+)$/);
    if(h && chunks[+h[1] - 1]) go(chunks[+h[1] - 1].from);
  });
}

return { run: run, parseNum: parseNum, norm: norm,
  /* for the checks in tests only */
  _psgOf: function(i){ return steps[i] ? steps[i]._psg : undefined; },
  _level: function(){ return A2LV; }, _setLevel: function(l){ a2Set(l); }, _go: function(i){ go(i); },
  _step: function(i){ return steps[i]; } };
})();
