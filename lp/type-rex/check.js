/* ==========================================================
   Type Rex - the Sprint check (no DOM, also runs in Node)
   TypeRexCheck.dict(wordsString)        -> Set of lowercase words
   TypeRexCheck.check(text, dict, texts) -> {
     words, paragraphs, links: [link words used, in order],
     slips: [{ kind: spell|caps|stop|homophone, at, word, note }]
   }  at = character index in text; slips in text order.
   Kind by design: a name (capital mid sentence) is never a spelling
   slip, and each homophone group gets one gentle hint at most.
   ASCII only.
   ========================================================== */
(function(root){
"use strict";

var GENTLE = "not in the word list: worth a second look";
var HINT_GROUPS = ["their", "your", "its", "affect", "practice", "lose", "where"];
var MAX_HINTS = 3;

function dict(s){
  var d = new Set();
  String(s || "").split("\n").forEach(function(w){ if(w) d.add(w); });
  return d;
}

/* edit distance, small words only */
function dist(a, b){
  if(Math.abs(a.length - b.length) > 2) return 9;
  var prev = [], cur, i, j;
  for(j = 0; j <= b.length; j++) prev[j] = j;
  for(i = 1; i <= a.length; i++){
    cur = [i];
    for(j = 1; j <= b.length; j++){
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[b.length];
}

function known(w, d){
  var l = w.toLowerCase();
  if(d.has(l)) return true;
  if(/'s$/.test(l) && d.has(l.slice(0, -2))) return true;
  if(/s'$/.test(l) && d.has(l.slice(0, -1))) return true;
  return false;
}

function bankNote(w, texts){
  var l = w.toLowerCase(), best = null, bd = 3;
  Object.keys((texts && texts.bank) || {}).forEach(function(k){
    var dd = dist(l, k);
    if(dd < bd){ bd = dd; best = k; }
  });
  return best && bd <= 2 && best.length >= 5 ? texts.bank[best] : null;
}

function check(text, d, texts){
  text = String(text || "");
  var slips = [], m, re;
  var lines = text.split(/\n/).filter(function(l){ return /\S/.test(l); });
  var wordList = text.match(/[A-Za-z][A-Za-z']*/g) || [];

  /* sentence starts: start of text, after . ? ! (and a closing quote), after a new line */
  var starts = {};
  re = /(^|[.?!]["']?\s+|\n\s*)(["']?)([A-Za-z])/g;
  while((m = re.exec(text))){
    var at = m.index + m[1].length + m[2].length;
    starts[at] = true;
    if(/[a-z]/.test(m[3])) slips.push({ kind: "caps", at: at, word: (text.slice(at).match(/^[A-Za-z']+/) || [""])[0], note: "a new sentence starts with a capital letter" });
    re.lastIndex = at + 1;
  }
  re = /(^|[^A-Za-z'])(i)(?=[^A-Za-z']|$)/g;
  while((m = re.exec(text))){
    var ai = m.index + m[1].length;
    if(!starts[ai]) slips.push({ kind: "caps", at: ai, word: "i", note: "on its own, I is always a capital" });
  }

  /* spelling */
  re = /[A-Za-z][A-Za-z']*/g;
  while((m = re.exec(text))){
    var w = m[0].replace(/'+$/, ""), pos = m.index;
    if(w.length < 2 || known(w, d)) continue;
    if(/^[A-Z]/.test(w) && !starts[pos]) continue; /* a name */
    if(/^[A-Z]+$/.test(w) && w.length > 1) continue; /* shouting or initials */
    slips.push({ kind: "spell", at: pos, word: w, note: bankNote(w, texts) || GENTLE });
  }

  /* full stops: each line should end with . ? ! (a closing quote or bracket can follow) */
  var off = 0;
  text.split("\n").forEach(function(l){
    var t = l.replace(/\s+$/, "");
    if(t && /[A-Za-z0-9]$/.test(t)) slips.push({ kind: "stop", at: off + t.length - 1, word: (t.match(/[A-Za-z0-9']+$/) || [""])[0], note: "the sentence needs an ending: . ? or !" });
    off += l.length + 1;
  });

  /* homophones */
  var hints = 0, seen = {};
  re = /\b(could|should|would|must|might)\s+(of)\b/gi;
  while((m = re.exec(text))){
    slips.push({ kind: "homophone", at: m.index + m[0].length - 2, word: m[2], note: m[1].toLowerCase() + " have, not " + m[1].toLowerCase() + " of (it sounds the same)" });
  }
  (texts && texts.homophones || []).forEach(function(g){
    if(HINT_GROUPS.indexOf(g.words[0]) < 0) return;
    var rx = new RegExp("\\b(" + g.words.join("|") + ")(?![A-Za-z'])", "i"), mm = rx.exec(text);
    if(mm && hints < MAX_HINTS && !seen[g.words[0]]){
      seen[g.words[0]] = 1; hints++;
      slips.push({ kind: "homophone", at: mm.index, word: mm[1], note: "worth a check: " + g.note });
    }
  });

  /* link words, in order of first use */
  var links = [];
  ((texts && texts.links) || []).forEach(function(lk){
    var mm = new RegExp("\\b" + lk.replace(/ /g, "\\s+") + "\\b", "i").exec(text);
    if(mm) links.push([mm.index, lk]);
  });
  links.sort(function(a, b){ return a[0] - b[0] || b[1].length - a[1].length; });

  slips.sort(function(a, b){ return a.at - b.at; });
  return { words: wordList.length, paragraphs: lines.length, links: links.map(function(x){ return x[1]; }), slips: slips };
}

var TypeRexCheck = { dict: dict, check: check, dist: dist };
if(typeof module !== "undefined" && module.exports) module.exports = TypeRexCheck;
else root.TypeRexCheck = TypeRexCheck;
})(this);
