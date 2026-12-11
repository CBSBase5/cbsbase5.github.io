/* ==========================================================
   LC at home: fly your finished builds (11 Dec 2026)

   A bonus inside a break: whatever LC has finished (a hauler, a
   rover, even the robot) gets little thrusters and flies. Steer
   through rings, nudge past space rocks (they only bump), and
   do a roll with a double tap or Space. No weapons, no reading.
   It runs on the break clock: when the break ends, the ship lands.

   Borrows the port's renderer and models through window.LCPortKit.
   Best ring count is kept in the port save as flyBest.
   Uses Three.js r128 (global THREE). ASCII only.
   ========================================================== */
(function(){
"use strict";
var K = window.LCPortKit;
if(!K || !window.THREE) return;
var d = document, $ = function(id){ return d.getElementById(id); };

var RING_ICON = '<svg viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="20" rx="14" ry="16" fill="none" stroke="#12304a" stroke-width="8"/><ellipse cx="20" cy="20" rx="14" ry="16" fill="none" stroke="#ef7724" stroke-width="4.5"/></svg>';
var LAND_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11M7 10l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 20h16" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';
var HINT = '<svg viewBox="0 0 120 48" aria-hidden="true"><path d="M14 24h34M22 16l-8 8 8 8M106 24H72M98 16l8 8-8 8" fill="none" stroke="#12304a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
  '<path d="M60 6l6 16-6-3-6 3z" fill="#fff" stroke="#12304a" stroke-width="2.2" stroke-linejoin="round"/><path d="M57 25l3 9 3-9z" fill="#ef7724"/></svg>';

var on = false, raf = 0, last = 0;
var scene, cam, holder, shipG, flame, grid, world, clouds = [], rings = [], rocks = [], bits = [];
var run = null;    /* { ship, t, speed, score, bumps, x, y, tx, ty, vx, vy, roll, rollT, wob, nextRing, pathT, combo } */
var keys = {};

function save(){ K.save(); }
function best(){ return +(K.state().flyBest || 0); }

/* ---------- the sky ---------- */
function buildScene(){
  scene = new THREE.Scene();
  scene.background = new THREE.Color("#d6e4ee");
  scene.fog = new THREE.Fog(0xd6e4ee, 50, 150);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8fa9bb, 0.7));
  var sun = new THREE.DirectionalLight(0xffffff, 0.55); sun.position.set(6, 14, 8); scene.add(sun);
  cam = new THREE.PerspectiveCamera(58, 1, 0.1, 400);
  grid = new THREE.GridHelper(400, 100, 0x8fa9bb, 0xa9bfce); grid.position.y = -14; scene.add(grid);
  var ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshBasicMaterial({ color: 0xc3d5e1 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -14.05; scene.add(ground);
  world = new THREE.Group(); scene.add(world);
  /* paper clouds: flat white slabs with an ink edge */
  var cg = new THREE.BoxGeometry(1, 0.5, 1), cm = new THREE.MeshLambertMaterial({ color: 0xffffff }), eg = new THREE.EdgesGeometry(cg), em = new THREE.LineBasicMaterial({ color: 0x8fa9bb });
  clouds = [];
  for(var i = 0; i < 14; i++){
    var c = new THREE.Group(), m = new THREE.Mesh(cg, cm), e = new THREE.LineSegments(eg, em);
    c.add(m); c.add(e); var sx = 6 + Math.random() * 10; c.scale.set(sx, 1, sx * 0.5);
    c.position.set((Math.random() < 0.5 ? -1 : 1) * (14 + Math.random() * 30), -6 + Math.random() * 22, -Math.random() * 150);
    world.add(c); clouds.push(c);
  }
}
function buildShip(id){
  if(holder) scene.remove(holder);
  var set = K.setById(id), g = K.modelGroup(set, 99, 0), b = g.userData.b;
  g.position.set(-b.cx, -b.y1 * 0.4, -b.cz);
  shipG = new THREE.Group(); shipG.add(g);
  /* a long build points along the flight; a wide one flies side on */
  var wide = (b.x1 - b.x0) > (b.z1 - b.z0) * 1.25;
  if(wide) shipG.rotation.y = Math.PI / 2;
  var sc = 4.6 / Math.max(b.size, 4); shipG.scale.setScalar(sc);
  holder = new THREE.Group(); holder.add(shipG);
  /* thrusters: two little flames behind */
  flame = new THREE.Group();
  var fm = new THREE.MeshBasicMaterial({ color: 0xef7724 }), fy = new THREE.MeshBasicMaterial({ color: 0xf4c430 });
  [-0.7, 0.7].forEach(function(x){
    var o = new THREE.Mesh(new THREE.ConeGeometry(0.26, 1.3, 10), fm); o.rotation.x = Math.PI / 2; o.position.set(x, -0.9, 2.0);
    var n = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.7, 8), fy); n.rotation.x = Math.PI / 2; n.position.set(x, -0.9, 1.75);
    flame.add(o); flame.add(n);
  });
  holder.add(flame);
  scene.add(holder);
}

