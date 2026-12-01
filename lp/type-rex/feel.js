/* ==========================================================
   Type Rex - race feel helpers (no DOM, also runs in Node)
   TypeRexFeel.place(mine, ops)        1 + how many are strictly ahead
   TypeRexFeel.ahead(mine, ops)        indexes of the ones ahead
   TypeRexFeel.passed(before, mine, ops)  ops that were ahead and are not now
   TypeRexFeel.passWord(op)            the pop up for an overtake
   TypeRexFeel.enginePitch(wpm, heat)  hum frequency in Hz, capped
   ops: [{ kind, prog }] with prog 0..1. ASCII only.
   ========================================================== */
(function(root){
"use strict";
function ahead(mine, ops){ var out = []; (ops || []).forEach(function(o, i){ if((o.prog || 0) > mine) out.push(i); }); return out; }
function place(mine, ops){ return 1 + ahead(mine, ops).length; }
function passed(before, mine, ops){
  return (before || []).filter(function(i){ return ops[i] && (ops[i].prog || 0) <= mine; }).map(function(i){ return ops[i]; });
}
function passWord(o){ return o && o.kind === "jay" ? "Passed Jay!" : o && o.kind === "bonnie" ? "Passed Bonnie!" : "Overtake!"; }
function enginePitch(wpm, heat){ return Math.min(260, 55 + Math.max(0, wpm || 0) * 1.6 + (heat || 0) * 12); }
var TypeRexFeel = { place: place, ahead: ahead, passed: passed, passWord: passWord, enginePitch: enginePitch };
if(typeof module !== "undefined" && module.exports) module.exports = TypeRexFeel;
else root.TypeRexFeel = TypeRexFeel;
})(this);
