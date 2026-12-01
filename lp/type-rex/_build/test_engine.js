/* Type Rex engine tests. Run: node lp/type-rex/_build/test_engine.js */
var assert = require("assert");
var TypeRex = require("../engine.js");
var tests = [], n = 0;
function test(name, fn){ tests.push([name, fn]); }
function typeAll(run, s, t0, step){
  var r, t = t0 || 0;
  for(var i = 0; i < s.length; i++){ r = run.key(s[i], t); t += (step || 100); }
  return r;
}

test("advances on the right key", function(){
  var run = TypeRex.Run("Hi.");
  var r = typeAll(run, "Hi.");
  assert.strictEqual(r.done, true);
  assert.strictEqual(run.pos, 3);
});

test("wrong key does not advance", function(){
  var run = TypeRex.Run("cat");
  run.key("c", 0);
  var r = run.key("x", 100);
  assert.strictEqual(r.ok, false);
  assert.strictEqual(run.pos, 1);
  assert.strictEqual(run.wrong, 1);
  run.key("a", 200);
  assert.strictEqual(run.key("t", 300).done, true);
});

test("ignores non printable keys", function(){
  var run = TypeRex.Run("ab");
  ["Shift", "Tab", "ArrowLeft", "CapsLock", "Dead", "Backspace"].forEach(function(k){
    var r = run.key(k, 0);
    assert.strictEqual(r.ignored, true, k);
  });
  assert.strictEqual(run.pos, 0);
  assert.strictEqual(run.wrong, 0);
});

test("streak earns nitro", function(){
  var run = TypeRex.Run(new Array(46).join("a"), { nitroEvery: 20 });
  typeAll(run, new Array(46).join("a"));
  assert.strictEqual(run.nitros, 2);
  var run2 = TypeRex.Run("abc");
  run2.key("a", 0); run2.key("z", 10);
  assert.strictEqual(run2.streak, 0);
});

test("use nitro spends one", function(){
  var run = TypeRex.Run(new Array(22).join("a"), { nitroEvery: 20 });
  typeAll(run, new Array(21).join("a"));
  assert.strictEqual(run.nitros, 1);
  assert.strictEqual(run.useNitro(), true);
  assert.strictEqual(run.nitros, 0);
  assert.strictEqual(run.useNitro(), false);
});

test("enter is not a slip", function(){
  var run = TypeRex.Run("ab");
  var r = run.key("Enter", 0);
  assert.strictEqual(r.ignored, true);
  assert.strictEqual(run.wrong, 0);
});

test("wpm is finite and sane", function(){
  var s = new Array(26).join("a");
  var run = TypeRex.Run(s);
  for(var i = 0; i < 25; i++) run.key("a", i === 0 ? 0 : Math.round(60000 * i / 24));
  assert.strictEqual(run.stats(60000).wpm, 5);
  var quick = TypeRex.Run("abc");
  quick.key("a", 0); quick.key("b", 500);
  assert.strictEqual(quick.stats(1000).wpm, 0);
  assert.ok(isFinite(quick.stats(1000).wpm));
  var clean = TypeRex.Run("ab"); clean.key("a", 0); clean.key("b", 1);
  assert.strictEqual(clean.stats(1).acc, 100);
  var half = TypeRex.Run("ab"); half.key("a", 0); half.key("x", 1);
  assert.strictEqual(half.stats(1).acc, 50);
  var none = TypeRex.Run("ab");
  assert.strictEqual(none.stats(0).acc, 100);
  assert.strictEqual(none.stats(0).wpm, 0);
});

test("slips name the word", function(){
  var run = TypeRex.Run("It is necessary.", { bank: { necessary: "one c, double s" } });
  typeAll(run, "It is nec");
  run.key("c", 5000);
  typeAll(run, "essary.", 6000);
  assert.deepStrictEqual(run.slips(), [{ word: "necessary", kind: "spell", note: "one c, double s" }]);
});

test("one slip per word", function(){
  var run = TypeRex.Run("cat dog");
  run.key("x", 0); run.key("y", 1);
  typeAll(run, "cat dog", 2);
  assert.strictEqual(run.slips().length, 1);
});

test("caps and punct kinds", function(){
  var run = TypeRex.Run("The end, now.");
  run.key("t", 0);
  typeAll(run, "The end", 10);
  run.key(".", 2000);
  typeAll(run, ", now.", 3000);
  var s = run.slips();
  assert.strictEqual(s[0].kind, "caps");
  assert.strictEqual(s[0].word, "The");
  assert.ok(s[0].note.length > 0);
  assert.strictEqual(s[1].kind, "punct");
  assert.ok(s[1].note.length > 0);
});

test("caps lock option skips caps slips", function(){
  var run = TypeRex.Run("The");
  run.key("t", 0, { capsLock: true });
  typeAll(run, "The", 10);
  assert.strictEqual(run.slips().length, 0);
  assert.strictEqual(run.wrong, 0);
});

test("newline as space", function(){
  var run = TypeRex.Run("A\nB", { nlAsSpace: true });
  run.key("A", 0);
  var r = run.key(" ", 10);
  assert.strictEqual(r.ok, true);
  assert.strictEqual(run.key("B", 20).done, true);
});

test("pause stops the clock", function(){
  var run = TypeRex.Run("abcdef");
  run.key("a", 0);
  run.pause(1000);
  run.resume(61000);
  run.key("b", 62000);
  assert.strictEqual(run.stats(62000).secs, 2);
});

test("nitro is capped", function(){
  var s = new Array(81).join("a");
  var run = TypeRex.Run(s, { nitroEvery: 20, maxNitro: 3 });
  typeAll(run, s);
  assert.strictEqual(run.nitros, 3);
});

test("a race can start with a banked nitro", function(){
  var run = TypeRex.Run("abc", { startNitro: 1 });
  assert.strictEqual(run.nitros, 1);
});

test("best streak is remembered", function(){
  var run = TypeRex.Run("abcdefgh");
  typeAll(run, "abcde");
  run.key("z", 1000);
  typeAll(run, "fg", 2000);
  assert.strictEqual(run.bestStreak, 5);
  assert.strictEqual(run.streak, 2);
});

tests.forEach(function(t){
  try{ t[1](); n++; }catch(e){ console.error("FAIL " + t[0] + ": " + e.message); process.exitCode = 1; }
});
console.log(process.exitCode ? "engine: " + n + " of " + tests.length + " passed" : "engine: all " + n + " passed");
