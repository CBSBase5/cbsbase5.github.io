/* ==========================================================
   LC at home - the hangar page
   His own ship in 3D, the parts he owns (tap to swap), the crates
   he has earned, and a Do a chunk button that always has an extra
   chunk ready. Saves (this device):
     b5.lchangar.crates.v1  { earned, opened }   (earned: hangar-track.js)
     b5.lchangar.ship.v1    { owned: {key: 1}, equip: {slot: part, paint: id} }
   Kept apart from the three hour day. ASCII only.
   ========================================================== */
(function(){
"use strict";
var H = window.LCHANGAR, D = window.LCDay, PLAN = window.LCPLAN || {}, COL = window.LCCOLOURS;
var $ = function(id){ return document.getElementById(id); };
function readJ(k, dflt){ try{ return JSON.parse(localStorage.getItem(k) || "null") || dflt; }catch(e){ return dflt; } }
function writeJ(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
var crates = readJ("b5.lchangar.crates.v1", { earned: 0, opened: 0 });
var ship = readJ("b5.lchangar.ship.v1", { owned: {}, equip: {} });
/* a preview (Jay, or the proposal) gets three crates to try; nothing is saved outside the tab */
if(window.LCPREVIEW && !crates.earned){ crates.earned = 3; writeJ("b5.lchangar.crates.v1", crates); }
function ready(){ return Math.max(0, crates.earned - crates.opened); }

/* ---------- sound: the brick click ---------- */
var AC = null;
function click(hi, run){
  try{
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    var o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime, up = Math.min(8, run || 0) * 55;
    o.type = "triangle"; o.frequency.setValueAtTime(hi === false ? 520 : 900 + up, t); o.frequency.exponentialRampToValueAtTime(hi === false ? 300 : 600 + up, t + 0.08);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + 0.14);
  }catch(e){}
}

/* ---------- the ship in 3D ---------- */
var three = !!window.THREE, renderer, scene, camera, pivot, model, dropping = [], drag = null;
function initThree(){
  if(!three) return;
  try{ renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); }catch(e){ three = false; return; }
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  $("hgStage").insertBefore(renderer.domElement, $("hgStage").firstChild);
  scene = new THREE.Scene(); scene.background = new THREE.Color("#c9dbe7");
  camera = new THREE.PerspectiveCamera(38, 1, 0.1, 200);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8fa9bb, 0.62));
  var sun = new THREE.DirectionalLight(0xffffff, 0.55); sun.position.set(8, 14, 10); scene.add(sun);
  pivot = new THREE.Group(); scene.add(pivot);
  var floor = new THREE.Mesh(new THREE.CylinderGeometry(9, 9.4, 0.3, 40), new THREE.MeshLambertMaterial({ color: "#f4f8fb" }));
  floor.position.y = -0.16; pivot.add(floor);
  size(); window.addEventListener("resize", size);
  var el = $("hgStage");
  el.addEventListener("pointerdown", function(e){ drag = { x: e.clientX }; });
  window.addEventListener("pointermove", function(e){ if(!drag || carry) return; pivot.rotation.y += (e.clientX - drag.x) * 0.012; drag.x = e.clientX; });
  window.addEventListener("pointerup", function(){ drag = null; });
  (function loop(){ frame(); requestAnimationFrame(loop); })();
}
function size(){
  if(!renderer) return;
  var r = $("hgStage").getBoundingClientRect();
  renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height; camera.updateProjectionMatrix();
  var dist = camera.aspect < 1 ? 19 : 13.5;
  camera.position.set(dist * 0.55, dist * 0.55, dist * 0.8); camera.lookAt(0, 1.6, 0);
}
var fit = null, ghost = null, puffs = [], spin = null, run = 0, puffGeo = null;
function drawShip(newSlot){
  if(!three) return;
  if(model) pivot.remove(model);
  model = new THREE.Group(); model.position.set(-2, 0, -3); pivot.add(model);
  var eq = {}; Object.keys(ship.equip).forEach(function(k){ eq[k] = ship.equip[k]; });
  if(fit) delete eq[fit.slot];
  H.build(eq).forEach(function(s){
    var m = window.LCBrickMesh(s); model.add(m);
    if(newSlot && s.slot === newSlot){ var y = m.position.y; m.position.y = y + 4; dropping.push({ m: m, y: y, t0: performance.now() + dropping.length * 180, h: 4 }); }
  });
  if(fit){
    fit.steps.slice(0, fit.i).forEach(function(s){ model.add(window.LCBrickMesh(s)); });
    var cur = fit.steps[fit.i];
    if(cur){ ghost = window.LCBrickMesh(cur, true); model.add(ghost); } else ghost = null;
  }else ghost = null;
}
/* dust where a brick lands */
function puff(m){
  puffGeo = puffGeo || new THREE.SphereGeometry(0.16, 8, 6);
  var k = window.LCBRICKS[m.userData.brick] || { w: 1, d: 1 }, cx = m.position.x + k.w / 2, cz = m.position.z + k.d / 2;
  for(var i = 0; i < 7; i++){
    var a = i / 7 * Math.PI * 2, p = new THREE.Mesh(puffGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8, depthWrite: false }));
    p.position.set(cx, m.position.y, cz); model.add(p);
    puffs.push({ m: p, t0: performance.now(), x: cx, y: m.position.y, z: cz, dx: Math.cos(a), dz: Math.sin(a) });
  }
}
function frame(){
  var t = performance.now();
  if(ghost){ var gp = 0.5 + 0.5 * Math.sin(t / 260); ghost.children[0].material.opacity = 0.18 + 0.3 * gp; }
  dropping = dropping.filter(function(d){
    var h = d.h || 4, k = Math.max(0, Math.min(1, (t - d.t0) / 300)), e = k * k;
    d.m.position.y = d.y + h * (1 - e);
    if(k >= 1 && !d.landed){ d.landed = t; d.m.position.y = d.y; puff(d.m); if(!d.quiet) click(true, run); }
    if(d.landed){
      var q = Math.min(1, (t - d.landed) / 260), sq = 1 - 0.18 * Math.sin(q * Math.PI) * (1 - q * 0.4);
      d.m.scale.set(1 + (1 - sq) * 0.5, sq, 1 + (1 - sq) * 0.5);
      if(q >= 1){ d.m.scale.set(1, 1, 1); return false; }
    }
    return true;
  });
  puffs = puffs.filter(function(p){
    var k = (t - p.t0) / 420; if(k >= 1){ if(model) model.remove(p.m); return false; }
    p.m.position.x = p.x + p.dx * k * 1.6; p.m.position.z = p.z + p.dz * k * 1.6; p.m.position.y = p.y + k * 0.4;
    p.m.material.opacity = 0.8 * (1 - k); p.m.scale.setScalar(1 + k * 1.5); return true;
  });
  if(spin){
    var ks = Math.min(1, (t - spin.t0) / 900), es = ks < 0.5 ? 2 * ks * ks : 1 - Math.pow(-2 * ks + 2, 2) / 2;
    pivot.rotation.y = spin.r0 + es * Math.PI * 2; pivot.position.y = Math.sin(ks * Math.PI) * 0.5;
    if(ks >= 1){ spin = null; pivot.position.y = 0; }
  }else if(pivot && !drag && !carry && !fit) pivot.rotation.y += 0.003;
  renderer.render(scene, camera);
}
function doSpin(){ spin = { t0: performance.now(), r0: pivot ? pivot.rotation.y : 0 }; }