/* ---------- things in the sky ---------- */
var nextRing = null, nextMat;
var ringGeo, ringMat, goldMat, doneMat, rockGeo, rockEdge, rockMat, inkLine;
function mats(){
  if(ringGeo) return;
  ringGeo = new THREE.TorusGeometry(2.7, 0.32, 10, 36);
  ringMat = new THREE.MeshLambertMaterial({ color: 0xef7724 });
  goldMat = new THREE.MeshLambertMaterial({ color: 0xf4c430, emissive: 0x332200 });
  doneMat = new THREE.MeshLambertMaterial({ color: 0x007291, transparent: true, opacity: 1 });
  nextMat = new THREE.MeshLambertMaterial({ color: 0xff8a3d, emissive: 0x7a2e00 });
  rockGeo = new THREE.DodecahedronGeometry(1, 0);
  rockEdge = new THREE.EdgesGeometry(rockGeo);
  rockMat = new THREE.MeshLambertMaterial({ color: 0x9aa9b5, flatShading: true });
  inkLine = new THREE.LineBasicMaterial({ color: 0x12304a });
}
function addRing(x, y, z, gold){
  var m = new THREE.Mesh(ringGeo, gold ? goldMat : ringMat);
  m.position.set(x, y, z); m.userData = { gold: !!gold, passed: false, t: 0 };
  world.add(m); rings.push(m); return m;
}
function addRock(x, y, z, r){
  var g = new THREE.Group(), m = new THREE.Mesh(rockGeo, rockMat), e = new THREE.LineSegments(rockEdge, inkLine);
  g.add(m); g.add(e); g.scale.setScalar(r); g.position.set(x, y, z);
  g.userData = { r: r, spin: (Math.random() - 0.5) * 2, hit: false };
  world.add(g); rocks.push(g); return g;
}
/* rings follow a gentle wavy path, so a chain of them is always flyable */
function pathAt(t){ return { x: Math.sin(t * 0.37) * 6 + Math.sin(t * 0.13) * 2, y: 3.2 + Math.sin(t * 0.29 + 1) * 3 }; }
function spawn(){
  while(run.nextRing > -150){
    run.pathT += 1;
    var p = pathAt(run.pathT), gold = run.pathT % 9 === 0;
    addRing(p.x, p.y, run.nextRing, gold);
    if(run.pathT > 3 && Math.random() < 0.55 + Math.min(0.3, run.t / 120)){
      var q = pathAt(run.pathT + 0.5), side = Math.random() < 0.5 ? -1 : 1;
      addRock(q.x + side * (3.5 + Math.random() * 3), q.y + (Math.random() - 0.5) * 4, run.nextRing - 9, 0.9 + Math.random() * 0.8);
    }
    run.nextRing -= 18;
  }
}

