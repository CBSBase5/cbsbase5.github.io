/* Type Rex texts tests. Run: node lp/type-rex/_build/test_texts.js */
var assert = require("assert");
var T = require("../texts.js");
var tests = [], n = 0;
function test(name, fn){ tests.push([name, fn]); }
function words(s){ return s.split(/\s+/).filter(function(w){ return /[A-Za-z0-9]/.test(w); }).length; }
var RANGE = { mild: [16, 30], medium: [24, 40], spicy: [32, 50] };
/* races last about 35 to 45 seconds at his pace */
var CHARS = { mild: [90, 150], medium: [140, 200], spicy: [190, 260] };
var TAGS = {
  stop: /\./, q: /\?/, excl: /!/, comma: /,/, apos: /'/, speech: /"/, semi: /;/, colon: /:/, dash: / - /
};
var SET_TEXTS = /Christmas Carol|Jekyll|Frankenstein|Great Expectations|Jane Eyre|Pride and Prejudice|Silas Marner|Sign of Four|Inspector Calls|Blood Brothers|Lord of the Flies|Animal Farm|Never Let Me Go|Anita and Me|Leave Taking|Pigeon English|Macbeth|Romeo|Tempest|Much Ado|Merchant of Venice|Twelfth Night|Julius Caesar|Curious Incident|\bDNA\b|History Boys|Journey.s End|Princess and the Hustler|Kindertransport|Lady Macbeth/i;

test("at least 15 races per level", function(){
  ["mild", "medium", "spicy"].forEach(function(lv){
    var c = T.races.filter(function(r){ return r.lv === lv; }).length;
    assert.ok(c >= 15, lv + " has " + c);
  });
});

test("word counts fit the level", function(){
  T.races.forEach(function(r){
    var w = words(r.text), g = RANGE[r.lv];
    assert.ok(g, r.id + " level " + r.lv);
    assert.ok(w >= g[0] && w <= g[1], r.id + " has " + w + " words for " + r.lv);
  });
});

test("races are short: about 35 to 45 seconds", function(){
  T.races.forEach(function(r){
    var g = CHARS[r.lv];
    assert.ok(r.text.length >= g[0] && r.text.length <= g[1], r.id + " is " + r.text.length + " characters for " + r.lv);
  });
});

