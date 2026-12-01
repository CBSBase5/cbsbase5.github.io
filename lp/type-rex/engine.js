/* ==========================================================
   Type Rex - the typing engine (no DOM, also runs in Node)
   TypeRex.Run(text, { nitroEvery, maxNitro, startNitro, nlAsSpace, bank })
     key(ch, now, { capsLock })  -> { ok, done, nitro, ignored }
       A wrong key does not move on: the right one is needed.
       Keys that are not one printable character are ignored.
       With Caps Lock on, a key that is only the wrong case is
       neither counted nor a slip.
     useNitro()   spends one banked nitro, true if there was one
     streak / bestStreak   clean keys in a row, now and best this run
     stats(now)   -> { wpm, acc, secs }  (wpm is 0 before 3 s)
     slips()      -> [{ word, kind: spell|punct|caps, note }]
     pause(now) / resume(now)
   ASCII only.
   ========================================================== */
(function(root){
"use strict";

var PUNCT = {
  "'": "apostrophe here: it shows a missing letter or who owns something",
  ",": "comma here: a short pause that keeps ideas apart",
  ".": "full stop here: the sentence ends",
  "?": "question mark here: it is a question",
  "!": "exclamation mark here: strong feeling",
  "\"": "speech marks here: around the words someone says",
  ";": "semicolon here: it joins two full sentences that belong together",
  ":": "colon here: something is about to be explained or listed",
  "-": "dash here: a sharp pause or an extra thought",
  "(": "bracket here: extra information",
  ")": "bracket here: extra information ends"
};
var CAPS_NOTE = "capital letter here";
var SPELL_NOTE = "worth another look at this one";

function isLetter(c){ return /[A-Za-z]/.test(c); }

/* word spans: [start, end) of each run of non space characters */
function spans(text){
  var out = [], re = /\S+/g, m;
  while((m = re.exec(text))) out.push([m.index, m.index + m[0].length]);
  return out;
}

function Run(text, opts){
  opts = opts || {};
  var nitroEvery = opts.nitroEvery || 20, bank = opts.bank || {}, nl = !!opts.nlAsSpace;
  var maxNitro = opts.maxNitro == null ? Infinity : opts.maxNitro;
  var sp = spans(text);
  var self = {
    text: text, pos: 0, streak: 0, bestStreak: 0, nitros: Math.min(maxNitro, opts.startNitro || 0), wrong: 0, right: 0,
    start: null, paused: 0, pausedAt: null
  };
  var slipAt = {}; /* word index -> { kind, at } (first slip only) */

  function wordIndex(p){
    for(var i = 0; i < sp.length; i++) if(p >= sp[i][0] && p < sp[i][1]) return i;
    return -1;
  }
  function expected(){
    var c = text.charAt(self.pos);
    return c;
  }
  function matches(c, want){
    if(c === want) return true;
    if(nl && want === "\n" && c === " ") return true;
    return false;
  }

  self.key = function(ch, now, o){
    var res = { ok: false, done: self.pos >= text.length, nitro: false, ignored: false };
    if(res.done || typeof ch !== "string" || ch.length !== 1){ res.ignored = true; return res; }
    if(self.start === null) self.start = now || 0;
    if(self.pausedAt !== null) self.resume(now);
    var want = expected();
    if(matches(ch, want)){
      self.pos++; self.right++; self.streak++;
      if(self.streak > self.bestStreak) self.bestStreak = self.streak;
      if(self.streak % nitroEvery === 0 && self.nitros < maxNitro){ self.nitros++; res.nitro = true; }
      res.ok = true; res.done = self.pos >= text.length;
      return res;
    }
    var caseOnly = isLetter(want) && ch.toLowerCase() === want.toLowerCase();
    if(caseOnly && o && o.capsLock) return res;
    self.wrong++; self.streak = 0;
    var w = wordIndex(self.pos);
    if(w >= 0 && !slipAt[w]){
      slipAt[w] = { kind: caseOnly ? "caps" : (isLetter(want) || /[0-9]/.test(want) ? "spell" : "punct"), want: want };
    }
    return res;
  };

  self.useNitro = function(){
    if(self.nitros < 1) return false;
    self.nitros--; return true;
  };

  self.pause = function(now){ if(self.start !== null && self.pausedAt === null) self.pausedAt = now; };
  self.resume = function(now){
    if(self.pausedAt === null) return;
    self.paused += Math.max(0, now - self.pausedAt); self.pausedAt = null;
  };

  self.stats = function(now){
    if(self.start === null) return { wpm: 0, acc: 100, secs: 0 };
    var end = self.pausedAt !== null ? self.pausedAt : now;
    var ms = Math.max(0, end - self.start - self.paused), secs = ms / 1000;
    var wpm = secs < 3 ? 0 : Math.round((self.right / 5) / (secs / 60));
    var all = self.right + self.wrong;
    var acc = all ? Math.round(100 * self.right / all) : 100;
    return { wpm: wpm, acc: acc, secs: Math.round(secs) };
  };

  self.slips = function(){
    var out = [];
    Object.keys(slipAt).map(Number).sort(function(a, b){ return a - b; }).forEach(function(i){
      var s = slipAt[i], raw = text.slice(sp[i][0], sp[i][1]);
      var word = raw.replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9]+$/g, "") || raw;
      var note = s.kind === "caps" ? CAPS_NOTE : s.kind === "punct" ? (PUNCT[s.want] || "punctuation here") :
        (bank[word.toLowerCase()] || SPELL_NOTE);
      out.push({ word: word, kind: s.kind, note: note });
    });
    return out;
  };

  return self;
}

var TypeRex = { Run: Run, PUNCT: PUNCT };
if(typeof module !== "undefined" && module.exports) module.exports = TypeRex;
else root.TypeRex = TypeRex;
})(this);