/* ---------- fitting a part: drag (or tap) each brick onto its glowing spot ---------- */
function startFit(slotId, part){
  fit = { slot: slotId, part: part.id, steps: part.steps, i: 0 };
  run = 0; if(pivot) pivot.rotation.y = 0.5;
  drawShip(); drawFit();
}
function drawFit(){
  var box = $("hgFit");
  if(!fit){ box.hidden = true; return; }
  var cur = fit.steps[fit.i];
  if(!cur){ endFit(); return; }
  box.hidden = false;
  $("hgFitNo").textContent = String(fit.i + 1);
  $("hgCall").innerHTML = window.LCBrickSVG(cur.brick, cur.colour) + "<b>1x</b>";
  var tray = window.LCTray(cur, crates.opened * 5 + fit.i);
  $("hgTray").innerHTML = tray.map(function(t){
    return '<button type="button" data-brick="' + t.brick + '" data-colour="' + t.colour + '"' + (t.right ? " data-right" : "") + ' aria-label="brick">' + window.LCBrickSVG(t.brick, t.colour) + '</button>';
  }).join("");
  [].forEach.call($("hgTray").querySelectorAll("button"), bindTray);
}
var busy = false;
function place(btn, dropped){
  if(!fit || busy) return;
  var cur = fit.steps[fit.i]; if(!cur) return;
  if(btn.getAttribute("data-brick") !== cur.brick || btn.getAttribute("data-colour") !== cur.colour){
    btn.classList.remove("wob"); void btn.offsetWidth; btn.classList.add("wob"); click(false); run = 0; return;
  }
  busy = true; run++;
  if(three && model){
    if(ghost){ model.remove(ghost); ghost = null; }
    var m = window.LCBrickMesh(cur), y = m.position.y; m.position.y = y + (dropped ? 0.6 : 3);
    model.add(m); dropping.push({ m: m, y: y, t0: performance.now(), h: dropped ? 0.6 : 3 });
  }else click(true, run);
  fit.i++;
  setTimeout(function(){
    busy = false;
    if(fit.i >= fit.steps.length){ endFit(); return; }
    if(three){ var nx = fit.steps[fit.i]; ghost = window.LCBrickMesh(nx, true); model.add(ghost); }
    drawFit();
  }, 380);
}
function endFit(){
  if(!fit) return;
  ship.equip[fit.slot] = fit.part; writeJ("b5.lchangar.ship.v1", ship);
  fit = null; $("hgFit").hidden = true;
  drawShip(); shelf(); doSpin();
}
var carry = null, plane = null, ray = null;
function bindTray(b){
  b.onclick = function(){ if(b._skip){ b._skip = false; return; } place(b); };
  b.addEventListener("pointerdown", function(e){
    if(!three || !model || busy || !fit) return;
    carry = { btn: b, x0: e.clientX, y0: e.clientY, moved: 0, mesh: null, snap: false };
    try{ b.setPointerCapture(e.pointerId); }catch(err){}
  });
  b.addEventListener("pointermove", function(e){
    if(!carry || carry.btn !== b) return;
    carry.moved = Math.max(carry.moved, Math.abs(e.clientX - carry.x0) + Math.abs(e.clientY - carry.y0));
    if(carry.moved < 8) return;
    if(!carry.mesh){ carry.mesh = window.LCBrickMesh({ brick: b.getAttribute("data-brick"), colour: b.getAttribute("data-colour"), x: 0, y: 0, z: 0 }); model.add(carry.mesh); b.classList.add("lifted"); }
    moveCarry(e);
  });
  b.addEventListener("pointerup", function(){
    if(!carry || carry.btn !== b) return;
    var c = carry; carry = null; b.classList.remove("lifted");
    if(!c.mesh) return;
    b._skip = true; setTimeout(function(){ b._skip = false; }, 400);
    model.remove(c.mesh);
    if(c.snap) place(b, true);
  });
  b.addEventListener("pointercancel", function(){ if(carry && carry.mesh) model.remove(carry.mesh); carry = null; b.classList.remove("lifted"); });
}
function moveCarry(e){
  var cur = fit && fit.steps[fit.i]; if(!cur || !carry || !carry.mesh) return;
  ray = ray || new THREE.Raycaster(); plane = plane || new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  var rect = renderer.domElement.getBoundingClientRect();
  ray.setFromCamera(new THREE.Vector2(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1), camera);
  var PH = window.LCBrickPH || 0.4, gy = cur.y * PH, wp = new THREE.Vector3(0, gy, 0); model.localToWorld(wp); plane.constant = -wp.y;
  var hit = new THREE.Vector3(); if(!ray.ray.intersectPlane(plane, hit)) return;
  var lp = model.worldToLocal(hit.clone()), kk = window.LCBRICKS[carry.btn.getAttribute("data-brick")];
  var x = lp.x - kk.w / 2, z = lp.z - kk.d / 2, near = Math.abs(x - cur.x) + Math.abs(z - cur.z) < 2.2;
  carry.snap = near;
  if(near) carry.mesh.position.set(cur.x, gy + 0.15, cur.z); else carry.mesh.position.set(x, gy + 1.2, z);
}