test("mild punctuation is simple", function(){
  T.races.filter(function(r){ return r.lv === "mild"; }).forEach(function(r){
    assert.ok(/^[A-Za-z0-9 .,?!']+$/.test(r.text), r.id);
  });
});

test("spicy has semicolons and colons", function(){
  var c = T.races.filter(function(r){ return r.lv === "spicy" && (r.tags.indexOf("semi") >= 0 || r.tags.indexOf("colon") >= 0); }).length;
  assert.ok(c >= 8, "only " + c);
});

test("every bank and homophone word appears in a race", function(){
  var all = " " + T.races.map(function(r){ return r.text; }).join(" ").toLowerCase().replace(/[^a-z0-9']+/g, " ") + " ";
  Object.keys(T.bank).forEach(function(w){ assert.ok(all.indexOf(" " + w.toLowerCase() + " ") >= 0, "bank word " + w); });
  T.homophones.forEach(function(h){
    assert.ok(h.note && h.note.length > 5, "note for " + h.words.join("/"));
    h.words.forEach(function(w){ assert.ok(all.indexOf(" " + w.toLowerCase() + " ") >= 0, "homophone " + w); });
  });
});

test("bank has the spec words with notes", function(){
  ["necessary", "definitely", "separate", "beginning", "believe", "receive", "government", "environment",
   "embarrass", "occasionally", "rhythm"].forEach(function(w){
    assert.ok(T.bank[w] && T.bank[w].length > 5, w);
  });
});

test("race text is clean", function(){
  var ids = {};
  T.races.forEach(function(r){
    assert.ok(!ids[r.id], "duplicate id " + r.id); ids[r.id] = 1;
    assert.ok(/^[\x20-\x7e]+$/.test(r.text), r.id + " not ASCII or has a newline");
    assert.ok(r.text.indexOf("  ") < 0, r.id + " double space");
    assert.ok(/[.?!"]$/.test(r.text), r.id + " ending");
    assert.ok(/^[A-Z"]/.test(r.text), r.id + " start");
    assert.strictEqual((r.text.match(/"/g) || []).length % 2, 0, r.id + " speech marks pair");
  });
});

test("tags match the text", function(){
  T.races.forEach(function(r){
    Object.keys(TAGS).forEach(function(t){
      var has = TAGS[t].test(r.text), tagged = r.tags.indexOf(t) >= 0;
      assert.strictEqual(tagged, has, r.id + " tag " + t);
    });
    assert.ok(r.tags.indexOf("caps") >= 0, r.id + " caps");
  });
});

test("no set texts as sources", function(){
  T.races.forEach(function(r){ assert.ok(r.src && !SET_TEXTS.test(r.src), r.id + " src " + r.src); });
});

test("no Sprint writing prompts left", function(){
  assert.ok(!("prompts" in T) && !("links" in T));
});

var CHECK = {
  capitals: function(t){ return (t.match(/[.?!](\s|$)/g) || []).length >= 4; },
  endmarks: function(t){ return /\?/.test(t) && /!/.test(t); },
  apostrophes: function(t){ return (t.match(/'/g) || []).length >= 3; },
  listcommas: function(t){ return (t.match(/,/g) || []).length >= 3; },
  homophones: function(t){ var w = " " + t.toLowerCase().replace(/[^a-z']+/g, " ") + " ", n = 0;
    T.homophones.forEach(function(h){ h.words.forEach(function(x){ if(w.indexOf(" " + x + " ") >= 0) n++; }); }); return n >= 5; },
  spellings: function(t){ var w = " " + t.toLowerCase().replace(/[^a-z']+/g, " ") + " ";
    return Object.keys(T.bank).filter(function(b){ return w.indexOf(" " + b + " ") >= 0; }).length >= 3; },
  speech: function(t){ return (t.match(/"/g) || []).length >= 4; },
  openers: function(t){ return (t.match(/(^|[.!?] )(However|Meanwhile|Eventually|Finally|Suddenly|In the end|Later|Before long)[^,]*,/g) || []).length >= 2; },
  semicolons: function(t){ return (t.match(/;/g) || []).length >= 2; },
  colons: function(t){ return /:/.test(t); },
  dashes: function(t){ return / - /.test(t); }
};
test("every race is GCSE work: a reading passage or one SPaG focus", function(){
  T.races.forEach(function(r){
    assert.ok(r.focus && r.focus.label, r.id + " has no focus");
    if(r.focus.type === "reading"){
      assert.ok(/^Reading: /.test(r.focus.label), r.id + " label " + r.focus.label);
      assert.strictEqual(r.focus.key, r.src === "Type Rex" ? "nonfiction2" : "fiction1", r.id);
    }else{
      assert.strictEqual(r.focus.type, "spag", r.id);
      assert.ok(/^SPaG: /.test(r.focus.label), r.id + " label " + r.focus.label);
      assert.ok(CHECK[r.focus.key], r.id + " unknown focus " + r.focus.key);
      assert.ok(CHECK[r.focus.key](r.text), r.id + " does not really practise " + r.focus.key);
      assert.strictEqual(r.src, "Type Rex", r.id);
    }
  });
});
test("enough of each kind at every level", function(){
  ["mild", "medium", "spicy"].forEach(function(lv){
    var L = T.races.filter(function(r){ return r.lv === lv; });
    assert.ok(L.filter(function(r){ return r.focus.type === "spag"; }).length >= 4, lv + " SPaG");
    assert.ok(L.filter(function(r){ return r.focus.type === "reading"; }).length >= 8, lv + " reading");
  });
  assert.ok(T.races.filter(function(r){ return r.focus.key === "nonfiction2"; }).length >= 5, "Paper 2 non-fiction");
});

tests.forEach(function(t){
  try{ t[1](); n++; }catch(e){ console.error("FAIL " + t[0] + ": " + e.message); process.exitCode = 1; }
});
console.log(process.exitCode ? "texts: " + n + " of " + tests.length + " passed" : "texts: all " + n + " passed");
