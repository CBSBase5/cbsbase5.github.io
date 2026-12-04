/* ==========================================================
   Type Rex - race feel helpers (no DOM, also runs in Node)
   TypeRexFeel.place(mine, ops)        1 + how many are strictly ahead
   TypeRexFeel.ahead(mine, ops)        indexes of the ones ahead
   TypeRexFeel.passed(before, mine, ops)  ops that were ahead and are not now
   TypeRexFeel.passWord(op)            the pop up for an overtake
   TypeRexFeel.overtook(before, mine, ops) ops that were not ahead and are now
   TypeRexFeel.overtakeWord(op)        "Bambi passed you!"
   TypeRexFeel.lastCall(ops, t, secs)  { left, over }: once a rival finishes the
                                       rest get secs to get home, then it is over
   TypeRexFeel.photoFinish(shown, ops, gap) a rival crossed within gap secs of him
   TypeRexFeel.camera(mine, chars, W)  follow camera x (he stays at ANCHOR of the screen)
   TypeRexFeel.offscreen(ops, mine, cam, W, chars) rivals out of shot: { op, side, gap (metres) }
   TypeRexFeel.liveWpm(times, now, ms) wpm from clean keys in the last ms
   TypeRexFeel.draft(mine, ops, gap)   the rival he is slipstreaming, or null
   TypeRexFeel.enginePitch(wpm, heat)  hum frequency in Hz, capped
   TypeRexFeel.stepRival(op, lpProg, dt, t, rng)  rival pacing and boss tricks (see below)
   ops: [{ kind, prog }] with prog 0..1. ASCII only.
   ========================================================== */
