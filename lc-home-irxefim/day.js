/* ==========================================================
   LC at home - the day log
   Turns the activity engine's own saves into today's learning
   time (per subject), the bags of bricks earned for the space
   port, the next thing the Start button opens, and the one
   email a day that goes to Jay as evidence.

   Learning time is the engine's own active time (secs in each
   activity's summary: on screen and tapped in the last two
   minutes). Each save only adds what has changed since the last
   one we saw, so two tabs or a reload never count time twice.

   Storage (this device only, no sign in):
     b5.lchome.day.<YYYY-MM-DD>.v1   one day's log
     b5.lchome.seen.v1               last secs and chunks seen per activity
   No DOM in this file. ASCII only.
   ========================================================== */
(function(root){
"use strict";

var PRE = "b5.lchome.";
var DAY_GOAL = 10800, SUBJ_GOAL = 3600, BAG_SECS = 1800, MAX_BAGS = 6;
var SUBJS = ["maths", "english", "pillar"];
var SUBJ_NAME = { maths: "Maths", english: "English", pillar: "Explore" };
var SCHOOL = ["2026-12-11", "2026-12-14", "2026-12-15", "2026-12-16", "2026-12-17", "2026-12-18"];
var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

var store = null;
try{ store = root.localStorage || null; }catch(e){ store = null; }
var memo = {};
function get(k){ try{ if(store) return store.getItem(k); }catch(e){} return k in memo ? memo[k] : null; }
function set(k, v){ try{ if(store){ store.setItem(k, v); return; } }catch(e){} memo[k] = v; }
function readJ(k){ try{ return JSON.parse(get(k) || "null"); }catch(e){ return null; } }
function writeJ(k, v){ set(k, JSON.stringify(v)); }

function two(n){ return (n < 10 ? "0" : "") + n; }
function dayKey(d){ d = d || new Date(); return d.getFullYear() + "-" + two(d.getMonth() + 1) + "-" + two(d.getDate()); }
function keyDate(k){ var p = String(k).split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
function isSchoolDay(k){ return SCHOOL.indexOf(k) >= 0; }
function lastSchoolDay(){ return SCHOOL[SCHOOL.length - 1]; }
function nextSchoolDay(k){ for(var i = 0; i < SCHOOL.length; i++) if(SCHOOL[i] > k) return SCHOOL[i]; return null; }

function blank(k){ return { key: k, secs: { maths: 0, english: 0, pillar: 0 }, acts: {}, order: [], bagsUsed: 0, built: [] }; }
function load(k){
  var d = readJ(PRE + "day." + k + ".v1");
  if(!d || d.key !== k) return blank(k);
  var b = blank(k);
  Object.keys(b).forEach(function(x){ if(d[x] == null) d[x] = b[x]; });
  SUBJS.forEach(function(s){ d.secs[s] = +d.secs[s] || 0; });
  return d;
}
function save(d){ writeJ(PRE + "day." + d.key + ".v1", d); return d; }

function record(sum, subj, now){
  if(!sum || !sum.id) return null;
  if(SUBJS.indexOf(subj) < 0) subj = "pillar";
  var d = load(dayKey(now || new Date()));
  var seen = readJ(PRE + "seen.v1") || {};
  var was = seen[sum.id] || { secs: 0, chunksDone: 0 };
  var secs = +sum.secs || 0, cd = +sum.chunksDone || 0;
  var addS = 0, addC = 0;
  if(secs < was.secs){ addS = 0; addC = 0; }          /* a fresh round: start counting again from here */
  else { addS = secs - was.secs; addC = Math.max(0, cd - was.chunksDone); }
  seen[sum.id] = { secs: secs, chunksDone: cd };
  writeJ(PRE + "seen.v1", seen);
  var a = d.acts[sum.id];
  if(!a){ a = d.acts[sum.id] = { subj: subj, title: sum.title || sum.id, secs: 0, chunks: 0, finished: false }; d.order.push(sum.id); }
  a.secs += addS; a.chunks += addC;
  a.title = sum.title || a.title;
  if(sum.finished) a.finished = true;
  if(sum.levelName) a.level = sum.levelName;
  if(sum.quote) a.quote = sum.quote;
  if(sum.made) a.made = sum.made;
  if(sum.helped && sum.helped.length) a.helped = sum.helped.slice(0, 4);
  d.secs[subj] += addS;
  return save(d);
}

function total(d){ return SUBJS.reduce(function(t, s){ return t + (+d.secs[s] || 0); }, 0); }
function bagsEarned(d){ return Math.min(MAX_BAGS, Math.floor(total(d) / BAG_SECS)); }
function bagsFree(d){ return Math.max(0, bagsEarned(d) - (d.bagsUsed || 0)); }
function spendBag(d){
  var fresh = load(d.key);
  if(bagsFree(fresh) < 1) return false;
  fresh.bagsUsed = (fresh.bagsUsed || 0) + 1;
  save(fresh); d.bagsUsed = fresh.bagsUsed;
  return true;
}
function markBuilt(d, name){ var f = load(d.key); f.built.push(String(name)); save(f); d.built = f.built; return f; }

/* the next thing to open: the subject with the least time today among those still under an hour
   (ties: maths, english, pillar); within it a started activity first, then an untouched one, then
   anything (every activity can be played again with new questions) */
function pickNext(d, plan, saves){
  saves = saves || {};
  var open = SUBJS.filter(function(s){ return (plan[s] || []).length && (+d.secs[s] || 0) < SUBJ_GOAL; });
  if(!open.length) open = SUBJS.filter(function(s){ return (plan[s] || []).length; });
  if(!open.length) return null;
  var subj = open.slice().sort(function(a, b){ return (+d.secs[a] || 0) - (+d.secs[b] || 0) || SUBJS.indexOf(a) - SUBJS.indexOf(b); })[0];
  var list = plan[subj];
  function st(it){ return saves[it.id] || {}; }
  var pick = list.filter(function(it){ return st(it).started && !st(it).finished; })[0] ||
             list.filter(function(it){ return !st(it).started && !st(it).finished; })[0] ||
             list[0];
  return { id: pick.id, href: pick.href, title: pick.title, subj: subj };
}

function dur(s){
  var m = Math.floor((+s || 0) / 60), h = Math.floor(m / 60);
  return h ? h + " h " + (m % 60) + " m" : m + " m";
}
function niceDate(k){ var d = keyDate(k); return DAYS[d.getDay()] + " " + d.getDate() + " " + MONTHS[d.getMonth()]; }

function emailText(d){
  var L = [], ids = d.order && d.order.length ? d.order : Object.keys(d.acts);
  L.push("LC home learning: " + niceDate(d.key));
  L.push("");
  L.push("Learning time: " + dur(total(d)) + " (aim: 3 h)");
  SUBJS.forEach(function(s){ L.push(SUBJ_NAME[s] + ": " + dur(d.secs[s])); });
  L.push("");
  L.push("Activities");
  if(!ids.length) L.push("- Nothing started yet today.");
  ids.forEach(function(id){
    var a = d.acts[id]; if(!a) return;
    L.push("- " + a.title + " (" + SUBJ_NAME[a.subj] + "): " + a.chunks + (a.chunks === 1 ? " chunk" : " chunks") + ", " + dur(a.secs) +
      (a.level ? ", level " + a.level : "") + (a.finished ? ", finished" : ""));
  });
  var quotes = ids.filter(function(id){ return d.acts[id] && d.acts[id].quote; });
  if(quotes.length){
    L.push(""); L.push("In LC's own words");
    quotes.forEach(function(id){ L.push("- " + d.acts[id].title + ": \"" + d.acts[id].quote + "\""); });
  }
  var made = ids.filter(function(id){ return d.acts[id] && d.acts[id].made; });
  if(made.length){
    L.push(""); L.push("Things LC made");
    made.forEach(function(id){ L.push("- " + d.acts[id].title + ": " + d.acts[id].made); });
  }
  var helped = ids.filter(function(id){ return d.acts[id] && d.acts[id].helped; });
  if(helped.length){
    L.push(""); L.push("Who helped");
    helped.forEach(function(id){ L.push("- " + d.acts[id].title + ": " + d.acts[id].helped.join(", ")); });
  }
  L.push("");
  L.push("Space port: " + (d.bagsUsed || 0) + " of " + bagsEarned(d) + " bags of bricks opened" + (d.built && d.built.length ? "; built " + d.built.join(", ") : ""));
  L.push("");
  L.push("Sent from LC's home learning page.");
  return { subject: L[0], body: L.join("\n") };
}

var api = {
  DAY_GOAL: DAY_GOAL, SUBJ_GOAL: SUBJ_GOAL, BAG_SECS: BAG_SECS, MAX_BAGS: MAX_BAGS, SUBJS: SUBJS, SUBJ_NAME: SUBJ_NAME,
  dayKey: dayKey, isSchoolDay: isSchoolDay, lastSchoolDay: lastSchoolDay, nextSchoolDay: nextSchoolDay, niceDate: niceDate, dur: dur,
  load: load, save: save, record: record, total: total, bagsEarned: bagsEarned, bagsFree: bagsFree, spendBag: spendBag,
  markBuilt: markBuilt, pickNext: pickNext, emailText: emailText,
  useStore: function(s){ store = s; memo = {}; }
};
root.LCDay = api;
if(typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : this);
