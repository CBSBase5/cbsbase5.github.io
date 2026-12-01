/* Type Rex novel tests. Run: node lp/type-rex/_build/test_novel.js
   (after python3 lp/type-rex/_build/make_novel.py) */
var assert = require("assert"), fs = require("fs"), path = require("path");
var N = require("../novel.js");
var tests = [], n = 0;
function test(name, fn){ tests.push([name, fn]); }
function words(s){ return s.split(/\s+/).filter(function(w){ return /[A-Za-z0-9]/.test(w); }).length; }
function norm(s){ return s.replace(/\s+/g, " ").trim(); }

test("book details", function(){
  assert.strictEqual(N.title, "The Time Machine");
  assert.strictEqual(N.author, "H. G. Wells");
  assert.strictEqual(N.year, 1895);
});

test("thirteen chapters with titles", function(){
  assert.strictEqual(N.chapters.length, 13);
  N.chapters.forEach(function(c, i){ assert.strictEqual(c.n, i + 1); assert.ok(c.title); assert.ok(c.legs.length > 0); });
  assert.strictEqual(N.chapters[12].title, "Epilogue");
});

test("legs are five minute sized and ASCII", function(){
  N.chapters.forEach(function(c){
    c.legs.forEach(function(l, i){
      var w = words(l), last = i === c.legs.length - 1;
      assert.ok(/^[\x20-\x7e\n]+$/.test(l), "chapter " + c.n + " leg " + i + " not ASCII");
      assert.ok(l.indexOf("  ") < 0 && !/^\s|\s$/.test(l), "chapter " + c.n + " leg " + i + " spacing");
      assert.ok(w <= 190 && w >= (last ? 40 : 110), "chapter " + c.n + " leg " + i + " has " + w);
    });
  });
});

test("no words lost", function(){
  var src = JSON.parse(fs.readFileSync(path.join(__dirname, "chapters.json"), "utf8"));
  assert.strictEqual(src.length, 13);
  src.forEach(function(text, i){
    assert.strictEqual(norm(N.chapters[i].legs.join(" ")), norm(text), "chapter " + (i + 1));
  });
});

test("whole book length", function(){
  var t = 0;
  N.chapters.forEach(function(c){ c.legs.forEach(function(l){ t += words(l); }); });
  assert.ok(t >= 30000 && t <= 34000, "total " + t);
});

test("no gutenberg furniture", function(){
  var all = N.chapters.map(function(c){ return c.legs.join(" "); }).join(" ");
  assert.ok(!/Gutenberg|_|--|\[/.test(all));
});

tests.forEach(function(t){
  try{ t[1](); n++; }catch(e){ console.error("FAIL " + t[0] + ": " + e.message); process.exitCode = 1; }
});
console.log(process.exitCode ? "novel: " + n + " of " + tests.length + " passed" : "novel: all " + n + " passed");