/* ---------- a run ---------- */
function hud(){
  var h = $("lcfHud");
  if(!h){
    h = d.createElement("div"); h.id = "lcfHud"; h.className = "lcf-hud";
    h.innerHTML = '<div class="lcf-score" aria-label="Rings">' + RING_ICON + '<span id="lcfN">0</span></div>' +
      '<div class="lcf-best" aria-label="Your best">' + RING_ICON + '<span id="lcfB">0</span></div>' +
      '<svg id="lcfRing" viewBox="0 0 58 58" aria-hidden="true"></svg>' +
      '<button type="button" class="lcf-land" id="lcfLand" aria-label="Land">' + LAND_ICON + '<span>Land</span></button>';
    d.body.appendChild(h);
    $("lcfLand").onclick = function(){ end("land"); };
  }
  h.hidden = false;
  $("lcfN").textContent = "0"; $("lcfB").textContent = String(best());
  var hint = $("lcfHint");
  if(!hint){ hint = d.createElement("div"); hint.id = "lcfHint"; hint.className = "lcf-hint"; hint.innerHTML = HINT; d.body.appendChild(hint); }
  hint.hidden = false; hint.style.opacity = "1";
  setTimeout(function(){ if(hint) hint.style.opacity = "0"; }, 2600);
  setTimeout(function(){ if(hint) hint.hidden = true; }, 3300);
}
function breakRing(){
  var left = K.breakLeft(), f = left / K.BREAK_MS, h = 38 * f, r = $("lcfRing"); if(!r) return;
  r.innerHTML = '<rect x="6" y="16" width="48" height="40" fill="#f4f8fb" stroke="#12304a" stroke-width="2.5"/>' +
    '<rect x="7.5" y="' + (54.5 - h).toFixed(1) + '" width="45" height="' + h.toFixed(1) + '" fill="#20adca"/>' +
    '<rect x="12" y="7" width="12" height="10" fill="#f4f8fb" stroke="#12304a" stroke-width="2.5"/><rect x="36" y="7" width="12" height="10" fill="#f4f8fb" stroke="#12304a" stroke-width="2.5"/>';
}
function start(id){
  if(on || !K.onBreak() || !K.three() || !K.renderer()) return false;
  var pk = $("lcfPick"); if(pk) pk.hidden = true;
  var sm = $("lcfSum"); if(sm) sm.hidden = true;
  if(!scene) buildScene();
  mats();
  rings.forEach(function(r){ world.remove(r); }); rocks.forEach(function(r){ world.remove(r); }); rings = []; rocks = [];
  bits.forEach(function(b){ scene.remove(b.m); }); bits = [];
  buildShip(id);
  run = { ship: id, t: 0, speed: 26, score: 0, bumps: 0, x: 0, y: 3, tx: 0, ty: 3, vx: 0, vy: 0, roll: 0, rollT: -1, wob: 0, nextRing: -40, pathT: 0, combo: 0 };
  spawn();
  on = true; d.body.classList.add("lcf-on");
  hud(); breakRing();
  K.click(true);
  last = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  return true;
}
function end(why){
  if(!on) return;
  on = false; cancelAnimationFrame(raf);
  d.body.classList.remove("lcf-on");
  var h = $("lcfHud"); if(h) h.hidden = true;
  var hint = $("lcfHint"); if(hint) hint.hidden = true;
  var st = K.state(), isNew = run.score > (+st.flyBest || 0);
  if(isNew){ st.flyBest = run.score; save(); }
  var sm = $("lcfSum");
  if(!sm){
    sm = d.createElement("div"); sm.id = "lcfSum"; sm.className = "lcp-cover";
    sm.innerHTML = '<div class="lcp-card lcf-sum" role="dialog" aria-label="Flight over"><div class="big">' + RING_ICON + '<span id="lcfSumN">0</span></div>' +
      '<span class="lcf-new" id="lcfNew">New best</span><div class="row"><button class="lcp-go" type="button" id="lcfBack" style="font-size:1.6rem">Back</button></div></div>';
    d.body.appendChild(sm);
  }
  $("lcfSumN").textContent = String(run.score);
  $("lcfNew").hidden = !isNew;
  $("lcfBack").onclick = function(){ sm.hidden = true; K.route(); };
  sm.hidden = false;
  K.click(isNew);
}
/* more than one build: pick which flies */
function pick(){
  if(on || !K.onBreak()) return;
  var st = K.state(), pk = $("lcfPick");
  if(!pk){
    pk = d.createElement("div"); pk.id = "lcfPick"; pk.className = "lcp-cover";
    pk.innerHTML = '<div class="lcp-card" role="dialog" aria-label="Which one flies?"><div class="lcp-chooserow" id="lcfPickRow"></div>' +
      '<div class="row"><button class="lcp-q" type="button" id="lcfPickX">Not now</button></div></div>';
    d.body.appendChild(pk);
    $("lcfPickX").onclick = function(){ pk.hidden = true; };
  }
  $("lcfPickRow").innerHTML = st.done.map(function(id){
    var set = K.setById(id), u = K.coverURL(set);
    return '<button type="button" class="lcp-pick" data-id="' + id + '">' + (u ? '<img alt="" src="' + u + '">' : "") + '<b>' + set.name + '</b></button>';
  }).join("");
  [].forEach.call($("lcfPickRow").querySelectorAll(".lcp-pick"), function(b){ b.onclick = function(){ start(b.getAttribute("data-id")); }; });
  pk.hidden = false;
}

