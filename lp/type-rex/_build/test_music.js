/* Type Rex soundtrack tests (the pattern, not the speakers). Run: node lp/type-rex/_build/test_music.js */
var assert = require("assert");
var M = require("../music.js");
var tests = [], n = 0;
function test(name, fn){ tests.push([name, fn]); }

test("the race starts with drums, bass and a pad", function(){
  assert.deepStrictEqual(M.layers({}), ["kick", "bass", "pad"]);
});

test("close racing adds hats; the final straight adds everything", function(){
  assert.deepStrictEqual(M.layers({ close: true }), ["kick", "bass", "pad", "hats"]);
  var f = M.layers({ final: true });
  ["kick", "bass", "pad", "hats", "snare", "arp"].forEach(function(l){ assert.ok(f.indexOf(l) >= 0, l); });
  assert.ok(M.layers({ boss: true }).indexOf("snare") >= 0, "boss races hit harder");
});

test("the tempo lifts on the final straight", function(){
  assert.strictEqual(M.bpm({}), 112);
  assert.strictEqual(M.bpm({ final: true }), 124);
});

test("four on the floor, bass on the chord root, arp only when it is on", function(){
  var L = M.layers({});
  [0, 4, 8, 12].forEach(function(st){ assert.ok(M.notes(st, 0, L).some(function(x){ return x.inst === "kick"; }), "kick on " + st); });
  assert.ok(!M.notes(2, 0, L).some(function(x){ return x.inst === "kick"; }), "no kick on 2");
  var bass0 = M.notes(0, 0, L).filter(function(x){ return x.inst === "bass"; })[0], bass1 = M.notes(0, 1, L).filter(function(x){ return x.inst === "bass"; })[0];
  assert.ok(bass0 && bass1 && bass0.freq !== bass1.freq, "bass follows the chords");
  for(var s = 0; s < 16; s++) assert.ok(!M.notes(s, 0, L).some(function(x){ return x.inst === "arp"; }), "no arp yet");
  var F = M.layers({ final: true }), arps = 0;
  for(s = 0; s < 16; s++) arps += M.notes(s, 0, F).filter(function(x){ return x.inst === "arp"; }).length;
  assert.ok(arps >= 8, "arp runs on the final straight " + arps);
});

test("every note is playable", function(){
  var F = M.layers({ final: true, boss: true });
  for(var bar = 0; bar < 4; bar++) for(var s = 0; s < 16; s++) M.notes(s, bar, F).forEach(function(x){
    assert.ok(isFinite(x.freq) && x.freq > 20 && x.freq < 5000, x.inst + " " + x.freq);
    assert.ok(x.dur > 0 && x.dur < 2, x.inst + " dur");
  });
});

tests.forEach(function(t){
  try{ t[1](); n++; }catch(e){ console.error("FAIL " + t[0] + ": " + e.message); process.exitCode = 1; }
});
console.log(process.exitCode ? "music: " + n + " of " + tests.length + " passed" : "music: all " + n + " passed");
