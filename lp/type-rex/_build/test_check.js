/* Type Rex Sprint check tests. Run: node lp/type-rex/_build/test_check.js
   (after python3 lp/type-rex/_build/make_words.py) */
var assert = require("assert");
var C = require("../check.js"), T = require("../texts.js"), WORDS = require("../words.js");
var D = C.dict(WORDS);
var tests = [], n = 0;
function test(name, fn){ tests.push([name, fn]); }
function kinds(r, k){ return r.slips.filter(function(s){ return s.kind === k; }); }

test("words.js size and British spellings", function(){
  var lines = WORDS.split("\n").length;
  assert.ok(lines >= 80000 && lines <= 200000, "lines " + lines);
  ["colour", "realise", "necessary", "don't", "neighbour", "practise", "organised", "i"].forEach(function(w){ assert.ok(D.has(w), w); });
});

test("colour is fine", function(){
  var r = C.check("The colour was grey.", D, T);
  assert.deepStrictEqual(r.slips, []);
  assert.strictEqual(r.words, 4);
});

test("necesary is caught with the bank note", function(){
  var r = C.check("It was necesary to run.", D, T);
  var s = kinds(r, "spell");
  assert.strictEqual(s.length, 1);
  assert.strictEqual(s[0].word, "necesary");
  assert.strictEqual(s[0].note, T.bank.necessary);
  assert.strictEqual(s[0].at, 7);
});

test("unknown word gets the gentle note", function(){
  var r = C.check("The blorptastic train left.", D, T);
  var s = kinds(r, "spell");
  assert.strictEqual(s.length, 1);
  assert.ok(/second look/.test(s[0].note));
});

test("sentence without a capital", function(){
  var r = C.check("It rained. the end.", D, T);
  var s = kinds(r, "caps");
  assert.strictEqual(s.length, 1);
  assert.strictEqual(s[0].at, 11);
});

test("first letter and lonely i need capitals", function(){
  var r = C.check("then i ran.", D, T);
  var s = kinds(r, "caps");
  assert.strictEqual(s.length, 2);
  assert.strictEqual(s[0].at, 0);
  assert.strictEqual(s[1].at, 5);
});

test("missing full stop", function(){
  var r = C.check("We went home", D, T);
  var s = kinds(r, "stop");
  assert.strictEqual(s.length, 1);
  assert.strictEqual(s[0].at, 11);
  assert.strictEqual(kinds(C.check("We went home!", D, T), "stop").length, 0);
  assert.strictEqual(kinds(C.check("He said \"stop.\"", D, T), "stop").length, 0);
});

test("paragraphs and links", function(){
  var r = C.check("However, it was late.\n\nFinally, we went home.", D, T);
  assert.strictEqual(r.paragraphs, 2);
  assert.deepStrictEqual(r.links, ["However", "Finally"]);
  assert.strictEqual(C.check("One.\nTwo.\n\n\nThree.", D, T).paragraphs, 3);
  assert.strictEqual(C.check("", D, T).paragraphs, 0);
});

test("names are not slips", function(){
  var r = C.check("Yesterday I met Zorblax at the station.", D, T);
  assert.strictEqual(kinds(r, "spell").length, 0);
});

test("homophone hint once per group", function(){
  var r = C.check("Their dog and their cat sat there.", D, T);
  var h = kinds(r, "homophone");
  assert.strictEqual(h.length, 1);
  assert.strictEqual(h[0].word, "Their");
  assert.ok(/worth a check/.test(h[0].note));
});

test("could of is a slip", function(){
  var r = C.check("I could of won.", D, T);
  var h = kinds(r, "homophone");
  assert.strictEqual(h.length, 1);
  assert.strictEqual(h[0].word, "of");
  assert.ok(/could have/.test(h[0].note));
});

test("slips come in text order", function(){
  var r = C.check("their was necesary. the end", D, T);
  var at = r.slips.map(function(s){ return s.at; });
  assert.deepStrictEqual(at, at.slice().sort(function(a, b){ return a - b; }));
  assert.ok(r.slips.length >= 3);
});

tests.forEach(function(t){
  try{ t[1](); n++; }catch(e){ console.error("FAIL " + t[0] + ": " + e.message); process.exitCode = 1; }
});
console.log(process.exitCode ? "check: " + n + " of " + tests.length + " passed" : "check: all " + n + " passed");
