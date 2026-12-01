/* Type Rex lighting tests. Run: node lp/type-rex/_build/test_light.js */
var assert = require("assert");
var L = require("../light.js");
var tests = [], n = 0;
function test(name, fn){ tests.push([name, fn]); }
function scene(o){
  var s = { W: 1180, H: 374, t: 1, scroll: 0, heat: 0, nitro: null, finishX: 1110, finale: false,
    cars: [{ x: 300, y: 60, sc: 0.6, col: "#ff2e88", me: true }, { x: 500, y: 150, sc: 0.6, col: "#2de2e6" }] };
  for(var k in (o || {})) s[k] = o[k];
  return s;
}
function kinds(list){ return list.map(function(l){ return l.kind + (l.tag ? ":" + l.tag : ""); }); }

test("dusk at the start, night by the finish", function(){
  assert.ok(Math.abs(L.ambient(0) - 0.28) < 1e-9, L.ambient(0));
  assert.ok(Math.abs(L.ambient(1) - 0.62) < 1e-9, L.ambient(1));
  assert.ok(L.ambient(0.5) > L.ambient(0.2));
  assert.strictEqual(L.ambient(-1), L.ambient(0));
  assert.strictEqual(L.ambient(5), L.ambient(1));
});

test("streetlamps scroll past and stay on screen", function(){
  var a = L.lamps(1180, 0), b = L.lamps(1180, 100);
  assert.ok(a.length >= 4, "lamps " + a.length);
  a.forEach(function(x){ assert.ok(x >= -150 && x <= 1180 + 150, x); });
  assert.notDeepStrictEqual(a, b, "lamps move with the road");
  assert.ok(Math.abs((a[0] - b[0]) - 100) < 1e-6 || Math.abs(a[0] - b[0]) > 200, "move one pixel per pixel of road");
});

test("every car has headlights and an underglow; he also gets a key light", function(){
  var list = L.build(scene());
  var k = kinds(list);
  assert.strictEqual(k.filter(function(x){ return x.indexOf("cone") === 0; }).length, 2, k.join());
  assert.strictEqual(k.filter(function(x){ return x === "pool:under"; }).length, 2, k.join());
  assert.strictEqual(k.filter(function(x){ return x === "pool:key"; }).length, 1, k.join());
  var cone = list.filter(function(l){ return l.kind === "cone"; })[0];
  assert.ok(cone.x > 300, "headlights point forwards");
  var under = list.filter(function(l){ return l.tag === "under"; })[0];
  assert.strictEqual(under.col, "#ff2e88", "underglow takes the car's colour");
});

test("nitro throws a single flash that fades", function(){
  var none = L.build(scene()), now = L.build(scene({ nitro: 0 })), later = L.build(scene({ nitro: 0.9 })), gone = L.build(scene({ nitro: 1.2 }));
  function flash(l){ var f = l.filter(function(x){ return x.kind === "flash"; })[0]; return f ? f.a : 0; }
  assert.strictEqual(flash(none), 0);
  assert.ok(flash(now) > 0.2 && flash(now) <= 0.35, "flash " + flash(now));
  assert.ok(flash(later) < flash(now));
  assert.strictEqual(flash(gone), 0);
});

test("the boss glows gold and the finish line pulses slowly in the final stretch", function(){
  var s = scene(); s.cars[1].boss = true;
  var list = L.build(s);
  assert.ok(list.some(function(l){ return l.tag === "boss" && l.col === "#ffc53d"; }), "boss light");
  assert.ok(!list.some(function(l){ return l.tag === "finish"; }), "no finish light yet");
  var f = L.build(scene({ finale: true })).filter(function(l){ return l.tag === "finish"; })[0];
  assert.ok(f, "finish light");
  /* no strobing: the pulse is under 1.5 Hz */
  assert.ok(L.FINISH_HZ <= 1.5, "finish pulse " + L.FINISH_HZ);
});

test("a hot streak makes his key light bigger", function(){
  function key(h){ return L.build(scene({ heat: h })).filter(function(l){ return l.tag === "key"; })[0].r; }
  assert.ok(key(3) > key(0));
});

test("every light has numbers render can use", function(){
  var s = scene({ nitro: 0.2, finale: true }); s.cars[1].boss = true;
  L.build(s).forEach(function(l){
    assert.ok(["cone", "pool", "flash"].indexOf(l.kind) >= 0, l.kind);
    assert.ok(isFinite(l.a) && l.a >= 0 && l.a <= 1, l.kind + " a " + l.a);
    if(l.kind !== "flash"){ assert.ok(isFinite(l.x) && isFinite(l.y), l.kind); }
    if(l.kind === "pool") assert.ok(l.r > 0, "r");
    if(l.kind === "cone") assert.ok(l.len > 0 && l.spread > 0, "cone");
  });
});

tests.forEach(function(t){
  try{ t[1](); n++; }catch(e){ console.error("FAIL " + t[0] + ": " + e.message); process.exitCode = 1; }
});
console.log(process.exitCode ? "light: " + n + " of " + tests.length + " passed" : "light: all " + n + " passed");
