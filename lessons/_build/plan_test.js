/* Node test for /lessons/plan.js: which lesson each slot opens on a given day,
   with an empty record (a new board), and the bank grouping.
   node lessons/_build/plan_test.js    ASCII only. */
var assert = require("assert"), fs = require("fs"), path = require("path"), vm = require("vm");
var src = fs.readFileSync(path.join(__dirname, "..", "plan.js"), "utf8");
function load(today){
  var RealDate = Date, fixed = new RealDate(today + "T10:30:00");
  function FakeDate(a){ if(!arguments.length) return new RealDate(fixed.getTime()); return new (Function.prototype.bind.apply(RealDate, [null].concat([].slice.call(arguments))))(); }
  FakeDate.prototype = RealDate.prototype; FakeDate.now = function(){ return fixed.getTime(); };
  var store = {};
  var ctx = { window: {}, Date: FakeDate, localStorage: { getItem: function(k){ return store[k] || null; }, setItem: function(k, v){ store[k] = String(v); } }, console: console };
  vm.createContext(ctx); vm.runInContext(src, ctx);
  return ctx.window.B5LESSONS;
}
function opens(day, slot){ var P = load(day), x = P.nextFor(slot); return x && x.lesson ? x.lesson.id + (x.part ? "#" + x.part : "") : "none"; }
var n = 0;
function eq(a, b, msg){ assert.strictEqual(a, b, msg + ": got " + a + ", wanted " + b); n++; }

/* Mondays: aesthetic rolls on to the Together lessons */
eq(opens("2026-12-07", "mon-aesthetic"), "ac-tog-1", "Mon 7 Dec aesthetic");
eq(opens("2026-12-14", "mon-aesthetic"), "ac-tog-2", "Mon 14 Dec aesthetic");
/* Tuesdays */
eq(opens("2026-12-08", "tue-physical"), "pw-tog-1", "Tue 8 Dec physical");
eq(opens("2026-12-15", "tue-physical"), "pw-tog-2", "Tue 15 Dec physical");
/* Thursdays stay on Earth and atmosphere, never the Human and Social Together lessons */
eq(opens("2026-12-03", "thu-project"), "se-earth-1", "Thu 3 Dec project");
eq(opens("2026-12-10", "thu-project"), "se-earth-2", "Thu 10 Dec project");
eq(opens("2026-12-17", "thu-project"), "se-earth-3", "Thu 17 Dec project");
/* Fridays */
eq(opens("2026-12-04", "fri-pfa"), "pfa-careers-2", "Fri 4 Dec PFA");
eq(opens("2026-12-11", "fri-pfa"), "pfa-tog-1", "Fri 11 Dec PFA");
eq(opens("2026-12-18", "fri-pfa"), "pfa-tog-3", "Fri 18 Dec PFA");
/* Week 7 Cultural Calendar slot: a Together lesson each day, nothing on the trip day */
eq(opens("2026-12-14", "cc"), "hs-tog-1", "Mon 14 Dec CC");
eq(opens("2026-12-15", "cc"), "hs-tog-2", "Tue 15 Dec CC");
eq(opens("2026-12-16", "cc"), "none", "Wed 16 Dec CC (trip)");
eq(opens("2026-12-17", "cc"), "pw-tog-3", "Thu 17 Dec CC");
eq(opens("2026-12-18", "cc"), "pfa-tog-2", "Fri 18 Dec CC");
/* Week 6 CC unchanged */
eq(opens("2026-12-08", "cc"), "cc-steam-1#1", "Tue 8 Dec CC");
/* PHSE: Relational week 6, then What helps me move over week 7 */
eq(opens("2026-12-07", "phse"), "rel-week-6#1", "Mon 7 Dec PHSE");
eq(opens("2026-12-14", "phse"), "pw-tog-4#1", "Mon 14 Dec PHSE");

/* the bank: eight pillar targets, each step with a Together lesson */
var P = load("2026-12-03"), bank = P.bank();
eq(bank.length, 15, "targets in the bank (8 pillars, 5 English, 2 Maths)");
var want = { "ac-arch": [1, 2], "hs-myths": [1, 2], "pw-adventure": [1, 2], "pw-balance": [1, 2], "pfa-transport": [1, 2], "pfa-careers": [1, 2], "se-earth": [1, 2, 3], "rel-assert": [1, 2, 3],
  "eng-infer": [1, 2, 3], "eng-factop": [1, 2, 3], "eng-cohesion": [1, 2, 3], "eng-organise": [1, 2, 3], "eng-punct": [1, 2, 3], "maths-number": [1, 2, 3, 4], "maths-shape": [1, 2, 3, 4, 5, 6] };
bank.forEach(function(t){
  eq(JSON.stringify(t.steps.map(function(s){ return s.step; })), JSON.stringify(want[t.target]), t.target + " steps");
  t.steps.forEach(function(s){ assert.ok(s.lessons.some(function(l){ return l.together || /^(en|ma)-/.test(l.id); }), t.target + " step " + s.step + " has a Together or English/Maths lesson"); n++; });
});
/* every Together id fits the sheet's id check */
P.series.forEach(function(se){ se.lessons.forEach(function(l){ assert.ok(/^[a-z]+-[a-z]+-\d$/.test(l.id), l.id + " id shape"); n++; }); });
/* for: a lesson for some students links only them to its step */
var sf = P.byLesson["ma-shape-3"].stepFor;
eq(sf.LP, 2, "ma-shape-3 links LP to step 2"); eq(sf.HK, 0, "ma-shape-3 leaves HK unlinked");
/* English and Maths are bank only: no slot opens them */
P.slots.forEach(function(sl){ sl.series.forEach(function(t){ assert.ok(!/^(eng|maths)-/.test(t), sl.id + " has no English or Maths series"); n++; }); });
console.log("plan ok, " + n + " checks");
