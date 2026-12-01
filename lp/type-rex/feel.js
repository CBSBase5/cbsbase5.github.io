/* ==========================================================
   Type Rex - race feel helpers (no DOM, also runs in Node)
   TypeRexFeel.place(mine, ops)        1 + how many are strictly ahead
   TypeRexFeel.ahead(mine, ops)        indexes of the ones ahead
   TypeRexFeel.passed(before, mine, ops)  ops that were ahead and are not now
   TypeRexFeel.passWord(op)            the pop up for an overtake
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

/* Rival pacing: a rival's own speed (op.cps, chars a second) comes from his
   past average, never from how fast he is typing now, so typing faster than
   usual really does win. Until the last 10% a rubber band keeps the pack
   close (behind speeds up, far ahead eases off, op.bias is where a rival likes
   to sit); after that it is pure typing. Bosses add their tricks.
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
    rubber = Math.max(-0.4, Math.min(0.5, K * ((lpProg + (op.bias || 0) + wob) - op.prog)));
  }
  op.prog = Math.min(1, op.prog + (op.cps / op.len) * (1 + rubber) * mul * dt);
  if(op.prog >= 1 && op.doneAt == null) op.doneAt = t;
  return ev;
}
function enginePitch(wpm, heat){ return Math.min(260, 55 + Math.max(0, wpm || 0) * 1.6 + (heat || 0) * 12); }
var TypeRexFeel = { place: place, ahead: ahead, passed: passed, passWord: passWord, enginePitch: enginePitch, stepRival: stepRival, NAMES: NAMES, FINAL: FINAL };
if(typeof module !== "undefined" && module.exports) module.exports = TypeRexFeel;
else root.TypeRexFeel = TypeRexFeel;
})(this);