/* ---------- pictures for parts ---------- */
function partPic(slot, part){
  if(slot === "paint") return '<span class="hg-swatch" style="display:block;background:' + COL[part.main] + '"></span>';
  var s = part.steps[0];
  return window.LCBrickSVG(s.brick, s.colour);
}

/* ---------- the shelf: everything he owns, tap to swap ---------- */
function shelf(){
  var out = "";
  H.slots.forEach(function(sl){
    var mine = sl.parts.filter(function(p){ return ship.owned[sl.id + ":" + p.id]; });
    if(!mine.length) return;
    out += "<b>" + sl.name + "</b><span class=\"row\">" + (mine.length ? mine.map(function(p){
      return '<button type="button" data-slot="' + sl.id + '" data-part="' + p.id + '" aria-label="' + p.name + '" aria-pressed="' + (ship.equip[sl.id] === p.id) + '">' + partPic(sl.id, p) + '</button>';
    }).join("") : '<span class="empty" aria-hidden="true"></span>') + "</span>";
  });
  if(!out) out = '<span style="grid-column:1/-1;font-size:1.05rem;color:var(--ink2)">Crate parts land here.</span>';
  var paints = H.paints.filter(function(p){ return p.id === "white" || ship.owned["paint:" + p.id]; });
  out += "<b>Paint</b><span class=\"row\">" + paints.map(function(p){
    return '<button type="button" class="paint" data-slot="paint" data-part="' + p.id + '" aria-label="' + p.name + '" aria-pressed="' + ((ship.equip.paint || "white") === p.id) + '" style="background:' + COL[p.main] + '"></button>';
  }).join("") + "</span>";
  $("hgShelf").innerHTML = out;
  [].forEach.call($("hgShelf").querySelectorAll("button"), function(b){
    b.onclick = function(){
      var sl = b.getAttribute("data-slot"), id = b.getAttribute("data-part");
      if(sl !== "paint" && ship.equip[sl] === id) delete ship.equip[sl]; else ship.equip[sl] = id;
      writeJ("b5.lchangar.ship.v1", ship); shelf(); drawShip(sl === "paint" ? null : sl);
    };
  });
}