/* ---------- steering ---------- */
var LIM = { x: 9, y0: -1.5, y1: 8.5 };
function toTarget(cx, cy){
  var w = window.innerWidth, h = window.innerHeight;
  run.tx = Math.max(-LIM.x, Math.min(LIM.x, (cx / w - 0.5) * 2 * LIM.x * 1.15));
  run.ty = Math.max(LIM.y0, Math.min(LIM.y1, LIM.y1 - (cy / h) * (LIM.y1 - LIM.y0) * 1.1));
}
var lastTap = 0;
function roll(){ if(run && run.rollT < 0){ run.rollT = 0; K.click(true); } }
d.addEventListener("pointerdown", function(e){
  if(!on || (e.target && e.target.closest && e.target.closest("button"))) return;
  var now = Date.now(); if(now - lastTap < 300) roll(); lastTap = now;
  toTarget(e.clientX, e.clientY);
});
d.addEventListener("pointermove", function(e){ if(on && (e.buttons || e.pointerType === "mouse")) toTarget(e.clientX, e.clientY); });
d.addEventListener("keydown", function(e){
  if(!on) return;
  var k = e.key;
  if(k === " " || k === "Enter"){ e.preventDefault(); roll(); return; }
  if(k === "Escape"){ end("land"); return; }
  if(/^(Arrow(Left|Right|Up|Down)|[wasdWASD])$/.test(k)){ keys[k.length === 1 ? k.toLowerCase() : k] = true; e.preventDefault(); }
});
d.addEventListener("keyup", function(e){ var k = e.key; keys[k.length === 1 ? k.toLowerCase() : k] = false; });

