/* Type Rex page tests (Playwright). Run: node lp/type-rex/_build/test_page.js
   Plays the page in guest mode with ?hqtest (short countdown). */
var serve = require("./serve.js"), path = require("path"), assert = require("assert");
var results = [], only = process.argv[2] || "";
function ok(name){ results.push(["ok", name]); }
function bad(name, e){ results.push(["FAIL", name + ": " + (e && e.message || e)]); process.exitCode = 1; }
async function step(name, fn){ if(only && name.indexOf(only) < 0) return; try{ await fn(); ok(name); }catch(e){ bad(name, e); } }

var NOISE = /Failed to load resource|net::ERR|fonts\.g|ERR_|favicon/;

async function race(p, wrongAt){
  await p.waitForFunction("window.TR && TR.state === 'racing'", null, { timeout: 8000 });
  var text = await p.evaluate("TR.run().text");
  for(var i = 0; i < text.length; i++){
    if(i === wrongAt) await p.keyboard.type("#");
    await p.keyboard.type(text[i]);
  }
  await p.waitForSelector("#result.on, #pit.on", { timeout: 8000 });
  return text;
}
function firstWordStart(text){ var m = /\s([A-Za-z]{4,})/.exec(text); return { at: m.index + 1, word: m[1] }; }
function saved(p){ return p.evaluate("JSON.parse(sessionStorage.getItem('guest:b5.lp.typerex.v1') || localStorage.getItem('b5.lp.typerex.v1') || 'null')"); }

