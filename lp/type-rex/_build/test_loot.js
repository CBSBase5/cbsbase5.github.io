/* Type Rex loot tests. Run: node lp/type-rex/_build/test_loot.js */
var assert = require("assert");
var L = require("../loot.js");
var tests = [], n = 0;
function test(name, fn){ tests.push([name, fn]); }
function seeded(seed){ return function(){ seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }; }
function fresh(){ return { bestStreak: 0, novel: { ch: 0 }, feats: {}, loot: null }; }

test("six rarities whose odds add up to 100", function(){
  assert.deepStrictEqual(L.RARITY.map(function(r){ return r.id; }), ["common", "rare", "epic", "legendary", "mythic", "exotic"]);
  var t = L.RARITY.reduce(function(a, r){ return a + r.odds; }, 0);
  assert.ok(Math.abs(t - 100) < 1e-9, "total " + t);
  assert.strictEqual(L.RARITY[5].odds, 0.1);
});

test("every item has a known kind and rarity, ids unique", function(){
  var ids = {};
  L.ITEMS.forEach(function(it){
    assert.ok(!ids[it.id], "dup " + it.id); ids[it.id] = 1;
    assert.ok(["car", "wrap", "trail", "drip"].indexOf(it.kind) >= 0, it.id);
    assert.ok(L.RARITY.some(function(r){ return r.id === it.rarity; }), it.id);
    assert.ok(it.drop || it.feat, it.id + " has no way to get it");
  });
  L.RARITY.forEach(function(r){
    assert.ok(L.ITEMS.some(function(it){ return it.drop && it.rarity === r.id; }), "no drop at " + r.id);
  });
});

test("rarity roll follows the odds", function(){
  var rng = seeded(42), c = {}, N = 400000;
  for(var i = 0; i < N; i++){ var r = L.rollRarity(rng); c[r] = (c[r] || 0) + 1; }
  assert.ok(Math.abs(c.common / N - 0.55) < 0.01, "common " + c.common / N);
  assert.ok(Math.abs(c.legendary / N - 0.04) < 0.004, "legendary " + c.legendary / N);
  assert.ok(Math.abs((c.exotic || 0) / N - 0.001) < 0.0004, "exotic " + (c.exotic || 0) / N);
});

test("no drop under 90% accuracy", function(){
  var S = fresh();
  assert.strictEqual(L.roll(S, 89, seeded(1)), null);
  assert.ok(L.roll(S, 90, seeded(1)));
});

test("a drop is a new item of the rolled rarity", function(){
  var S = fresh(), r = L.roll(S, 100, function(){ return 0.01; });
  assert.strictEqual(r.rarity, "common");
  assert.strictEqual(r.item.rarity, "common");
  assert.ok(L.owns(S, r.item.id));
  var r2 = L.roll(S, 100, function(){ return 0.01; });
  assert.notStrictEqual(r2.item.id, r.item.id, "repeat item while others are left");
});

test("when a rarity is all owned it falls back to a lower one", function(){
  var S = fresh();
  L.ITEMS.filter(function(it){ return it.drop && it.rarity === "exotic"; }).forEach(function(it){ L.give(S, it.id); });
  var r = L.roll(S, 100, function(){ return 0.99995; });
  assert.ok(r.item && r.item.rarity !== "exotic", "fell back");
  assert.strictEqual(r.rarity, "exotic", "still tells him it rolled exotic");
});

test("pity: forty drops without a legendary means the next is legendary or better", function(){
  var S = fresh();
  for(var i = 0; i < 40; i++) L.roll(S, 100, function(){ return 0.01; });
  var r = L.roll(S, 100, function(){ return 0.01; });
  assert.ok(["legendary", "mythic", "exotic"].indexOf(r.item.rarity) >= 0, r.item.rarity);
  assert.strictEqual(S.loot.sinceLegend, 0);
});

test("duplicate when every drop is owned", function(){
  var S = fresh();
  L.ITEMS.forEach(function(it){ if(it.drop) L.give(S, it.id); });
  var r = L.roll(S, 100, seeded(3));
  assert.strictEqual(r.dup, true);
});

test("feats unlock the hard ones", function(){
  var S = fresh();
  assert.deepStrictEqual(L.checkFeats(S), []);
  S.bestStreak = 250;
  assert.deepStrictEqual(L.checkFeats(S).map(function(i){ return i.id; }), ["afterburn"]);
  S.bestStreak = 500; S.novel.ch = 13; S.feats.perfectSpicy = true;
  var got = L.checkFeats(S).map(function(i){ return i.id; }).sort();
  assert.deepStrictEqual(got, ["goldrex", "solidgold", "timemachine"]);
  assert.deepStrictEqual(L.checkFeats(S), [], "only once");
});

test("feat items never drop", function(){
  L.ITEMS.forEach(function(it){ if(it.feat) assert.ok(!it.drop, it.id); });
});

test("beating the bosses unlocks their prizes", function(){
  var S = fresh(); S.boss = { jay: 0, bonnie: 0 };
  assert.deepStrictEqual(L.checkFeats(S), []);
  S.boss.jay = 1;
  assert.deepStrictEqual(L.checkFeats(S).map(function(i){ return i.id; }), ["bigbrows"]);
  S.boss.bonnie = 2;
  assert.deepStrictEqual(L.checkFeats(S).map(function(i){ return i.id; }), ["zoomies"]);
});

tests.forEach(function(t){
  try{ t[1](); n++; }catch(e){ console.error("FAIL " + t[0] + ": " + e.message); process.exitCode = 1; }
});
console.log(process.exitCode ? "loot: " + n + " of " + tests.length + " passed" : "loot: all " + n + " passed");