/* ---------- one step of the flight ---------- */
function pop(at, colour){
  var g = new THREE.SphereGeometry(0.22, 6, 5);
  for(var i = 0; i < 9; i++){
    var m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: colour, transparent: true, opacity: 1 }));
    m.position.copy(at); scene.add(m);
    var a = i / 9 * Math.PI * 2;
    bits.push({ m: m, vx: Math.cos(a) * 6, vy: Math.sin(a) * 6, vz: 4, life: 0.6 });
  }
}
function step(dt){
  if(!run) return;
  run.t += dt;
  run.speed = Math.min(46, 26 + run.t * 0.5);
  /* keys move the target */
  var kx = (keys.ArrowRight || keys.d ? 1 : 0) - (keys.ArrowLeft || keys.a ? 1 : 0);
  var ky = (keys.ArrowUp || keys.w ? 1 : 0) - (keys.ArrowDown || keys.s ? 1 : 0);
  if(kx) run.tx = Math.max(-LIM.x, Math.min(LIM.x, run.tx + kx * 14 * dt));
  if(ky) run.ty = Math.max(LIM.y0, Math.min(LIM.y1, run.ty + ky * 11 * dt));
  var px = run.x, py = run.y, f = Math.min(1, dt * (run.wob > 0 ? 2.5 : 6));
  run.x += (run.tx - run.x) * f; run.y += (run.ty - run.y) * f;
  run.vx = (run.x - px) / Math.max(dt, 0.001); run.vy = (run.y - py) / Math.max(dt, 0.001);
  run.wob = Math.max(0, run.wob - dt);
  if(run.rollT >= 0){ run.rollT += dt; if(run.rollT > 0.6) run.rollT = -1; }
  var dz = run.speed * dt;
  /* the next ring glows, and a gentle pull helps when he is nearly lined up with it */
  var nx = null;
  rings.forEach(function(r){ if(!r.userData.passed && r.position.z < -1 && (!nx || r.position.z > nx.position.z)) nx = r; });
  if(nx !== nextRing){
    if(nextRing && !nextRing.userData.passed) nextRing.material = nextRing.userData.gold ? goldMat : ringMat;
    nextRing = nx; if(nx && !nx.userData.gold) nx.material = nextMat;
  }
  if(nx && nx.position.z > -28 && !run.wob){
    var ax = nx.position.x - run.tx, ay = nx.position.y - run.ty;
    if(ax * ax + ay * ay < 4.5 * 4.5){ run.tx += ax * Math.min(1, dt * 2.2); run.ty += ay * Math.min(1, dt * 2.2); }
  }
  if(nx){ var pulse = 1 + Math.sin(run.t * 8) * 0.06; if(!nx.userData.passed) nx.scale.set(pulse, pulse, pulse); }
  /* the world comes towards the ship */
  rings.forEach(function(r){
    var z0 = r.position.z; r.position.z += dz;
    if(!r.userData.passed && z0 < 0 && r.position.z >= 0){
      var dx = r.position.x - run.x, dy = r.position.y - run.y;
      if(dx * dx + dy * dy < 2.5 * 2.5){
        r.userData.passed = true; r.material = doneMat.clone();
        run.combo++; run.score += r.userData.gold ? 3 : 1;
        K.click(true, Math.min(run.combo, 8));
        pop(r.position, r.userData.gold ? 0xf4c430 : 0x20adca);
      }else run.combo = 0;
    }
    if(r.userData.passed){ r.userData.t += dt; var s = 1 + r.userData.t * 1.6; r.scale.set(s, s, s); r.material.opacity = Math.max(0, 1 - r.userData.t * 2); }
    r.rotation.z += dt * 0.4;
  });
  rocks.forEach(function(g){
    var z0 = g.position.z; g.position.z += dz;
    g.rotation.x += g.userData.spin * dt; g.rotation.y += g.userData.spin * dt * 0.7;
    if(!g.userData.hit && z0 < 0.8 && g.position.z >= -0.8){
      var dx = g.position.x - run.x, dy = g.position.y - run.y, rr = g.userData.r + 1.1;
      if(dx * dx + dy * dy < rr * rr){
        g.userData.hit = true; run.bumps++; run.combo = 0; run.wob = 0.6;
        run.tx = run.x + (dx > 0 ? -3 : 3); K.click(false);
      }
    }
  });
  clouds.forEach(function(c){ c.position.z += dz * 0.6; if(c.position.z > 20){ c.position.z -= 170; c.position.x = (Math.random() < 0.5 ? -1 : 1) * (14 + Math.random() * 30); } });
  rings = rings.filter(function(r){ if(r.position.z > (r.userData.passed ? 9 : 3)){ world.remove(r); return false; } return true; });
  rocks = rocks.filter(function(g){ if(g.position.z > 16){ world.remove(g); return false; } return true; });
  run.nextRing += dz; spawn();
  grid.position.z = (grid.position.z + dz) % 4;
  bits = bits.filter(function(b){
    b.life -= dt; b.m.position.x += b.vx * dt; b.m.position.y += b.vy * dt; b.m.position.z += b.vz * dt;
    b.m.material.opacity = Math.max(0, b.life / 0.6);
    if(b.life <= 0){ scene.remove(b.m); return false; } return true;
  });
  /* the ship: banks into turns, bobs, wobbles after a bump, rolls on request */
  var wob = run.wob > 0 ? Math.sin(run.t * 50) * 0.25 * run.wob : 0;
  holder.position.set(run.x + wob, run.y + Math.sin(run.t * 3) * 0.12, 0);
  var bank = Math.max(-0.7, Math.min(0.7, -run.vx * 0.05));
  holder.rotation.z = bank + (run.rollT >= 0 ? -run.rollT / 0.6 * Math.PI * 2 : 0);
  holder.rotation.x = Math.max(-0.35, Math.min(0.35, run.vy * 0.03));
  flame.scale.set(1, 1, 0.8 + Math.random() * 0.5);
  $("lcfN") && ($("lcfN").textContent = String(run.score));
}
function render(){
  var r = K.renderer(); if(!r) return;
  var w = window.innerWidth, h = window.innerHeight;
  cam.aspect = w / h; cam.fov = cam.aspect < 0.8 ? 72 : 58; cam.updateProjectionMatrix();
  var back = cam.aspect < 0.8 ? 15 : 12;
  cam.position.set(run.x * 0.55, run.y * 0.55 + 4.2, back);
  cam.lookAt(run.x * 0.75, run.y * 0.7 + 0.8, -24);
  r.render(scene, cam);
}
function loop(ts){
  if(!on) return;
  var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016; last = ts;
  step(dt); render(); breakRing();
  raf = requestAnimationFrame(loop);
}

window.LCFly = {
  on: function(){ return on; },
  start: start, end: end, pick: pick,
  state: function(){ return run ? { ship: run.ship, score: run.score, bumps: run.bumps, x: run.x, y: run.y, rings: rings.length, t: run.t } : {}; },
  _step: function(dt){ if(on){ step(dt || 0.05); render(); } },
  _ringAhead: function(){ if(on){ mats(); addRing(run.x, run.y, -6, false); } },
  _rockAhead: function(){ if(on){ mats(); rings.forEach(function(r){ r.position.x += 40; }); addRock(run.x, run.y, -6, 1.2); } }
};
})();
