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

tests.forEach(function(t){
  try{ t[1](); n++; }catch(e){ console.error("FAIL " + t[0] + ": " + e.message); process.exitCode = 1; }
});
console.log(process.exitCode ? "feel: " + n + " of " + tests.length + " passed" : "feel: all " + n + " passed");