(function(root){
"use strict";
function ahead(mine, ops){ var out = []; (ops || []).forEach(function(o, i){ if((o.prog || 0) > mine) out.push(i); }); return out; }
function place(mine, ops){ return 1 + ahead(mine, ops).length; }
function passed(before, mine, ops){
  return (before || []).filter(function(i){ return ops[i] && (ops[i].prog || 0) <= mine; }).map(function(i){ return ops[i]; });
}
var NAMES = { jay: "Jay", bonnie: "Bonnie", bambi: "Bambi", pidge: "Pidge", gob: "Gob", clank: "Clank" };
function passWord(o){ return o && NAMES[o.kind] ? "Passed " + NAMES[o.kind] + "!" : "Overtake!"; }
function overtook(before, mine, ops){
  var was = {}; (before || []).forEach(function(i){ was[i] = 1; });
  return (ops || []).filter(function(o, i){ return !was[i] && (o.prog || 0) > mine; });
}
function overtakeWord(o){ return (o && NAMES[o.kind] ? NAMES[o.kind] : "Someone") + " passed you!"; }
/* the follow camera: the track is PX_PER_CHAR long per letter and he stays at ANCHOR of the screen */
var PX_PER_CHAR = 34, ANCHOR = 0.36;
function camera(mine, chars, W){ return mine * chars * PX_PER_CHAR - ANCHOR * W; }
function offscreen(ops, mine, cam, W, chars){
  var out = [];
  (ops || []).forEach(function(o){
    var sx = o.prog * chars * PX_PER_CHAR - cam, gap = Math.round(Math.abs(o.prog - mine) * chars);
    if(sx > W - 40) out.push({ op: o, side: "ahead", gap: gap });
    else if(sx < 40) out.push({ op: o, side: "behind", gap: gap });
  });
  return out;
}
/* live speed: clean keys in the last few seconds, as wpm */
function liveWpm(times, now, ms){
  ms = ms || 3000; var n = 0;
  for(var i = (times || []).length - 1; i >= 0 && now - times[i] <= ms; i--) if(times[i] <= now) n++;
  return Math.round(n / (ms / 1000) * 12);
}
/* slipstream: the rival just ahead of him, within gap */
function draft(mine, ops, gap){
  var best = null;
  (ops || []).forEach(function(o){ var d = o.prog - mine; if(d > 0 && d <= gap && (!best || d < best.prog - mine)) best = o; });
  return best;
}
function photoFinish(shown, ops, gap){
  return (ops || []).some(function(o){ return o.doneAt != null && Math.abs(o.doneAt - shown) <= gap; });
}
function lastCall(ops, t, secs){
  var first = null, all = (ops || []).length > 0;
  (ops || []).forEach(function(o){ if(o.doneAt != null){ if(first === null || o.doneAt < first) first = o.doneAt; } else all = false; });
  if(first === null) return { left: null, over: false };
  var left = Math.max(0, Math.round((first + secs - t) * 1000) / 1000);
  return { left: left, over: all || left <= 0 };
}

/* Rival pacing: a rival's own speed (op.cps, chars a second) comes from his
   past average, never from how fast he is typing now, so typing faster than
   usual really does win. Until the last 10% a rubber band keeps the pack
   close (behind speeds up hard; ahead eases off only a little, so sitting still
   or typing slowly really does lose; op.bias is where a rival likes to sit);
   after that it is pure typing. Bosses add their tricks.
   stepRival(op, lpProg, dt, t, rng) moves op.prog on and returns a pop word
   when a trick starts ("Eyebrow boost!", "Zoomies!", "Squirrel!"), else null. */
var K = 5, FINAL = 0.9;
function stepRival(op, lpProg, dt, t, rng){
  rng = rng || Math.random;
  if(op.hold || op.prog >= 1) return null;
  var ev = null, mul = 1;
  if(op.boss === "jay"){
    if(op.nextAt == null) op.nextAt = t + 4 + rng() * 4;
    if(t >= op.nextAt){ op.burstUntil = t + 1.5; op.nextAt = t + 7 + rng() * 3; ev = "Eyebrow boost!"; }
    if(op.burstUntil > t) mul = 1.45;
  }else if(op.boss === "bonnie"){
    if(op.nextAt == null) op.nextAt = t + 3 + rng() * 3;
    if(op.squirrelAt == null) op.squirrelAt = t + 8 + rng() * 5;
    if(t >= op.nextAt){ op.burstUntil = t + 1; op.nextAt = t + 5 + rng() * 3; ev = "Zoomies!"; }
    if(t >= op.squirrelAt){ op.stallUntil = t + 1.2; op.squirrelAt = t + 9 + rng() * 5; ev = "Squirrel!"; }
    if(op.burstUntil > t) mul = 1.8;
    if(op.stallUntil > t) mul = 0;
  }
  var rubber = 0;
  if(lpProg < FINAL){
    var wob = op.wobble ? Math.sin(t * 0.7 + (op.phase || 0)) * op.wobble : 0;
    rubber = Math.max(-0.12, Math.min(0.5, K * ((lpProg + (op.bias || 0) + wob) - op.prog)));
  }
  op.prog = Math.min(1, op.prog + (op.cps / op.len) * (1 + rubber) * mul * dt);
  if(op.prog >= 1 && op.doneAt == null) op.doneAt = t;
  return ev;
}
function enginePitch(wpm, heat){ return Math.min(260, 55 + Math.max(0, wpm || 0) * 1.6 + (heat || 0) * 12); }
var TypeRexFeel = { place: place, ahead: ahead, passed: passed, passWord: passWord, overtook: overtook, overtakeWord: overtakeWord, lastCall: lastCall, photoFinish: photoFinish, camera: camera, offscreen: offscreen, liveWpm: liveWpm, draft: draft, PX_PER_CHAR: PX_PER_CHAR, ANCHOR: ANCHOR, enginePitch: enginePitch, stepRival: stepRival, NAMES: NAMES, FINAL: FINAL };
if(typeof module !== "undefined" && module.exports) module.exports = TypeRexFeel;
else root.TypeRexFeel = TypeRexFeel;
})(this);
