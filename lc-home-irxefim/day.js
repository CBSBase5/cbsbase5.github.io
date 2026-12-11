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
/* today's key; a preview link can pretend it is another day (setToday) */
var fakeToday = null;
try{ if(root.LCPREVIEW_DATE && /^\d{4}-\d\d-\d\d$/.test(root.LCPREVIEW_DATE)) fakeToday = root.LCPREVIEW_DATE; }catch(e){}
function today(d){ return fakeToday && !d ? fakeToday : dayKey(d || new Date()); }
function setToday(k){ fakeToday = k || null; }
function keyDate(k){ var p = String(k).split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
function isSchoolDay(k){ return SCHOOL.indexOf(k) >= 0; }
function lastSchoolDay(){ return SCHOOL[SCHOOL.length - 1]; }
function nextSchoolDay(k){ for(var i = 0; i < SCHOOL.length; i++) if(SCHOOL[i] > k) return SCHOOL[i]; return null; }

function blank(k){ return { key: k, secs: { maths: 0, english: 0, pillar: 0 }, acts: {}, order: [], bagsUsed: 0, built: [], spare: { maths: 0, english: 0, pillar: 0 } }; }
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
  var d = load(now ? today(now) : today());
  var seen = readJ(PRE + "seen.v1") || {};
  var was = seen[sum.id] || { secs: 0, chunksDone: 0, finished: false };
  var secs = +sum.secs || 0, cd = +sum.chunksDone || 0;
  var addS = 0, addC = 0;
  if(secs < was.secs){ addS = 0; addC = 0; }          /* a fresh round: start counting again from here */
  else { addS = secs - was.secs; addC = Math.max(0, cd - was.chunksDone); }
  var fresh = secs < was.secs, newlyDone = !!sum.finished && (fresh || !was.finished);
  seen[sum.id] = { secs: secs, chunksDone: cd, finished: fresh ? !!sum.finished : (!!was.finished || !!sum.finished) };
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
  /* a spare brick for every activity finished (once each time it is finished) */
  if(newlyDone){ d.spare = d.spare || { maths: 0, english: 0, pillar: 0 }; d.spare[subj] = (d.spare[subj] || 0) + 1; }
  return save(d);
}

/* an off screen booklet task a grown up has ticked: counts as Explore time, once a day */
function recordOffscreen(task, now){
  var d = load(now ? today(now) : today()), id = "off-" + task.id;
  if(d.acts[id]) return d;
  var secs = Math.round((+task.mins || 15) * 60);
  d.acts[id] = { subj: "pillar", title: task.title, secs: secs, chunks: 1, finished: true, offscreen: true };
  d.order.push(id); d.secs.pillar += secs;
  return save(d);
}

