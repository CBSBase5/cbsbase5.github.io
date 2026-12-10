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
function click(){
  try{
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    var o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime;
    o.type = "triangle"; o.frequency.setValueAtTime(900, t); o.frequency.exponentialRampToValueAtTime(600, t + 0.08);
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
  window.addEventListener("pointermove", function(e){ if(!drag) return; pivot.rotation.y += (e.clientX - drag.x) * 0.012; drag.x = e.clientX; });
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
function drawShip(newSlot){
  if(!three) return;
  if(model) pivot.remove(model);
  model = new THREE.Group(); model.position.set(-2, 0, -3); pivot.add(model);
  H.build(ship.equip).forEach(function(s){
    var m = window.LCBrickMesh(s); model.add(m);
    if(newSlot && s.slot === newSlot){ var y = m.position.y; m.position.y = y + 4; dropping.push({ m: m, y: y, t0: performance.now() + dropping.length * 180 }); }
  });
}
function frame(){
  var t = performance.now();
  dropping = dropping.filter(function(d){
    var k = Math.max(0, Math.min(1, (t - d.t0) / 340)), e = 1 - Math.pow(1 - k, 3);
    d.m.position.y = d.y + 4 * (1 - e);
    if(k >= 1){ d.m.position.y = d.y; click(); return false; } return true;
  });
  if(pivot && !drag) pivot.rotation.y += 0.003;
  renderer.render(scene, camera);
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
  if(!out) out = '<span style="grid-column:1/-1;font-size:1.05rem;color:var(--ink2)">Parts from your crates land here. Tap one to put it on or take it off.</span>';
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
  $("lchCrates").innerHTML = n ? Array(Math.min(n, 8) + 1).join(CRATE(false)) + (n > 8 ? '<b style="font:800 1.6rem var(--num)">+' + (n - 8) + '</b>' : "") : '<span class="none">No crates yet. Do a chunk to earn one.</span>';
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
      ship.owned[o.key] = 1; ship.equip[o.slot] = o.part.id;
      crates.opened += 1;
      writeJ("b5.lchangar.ship.v1", ship); writeJ("b5.lchangar.crates.v1", crates);
      $("hgCover").hidden = true;
      crateRow(); shelf(); drawShip(o.slot === "paint" ? null : o.slot);
      if(o.slot === "paint") click();
    };
  });
  var card = $("hgCover").querySelector(".hg-card"); card.classList.remove("hg-crateopen"); void card.offsetWidth; card.classList.add("hg-crateopen");
  $("hgCover").hidden = false;
}
$("lchOpenCrate").onclick = openCrate;
$("hgCover").addEventListener("click", function(e){ if(e.target === $("hgCover")) $("hgCover").hidden = true; });

/* ---------- Do a chunk: always something ready ----------
   A hangar activity he has started and not finished comes first; otherwise one he has not tried in the
   hangar, from whichever subject has had the fewest hangar chunks. Its own saves, so it never changes
   where he is in the day. */
function nextChunk(){
  var list = [];
  ["maths", "english", "pillar"].forEach(function(s){ (PLAN[s] || []).forEach(function(it){ list.push({ id: it.id, title: it.title, subj: s }); }); });
  function st(it){ return readJ("b5.lchangar.a2-" + it.id + ".v1", null); }
  var started = list.filter(function(it){ var s = st(it); return s && s.summary && !s.summary.finished && (s.summary.chunksDone || s.answers && Object.keys(s.answers).length); });
  if(started.length) return started[0];
  var count = { maths: 0, english: 0, pillar: 0 };
  list.forEach(function(it){ var s = st(it); if(s && s.summary) count[it.subj] += +s.summary.chunksDone || 0; });
  var fresh = list.filter(function(it){ var s = st(it); return !(s && s.summary && s.summary.finished); });
  if(!fresh.length) fresh = list;
  fresh.sort(function(a, b){ return count[a.subj] - count[b.subj]; });
  var low = fresh.filter(function(it){ return count[it.subj] === count[fresh[0].subj]; });
  return low[(crates.earned * 7) % low.length];
}
var nx = nextChunk();
if(nx){
  $("lchChunk").href = "/lc-home-irxefim/h-" + nx.id + ".html";
  $("lchChunkFor").textContent = nx.title + " (" + D.SUBJ_NAME[nx.subj] + ")";
}

/* ---------- for grown ups: extra chunks this week ---------- */
(function(){
  var log = readJ("b5.lchangar.log.v1", {}), today = D.today(), p = today.split("-"), dt = new Date(+p[0], +p[1] - 1, +p[2]);
  var mon = new Date(dt); mon.setDate(dt.getDate() - ((dt.getDay() + 6) % 7));
  var ch = 0, secs = 0;
  for(var i = 0; i < 7; i++){ var dd = new Date(mon); dd.setDate(mon.getDate() + i); var k = D.dayKey(dd); if(log[k]){ ch += log[k].chunks; secs += log[k].secs; } }
  $("hgGrown").innerHTML = "<b>For grown ups</b>Extra chunks this week: " + ch + " (" + D.dur(secs) + "). These are on top of the three hours and are not in the daily email.";
})();

initThree();
drawShip();
shelf();
crateRow();
window.LCHangarPage = { ready: true, open: openCrate };
})();