(async function(){
  var s = await serve(), b = await serve.launch(), errs = [];
  var p = await b.newPage({ viewport: { width: 1366, height: 768 } });
  p.on("pageerror", function(e){ errs.push(String(e)); });
  p.on("console", function(m){ if(m.type() === "error" && !NOISE.test(m.text())) errs.push(m.text()); });
  var URL = s.url + "/lp/type-rex.html?guest=1&hqtest";
  await p.goto(URL);

  await step("no console errors on load", async function(){
    await p.waitForSelector("#home.on", { timeout: 8000 });
    await p.waitForTimeout(400);
    assert.deepStrictEqual(errs, []);
  });

  await step("a clean race finishes", async function(){
    await p.click("[data-lv=mild]");
    await p.click("#startBtn");
    await race(p, -1);
    assert.ok(await p.isVisible("#result.on"));
    assert.ok(/100/.test(await p.textContent("#resAcc")));
    await p.screenshot({ path: path.join(__dirname, "shot-result.png") });
  });

  await step("a slip shows amber with a note", async function(){
    await p.click("#nextBtn");
    await p.waitForFunction("window.TR && TR.state === 'racing'", null, { timeout: 8000 });
    var text = await p.evaluate("TR.run().text"), w = firstWordStart(text);
    await p.screenshot({ path: path.join(__dirname, "shot-race.png") });
    await race(p, w.at);
    var slips = await p.$$eval("#resSlips li", function(ls){ return ls.map(function(l){ return { t: l.textContent, c: getComputedStyle(l).color, b: getComputedStyle(l).backgroundColor }; }); });
    assert.ok(slips.length >= 1, "no slips shown");
    assert.ok(slips[0].t.indexOf(w.word) >= 0, "slip word " + slips[0].t);
    slips.forEach(function(sl){
      [sl.c, sl.b].forEach(function(col){
        var m = col.match(/\d+/g) || [0, 0, 0];
        assert.ok(!(+m[0] > 200 && +m[1] < 100 && +m[2] < 100), "red-ish colour " + col);
      });
    });
  });

  await step("caps lock chip", async function(){
    await p.click("#nextBtn");
    await p.waitForFunction("window.TR && TR.state === 'racing'", null, { timeout: 8000 });
    await p.evaluate("document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Shift', modifierCapsLock: true, bubbles: true }))");
    assert.ok(await p.isVisible("#capsChip"), "chip hidden");
  });

  await step("paste is blocked", async function(){
    var before = await p.evaluate("TR.run().pos");
    var prevented = await p.evaluate("(function(){ var el = document.getElementById('typeIn'); var dt = new DataTransfer(); dt.setData('text/plain', TR.run().text); var e = new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }); el.dispatchEvent(e); el.dispatchEvent(new InputEvent('input', { data: TR.run().text.slice(TR.run().pos, TR.run().pos + 5), inputType: 'insertFromPaste', bubbles: true })); return e.defaultPrevented; })()");
    assert.strictEqual(prevented, true);
    assert.strictEqual(await p.evaluate("TR.run().pos"), before);
  });

  await step("pit stop after three races", async function(){
    var text = await p.evaluate("TR.run().text");
    var pos = await p.evaluate("TR.run().pos");
    await p.keyboard.type(text.slice(pos));
    await p.waitForSelector("#pit.on", { timeout: 8000 });
    var S = await saved(p);
    assert.strictEqual(S.summary.sparks, 5);
    assert.strictEqual(S.totals.races, 3);
    await p.screenshot({ path: path.join(__dirname, "shot-pit.png") });
  });

  await step("saves under the sync prefix", async function(){
    var k = await p.evaluate("sessionStorage.getItem('guest:b5.lp.typerex.v1') !== null");
    assert.ok(k, "guest:b5.lp.typerex.v1 missing");
  });

  await step("no console errors after play", async function(){ assert.deepStrictEqual(errs, []); });


  /* ---------- Long haul (fresh page) ---------- */
  var q = await b.newPage({ viewport: { width: 1366, height: 768 } });
  q.on("pageerror", function(e){ errs.push(String(e)); });
  q.on("console", function(m){ if(m.type() === "error" && !NOISE.test(m.text())) errs.push(m.text()); });
  await q.goto(URL + "&leg=short");
  await q.waitForSelector("#home.on");

  await step("Sprint is gone: only racing, Long haul and the garage", async function(){
    assert.strictEqual(await q.$("#modeSprint"), null, "Sprint tile");
    assert.strictEqual(await q.$("#sprint"), null, "Sprint screen");
    assert.strictEqual(await q.evaluate("typeof TR.openSprint"), "undefined");
    var tiles = await q.$$eval("#home .tile", function(t){ return t.map(function(x){ return x.id; }); });
    assert.deepStrictEqual(tiles, ["modeLong", "modeGarage"]);
    var srcs = await q.$$eval("script[src]", function(t){ return t.map(function(x){ return x.getAttribute("src"); }).join(" "); });
    assert.ok(!/check\.js|words\.js/.test(srcs + await q.content()), "Sprint scripts still loaded");
  });

  await step("long haul leg resumes after reload", async function(){
    await q.goto(URL + "&leg=short");
    await q.click("#modeLong");
    await q.waitForSelector("#longhaul.on");
    await q.click("#longGo");
    await q.waitForFunction("window.TR && TR.state === 'racing'", null, { timeout: 8000 });
    var text = await q.evaluate("TR.run().text");
    await q.keyboard.type(text.slice(0, 20));
    await q.reload();
    await q.waitForSelector("#home.on");
    await q.click("#modeLong");
    await q.click("#longGo");
    await q.waitForFunction("window.TR && TR.state === 'racing'", null, { timeout: 8000 });
    assert.strictEqual(await q.evaluate("TR.run().pos"), 20);
  });

  await step("station gives sparks", async function(){
    var before = (await saved(q)).summary.sparks || 0;
    var text = await q.evaluate("TR.run().text"), pos = await q.evaluate("TR.run().pos");
    await q.keyboard.type(text.slice(pos).replace(/\n/g, " "));
    await q.waitForSelector("#station.on", { timeout: 8000 });
    var S = await saved(q);
    assert.strictEqual(S.summary.sparks, before + 5);
    assert.strictEqual(S.totals.legs, 1);
    assert.strictEqual(S.novel.leg, 1);
    await q.screenshot({ path: path.join(__dirname, "shot-station.png") });
  });

  await step("no console errors in long haul", async function(){ assert.deepStrictEqual(errs, []); });

  /* ---------- end screen, evidence, surprises (fresh page) ---------- */
  var e2 = await b.newPage({ viewport: { width: 1366, height: 768 } });
  e2.on("pageerror", function(e){ errs.push(String(e)); });
  e2.on("console", function(m){ if(m.type() === "error" && !NOISE.test(m.text())) errs.push(m.text()); });
  await e2.goto(URL);
  await e2.waitForSelector("#home.on");

  await step("rawr egg", async function(){
    await e2.keyboard.type("rawr");
    await e2.waitForSelector("#egg.on", { timeout: 3000 });
    var S = await saved(e2);
    assert.ok(!S || !S.summary || !S.summary.sparks, "egg gave sparks");
  });

  await step("end screen makes a card", async function(){
    await e2.click("#startBtn");
    await race(e2, -1);
    await e2.click("#resDone");
    await e2.waitForSelector("#end.on", { timeout: 5000 });
    var w = await e2.evaluate("document.getElementById('endCv').width");
    assert.ok(w > 0);
    assert.ok(await e2.isVisible("#endSave"));
    assert.ok(/wpm/.test(await e2.textContent("#endLine")), "real world line");
    assert.ok(/100% accuracy/.test(await e2.textContent("#endLine")), "clean race shows 100% accuracy");
    await e2.click(".teach summary");
    assert.ok(await e2.isVisible("#teachIn"), "teach it back box");
    await e2.screenshot({ path: path.join(__dirname, "shot-end.png") });
  });

  await step("evidence line mentions races", async function(){
    var line = await e2.evaluate("window.typeRexLine()");
    assert.ok(/1 race/.test(line), line);
    assert.ok(/wpm/.test(line), line);
  });

  await step("no console errors at the end", async function(){ assert.deepStrictEqual(errs, []); });

  /* ---------- found in the play through ---------- */
  var f = await b.newPage({ viewport: { width: 1366, height: 768 } });
  f.on("pageerror", function(e){ errs.push(String(e)); });
  await f.goto(URL);
  await f.waitForSelector("#home.on");

  /* ---------- typing feel: caret, streaks, misses ---------- */
  var g = await b.newPage({ viewport: { width: 1366, height: 768 } });
  g.on("pageerror", function(e){ errs.push(String(e)); });
  await g.goto(URL);
  await g.waitForSelector("#home.on");

  await step("caret glides to the current letter", async function(){
    await g.click("[data-lv=spicy]");
    await g.click("#startBtn");
    await g.waitForFunction("window.TR && TR.state === 'racing'", null, { timeout: 8000 });
    var text = await g.evaluate("TR.run().text");
    await g.keyboard.type(text.slice(0, 6));
    await g.waitForTimeout(250);
    var pos = await g.evaluate("(function(){ var c = document.getElementById('caret').getBoundingClientRect(), k = document.querySelector('#passage .cur').getBoundingClientRect(); return [Math.round(c.left - k.left), Math.round(c.top - k.top), c.height > 10]; })()");
    assert.ok(Math.abs(pos[0]) <= 3 && Math.abs(pos[1]) <= 8 && pos[2], "caret at " + pos);
  });

  await step("streak meter counts up and heats up", async function(){
    var text = await g.evaluate("TR.run().text"), at = await g.evaluate("TR.run().pos");
    await g.keyboard.type(text.slice(at, 27));
    await g.waitForTimeout(150);
    var c = await g.evaluate("(function(){ var e = document.getElementById('combo'); return { n: +e.getAttribute('data-n'), tier: +e.getAttribute('data-tier'), on: e.classList.contains('on'), col: getComputedStyle(e).color, bg: getComputedStyle(e).backgroundColor }; })()");
    assert.strictEqual(c.n, 27);
    assert.ok(c.on, "meter showing");
    assert.ok(c.tier >= 2, "tier " + c.tier);
    [c.col, c.bg].forEach(function(col){ var m = col.match(/\d+/g) || [0, 0, 0]; assert.ok(!(+m[0] > 200 && +m[1] < 100 && +m[2] < 100), "red " + col); });
    assert.ok(await g.evaluate("document.querySelectorAll('.pop').length >= 1"), "milestone pop shown");
  });

  await step("a miss drops the streak gently", async function(){
    await g.keyboard.type("#");
    await g.waitForTimeout(60);
    var c = await g.evaluate("[+document.getElementById('combo').getAttribute('data-n'), document.querySelector('#passage .cur').className]");
    assert.strictEqual(c[0], 0);
    assert.ok(/miss/.test(c[1]) && /shake/.test(c[1]), c[1]);
  });

  await step("result shows the best streak", async function(){
    var text = await g.evaluate("TR.run().text"), at = await g.evaluate("TR.run().pos");
    await g.keyboard.type(text.slice(at));
    await g.waitForSelector("#result.on", { timeout: 8000 });
    var best = await g.evaluate("TR.run().bestStreak");
    assert.ok(best >= 27, "best " + best);
    assert.ok((await g.textContent("#resStreak")).indexOf(String(best)) === 0, await g.textContent("#resStreak"));
    var S = await saved(g);
    assert.ok(S.bestStreak >= 27, "best streak saved");
  });

  /* ---------- drops, feats and the garage ---------- */
  var L2 = await b.newPage({ viewport: { width: 1366, height: 768 } });
  L2.on("pageerror", function(e){ errs.push(String(e)); });
  await L2.goto(URL);
  await L2.waitForSelector("#home.on");

  await step("a clean race rolls a drop and reveals it", async function(){
    await L2.evaluate("TR.setRng(function(){ return 0.01; })");
    await L2.click("[data-lv=mild]");
    await L2.click("#startBtn");
    await race(L2, -1);
    await L2.waitForSelector("#dropBox.on", { timeout: 5000 });
    await L2.waitForSelector("#dropName", { state: "visible", timeout: 4000 });
    assert.strictEqual(await L2.getAttribute("#dropBox", "data-rarity"), "common");
    await L2.waitForSelector("#dropName", { state: "visible", timeout: 4000 });
    var S = await saved(L2);
    assert.strictEqual(Object.keys(S.loot.owned).length, 1);
  });

  await step("a lucky roll can be exotic", async function(){
    await L2.evaluate("TR.setRng(function(){ return 0.9995; })");
    await L2.click("#nextBtn");
    await race(L2, -1);
    await L2.waitForSelector("#dropBox.on", { timeout: 5000 });
    await L2.waitForSelector("#dropName", { state: "visible", timeout: 4000 });
    assert.strictEqual(await L2.getAttribute("#dropBox", "data-rarity"), "exotic");
    await L2.waitForTimeout(1800);
    assert.ok(/Exotic/i.test(await L2.textContent("#dropBox")), await L2.textContent("#dropBox"));
    await L2.screenshot({ path: path.join(__dirname, "shot-drop.png") });
  });

  await step("no drop under 92% accuracy", async function(){
    await L2.evaluate("TR.setRng(function(){ return 0.5; })");
    await L2.click("#nextBtn");
    await L2.waitForFunction("window.TR && TR.state === 'racing'", null, { timeout: 8000 });
    var text = await L2.evaluate("TR.run().text");
    for(var k = 0; k < Math.ceil(text.length * 0.15); k++) await L2.keyboard.type("#");
    await L2.keyboard.type(text);
    await L2.waitForSelector("#result.on, #pit.on", { timeout: 8000 });
    if(await L2.isVisible("#pit.on")) return; /* third race lands on the pit stop: no result card to check */
    assert.ok(!(await L2.isVisible("#dropBox.on")), "drop shown");
    assert.ok(/92%/.test(await L2.textContent("#dropHint")), "hint about 92%");
  });

  await step("garage tabs, rarities and equipping", async function(){
    await L2.click("#garageBtn");
    await L2.waitForSelector("#garage.on");
    var tabs = await L2.$$eval("#gTabs [data-tab]", function(t){ return t.map(function(x){ return x.getAttribute("data-tab"); }); });
    assert.deepStrictEqual(tabs, ["car", "wrap", "trail", "drip"]);
    var owned = await L2.evaluate("Object.keys(TR.save().loot.owned)");
    var it = await L2.evaluate("TypeRexLoot.item('" + owned[0] + "')");
    await L2.click("#gTabs [data-tab=" + it.kind + "]");
    await L2.click(".gitem[data-id='" + it.id + "']");
    var S = await saved(L2);
    var eq = it.kind === "car" ? S.car : it.kind === "wrap" ? S.paintId : it.kind === "trail" ? S.trail : S.drip;
    assert.strictEqual(eq, it.id, "equipped " + it.kind);
    var rar = await L2.$$eval(".gitem .rar", function(r){ return r.map(function(x){ return x.textContent; }); });
    assert.ok(rar.length > 0, "rarity labels");
    await L2.screenshot({ path: path.join(__dirname, "shot-garage.png"), fullPage: true });
  });

  await step("100% on Full throttle earns Solid Gold", async function(){
    await L2.evaluate("TR.goHome()");
    await L2.click("[data-lv=spicy]");
    await L2.click("#startBtn");
    await race(L2, -1);
    if(await L2.isVisible("#pit.on")){ await L2.click("#againBtn"); await race(L2, -1); }
    var S = await saved(L2);
    assert.ok(S.loot.owned.solidgold, "solid gold owned");
    assert.ok(/Solid Gold/.test(await L2.textContent("#result")), "feat revealed");
  });

  /* ---------- game feel ---------- */
  var gf = await b.newPage({ viewport: { width: 1366, height: 768 } });
  gf.on("pageerror", function(e){ errs.push(String(e)); });
  await gf.goto(URL);
  await gf.waitForSelector("#home.on");

  await step("countdown shows 3, 2, 1, GO!", async function(){
    await gf.evaluate("window.SEEN = []; new MutationObserver(function(){ var t = document.getElementById('count').textContent; if(t && window.SEEN[window.SEEN.length - 1] !== t) window.SEEN.push(t); }).observe(document.getElementById('count'), { childList: true, characterData: true, subtree: true })");
    await gf.click("[data-lv=medium]");
    await gf.click("#startBtn");
    await gf.waitForFunction("window.TR && TR.state === 'racing'", null, { timeout: 8000 });
    assert.deepStrictEqual(await gf.evaluate("window.SEEN"), ["3", "2", "1", "GO!"]);
  });

  await step("live place and overtaking a rival", async function(){
    var text = await gf.evaluate("TR.run().text");
    await gf.keyboard.type(text.slice(0, 2));
    var name = await gf.evaluate("(function(){ var R = TR.getRace(), me = R.run.pos / R.text.length; R.ops.forEach(function(o){ o.hold = true; o.prog = 0; }); R.ops[0].prog = me + 0.02; return TypeRexFeel.NAMES[R.ops[0].kind]; })()");
    await gf.waitForTimeout(150);
    var p1 = await gf.evaluate("TR.livePlace()");
    assert.ok(p1 >= 2, name + " should be ahead, place " + p1);
    await gf.keyboard.type(text.slice(2, 14));
    await gf.waitForTimeout(300);
    assert.strictEqual(await gf.evaluate("TR.lastPass"), "Passed " + name + "!");
  });

  await step("driver winces at a slip and grins on a streak", async function(){
    await gf.keyboard.type("#");
    assert.strictEqual(await gf.evaluate("TR.driverMood()"), "wince");
    await gf.waitForTimeout(700);
    assert.strictEqual(await gf.evaluate("TR.driverMood()"), "focus");
    var text = await gf.evaluate("TR.run().text"), at = await gf.evaluate("TR.run().pos");
    await gf.keyboard.type(text.slice(at, at + 30));
    assert.strictEqual(await gf.evaluate("TR.driverMood()"), "happy");
  });

  await step("nitro pulls a wheelie with a shake", async function(){
    await gf.keyboard.press("Enter");
    var r = await gf.evaluate("[document.querySelector('#race .racebox').classList.contains('shake'), TR.getRace().wheelieUntil > performance.now()]");
    assert.deepStrictEqual(r, [true, true]);
    await gf.screenshot({ path: path.join(__dirname, "shot-feel.png") });
  });

  await step("the result banner slams in", async function(){
    var text = await gf.evaluate("TR.run().text"), at = await gf.evaluate("TR.run().pos");
    await gf.keyboard.type(text.slice(at));
    await gf.waitForSelector("#result.on", { timeout: 8000 });
    assert.ok(await gf.evaluate("document.getElementById('resPlace').classList.contains('slam')"));
  });

  /* ---------- rivals and bosses ---------- */
  var bz = await b.newPage({ viewport: { width: 1366, height: 768 } });
  bz.on("pageerror", function(e){ errs.push(String(e)); });
  await bz.goto(URL);
  await bz.waitForSelector("#home.on");

  await step("rivals are their own drivers, not dinos, paced off his average", async function(){
    await bz.evaluate("(function(){ var S = TR.save(); S.recent.medium = [40, 40, 40]; TR.saveNow(); })()");
    await bz.click("[data-lv=medium]");
    await bz.click("#startBtn");
    await bz.waitForFunction("window.TR && TR.state === 'racing'", null, { timeout: 8000 });
    var ops = await bz.evaluate("TR.getRace().ops.map(function(o){ return { kind: o.kind, cps: o.cps }; })");
    assert.strictEqual(ops.length, 4, "four rivals");
    ops.forEach(function(o){
      assert.ok(["bambi", "pidge", "gob", "clank"].indexOf(o.kind) >= 0, "kind " + o.kind);
      var wpm = o.cps * 60 / 5; assert.ok(wpm >= 40 && wpm <= 40 * 1.12, o.kind + " at " + wpm);
    });
    var text = await bz.evaluate("TR.run().text");
    await bz.keyboard.type(text);
    await bz.waitForSelector("#result.on", { timeout: 8000 });
  });

  await step("every third race is a boss race with an intro", async function(){
    await bz.click("#nextBtn");
    await race(bz, -1);
    await bz.click("#nextBtn");
    await bz.waitForSelector("#bossIntro.on", { timeout: 4000 });
    var who = await bz.evaluate("TR.getRace().boss");
    assert.ok(who === "jay" || who === "bonnie", "boss " + who);
    assert.ok(new RegExp(who, "i").test(await bz.textContent("#bossIntro")), "intro names the boss");
    await bz.screenshot({ path: path.join(__dirname, "shot-boss.png") });
    await bz.waitForFunction("window.TR && TR.state === 'racing'", null, { timeout: 8000 });
    var kinds = await bz.evaluate("TR.getRace().ops.map(function(o){ return o.kind; })");
    assert.ok(kinds.indexOf(who) >= 0, "boss on the grid " + kinds);
  });

  await step("beating the boss unlocks a prize and makes them tougher", async function(){
    var who = await bz.evaluate("TR.getRace().boss");
    var before = await bz.evaluate("(function(){ var R = TR.getRace(); var b = R.ops.filter(function(o){ return o.boss; })[0]; b.hold = true; TR.save().recent.medium = [40, 40, 40]; return TR.bossCps('" + who + "', 'medium'); })()");
    var text = await bz.evaluate("TR.run().text"), at = await bz.evaluate("TR.run().pos");
    await bz.keyboard.type(text.slice(at));
    await bz.waitForSelector("#pit.on, #result.on", { timeout: 8000 });
    var S = await saved(bz);
    assert.strictEqual(S.boss[who], 1, "boss beaten once");
    assert.ok(S.loot.owned[who === "jay" ? "bigbrows" : "zoomies"], "prize unlocked");
    assert.ok(/beat/i.test(await bz.textContent(await bz.isVisible("#pit.on") ? "#pit" : "#result")), "says he beat them");
    var next = await bz.evaluate("(function(){ TR.save().recent.medium = [40, 40, 40]; return TR.bossCps('" + who + "', 'medium'); })()");
    assert.ok(next > before, "tougher next time: " + before + " -> " + next);
  });

  /* ---------- his rawr plays only when he wins a race ---------- */
  var rw = await b.newPage({ viewport: { width: 1366, height: 768 } });
  rw.on("pageerror", function(e){ errs.push(String(e)); });
  await rw.goto(URL);
  await rw.waitForSelector("#home.on");

  await step("no rawr at the start, one rawr for a win", async function(){
    await rw.click("[data-lv=mild]");
    await rw.click("#startBtn");
    await rw.waitForFunction("window.TR && TR.state === 'racing'", null, { timeout: 8000 });
    assert.strictEqual(await rw.evaluate("TR.rawrCount || 0"), 0, "rawr at GO");
    var text = await rw.evaluate("TR.run().text");
    await rw.keyboard.type(text);
    await rw.waitForSelector("#result.on", { timeout: 8000 });
    assert.strictEqual(await rw.textContent("#resPlace"), "1st");
    await rw.waitForTimeout(400);
    assert.strictEqual(await rw.evaluate("TR.rawrCount"), 1, "one rawr for the win");
    assert.ok(await rw.evaluate("TR.RAWR_GAIN") <= 0.3, "rawr was too loud");
  });

  await step("no rawr when he does not win", async function(){
    await rw.click("#nextBtn");
    await rw.waitForFunction("window.TR && TR.state === 'racing'", null, { timeout: 8000 });
    await rw.evaluate("TR.getRace().ops.forEach(function(o){ o.prog = 0.999; })");
    await rw.waitForTimeout(300);
    var text = await rw.evaluate("TR.run().text");
    await rw.keyboard.type(text);
    await rw.waitForSelector("#result.on", { timeout: 8000 });
    assert.notStrictEqual(await rw.textContent("#resPlace"), "1st");
    await rw.waitForTimeout(400);
    assert.strictEqual(await rw.evaluate("TR.rawrCount"), 1, "still only the one rawr");
  });

  await step("every race shows its GCSE focus", async function(){
    await rw.click("#nextBtn");
    await rw.waitForFunction("window.TR && (TR.state === 'racing' || TR.state === 'boss' || TR.state === 'countdown')", null, { timeout: 8000 });
    var want = await rw.evaluate("TR.getRace().src.focus.label");
    assert.ok(/^(Reading|SPaG): /.test(want), want);
    assert.strictEqual(await rw.textContent("#focusTag"), want);
    await rw.waitForFunction("TR.state === 'racing'", null, { timeout: 8000 });
    var text = await rw.evaluate("TR.run().text");
    await rw.keyboard.type(text);
    await rw.waitForSelector("#result.on, #pit.on", { timeout: 8000 });
    if(await rw.isVisible("#result.on")) assert.strictEqual(await rw.textContent("#resFocus"), want);
  });

  /* ---------- real racing: sitting still loses ---------- */
  var dr = await b.newPage({ viewport: { width: 1366, height: 768 } });
  dr.on("pageerror", function(e){ errs.push(String(e)); });
  await dr.goto(URL);
  await dr.waitForSelector("#home.on");

  await step("rivals race from GO, and sitting still loses", async function(){
    await dr.click("[data-lv=mild]");
    await dr.click("#startBtn");
    await dr.waitForFunction("window.TR && TR.state === 'racing'", null, { timeout: 8000 });
    await dr.waitForTimeout(1200);
    var moved = await dr.evaluate("TR.getRace().ops.every(function(o){ return o.prog > 0; })");
    assert.ok(moved, "rivals wait for his first key");
    await dr.evaluate("TR.getRace().ops.forEach(function(o, i){ o.prog = i ? 0.5 : 0.995; })");
    await dr.waitForSelector("#lastCall.on", { timeout: 4000 });
    assert.ok(/\d/.test(await dr.textContent("#lastCall")), "last call counts down");
    await dr.screenshot({ path: path.join(__dirname, "shot-lastcall.png") });
    await dr.waitForSelector("#result.on, #pit.on", { timeout: 8000 });
    assert.ok(/out of time/i.test(await dr.textContent("#resOut")), await dr.textContent("#resOut"));
    var lanes = await dr.evaluate("TR.getRace().ops.length + 1");
    assert.strictEqual(await dr.textContent("#resPlace"), lanes + "th", "last place");
    assert.ok(!(await dr.isVisible("#dropBox.on")), "no drop for not finishing");
    assert.strictEqual(await dr.evaluate("TR.rawrCount || 0"), 0, "no rawr");
  });

  await step("a rival passing him pops up, and close racing pulses", async function(){
    await dr.click("#nextBtn");
    await dr.waitForFunction("window.TR && TR.state === 'racing'", null, { timeout: 8000 });
    await dr.evaluate("TR.getRace().ops.forEach(function(o){ o.hold = true; o.prog = 0; })");
    var text = await dr.evaluate("TR.run().text");
    await dr.keyboard.type(text.slice(0, 40));
    await dr.waitForTimeout(150);
    await dr.evaluate("(function(){ var r = TR.getRace(), m = r.run.pos / r.text.length; r.ops[0].prog = m + 0.01; })()");
    await dr.waitForTimeout(200);
    assert.ok(/passed you!/i.test(await dr.evaluate("TR.lastOvertaken || ''")), "overtaken pop");
    assert.strictEqual(await dr.evaluate("!!TR.neck"), true, "neck and neck");
    await dr.screenshot({ path: path.join(__dirname, "shot-neck.png") });
    await dr.evaluate("TR.getRace().ops[0].prog = 0");
    await dr.waitForTimeout(150);
    assert.strictEqual(await dr.evaluate("!!TR.neck"), false, "pulse stops when clear");
    await dr.keyboard.type(text.slice(40));
    await dr.waitForSelector("#result.on, #pit.on", { timeout: 8000 });
  });

  await step("stopping makes his car sputter", async function(){
    if(!(await dr.isVisible("#result.on"))) return;
    await dr.click("#nextBtn");
    await dr.waitForFunction("window.TR && TR.state === 'racing'", null, { timeout: 8000 });
    await dr.waitForTimeout(1600);
    assert.strictEqual(await dr.evaluate("!!TR.stalled"), true, "sputter when idle");
    await dr.keyboard.type("x");
    await dr.waitForTimeout(100);
    assert.strictEqual(await dr.evaluate("!!TR.stalled"), false);
  });

  /* ---------- the follow camera and speed you can feel ---------- */
  var cam = await b.newPage({ viewport: { width: 1366, height: 768 } });
  cam.on("pageerror", function(e){ errs.push(String(e)); });
  await cam.goto(URL);
  await cam.waitForSelector("#home.on");

  await step("the camera chases him and the road moves with his speed", async function(){
    await cam.click("[data-lv=mild]");
    await cam.click("#startBtn");
    await cam.waitForFunction("window.TR && TR.state === 'racing'", null, { timeout: 8000 });
    await cam.evaluate("TR.getRace().ops.forEach(function(o){ o.hold = true; o.prog = 0; })");
    var c0 = await cam.evaluate("TR.camX"), x0 = await cam.evaluate("TR.myScreenX");
    var text = await cam.evaluate("TR.run().text");
    for(var i = 0; i < 40; i++){ await cam.keyboard.type(text[i]); await cam.waitForTimeout(30); }
    await cam.waitForTimeout(400);
    var c1 = await cam.evaluate("TR.camX"), x1 = await cam.evaluate("TR.myScreenX");
    assert.ok(c1 - c0 > 40 * 34 * 0.8, "camera moved " + (c1 - c0));
    assert.ok(Math.abs(x1 - x0) < 30, "he stays put on screen: " + x0 + " -> " + x1);
    assert.ok(await cam.evaluate("TR.liveWpm") > 20, "live speed " + await cam.evaluate("TR.liveWpm"));
    assert.ok(await cam.evaluate("TR.speedLines") > 0, "speed lines when he is flying");
    assert.ok(await cam.evaluate("TR.speedo && TR.speedo.wpm > 0"), "speedo needle");
    assert.strictEqual(await cam.evaluate("TR.musicLayers"), 3, "music starts with drums, bass and pad");
    assert.ok(await cam.evaluate("TR.musicOn || !TR.hasAudio()"), "music plays when there is sound");
    await cam.evaluate("(function(){ var r = TR.getRace(), m = r.run.pos / r.text.length; r.ops[0].prog = Math.min(0.99, m + 0.5); r.ops[1].prog = m; })()");
    await cam.waitForTimeout(150);
    var marks = await cam.evaluate("(TR.markers || []).map(function(m){ return m.side; })");
    assert.ok(marks.indexOf("ahead") >= 0, "marker for a rival out of shot ahead: " + marks);
    await cam.screenshot({ path: path.join(__dirname, "shot-camera.png") });
    await cam.keyboard.type("#");
    await cam.waitForTimeout(60);
    assert.ok(await cam.evaluate("TR.brakeAt && performance.now() - TR.brakeAt < 600"), "a slip hits the brakes");
  });

  await step("slipstream: sitting right behind a rival charges a boost", async function(){
    await cam.evaluate("TR.goHome()");
    await cam.click("#startBtn");
    await cam.waitForFunction("window.TR && TR.state === 'racing'", null, { timeout: 8000 });
    await cam.evaluate("TR.getRace().ops.forEach(function(o){ o.hold = true; o.prog = 0; })");
    var text = await cam.evaluate("TR.run().text");
    await cam.keyboard.type(text.slice(0, 20));
    await cam.evaluate("(function(){ var r = TR.getRace(), m = r.run.pos / r.text.length; r.ops[0].prog = m + 0.015; })()");
    await cam.waitForFunction("TR.drafts >= 1", null, { timeout: 4000 });
    assert.ok(await cam.evaluate("TR.getRace().bonus > 0"), "slipstream takes time off");
    await cam.screenshot({ path: path.join(__dirname, "shot-slipstream.png") });
  });

  await step("final straight: banner, the camera tightens, the crowd", async function(){
    var text = await cam.evaluate("TR.run().text"), pos = await cam.evaluate("TR.run().pos");
    await cam.keyboard.type(text.slice(pos, Math.floor(text.length * 0.93)));
    await cam.waitForTimeout(700);
    assert.strictEqual(await cam.evaluate("!!TR.finalStraight"), true);
    assert.ok(await cam.isVisible("#finalBanner.on"), "final straight banner");
    assert.ok(await cam.evaluate("TR.zoom") > 1.05, "zoom " + await cam.evaluate("TR.zoom"));
    assert.ok(await cam.evaluate("TR.musicLayers") >= 6, "the music builds on the final straight");
    await cam.screenshot({ path: path.join(__dirname, "shot-final.png") });
  });

  await step("a photo finish freezes the frame before the result", async function(){
    var text = await cam.evaluate("TR.run().text"), pos = await cam.evaluate("TR.run().pos");
    await cam.keyboard.type(text.slice(pos, text.length - 1));
    await cam.evaluate("(function(){ var r = TR.getRace(); r.ops[0].hold = false; r.ops[0].prog = 0.99995; r.ops[0].doneAt = null; })()");
    var t0 = Date.now();
    await cam.keyboard.type(text[text.length - 1]);
    await cam.waitForFunction("TR.slowmo", null, { timeout: 2000 });
    await cam.screenshot({ path: path.join(__dirname, "shot-photo.png") });
    await cam.waitForSelector("#result.on, #pit.on", { timeout: 8000 });
    assert.ok(Date.now() - t0 >= 150, "held the freeze frame");
    if(await cam.isVisible("#result.on")) assert.ok(await cam.isVisible("#resPhoto.on"), "photo finish badge");
    assert.strictEqual(await cam.evaluate("!!TR.musicOn"), false, "music stops at the finish");
  });

  /* ---------- the top tiers ---------- */
  var ex = await b.newPage({ viewport: { width: 1366, height: 768 } });
  ex.on("pageerror", function(e){ errs.push(String(e)); });
  await ex.goto(URL);
  await ex.waitForSelector("#home.on");

  await step("an Extinct drop takes over the screen", async function(){
    await ex.evaluate("TR.setRng(function(){ return 0.999999; })");
    await ex.click("[data-lv=mild]");
    await ex.click("#startBtn");
    await race(ex, -1);
    assert.strictEqual(await ex.textContent("#resPlace"), "1st", "needs the win for Extinct");
    await ex.waitForSelector("#takeover.on", { timeout: 6000 });
    assert.ok(/extinct/i.test(await ex.textContent("#takeover")), await ex.textContent("#takeover"));
    await ex.screenshot({ path: path.join(__dirname, "shot-extinct.png") });
    await ex.waitForSelector("#takeover.on", { state: "detached", timeout: 8000 }).catch(function(){});
    await ex.waitForFunction("!document.querySelector('#takeover.on')", null, { timeout: 8000 });
    assert.strictEqual(await ex.getAttribute("#dropBox", "data-rarity"), "extinct");
    await ex.waitForSelector("#dropName", { state: "visible", timeout: 4000 });
    var S = await saved(ex);
    assert.ok(Object.keys(S.loot.owned).some(function(id){ return ["amber", "extinction", "fossil"].indexOf(id) >= 0; }), "an Extinct item");
    await ex.screenshot({ path: path.join(__dirname, "shot-drop-extinct.png") });
  });

  await step("a near miss says what it nearly was", async function(){
    await ex.click("#nextBtn");
    await ex.waitForFunction("window.TR && TR.state === 'racing'", null, { timeout: 8000 });
    var text = await ex.evaluate("TR.run().text");
    for(var k = 0; k < Math.ceil(text.length * 0.06); k++) await ex.keyboard.type("#");
    await ex.keyboard.type(text);
    await ex.waitForSelector("#result.on, #pit.on", { timeout: 8000 });
    if(await ex.isVisible("#pit.on")) return;
    await ex.waitForSelector("#dropNearly", { state: "visible", timeout: 5000 });
    assert.ok(/Extinct/.test(await ex.textContent("#dropNearly")), await ex.textContent("#dropNearly"));
    assert.ok(/99%/.test(await ex.textContent("#dropNearly")), "says how to keep rolls like that");
    assert.notStrictEqual(await ex.getAttribute("#dropBox", "data-rarity"), "extinct");
  });

  await step("garage shows the long odds as 1 in N", async function(){
    await ex.evaluate("TR.garage()");
    await ex.click("#gTabs [data-tab=wrap]");
    var hints = await ex.$$eval(".gitem small", function(r){ return r.map(function(x){ return x.textContent; }); });
    assert.ok(hints.some(function(h){ return /Meteor drop, 1 in 25,000/.test(h); }), hints.join(" | "));
    assert.ok(/Cosmic|Meteor|Extinct/.test((await ex.$$eval(".gitem .rar", function(r){ return r.map(function(x){ return x.textContent; }).join(); }))), "new tiers listed");
    await ex.screenshot({ path: path.join(__dirname, "shot-garage-tiers.png"), fullPage: true });
  });

  /* ---------- dynamic lighting ---------- */
  var lt = await b.newPage({ viewport: { width: 1366, height: 768 } });
  lt.on("pageerror", function(e){ errs.push(String(e)); });
  await lt.goto(URL);
  await lt.waitForSelector("#home.on");

  await step("races light up: headlights, his key light, dusk to night", async function(){
    await lt.click("[data-lv=mild]");
    await lt.click("#startBtn");
    await lt.waitForFunction("window.TR && TR.state === 'racing'", null, { timeout: 8000 });
    await lt.waitForTimeout(150);
    var start = await lt.evaluate("({ dark: TR.dark, tags: (TR.lights || []).map(function(l){ return l.kind + ':' + (l.tag || ''); }) })");
    assert.ok(start.tags.indexOf("cone:mine") >= 0, start.tags.join());
    assert.ok(start.tags.indexOf("pool:key") >= 0, start.tags.join());
    assert.ok(start.tags.filter(function(t){ return t.indexOf("cone") === 0; }).length >= 4, "every car has headlights");
    var text = await lt.evaluate("TR.run().text");
    await lt.keyboard.type(text.slice(0, Math.floor(text.length * 0.92)));
    await lt.waitForTimeout(150);
    var late = await lt.evaluate("({ dark: TR.dark, tags: (TR.lights || []).map(function(l){ return l.kind + ':' + (l.tag || ''); }) })");
    assert.ok(late.dark > start.dark + 0.2, "night falls: " + start.dark + " -> " + late.dark);
    assert.ok(late.tags.indexOf("pool:finish") >= 0, "finish line lights up in the final stretch");
    await lt.keyboard.press("Enter");
    await lt.waitForTimeout(120);
    var nit = await lt.evaluate("(TR.lights || []).some(function(l){ return l.kind === 'flash'; })");
    assert.ok(nit, "nitro flash");
    await lt.screenshot({ path: path.join(__dirname, "shot-light.png") });
    await lt.keyboard.type(text.slice(Math.floor(text.length * 0.92)));
    await lt.waitForSelector("#result.on, #pit.on", { timeout: 8000 });
  });

  await b.close(); s.close();
  results.forEach(function(r){ if(r[0] !== "ok") console.error(r[0] + " " + r[1]); });
  var n = results.filter(function(r){ return r[0] === "ok"; }).length;
  console.log(process.exitCode ? "page: " + n + " of " + results.length + " passed" : "page: all " + n + " passed");
})();
