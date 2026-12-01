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
    assert.ok(info.cars >= 19, "cars " + info.cars);
    assert.ok(info.wraps >= 17, "wraps " + info.wraps);
    assert.ok(info.trails >= 13, "trails " + info.trails);
    assert.ok(info.drips >= 10, "drips " + info.drips);
    assert.strictEqual(info.lootDrawn, true, "every loot item has art");
    var moods = await p.evaluate("[TypeRexArt.moods, window.MOODSDRAWN]");
    assert.deepStrictEqual(moods[0], ["focus", "happy", "wince", "rawr"]);
    assert.strictEqual(moods[1], 12, "dino, Jay and Bonnie in every mood");
    assert.ok(info.silly, "a silly car");
    assert.deepStrictEqual(info.poses, ["drive", "rawr", "wave", "lean"]);
    /* Jay's haircut (Dec 2026): skin fade on the sides, messy on top */
    var hair = await p.evaluate("(function(){ var cv = document.createElement('canvas'); cv.width = 200; cv.height = 200; var c = cv.getContext('2d'); c.fillStyle = '#2a1446'; c.fillRect(0, 0, 200, 200); TypeRexArt.jay(c, 100, 110, 2, 'focus');" +
      " function px(x, y){ var d = c.getImageData(100 + x * 2, 110 + y * 2, 1, 1).data; return d[0] + d[1] + d[2]; } function rgb(x, y){ var d = c.getImageData(100 + x * 2, 110 + y * 2, 1, 1).data; return [d[0], d[1], d[2]]; } return { temple: px(-21, -12), top: px(0, -34), chin: rgb(0, 23), jaw: rgb(-14, 16), below: rgb(0, 33) }; })()");
    /* and a short ginger beard (Dec 2026) */
    [hair.chin, hair.jaw].forEach(function(q){ assert.ok(q[0] > 150 && q[1] > 60 && q[1] < 140 && q[2] < 80, "ginger beard missing, pixel " + q); });
    var gingerish = function(q){ return q[0] > 110 && q[0] > q[1] * 1.6 && q[2] < 70; };
    assert.ok(!gingerish(hair.below), "beard should be short, ginger below the chin " + hair.below);
    assert.ok(hair.temple > 380, "sides should be faded to skin, got " + hair.temple);
    assert.ok(hair.top < 330, "top should be hair, got " + hair.top);
    /* the dino's visual bits work: brows show, sweat shows, shades cover the lenses, the crown leaves the bobble, headphones sit on the head */
    var dino = await p.evaluate("(function(){ function draw(pose, mood, drip){ var cv = document.createElement('canvas'); cv.width = 400; cv.height = 400; var c = cv.getContext('2d'); c.fillStyle = '#ffffff'; c.fillRect(0, 0, 400, 400); TypeRexArt.dino(c, 180, 300, 2, pose, drip, mood);" +
      " return function(x, y){ var d = c.getImageData(Math.round(180 + x * 2), Math.round(300 + y * 2), 1, 1).data; return [d[0], d[1], d[2]]; }; }" +
      " var f = draw('drive', 'focus', null), w = draw('drive', 'wince', null), sh = draw('drive', 'focus', 'shades'), cr = draw('drive', 'happy', 'crown'), hp = draw('drive', 'happy', 'headphones');" +
      " return { gap: f(-30, 8), brow: f(36, -57), sweat: w(5, -49), lens: sh(37, -54.5), bobble: cr(27, -98), cup: hp(-1, -42), rivals: ['bambi', 'pidge', 'gob', 'clank'].every(function(k){ return typeof TypeRexArt[k] === 'function'; }) }; })()");
    var sum = function(p){ return p[0] + p[1] + p[2]; };
    assert.ok(dino.gap[0] < 80 && dino.gap[2] > 80 && dino.gap[2] < 200, "gap where the tail meets the body, pixel " + dino.gap);
    assert.ok(sum(dino.brow) < 160, "brows hidden, pixel " + dino.brow);
    assert.ok(dino.sweat[2] > 170 && dino.sweat[0] < 140, "sweat drop hidden, pixel " + dino.sweat);
    assert.ok(sum(dino.lens) < 260, "shades miss the lenses, pixel " + dino.lens);
    assert.ok(dino.bobble[0] > 200 && dino.bobble[1] > 80 && dino.bobble[1] < 190 && dino.bobble[2] < 120, "crown covers the bobble, pixel " + dino.bobble);
    assert.ok(dino.cup[0] > 200 && dino.cup[2] > 90 && dino.cup[1] < 120, "headphone cup not on the side of the head, pixel " + dino.cup);
    assert.ok(dino.rivals, "rival drivers drawn");
    /* every rarity from Legendary up has its own effect; Cosmic and up give his car an aura */
    var fx = await p.evaluate("(function(){ var out = {}; ['legendary', 'mythic', 'exotic', 'cosmic', 'meteor', 'extinct'].forEach(function(r){" +
      " var cv = document.createElement('canvas'); cv.width = 200; cv.height = 120; var c = cv.getContext('2d'); c.fillStyle = '#000'; c.fillRect(0, 0, 200, 120); TypeRexArt.t = 1.3; TypeRexArt.rarityFx(c, 200, 120, r);" +
      " var d = c.getImageData(0, 0, 200, 120).data, lit = 0, sumR = 0, sumG = 0, sumB = 0; for(var i = 0; i < d.length; i += 4){ if(d[i] + d[i + 1] + d[i + 2] > 60) lit++; sumR += d[i]; sumG += d[i + 1]; sumB += d[i + 2]; }" +
      " out[r] = { lit: lit, col: [Math.round(sumR / 24000), Math.round(sumG / 24000), Math.round(sumB / 24000)] }; });" +
      " var au = {}; ['epic', 'cosmic', 'meteor', 'extinct'].forEach(function(r){ var cv = document.createElement('canvas'); cv.width = 300; cv.height = 200; var c = cv.getContext('2d'); TypeRexArt.aura(c, 150, 100, 1, r); var d = c.getImageData(0, 0, 300, 200).data, n = 0; for(var i = 3; i < d.length; i += 4) if(d[i] > 20) n++; au[r] = n; });" +
      " out.aura = au; return out; })()");
    ["legendary", "mythic", "exotic", "cosmic", "meteor", "extinct"].forEach(function(r){ assert.ok(fx[r].lit > 800, r + " effect too faint: " + fx[r].lit); });
    assert.ok(fx.cosmic.col[2] > fx.cosmic.col[1], "cosmic should be space blue-violet " + fx.cosmic.col);
    assert.ok(fx.meteor.col[0] > fx.meteor.col[2] * 1.5, "meteor should be fiery " + fx.meteor.col);
    assert.ok(JSON.stringify(fx.extinct.col) !== JSON.stringify(fx.meteor.col), "extinct looks different to meteor");
    assert.strictEqual(fx.aura.epic, 0, "no aura below Cosmic");
    ["cosmic", "meteor", "extinct"].forEach(function(r){ assert.ok(fx.aura[r] > 150, r + " aura " + fx.aura[r]); });
    /* the light pass: dark where no light falls, lit inside a headlight cone and an underglow */
    var lit = await p.evaluate("(function(){ var cv = document.createElement('canvas'); cv.width = 600; cv.height = 300; var c = cv.getContext('2d'); c.fillStyle = '#808080'; c.fillRect(0, 0, 600, 300);" +
      " TypeRexLight.render(c, 600, 300, [{ kind: 'cone', x: 100, y: 150, len: 300, spread: 0.3, col: '#fff3c4', a: 0.9 }, { kind: 'pool', x: 500, y: 60, r: 60, col: '#ff2e88', a: 0.8 }], 0.6);" +
      " function px(x, y){ var d = c.getImageData(x, y, 1, 1).data; return [d[0], d[1], d[2]]; } return { dark: px(100, 280), cone: px(160, 150), pool: px(500, 60) }; })()");
    var sum2 = function(q){ return q[0] + q[1] + q[2]; };
    assert.ok(sum2(lit.dark) < 200, "unlit road should be dark, got " + lit.dark);
    assert.ok(sum2(lit.cone) > 380, "headlight cone should light the road, got " + lit.cone);
    assert.ok(lit.pool[0] > lit.pool[1] + 20, "underglow should tint pink, got " + lit.pool);
    var card = await p.evaluate("(function(){ var c = TypeRexArt.card({ mode: 'track', wpm: 34, acc: 97, car: 'comet', paint: 0, line: 'Rush hour' }); return [c.width, c.height]; })()");
    assert.deepStrictEqual(card, [1200, 675]);
    await p.screenshot({ path: path.join(__dirname, "art.png"), fullPage: true });
    assert.deepStrictEqual(errs, []);
    console.log("art: all passed");
  }catch(e){ console.error("FAIL art: " + e.message); process.exitCode = 1; }
  await b.close(); s.close();
})();
