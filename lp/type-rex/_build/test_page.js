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

  await b.close(); s.close();
  results.forEach(function(r){ if(r[0] !== "ok") console.error(r[0] + " " + r[1]); });
  var n = results.filter(function(r){ return r[0] === "ok"; }).length;
  console.log(process.exitCode ? "page: " + n + " of " + results.length + " passed" : "page: all " + n + " passed");
})();
