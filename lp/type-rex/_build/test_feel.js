/* Type Rex race feel helpers. Run: node lp/type-rex/_build/test_feel.js */
var assert = require("assert");
var F = require("../feel.js");
var tests = [], n = 0;
function test(name, fn){ tests.push([name, fn]); }
var ops = function(p){ return [{ kind: "ghost", prog: p[0] }, { kind: "ghost", prog: p[1] }, { kind: "ghost", prog: p[2] }, { kind: "jay", prog: p[3] }, { kind: "bonnie", prog: p[4] }]; };

test("live place counts who is ahead", function(){
  assert.strictEqual(F.place(0.5, ops([0.1, 0.2, 0.3, 0.4, 0.45])), 1);
  assert.strictEqual(F.place(0.5, ops([0.6, 0.2, 0.7, 0.4, 0.45])), 3);
  assert.strictEqual(F.place(0, ops([0, 0, 0, 0, 0])), 1, "a tie at the start is first");
  assert.strictEqual(F.place(0.2, ops([0.9, 0.9, 0.9, 0.9, 0.9])), 6);
});

test("ahead lists the kinds in front", function(){
  assert.deepStrictEqual(F.ahead(0.5, ops([0.6, 0.2, 0.2, 0.7, 0.1])), [0, 3]);
});

test("passed names who was just overtaken", function(){
  var before = F.ahead(0.3, ops([0.1, 0.1, 0.1, 0.35, 0.4]));
  var now = ops([0.1, 0.1, 0.1, 0.36, 0.4]);
  assert.deepStrictEqual(F.passed(before, 0.37, now).map(function(o){ return o.kind; }), ["jay"]);
  assert.deepStrictEqual(F.passed(before, 0.2, now), [], "nobody passed");
});

test("pop words for an overtake", function(){
  assert.strictEqual(F.passWord({ kind: "jay" }), "Passed Jay!");
  assert.strictEqual(F.passWord({ kind: "bonnie" }), "Passed Bonnie!");
  assert.strictEqual(F.passWord({ kind: "ghost" }), "Overtake!");
});

test("engine pitch rises with speed and heat, and stays sensible", function(){
  assert.ok(F.enginePitch(0, 0) >= 50);
  assert.ok(F.enginePitch(60, 0) > F.enginePitch(20, 0));
  assert.ok(F.enginePitch(40, 4) > F.enginePitch(40, 0));
  assert.ok(F.enginePitch(9999, 4) <= 260, "capped");
});

function seeded(seed){ return function(){ seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }; }
function rival(o){ var r = { kind: "bambi", cps: 5, len: 300, prog: 0, bias: 0 }; for(var k in (o || {})) r[k] = o[k]; return r; }
function speedOf(op, lp, t){ var before = op.prog; F.stepRival(op, lp, 0.1, t || 0, seeded(1)); return (op.prog - before) * op.len / 0.1; }
function race(lpCps, op, rng){
  var t = 0, lp = 0, len = op.len, dt = 0.05, lpDone = null;
  while(t < 600){
    t += dt; lp = Math.min(1, lp + lpCps * dt / len);
    if(lp >= 1 && lpDone === null) lpDone = t;
    F.stepRival(op, lp, dt, t, rng);
    if(lpDone !== null && op.doneAt != null) break;
    if(lpDone !== null && t > lpDone + 60) break;
  }
  return { lp: lpDone, op: op.doneAt };
}

test("rivals stay close through the middle", function(){
  var op = rival(), t = 0, lp = 0, gap = 0;
  while(lp < 0.8){ t += 0.05; lp += 5 * 0.05 / 300; F.stepRival(op, lp, 0.05, t, seeded(2)); gap = Math.max(gap, Math.abs(op.prog - lp)); }
  assert.ok(gap < 0.06, "gap " + gap);
});

test("a rival behind catches up, one far ahead eases off", function(){
  assert.ok(speedOf(rival({ prog: 0.1 }), 0.4) > 5.5);
  assert.ok(speedOf(rival({ prog: 0.6 }), 0.3) < 4.5);
});

test("no catch up in the last 10%: it is pure typing", function(){
  var v = speedOf(rival({ prog: 0.5 }), 0.95);
  assert.ok(Math.abs(v - 5) < 0.01, "speed " + v);
});

test("beat your own average to win", function(){
  var avg = 5;
  var a = race(avg, rival({ cps: avg * 1.05 }), seeded(3));
  assert.ok(a.op < a.lp, "a rival 5% over his average wins if he types at his average");
  var b = race(avg * 1.15, rival({ cps: avg * 1.05 }), seeded(3));
  assert.ok(b.lp < b.op, "typing 15% over his average wins");
});

test("Jay boss surges with Eyebrow boost", function(){
  var op = rival({ kind: "jay", boss: "jay" }), ev = [], rng = seeded(4), t = 0, maxv = 0;
  for(; t < 30; t += 0.1){ var before = op.prog, e = F.stepRival(op, op.prog, 0.1, t, rng); if(e) ev.push(e); maxv = Math.max(maxv, (op.prog - before) * op.len / 0.1); if(op.prog > 0.85) op.prog = 0.2; }
  assert.ok(ev.indexOf("Eyebrow boost!") >= 0, "events " + ev);
  assert.ok(maxv > 5 * 1.3, "max speed " + maxv);
});