/* ---------- crates ---------- */
var CRATE = function(open){ return '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 22l24-10 24 10v28l-24 10-24-10z" fill="' + (open ? "#e8f1f6" : "#c99a5b") + '" stroke="#12304a" stroke-width="3" stroke-linejoin="round"' + (open ? ' stroke-dasharray="5 4"' : '') + '/>' +
  '<path d="M8 22l24 10 24-10M32 32v28" fill="none" stroke="#12304a" stroke-width="3" stroke-linejoin="round"' + (open ? ' stroke-dasharray="5 4"' : '') + '/></svg>'; };
function crateRow(){
  var n = ready();
  $("lchCrates").setAttribute("data-ready", String(n));
  $("lchCrates").innerHTML = n ? Array(Math.min(n, 8) + 1).join(CRATE(false)) + (n > 8 ? '<b style="font:800 1.6rem var(--num)">+' + (n - 8) + '</b>' : "") : '<span class="none">No crates yet.</span>';
  var left = H.offer(ship.owned, crates.opened + 1).length;
  $("lchOpenCrate").hidden = !n || !left;
  if(n && !left) $("lchCrates").insertAdjacentHTML("beforeend", '<span class="none">Every part is yours. Brilliant.</span>');
}
function openCrate(){
  if(!ready()) return;
  var offer = H.offer(ship.owned, crates.opened + 1); if(!offer.length) return;
  $("hgOffer").innerHTML = offer.map(function(o, i){
    var slotName = o.slot === "paint" ? "Paint" : H.slots.filter(function(s){ return s.id === o.slot; })[0].name;
    return '<button type="button" data-i="' + i + '">' + partPic(o.slot, o.part) + '<span>' + o.part.name + '</span><small>' + slotName + '</small></button>';
  }).join("");
  [].forEach.call($("hgOffer").querySelectorAll("button"), function(b){
    b.onclick = function(){
      var o = offer[+b.getAttribute("data-i")];
      ship.owned[o.key] = 1; crates.opened += 1;
      if(o.slot === "paint") ship.equip.paint = o.part.id;
      writeJ("b5.lchangar.ship.v1", ship); writeJ("b5.lchangar.crates.v1", crates);
      $("hgCover").hidden = true;
      crateRow(); shelf();
      if(o.slot === "paint"){ drawShip(); doSpin(); click(true); }
      else if(three) startFit(o.slot, o.part);
      else { ship.equip[o.slot] = o.part.id; writeJ("b5.lchangar.ship.v1", ship); shelf(); }
    };
  });
  var card = $("hgCover").querySelector(".hg-card"); card.classList.remove("hg-crateopen"); void card.offsetWidth; card.classList.add("hg-crateopen");
  $("hgCover").hidden = false;
}
$("lchOpenCrate").onclick = openCrate;
$("hgCover").addEventListener("click", function(e){ if(e.target === $("hgCover")) $("hgCover").hidden = true; });