/* help LC chose to use inside an activity: remind me, a clue, take one away, show me */
var HELP = ["remind", "clue", "away", "show"];
function noteHelp(kind, now){
  if(HELP.indexOf(kind) < 0) return null;
  var d = load(now ? today(now) : today());
  d.help = d.help || {}; HELP.forEach(function(h){ d.help[h] = +d.help[h] || 0; });
  d.help[kind]++;
  return save(d);
}
/* each question once it is settled: on his own (right first time, no help), right with help, or shown */
function noteResult(status, helped, now){
  var kind = status === "shown" ? "shown" : (status === "right1" && !helped) ? "own" : (status === "right1" || status === "right2") ? "helped" : null;
  if(!kind) return null;
  var d = load(now ? today(now) : today());
  d.qs = d.qs || { own: 0, helped: 0, shown: 0 };
  d.qs[kind] = (+d.qs[kind] || 0) + 1;
  return save(d);
}
/* a mini challenge at the end of a part: counted, and its time shown, so the learning time stays honest */
function noteMini(secs, now){
  secs = Math.round(+secs || 0); if(secs <= 0) return null;
  var d = load(now ? today(now) : today());
  d.mini = d.mini || { n: 0, secs: 0 };
  d.mini.n++; d.mini.secs += secs;
  return save(d);
}
function miniLine(d){
  var m = d.mini; if(!m || !m.n) return "";
  return "Mini challenges: " + m.n + " played (" + Math.max(1, Math.round(m.secs / 60)) + " min, inside the time above)";
}
function qsLine(d){
  var q = d.qs || {};
  if(!(+q.own || +q.helped || +q.shown)) return "";
  return "Questions: " + (+q.own || 0) + " worked out on his own, " + (+q.helped || 0) + " right with help, " + (+q.shown || 0) + " shown the answer";
}
function helpLine(d){
  var h = d.help || {}, W = { remind: ["reminder", "reminders"], clue: ["clue", "clues"], away: ["take one away", "take one away"], show: ["show me", "show me"] };
  var bits = HELP.filter(function(k){ return +h[k] > 0; }).map(function(k){ return h[k] + " " + W[k][h[k] === 1 ? 0 : 1]; });
  return "Help LC chose to use: " + (bits.length ? bits.join(", ") : "none");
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

/* two to choose from: the next subject, as pickNext decides, and its two best activities */
function pickTwo(d, plan, saves){
  var first = pickNext(d, plan, saves); if(!first) return [];
  saves = saves || {};
  var list = plan[first.subj], st = function(it){ return saves[it.id] || {}; };
  var order = list.filter(function(it){ return st(it).started && !st(it).finished; })
    .concat(list.filter(function(it){ return !st(it).started && !st(it).finished; }));
  if(!order.length) order = list.slice();
  var out = [], ids = {};
  order.concat(list).forEach(function(it){ if(out.length < 2 && !ids[it.id]){ ids[it.id] = 1; out.push({ id: it.id, href: it.href, title: it.title, subj: first.subj }); } });
  return out;
}

/* moving up by itself: a chunk that has just been finished with at least four in five right first go
   moves the activity up one level next time it opens. Never moves down. Returns the new level or null. */
function levelUp(prevStates, sum, levels){
  if(!sum || !sum.level || !levels || !sum.chunkStates) return null;
  var i = levels.indexOf(sum.level); if(i < 0 || i >= levels.length - 1) return null;
  prevStates = prevStates || [];
  for(var k = 0; k < sum.chunkStates.length; k++){
    if(sum.chunkStates[k] === "done" && prevStates[k] !== "done"){
      var t = (sum.chunkTally || [])[k] || [0, 0, 0, 0, 0];
      if(t[4] >= 2 && t[0] / t[4] >= 0.8) return levels[i + 1];
    }
  }
  return null;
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
    L.push("- " + a.title + " (" + SUBJ_NAME[a.subj] + "): " + (a.offscreen ? "" : a.chunks + (a.chunks === 1 ? " chunk" : " chunks") + ", ") + dur(a.secs) +
      (a.level ? ", level " + a.level : "") + (a.offscreen ? " (off screen, ticked by a grown up)" : a.finished ? ", finished" : ""));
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
  if(qsLine(d)) L.push(qsLine(d));
  L.push(helpLine(d));
  if(miniLine(d)) L.push(miniLine(d));
  L.push("");
  L.push("Space port: " + (d.bagsUsed || 0) + " of " + bagsEarned(d) + " bags of bricks opened" + (d.built && d.built.length ? "; built " + d.built.join(", ") : ""));
  L.push("");
  L.push("Sent from LC's home learning page.");
  return { subject: L[0], body: L.join("\n") };
}

var api = {
  DAY_GOAL: DAY_GOAL, SUBJ_GOAL: SUBJ_GOAL, BAG_SECS: BAG_SECS, MAX_BAGS: MAX_BAGS, SUBJS: SUBJS, SUBJ_NAME: SUBJ_NAME,
  noteHelp: noteHelp, noteResult: noteResult, noteMini: noteMini, dayKey: dayKey, today: today, setToday: setToday, recordOffscreen: recordOffscreen, pickTwo: pickTwo, levelUp: levelUp, isSchoolDay: isSchoolDay, lastSchoolDay: lastSchoolDay, nextSchoolDay: nextSchoolDay, niceDate: niceDate, dur: dur,
  load: load, save: save, record: record, total: total, bagsEarned: bagsEarned, bagsFree: bagsFree, spendBag: spendBag,
  markBuilt: markBuilt, pickNext: pickNext, emailText: emailText,
  useStore: function(s){ store = s; memo = {}; }
};
root.LCDay = api;
if(typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : this);