test("Bonnie boss has zoomies and stops for squirrels", function(){
  var op = rival({ kind: "bonnie", boss: "bonnie" }), ev = [], rng = seeded(5), t = 0, stopped = false;
  for(; t < 40; t += 0.1){ var before = op.prog, e = F.stepRival(op, op.prog, 0.1, t, rng); if(e) ev.push(e); if(op.stallUntil > t && op.prog === before) stopped = true; if(op.prog > 0.85) op.prog = 0.2; }
  assert.ok(ev.indexOf("Zoomies!") >= 0, "events " + ev);
  assert.ok(ev.indexOf("Squirrel!") >= 0, "events " + ev);
  assert.ok(stopped, "stands still during a squirrel");
});

test("sitting still loses: a rival ahead of him barely eases off", function(){
  assert.ok(speedOf(rival({ prog: 0.3 }), 0) >= 5 * 0.88, "rival should keep racing when he does nothing");
  var op = rival(), t = 0;
  while(op.prog < 1 && t < 200){ t += 0.05; F.stepRival(op, 0, 0.05, t, seeded(7)); }
  assert.ok(op.doneAt != null && op.doneAt < 300 / 5 / 0.88 + 1, "rival finishes while he sits still, at " + op.doneAt);
});

test("who just overtook him, and what it says", function(){
  var before = F.ahead(0.5, ops([0.1, 0.4, 0.6, 0.45]));
  var now = ops([0.1, 0.52, 0.6, 0.45]);
  var by = F.overtook(before, 0.5, now);
  assert.deepStrictEqual(by.map(function(o){ return o.prog; }), [0.52]);
  assert.strictEqual(F.overtakeWord({ kind: "pidge" }), "Pidge passed you!");
});

test("last call: ten seconds after the winner, then the race is over", function(){
  var o = [{ kind: "bambi", prog: 0.5 }, { kind: "pidge", prog: 0.7 }];
  assert.deepStrictEqual(F.lastCall(o, 20, 10), { left: null, over: false });
  o[1].prog = 1; o[1].doneAt = 20;
  assert.deepStrictEqual(F.lastCall(o, 24, 10), { left: 6, over: false });
  assert.deepStrictEqual(F.lastCall(o, 30.5, 10), { left: 0, over: true });
  o[0].prog = 1; o[0].doneAt = 22;
  assert.strictEqual(F.lastCall(o, 23, 10).over, true, "over when everyone else is home");
});

test("photo finish when a rival crosses within half a second of him", function(){
  assert.strictEqual(F.photoFinish(30, [{ doneAt: 30.4 }, { doneAt: null }], 0.5), true);
  assert.strictEqual(F.photoFinish(30, [{ doneAt: 29.7 }], 0.5), true);
  assert.strictEqual(F.photoFinish(30, [{ doneAt: 28 }, { doneAt: null, prog: 0.99 }], 0.5), false);
});

test("live speed comes from the last three seconds of clean keys", function(){
  var times = []; for(var i = 0; i < 15; i++) times.push(10000 + i * 200);
  assert.strictEqual(F.liveWpm(times, 13000, 3000), 60, "15 keys in 3 s is 60 wpm");
  assert.strictEqual(F.liveWpm(times, 20000, 3000), 0, "nothing lately is 0");
  assert.strictEqual(F.liveWpm([], 5000, 3000), 0);
});

test("the camera keeps him at the same spot and the world moves", function(){
  assert.strictEqual(F.PX_PER_CHAR, 34);
  var a = F.camera(0.2, 200, 1180), b = F.camera(0.5, 200, 1180);
  assert.ok(Math.abs((0.2 * 200 * 34 - a) - (0.5 * 200 * 34 - b)) < 1e-6, "his screen x does not change");
  assert.ok(b > a, "the camera moves with him");
});

test("rivals out of shot get a marker with the gap in metres", function(){
  var o = [{ kind: "bambi", prog: 0.9 }, { kind: "pidge", prog: 0.5 }, { kind: "gob", prog: 0.05 }];
  var cam = F.camera(0.5, 200, 1180), m = F.offscreen(o, 0.5, cam, 1180, 200);
  assert.deepStrictEqual(m.map(function(x){ return [x.op.kind, x.side, x.gap]; }), [["bambi", "ahead", 80], ["gob", "behind", 90]]);
});

test("slipstream: right behind a rival, not when level or far back", function(){
  var o = [{ kind: "bambi", prog: 0.52 }, { kind: "pidge", prog: 0.6 }];
  assert.strictEqual(F.draft(0.5, o, 0.03).kind, "bambi");
  assert.strictEqual(F.draft(0.53, o, 0.03), null, "already past");
  assert.strictEqual(F.draft(0.4, o, 0.03), null, "too far back");
});

test("hold keeps a rival still (for testing)", function(){
  var op = rival({ prog: 0.3, hold: true });
  F.stepRival(op, 0.5, 1, 1, seeded(6));
  assert.strictEqual(op.prog, 0.3);
});

test("rival names in the overtake pop", function(){
  assert.strictEqual(F.passWord({ kind: "bambi" }), "Passed Bambi!");
  assert.strictEqual(F.passWord({ kind: "pidge" }), "Passed Pidge!");
  assert.strictEqual(F.passWord({ kind: "gob" }), "Passed Gob!");
  assert.strictEqual(F.passWord({ kind: "clank" }), "Passed Clank!");
});

tests.forEach(function(t){
  try{ t[1](); n++; }catch(e){ console.error("FAIL " + t[0] + ": " + e.message); process.exitCode = 1; }
});
console.log(process.exitCode ? "feel: " + n + " of " + tests.length + " passed" : "feel: all " + n + " passed");