/* ---------- pick a chunk: always something ready, in the subject he fancies ----------
   One card per subject plus Surprise me. In each subject a hangar activity he has started and not
   finished comes first, then one he has not tried in the hangar. Its own saves, so it never changes
   where he is in the day. */
var SUBJ = ["maths", "english", "pillar"];
function hst(it){ return readJ("b5.lchangar.a2-" + it.id + ".v1", null); }
function nextIn(subj){
  var list = (PLAN[subj] || []).map(function(it){ return { id: it.id, title: it.title, subj: subj }; });
  if(!list.length) return null;
  var started = list.filter(function(it){ var s = hst(it); return s && s.summary && !s.summary.finished && (s.summary.chunksDone || s.answers && Object.keys(s.answers).length); });
  if(started.length) return started[0];
  var fresh = list.filter(function(it){ var s = hst(it); return !(s && s.summary && s.summary.finished); });
  if(!fresh.length) fresh = list;
  return fresh[(crates.earned * 7) % fresh.length];
}
var ICON = {
  maths: '<svg viewBox="0 0 54 54" aria-hidden="true"><rect x="4" y="4" width="46" height="46" fill="#007291" stroke="#12304a" stroke-width="2.5"/><path d="M14 18h10M19 13v10M31 18h10M14 36l8-8M22 36l-8-8M31 33h10M31 39h10" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></svg>',
  english: '<svg viewBox="0 0 54 54" aria-hidden="true"><rect x="4" y="4" width="46" height="46" fill="#ef7724" stroke="#12304a" stroke-width="2.5"/><path d="M12 38l8-22 8 22M15 31h10" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="37" cy="33" r="5.5" stroke="#fff" stroke-width="3.5" fill="none"/><path d="M42.5 27v11" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></svg>',
  pillar: '<svg viewBox="0 0 54 54" aria-hidden="true"><rect x="4" y="4" width="46" height="46" fill="#f4c430" stroke="#12304a" stroke-width="2.5"/><circle cx="27" cy="27" r="15" stroke="#12304a" stroke-width="3" fill="none"/><path d="M27 15l5 12-5 12-5-12z" fill="#12304a"/></svg>',
  any: '<svg viewBox="0 0 54 54" aria-hidden="true"><path d="M8 22l19-9 19 9v22l-19 9-19-9z" fill="#c99a5b" stroke="#12304a" stroke-width="2.5" stroke-linejoin="round"/><path d="M8 22l19 9 19-9M27 31v22" fill="none" stroke="#12304a" stroke-width="2.5"/><text x="27" y="27" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="16" fill="#12304a">?</text></svg>'
};
(function(){
  var picks = SUBJ.map(nextIn).filter(Boolean), out = "";
  picks.forEach(function(it){
    out += '<a class="hg-pick" data-subj="' + it.subj + '" href="/lc-home-irxefim/h-' + it.id + '.html">' + ICON[it.subj] +
      '<span><b>' + D.SUBJ_NAME[it.subj] + '</b><small>' + it.title + '</small></span></a>';
  });
  var any = picks.length ? picks[(crates.earned * 5 + crates.opened) % picks.length] : null;
  if(any) out += '<a class="hg-pick any" id="lchChunk" href="/lc-home-irxefim/h-' + any.id + '.html">' + ICON.any + '<span><b>Surprise me</b></span></a>';
  $("hgPicks").innerHTML = out;
})();

/* ---------- for grown ups: extra chunks this week ---------- */
(function(){
  var log = readJ("b5.lchangar.log.v1", {}), today = D.today(), p = today.split("-"), dt = new Date(+p[0], +p[1] - 1, +p[2]);
  var mon = new Date(dt); mon.setDate(dt.getDate() - ((dt.getDay() + 6) % 7));
  var ch = 0, secs = 0;
  for(var i = 0; i < 7; i++){ var dd = new Date(mon); dd.setDate(mon.getDate() + i); var k = D.dayKey(dd); if(log[k]){ ch += log[k].chunks; secs += log[k].secs; } }
  $("hgGrown").innerHTML = "<b>For grown ups</b>Extra chunks this week: " + ch + " (" + D.dur(secs) + "), on top of the three hours.";
})();

initThree();
drawShip();
shelf();
crateRow();
window.LCHangarPage = { ready: true, open: openCrate,
  equipped: function(){ return Object.keys(ship.equip).filter(function(k){ return k !== "paint"; }).length; },
  fitAt: function(){ return fit ? fit.i : -1; } };
})();
