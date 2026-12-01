/* Type Rex in LP's HQ: the room, the link and the tab icon.
   Run: node lp/type-rex/_build/test_hq.js */
var serve = require("./serve.js"), assert = require("assert"), fs = require("fs"), path = require("path");
var ROOT = path.resolve(__dirname, "../../..");
var results = [];
async function step(name, fn){ try{ await fn(); results.push(["ok", name]); }catch(e){ results.push(["FAIL", name + ": " + e.message]); process.exitCode = 1; } }
async function foldShown(p, url){
  await p.goto(url);
  await p.waitForTimeout(1500);
  /* the front door hides every fold until the student taps through: show the rest of the HQ */
  await p.evaluate("document.documentElement.classList.remove('fd-front'); document.documentElement.classList.add('fd-rest')");
  return p.evaluate("(function(){ var a = document.querySelector('a.fold[href$=\"/type-rex.html\"]'); if(!a) return 'none'; var r = a.getBoundingClientRect(); var st = getComputedStyle(a); return (st.display !== 'none' && st.visibility !== 'hidden' && r.height > 0 && !a.closest('[hidden]')) ? a.getAttribute('href') : 'hidden'; })()");
}
(async function(){
  var s = await serve(), b = await serve.launch();
  var p = await b.newPage({ viewport: { width: 1366, height: 900 } });
  await step("room opens on 2 Dec in LP's HQ", async function(){
    var r = await foldShown(p, s.url + "/lp/index.html?guest=1&hqtest&rdate=2026-12-02");
    assert.strictEqual(r, "/lp/type-rex.html");
  });
  await step("not before 2 Dec", async function(){
    var r = await foldShown(p, s.url + "/lp/index.html?guest=1&hqtest&rdate=2026-12-01");
    assert.notStrictEqual(r, "/lp/type-rex.html");
  });
  await step("not in EGW's HQ", async function(){
    var r = await foldShown(p, s.url + "/egw/index.html?guest=1&hqtest&rdate=2026-12-02");
    assert.strictEqual(r, "none");
  });
  await step("neon Type Rex button sits under the Start button on LP's front door", async function(){
    await p.goto(s.url + "/lp/index.html?guest=1&hqtest");
    await p.waitForTimeout(1500);
    var r = await p.evaluate("(function(){ var b = document.getElementById('typeRexBtn'), st = document.querySelector('#pathStart .hp-go'); if(!b || !st) return null; var rb = b.getBoundingClientRect(), rs = st.getBoundingClientRect(); return { href: b.getAttribute('href'), below: rb.top >= rs.bottom, shown: rb.height > 30 && getComputedStyle(b).display !== 'none', text: b.textContent }; })()");
    assert.ok(r, "button or Start missing");
    assert.strictEqual(r.href, "/lp/type-rex.html");
    assert.ok(r.below, "under the Start button");
    assert.ok(r.shown, "visible on the front door");
    assert.ok(/type rex/i.test(r.text), r.text);
    await p.screenshot({ path: path.join(__dirname, "shot-hq.png") });
    await p.goto(s.url + "/egw/index.html?guest=1&hqtest");
    await p.waitForTimeout(800);
    assert.strictEqual(await p.evaluate("!!document.getElementById('typeRexBtn')"), false, "not in EGW's HQ");
  });
  await step("tab icon", async function(){
    var html = fs.readFileSync(path.join(ROOT, "lp/type-rex.html"), "utf8");
    assert.ok(html.indexOf('<link rel="icon" href="/icons/type-rex.svg" type="image/svg+xml">') > 0);
    var svg = fs.readFileSync(path.join(ROOT, "icons/type-rex.svg"), "utf8");
    assert.ok(/#fffdf8/i.test(svg) && /#007291/i.test(svg) && /#ef7724/i.test(svg), "family colours");
    var site = fs.readFileSync(path.join(ROOT, "data/b5site.js"), "utf8"), add = fs.readFileSync(path.join(ROOT, "icons/_build/add_icon_links.py"), "utf8");
    assert.ok(site.indexOf('["/lp/type-rex", "type-rex"]') > 0, "B5ICON_MAP");
    assert.ok(add.indexOf('("/lp/type-rex", "/icons/type-rex.svg")') > 0, "ICON_MAP");
  });
  await b.close(); s.close();
  results.forEach(function(r){ if(r[0] !== "ok") console.error(r[0] + " " + r[1]); });
  var n = results.filter(function(r){ return r[0] === "ok"; }).length;
  console.log(process.exitCode ? "hq: " + n + " of " + results.length + " passed" : "hq: all " + n + " passed");
})();
