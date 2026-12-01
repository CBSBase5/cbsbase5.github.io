/* Type Rex art test: draws every piece on the art sheet, fails on any console error,
   saves art.png next to this file. Run: node lp/type-rex/_build/test_art.js */
var serve = require("./serve.js"), path = require("path"), assert = require("assert");
(async function(){
  var s = await serve(), b = await serve.launch(), errs = [];
  try{
    var p = await b.newPage({ viewport: { width: 1400, height: 1000 } });
    p.on("pageerror", function(e){ errs.push(String(e)); });
    p.on("console", function(m){ if(m.type() === "error") errs.push(m.text()); });
    await p.goto(s.url + "/lp/type-rex/_build/art_sheet.html");
    await p.waitForFunction("window.ARTDONE === true", null, { timeout: 10000 });
    var info = await p.evaluate("({ cars: TypeRexArt.cars.length, silly: TypeRexArt.cars.some(function(c){ return c.silly; }), poses: window.POSES, wraps: TypeRexArt.paints.length, trails: TypeRexArt.trails.length, drips: TypeRexArt.drips.length, lootDrawn: window.LOOTDRAWN })");
    assert.ok(info.cars >= 18, "cars " + info.cars);
    assert.ok(info.wraps >= 14, "wraps " + info.wraps);
    assert.ok(info.trails >= 9, "trails " + info.trails);
    assert.ok(info.drips >= 7, "drips " + info.drips);
    assert.strictEqual(info.lootDrawn, true, "every loot item has art");
    var moods = await p.evaluate("[TypeRexArt.moods, window.MOODSDRAWN]");
    assert.deepStrictEqual(moods[0], ["focus", "happy", "wince", "rawr"]);
    assert.strictEqual(moods[1], 12, "dino, Jay and Bonnie in every mood");
    assert.ok(info.silly, "a silly car");
    assert.deepStrictEqual(info.poses, ["drive", "rawr", "wave", "lean"]);
    var card = await p.evaluate("(function(){ var c = TypeRexArt.card({ mode: 'track', wpm: 34, acc: 97, car: 'comet', paint: 0, line: 'Rush hour' }); return [c.width, c.height]; })()");
    assert.deepStrictEqual(card, [1200, 675]);
    await p.screenshot({ path: path.join(__dirname, "art.png"), fullPage: true });
    assert.deepStrictEqual(errs, []);
    console.log("art: all passed");
  }catch(e){ console.error("FAIL art: " + e.message); process.exitCode = 1; }
  await b.close(); s.close();
})();
