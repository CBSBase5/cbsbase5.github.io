/* ==========================================================
   LC at home - the space port (the earned break)
   Every half hour of learning earns a bag of bricks. Opening a
   bag gives five minutes of building: a wordless picture shows
   the brick that comes next, LC picks it from a tray of three,
   and it drops onto the glowing spot. A slip just wobbles back.
   Finished ships park on the space port, where a tap makes them
   lift off and land again. A secret set is hidden behind the
   moon once three ships are parked.

   Save (this device): b5.lchome.port.v1
     { queue:[set ids], at:{set,bag,step}, done:[ids], breakEnds:ms, secret:bool }
   A bag is spent the moment it is opened (LCDay.spendBag) and the
   break end time is saved with it, so a reload carries on the same
   break and never spends a second bag.
   Uses Three.js r128 (global THREE). Window.LCPort is for checks.
   ASCII only.
   ========================================================== */
(function(){
"use strict";
var D = window.LCDay, SETS = window.LCSETS, BR = window.LCBRICKS, COL = window.LCCOLOURS;
var KEY = "b5.lchome.port.v1", BREAK_MS = 300000;
var $ = function(id){ return document.getElementById(id); };
var LOOK = (location.hash || "") === "#look";
function vis(el, on){ if(on) el.removeAttribute("hidden"); else el.setAttribute("hidden", ""); }

/* ---------- saved state ---------- */
function setById(id){ for(var i = 0; i < SETS.length; i++) if(SETS[i].id === id) return SETS[i]; return null; }
function load(){
  var s = null; try{ s = JSON.parse(localStorage.getItem(KEY) || "null"); }catch(e){}
  if(!s || !s.queue) s = { queue: SETS.filter(function(x){ return !x.secret; }).map(function(x){ return x.id; }), at: { set: 0, bag: 0, step: 0 }, done: [], breakEnds: 0, secret: false };
  return s;
}
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(st)); }catch(e){} }
var st = load();
function curSet(){ return setById(st.queue[st.at.set]) || null; }
/* choices (Dec 2026): small decoration bricks (round, cone, dish, 1x1, small plates) come in three colours and
   LC picks which one goes on; his picks are kept (st.picks) and show on the parked ship too */
var PICK_COLS = ["orange", "yellow", "cyan", "teal", "white"];
function isChoice(s){
  var k = BR[s.brick]; if(!k || s.colour === "glass" || s.colour === "black") return false;
  return k.kind === "round" || k.kind === "cone" || k.kind === "dish" || s.brick === "1x1" || s.brick === "p2x2";
}
function choiceCols(s, seed){
  var out = [s.colour], n = PICK_COLS.length;
  for(var i = 0; i < n && out.length < 3; i++){ var c = PICK_COLS[(seed + i * 2) % n]; if(out.indexOf(c) < 0) out.push(c); }
  return out;
}
function pickKey(set, bi, si){ return set.id + ":" + bi + ":" + si; }
function colourOf(set, bi, si, s){ return (st.picks && st.picks[pickKey(set, bi, si)]) || s.colour; }
function curStep(){ var s = curSet(); return s && s.bags[st.at.bag] ? s.bags[st.at.bag][st.at.step] : null; }
function onBreak(){ return !LOOK && st.breakEnds > Date.now(); }
function building(){ return onBreak() && !!curSet(); }
function freeMode(){ return onBreak() && !curSet(); }

/* ---------- little sound ---------- */
var AC = null;
function click(hi, run){
  try{
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    var o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime, up = Math.min(8, run || 0) * 55;
    o.type = "triangle"; o.frequency.setValueAtTime(hi ? 900 + up : 520, t); o.frequency.exponentialRampToValueAtTime(hi ? 600 + up : 300, t + 0.08);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + 0.14);
  }catch(e){}
}

/* ---------- brick pictures (SVG, for the call out and the tray) ---------- */
function shade(hex, f){
  var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  function c(v){ return Math.max(0, Math.min(255, Math.round(f > 0 ? v + (255 - v) * f : v * (1 + f)))); }
  return "#" + ((1 << 24) + (c(r) << 16) + (c(g) << 8) + c(b)).toString(16).slice(1);
}
function brickSVG(key, colour){
  var k = BR[key], col = COL[colour] || "#888", w = k.w, d = k.d, h = k.h / 3 * 1.2;
  var s = 4.5, cx = 60, cy = 52, X0 = 1e9, X1 = -1e9, Y0 = 1e9, Y1 = -1e9;
  function P(x, y, z){
    var px = cx + (x - z) * 0.866 * s * 2.2, py = cy + (x + z) * 0.5 * s * 2.2 - y * s * 2.2;
    X0 = Math.min(X0, px); X1 = Math.max(X1, px); Y0 = Math.min(Y0, py); Y1 = Math.max(Y1, py);
    return [px.toFixed(1), py.toFixed(1)];
  }
  function svgOf(inner){
    var pad = 6, vw = X1 - X0 + pad * 2, vh = Y1 - Y0 + pad * 2, side = Math.max(vw, vh * 1.15, 40);
    var vx = (X0 + X1) / 2 - side / 2, vy = (Y0 + Y1) / 2 - side / 1.15 / 2;
    return '<svg viewBox="' + vx.toFixed(1) + ' ' + vy.toFixed(1) + ' ' + side.toFixed(1) + ' ' + (side / 1.15).toFixed(1) + '" aria-hidden="true">' + inner + '</svg>';
  }
  var ox = -w / 2, oz = -d / 2, oy = -h / 2 + 0.2;
  function poly(pts, fill){ return '<polygon points="' + pts.map(function(p){ return P(p[0] + ox, p[1] + oy, p[2] + oz).join(","); }).join(" ") + '" fill="' + fill + '" stroke="#12304a" stroke-width="1.6" stroke-linejoin="round"/>'; }
  var out = "", top = shade(col, 0.28), right = col, left = shade(col, -0.22);
  if(colour === "glass"){ top = "#e8f7fb"; right = "#bfe6ef"; left = "#9fd3e0"; }
  function stud(x, z, y){
    var a = P(x + ox, y + oy, z + oz), r = s * 2.2 * 0.32;
    return '<ellipse cx="' + a[0] + '" cy="' + (+a[1] + 2) + '" rx="' + (r * 1.15).toFixed(1) + '" ry="' + (r * 0.62).toFixed(1) + '" fill="' + left + '" stroke="#12304a" stroke-width="1.2"/>' +
      '<ellipse cx="' + a[0] + '" cy="' + (+a[1] - 1) + '" rx="' + (r * 1.15).toFixed(1) + '" ry="' + (r * 0.62).toFixed(1) + '" fill="' + top + '" stroke="#12304a" stroke-width="1.2"/>';
  }
  if(k.kind === "round" || k.kind === "cone" || k.kind === "dish"){
    var c0 = P(ox + w / 2, oy, oz + d / 2), c1 = P(ox + w / 2, oy + h, oz + d / 2), rx = s * 2.2 * (w * 0.5) * 0.95, ry = rx * 0.55;
    X0 = Math.min(X0, c0[0] - rx); X1 = Math.max(X1, +c0[0] + rx); Y1 = Math.max(Y1, +c0[1] + ry); Y0 = Math.min(Y0, c1[1] - ry - 4);
    if(k.kind === "cone"){
      out += '<path d="M' + (c0[0] - rx) + ' ' + c0[1] + ' L' + c1[0] + ' ' + (c1[1] - 4) + ' L' + (+c0[0] + rx) + ' ' + c0[1] + ' A' + rx + ' ' + ry + ' 0 0 1 ' + (c0[0] - rx) + ' ' + c0[1] + 'Z" fill="' + right + '" stroke="#12304a" stroke-width="1.6"/>';
    }else{
      if(k.kind === "dish") rx *= 1.05;
      out += '<path d="M' + (c0[0] - rx) + ' ' + c0[1] + ' L' + (c1[0] - rx) + ' ' + c1[1] + ' L' + (+c1[0] + rx) + ' ' + c1[1] + ' L' + (+c0[0] + rx) + ' ' + c0[1] + ' A' + rx + ' ' + ry + ' 0 0 1 ' + (c0[0] - rx) + ' ' + c0[1] + 'Z" fill="' + right + '" stroke="#12304a" stroke-width="1.6"/>' +
        '<ellipse cx="' + c1[0] + '" cy="' + c1[1] + '" rx="' + rx + '" ry="' + ry + '" fill="' + top + '" stroke="#12304a" stroke-width="1.6"/>';
      if(k.kind === "round") out += stud(0.5, 0.5, h);
    }
    return svgOf(out);
  }
  if(k.kind === "slope"){
    var lip = h * 0.28;
    out += poly([[w, 0, 0], [w, 0, d], [w, lip, d], [w, h, 0]], right);
    out += poly([[0, 0, d], [w, 0, d], [w, lip, d], [0, lip, d]], left);
    out += poly([[0, h, 0], [w, h, 0], [w, lip, d], [0, lip, d]], top);
    return svgOf(out);
  }
  out += poly([[w, 0, 0], [w, 0, d], [w, h, d], [w, h, 0]], right);
  out += poly([[0, 0, d], [w, 0, d], [w, h, d], [0, h, d]], left);
  out += poly([[0, h, 0], [w, h, 0], [w, h, d], [0, h, d]], top);
  if(k.kind === "face"){
    var e1 = P(ox + w * 0.33, oy + h * 0.62, oz + d), e2 = P(ox + w * 0.67, oy + h * 0.62, oz + d);
    out += '<circle cx="' + e1[0] + '" cy="' + e1[1] + '" r="3.4" fill="#12304a"/><circle cx="' + e2[0] + '" cy="' + e2[1] + '" r="3.4" fill="#12304a"/>';
  }
  if(k.kind === "window"){
    var g1 = P(ox + w, oy + h * 0.8, oz + 0.3), g2 = P(ox + w, oy + h * 0.3, oz + d * 0.6);
    out += '<path d="M' + g1.join(" ") + 'L' + g2.join(" ") + '" stroke="#f4f8fb" stroke-width="3" stroke-linecap="round"/>';
  }
  if(k.kind !== "window") for(var x = 0; x < w; x++) for(var z = 0; z < d; z++) out += stud(x + 0.5, z + 0.5, h);
  Y0 -= 3;
  return svgOf(out);
}
function bagSVG(n){
  return '<svg viewBox="0 0 46 54" aria-hidden="true"><path d="M7 17h32l4 34H3z" fill="#ef7724" stroke="#12304a" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<path d="M15 17v-5a8 8 0 0 1 16 0v5" fill="none" stroke="#12304a" stroke-width="2.4"/>' +
    '<text x="23" y="44" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="19" fill="#fff">' + n + '</text></svg>';
}

/* ---------- Three.js ---------- */
var U = 1, PH = 0.4;
var renderer, scene, camera, pivot, ghost, port, ships = [], three = !!window.THREE;
var matCache = {};
function mat(colour){
  if(matCache[colour]) return matCache[colour];
  var m = colour === "glass" ?
    new THREE.MeshLambertMaterial({ color: COL.glass, transparent: true, opacity: 0.62 }) :
    new THREE.MeshLambertMaterial({ color: COL[colour] || "#888888" });
  return (matCache[colour] = m);
}
var studGeo = null, inkMat = null;
function INKLINE(){ return inkMat || (inkMat = new THREE.LineBasicMaterial({ color: "#12304a" })); }
function brickMesh(step, ghostly){
  var k = BR[step.brick], w = k.w * U, d = k.d * U, h = k.h * PH, g = new THREE.Group();
  var m = ghostly ? new THREE.MeshBasicMaterial({ color: "#ffc94a", transparent: true, opacity: 0.35, depthWrite: false }) : mat(step.colour);
  var body;
  if(k.kind === "round"){ body = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, h - 0.02, 20), m); body.position.set(w / 2, h / 2, d / 2); }
  else if(k.kind === "cone"){ body = new THREE.Mesh(new THREE.ConeGeometry(0.48, h - 0.02, 20), m); body.position.set(w / 2, h / 2, d / 2); }
  else if(k.kind === "dish"){ body = new THREE.Mesh(new THREE.CylinderGeometry(w / 2 - 0.04, w / 2 - 0.35, h, 24), m); body.position.set(w / 2, h / 2, d / 2); }
  else if(k.kind === "slope"){
    var lip = 0.34, sh = new THREE.Shape();
    sh.moveTo(0, 0); sh.lineTo(d - 0.04, 0); sh.lineTo(d - 0.04, lip); sh.lineTo(0, h - 0.02); sh.lineTo(0, 0);
    var geo = new THREE.ExtrudeGeometry(sh, { depth: w - 0.04, bevelEnabled: false });
    geo.rotateY(-Math.PI / 2); geo.translate(w - 0.02, 0, 0.02);
    body = new THREE.Mesh(geo, m);
  }else{
    body = new THREE.Mesh(new THREE.BoxGeometry(w - 0.04, h - 0.02, d - 0.04), m);
    body.position.set(w / 2, h / 2, d / 2);
  }
  g.add(body);
  /* booklet line art: every brick gets an ink outline */
  if(!ghostly && k.kind !== "round" && k.kind !== "cone" && k.kind !== "dish"){
    var ol = new THREE.LineSegments(new THREE.EdgesGeometry(body.geometry, 30), INKLINE());
    ol.position.copy(body.position); g.add(ol);
  }
  if(ghostly){
    var edges = new THREE.LineSegments(new THREE.EdgesGeometry(body.geometry), new THREE.LineBasicMaterial({ color: "#ef7724" }));
    edges.position.copy(body.position); g.add(edges);
  }
  if(!ghostly && (k.kind === "brick" || k.kind === "plate" || k.kind === "face" || k.kind === "round")){
    studGeo = studGeo || new THREE.CylinderGeometry(0.3, 0.3, 0.18, 14);
    var sw = k.kind === "round" ? 1 : k.w, sd = k.kind === "round" ? 1 : k.d;
    for(var x = 0; x < sw; x++) for(var z = 0; z < sd; z++){ var s = new THREE.Mesh(studGeo, m); s.position.set(x + 0.5, h + 0.09, z + 0.5); g.add(s); }
  }
  if(!ghostly && k.kind === "slope"){
    studGeo = studGeo || new THREE.CylinderGeometry(0.3, 0.3, 0.18, 14);
    for(var x2 = 0; x2 < k.w; x2++){ var s2 = new THREE.Mesh(studGeo, m); s2.position.set(x2 + 0.5, h + 0.07, 0.4); g.add(s2); }
  }
  if(!ghostly && k.kind === "face"){
    var eye = new THREE.SphereGeometry(0.16, 12, 10), em = mat("black");
    [0.66, 1.34].forEach(function(ex){ var e = new THREE.Mesh(eye, em); e.position.set(ex, h * 0.62, d - 0.01); e.scale.set(1, 1, 0.5); g.add(e); });
  }
  g.position.set(step.x * U, step.y * PH, step.z * U);
  g.userData.brick = step.brick;
  return g;
}
function bounds(set){
  var b = { x0: 1e9, x1: -1e9, y1: 0, z0: 1e9, z1: -1e9 };
  set.bags.forEach(function(bag){ bag.forEach(function(s){ var k = BR[s.brick];
    b.x0 = Math.min(b.x0, s.x); b.x1 = Math.max(b.x1, s.x + k.w); b.z0 = Math.min(b.z0, s.z); b.z1 = Math.max(b.z1, s.z + k.d);
    b.y1 = Math.max(b.y1, (s.y + k.h) * PH); }); });
  b.cx = (b.x0 + b.x1) / 2; b.cz = (b.z0 + b.z1) / 2; b.size = Math.max(b.x1 - b.x0, b.z1 - b.z0, b.y1 * 1.4, 4);
  return b;
}
function modelGroup(set, uptoBag, uptoStep){
  var g = new THREE.Group(), bb = bounds(set);
  set.bags.forEach(function(bag, bi){ bag.forEach(function(s, si){
    if(bi < uptoBag || (bi === uptoBag && si < uptoStep)) g.add(brickMesh({ brick: s.brick, colour: colourOf(set, bi, si, s), x: s.x, y: s.y, z: s.z }));
  }); });
  g.userData.b = bb;
  return g;
}

function initThree(){
  if(!three) return false;
  try{
    renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  }catch(e){ three = false; return false; }
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  $("lcpStage").appendChild(renderer.domElement);
  scene = new THREE.Scene();
  scene.background = new THREE.Color("#d6e4ee");
  camera = new THREE.PerspectiveCamera(40, 1, 0.1, 400);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8fa9bb, 0.62));
  var sun = new THREE.DirectionalLight(0xffffff, 0.55); sun.position.set(8, 14, 10); scene.add(sun);
  window.addEventListener("resize", size); size();
  return true;
}
function size(){
  if(!renderer) return;
  var w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
  frame();
}
function frameOn(b, extra){
  var dist = b.size * (camera.aspect < 0.8 ? 3.5 : 2.0) + (extra || 0);
  camera.position.set(b.cx + dist * 0.55, b.y1 * 0.6 + dist * 0.55, b.cz + dist * 0.85);
  camera.lookAt(b.cx, b.y1 * 0.35 - (camera.aspect < 0.8 ? b.size * 0.25 : b.size * 0.12), b.cz);
}

/* ---------- build mode ---------- */
var model = null, built = 0, dropping = [], puffs = [], spin = null, puffGeo = null;
/* a little puff of dust where a brick lands */
function puff(m){
  if(!three || !model) return;
  puffGeo = puffGeo || new THREE.SphereGeometry(0.16, 8, 6);
  var k = BR[m.userData.brick] || { w: 2, d: 2 }, cx = m.position.x + (k.w || 2) / 2, cz = m.position.z + (k.d || 2) / 2;
  for(var i = 0; i < 7; i++){
    var a = i / 7 * Math.PI * 2, p = new THREE.Mesh(puffGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8, depthWrite: false }));
    p.position.set(cx, m.position.y, cz); model.add(p);
    puffs.push({ m: p, t0: performance.now(), x: cx, y: m.position.y, z: cz, dx: Math.cos(a), dz: Math.sin(a) });
  }
}
function showBuild(){
  $("lcpIdle").hidden = true; $("lcpBuild").hidden = false; vis($("lcpRing"), true); vis($("lcpMoon"), false);
  var set = curSet();
  $("lcpName").hidden = false;
  $("lcpName").innerHTML = bagSVG(st.at.bag + 1) + "<span>" + set.name + "</span>";
  if(three){
    if(port){ scene.remove(port); port = null; }
    if(model) scene.remove(model);
    pivot = new THREE.Group(); scene.add(pivot);
    model = modelGroup(set, st.at.bag, st.at.step);
    var b = model.userData.b;
    model.position.set(-b.cx, 0, -b.cz);
    pivot.add(model);
    var base = new THREE.Mesh(new THREE.CylinderGeometry(b.size * 0.75, b.size * 0.8, 0.3, 40), new THREE.MeshLambertMaterial({ color: "#f4f8fb" }));
    base.position.y = -0.16; pivot.add(base);
    frameOn({ cx: 0, cz: 0, y1: b.y1, size: b.size });
    placeGhost();
  }
  drawStep();
  if(needChoice()){ choose(); return; }
  if(!st.demo) setTimeout(demo, 500);
}
/* choices (Dec 2026): before a new set starts, LC picks which of the next two ships to build */
function needChoice(){ return st.at.bag === 0 && st.at.step === 0 && !(st.chose || {})[st.at.set] && st.queue.length - st.at.set >= 2; }
function coverURL(set){
  try{
    var r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setPixelRatio(1); r.setSize(280, 200, false);
    var sc = new THREE.Scene(); sc.background = new THREE.Color("#e8f1f6");
    sc.add(new THREE.HemisphereLight(0xffffff, 0x8fa9bb, 0.62)); var l = new THREE.DirectionalLight(0xffffff, 0.55); l.position.set(8, 14, 10); sc.add(l);
    var g = modelGroup(set, 99, 0), b = g.userData.b; g.position.set(-b.cx, 0, -b.cz); sc.add(g);
    var cam = new THREE.PerspectiveCamera(36, 1.4, 0.1, 300), dist = b.size * 2.1;
    cam.position.set(dist * 0.55, b.y1 * 0.6 + dist * 0.5, dist * 0.85); cam.lookAt(0, b.y1 * 0.4, 0);
    r.render(sc, cam); var url = r.domElement.toDataURL("image/png");
    r.dispose(); if(r.forceContextLoss) r.forceContextLoss();
    return url;
  }catch(e){ return ""; }
}
function choose(){
  var a = st.at.set, opts = [st.queue[a], st.queue[a + 1]].map(setById);
  $("lcpBuild").hidden = true;
  $("lcpChooseRow").innerHTML = opts.map(function(set, i){
    var u = three ? coverURL(set) : "";
    return '<button type="button" class="lcp-pick" data-i="' + i + '">' + (u ? '<img alt="" src="' + u + '">' : '') + '<b>' + set.name + '</b></button>';
  }).join("");
  [].forEach.call($("lcpChooseRow").querySelectorAll(".lcp-pick"), function(b){
    b.onclick = function(){
      var i = +b.getAttribute("data-i");
      if(i === 1){ var t = st.queue[a]; st.queue[a] = st.queue[a + 1]; st.queue[a + 1] = t; }
      st.chose = st.chose || {}; st.chose[a] = true; save(); click(true);
      $("lcpChoose").hidden = true; showBuild();
    };
  });
  $("lcpChoose").hidden = false;
}
/* the first build: a hand shows how it works, no words. Look at the part, tap the matching brick. */
function demo(){
  st.demo = true; save();
  var right = $("lcpTray").querySelector("[data-right]"), call = $("lcpCall"); if(!right || !call) return;
  var a = call.getBoundingClientRect(), b = right.getBoundingClientRect();
  var hand = document.createElement("div"); hand.id = "lcpDemo";
  hand.innerHTML = '<svg viewBox="0 0 60 70" aria-hidden="true"><path d="M22 6a5 5 0 0 1 10 0v26l4-2a5 5 0 0 1 6 2l2-1a5 5 0 0 1 6 3l1 0a5 5 0 0 1 6 4v12c0 12-8 20-20 20h-4c-9 0-14-4-19-11l-10-14a5 5 0 0 1 8-6l10 9z" fill="#f4f8fb" stroke="#12304a" stroke-width="3" stroke-linejoin="round"/></svg>';
  hand.style.cssText = "position:fixed;z-index:9;width:64px;height:74px;pointer-events:none;left:" + (a.left + a.width / 2 - 18) + "px;top:" + (a.top + a.height / 2 - 6) + "px;transition:left 1s ease,top 1s ease,transform .2s ease";
  document.body.appendChild(hand);
  call.style.outline = "4px solid #ef7724"; call.style.outlineOffset = "3px";
  setTimeout(function(){ call.style.outline = ""; hand.style.left = (b.left + b.width / 2 - 18) + "px"; hand.style.top = (b.top + b.height / 2 - 6) + "px"; }, 1100);
  setTimeout(function(){ hand.style.transform = "scale(.85)"; right.style.outline = "4px solid #ef7724"; right.style.outlineOffset = "3px"; }, 2200);
  setTimeout(function(){ hand.style.transform = ""; }, 2500);
  setTimeout(function(){ right.style.outline = ""; hand.remove(); }, 3400);
}
function placeGhost(){
  if(!three || !model) return;
  if(ghost){ model.remove(ghost); ghost = null; }
  var s = curStep(); if(!s) return;
  ghost = brickMesh(s, true); model.add(ghost);
}
var seed = 0;
function drawStep(){
  var s = curStep(); if(!s) return;
  seed = st.at.set * 31 + st.at.bag * 7 + st.at.step;
  var choose = isChoice(s), tray;
  if(choose){
    var cols = choiceCols(s, seed);
    $("lcpCall").innerHTML = brickSVG(s.brick, "white") + '<span class="lcp-dots">' + cols.map(function(c){ return '<i style="background:' + COL[c] + '"></i>'; }).join("") + '</span>';
    tray = cols.map(function(c){ return { brick: s.brick, colour: c, right: true }; });
    var r = seed % 3; tray = tray.slice(r).concat(tray.slice(0, r));
  }else{
    $("lcpCall").innerHTML = brickSVG(s.brick, s.colour) + "<b>1x</b>";
    tray = window.LCTray(s, seed);
  }
  $("lcpCall").classList.toggle("choose", choose);
  $("lcpStepNo").textContent = String(st.at.step + 1);
  $("lcpTray").innerHTML = tray.map(function(t){
    return '<button type="button" data-brick="' + t.brick + '" data-colour="' + t.colour + '"' + (t.right ? " data-right" : "") + ' aria-label="brick">' + brickSVG(t.brick, t.colour) + '</button>';
  }).join("");
  [].forEach.call($("lcpTray").querySelectorAll("button"), bindTrayButton);
}
/* drag a brick from the tray onto the model; near the glowing spot it snaps. A tap still works. */
var carry = null;
function bindTrayButton(b){
  b.onclick = function(){ if(b._skip){ b._skip = false; return; } pick(b); };
  b.addEventListener("pointerdown", function(e){
    if(!three || !model || busy || !building()) return;
    carry = { btn: b, x0: e.clientX, y0: e.clientY, moved: 0, mesh: null, snap: false };
    try{ b.setPointerCapture(e.pointerId); }catch(err){}
  });
  b.addEventListener("pointermove", function(e){
    if(!carry || carry.btn !== b) return;
    carry.moved = Math.max(carry.moved, Math.abs(e.clientX - carry.x0) + Math.abs(e.clientY - carry.y0));
    if(carry.moved < 8) return;
    if(!carry.mesh){
      carry.mesh = brickMesh({ brick: b.getAttribute("data-brick"), colour: b.getAttribute("data-colour"), x: 0, y: 0, z: 0 });
      model.add(carry.mesh); b.classList.add("lifted");
    }
    moveCarry(e);
  });
  b.addEventListener("pointerup", function(){
    if(!carry || carry.btn !== b) return;
    var c = carry; carry = null; b.classList.remove("lifted");
    if(!c.mesh) return;                     /* a tap: the click handler places it */
    b._skip = true; setTimeout(function(){ b._skip = false; }, 400);
    model.remove(c.mesh);
    if(c.snap) pick(b, true);
  });
  b.addEventListener("pointercancel", function(){ if(carry && carry.mesh) model.remove(carry.mesh); carry = null; b.classList.remove("lifted"); });
}
var plane = null, ray2 = null;
function moveCarry(e){
  var s = curStep(); if(!s || !carry || !carry.mesh) return;
  ray2 = ray2 || new THREE.Raycaster(); plane = plane || new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  var rect = renderer.domElement.getBoundingClientRect();
  var v = new THREE.Vector2(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
  ray2.setFromCamera(v, camera);
  var gy = s.y * PH, wp = new THREE.Vector3(0, gy, 0); model.localToWorld(wp);
  plane.constant = -wp.y;
  var hit = new THREE.Vector3(); if(!ray2.ray.intersectPlane(plane, hit)) return;
  var lp = model.worldToLocal(hit.clone()), k = BR[carry.mesh.userData.brick || s.brick] || BR[s.brick];
  var kk = BR[carry.btn.getAttribute("data-brick")];
  var x = lp.x - kk.w / 2, z = lp.z - kk.d / 2;
  var near = Math.abs(x - s.x) + Math.abs(z - s.z) < 2.2;
  carry.snap = near;
  if(near){ carry.mesh.position.set(s.x, s.y * PH + 0.15, s.z); }
  else carry.mesh.position.set(x, gy + 1.2, z);
}
var busy = false;
var run = 0;
function pick(btn, dropped){
  if(busy || !building()) return;
  var s = curStep(); if(!s) return;
  var set = curSet(), choose = isChoice(s), colour = btn.getAttribute("data-colour");
  if(btn.getAttribute("data-brick") !== s.brick || (!choose && colour !== s.colour)){
    btn.classList.remove("wob"); void btn.offsetWidth; btn.classList.add("wob"); click(false); run = 0;
    return;
  }
  if(choose){ st.picks = st.picks || {}; st.picks[pickKey(set, st.at.bag, st.at.step)] = colour; }
  busy = true; run++; click(true, run);
  if(three && model){
    if(ghost){ model.remove(ghost); ghost = null; }
    var m = brickMesh({ brick: s.brick, colour: choose ? colour : s.colour, x: s.x, y: s.y, z: s.z }); var y = m.position.y;
    m.position.y = y + (dropped ? 0.6 : 3);
    model.add(m); dropping.push({ m: m, y: y, t0: performance.now(), h: dropped ? 0.6 : 3 });
  }
  advance();
  setTimeout(function(){ busy = false; }, 380);
}
function advance(){
  var set = curSet();
  st.at.step++;
  if(st.at.step >= set.bags[st.at.bag].length){
    st.at.bag++; st.at.step = 0;
    if(st.at.bag >= set.bags.length){
      st.done.push(set.id); st.at = { set: st.at.set + 1, bag: 0, step: 0 }; save();
      try{ D.markBuilt(D.load(D.today()), set.name); }catch(e){}
      setTimeout(function(){ finishSet(set); }, 420);
      return;
    }
    save();
    spin = { t0: performance.now(), r0: pivot ? pivot.rotation.y : 0 };
    toast(bagSVG(st.at.bag) + " done");
    $("lcpName").innerHTML = bagSVG(st.at.bag + 1) + "<span>" + set.name + "</span>";
  }
  save();
  setTimeout(function(){ placeGhost(); drawStep(); }, 360);
}
function toast(html){
  var t = document.createElement("div"); t.className = "lcp-toast"; t.innerHTML = html;
  var svg = t.querySelector("svg"); if(svg){ svg.style.width = "34px"; svg.style.height = "40px"; }
  document.body.appendChild(t); setTimeout(function(){ t.remove(); }, 1800);
}
var lifting = null;
function finishSet(set){
  if(three && pivot){ grabShot(); lifting = { g: pivot, t0: performance.now() }; }
  setTimeout(function(){
    var url = "";
    try{ if(three) url = photo(set); }catch(e){}
    $("lcpDoneH").textContent = set.name + ": built";
    if(url){ $("lcpPhoto").src = url; $("lcpPhoto").hidden = false; } else $("lcpPhoto").hidden = true;
    $("lcpSave").onclick = function(){ var a = document.createElement("a"); a.href = url; a.download = "lc-" + set.id + ".png"; document.body.appendChild(a); a.click(); a.remove(); };
    $("lcpCarry").textContent = curSet() ? "Keep building" : "See your space port";
    $("lcpCarry").onclick = function(){ $("lcpDone").hidden = true; lifting = null; route(); };
    var fi = $("lcpFlyIt");
    if(fi){ vis(fi, three && !!window.LCFly && onBreak()); fi.onclick = function(){ $("lcpDone").hidden = true; lifting = null; route(); LCFly.start(set.id); }; }
    $("lcpDone").hidden = false;
  }, three ? 1500 : 200);
}
var shot = null;
function photo(set){
  /* the photo is taken from the model as it was finished, before it lifts off */
  var c = document.createElement("canvas"); c.width = 900; c.height = 640;
  var x = c.getContext("2d");
  x.fillStyle = "#f4f8fb"; x.fillRect(0, 0, 900, 640);
  x.fillStyle = "#d6e4ee"; x.fillRect(30, 30, 840, 480); x.strokeStyle = "#12304a"; x.lineWidth = 4; x.strokeRect(30, 30, 840, 480);
  if(shot) x.drawImage(shot, 30, 30, 840, 480);
  x.fillStyle = "#12304a"; x.font = "800 52px 'Barlow Condensed', 'Arial Narrow', sans-serif"; x.fillText(set.name, 32, 580);
  x.font = "26px 'Atkinson Hyperlegible', Verdana, sans-serif"; x.fillStyle = "#3d5a70";
  x.fillText("Built by LC, " + D.niceDate(D.today()), 34, 618);
  return c.toDataURL("image/png");
}
function grabShot(){
  try{
    var w0 = window.innerWidth, h0 = window.innerHeight, a0 = camera.aspect, p0 = camera.position.clone();
    renderer.setPixelRatio(1); renderer.setSize(840, 480, false); camera.aspect = 840 / 480; camera.updateProjectionMatrix();
    if(model){ var b = model.userData.b; frameOn({ cx: 0, cz: 0, y1: b.y1, size: b.size }); }
    renderer.render(scene, camera);
    var s2 = document.createElement("canvas"); s2.width = 840; s2.height = 480;
    s2.getContext("2d").drawImage(renderer.domElement, 0, 0, 840, 480, 0, 0, 840, 480);
    shot = s2;
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); renderer.setSize(w0, h0); camera.aspect = a0; camera.updateProjectionMatrix(); camera.position.copy(p0);
    if(model){ var b2 = model.userData.b; frameOn({ cx: 0, cz: 0, y1: b2.y1, size: b2.size }); }
  }catch(e){ shot = null; }
}

/* ---------- free build: once every ship is built ----------
   A big baseplate. Pick a brick and a colour, tap where it goes; it stacks on what is already there.
   Undo takes the last one off. It is all saved (st.free), and a picture can be saved for Jay. */
var FREE_BRICKS = ["2x4", "2x2", "1x2", "1x1", "slope", "round", "cone", "window", "p2x4"];
var FREE_COLS = ["teal", "orange", "white", "yellow", "grey", "glass"];
var sel = { brick: "2x4", colour: "teal" }, freeGroup = null;
function freeTop(x, z, k){
  var top = 1;   /* the baseplate is one plate high */
  (st.free || []).forEach(function(f){ var q = BR[f.brick];
    if(x < f.x + q.w && f.x < x + k.w && z < f.z + q.d && f.z < z + k.d) top = Math.max(top, f.y + q.h); });
  return top;
}
function freePlace(x, z){
  var k = BR[sel.brick]; x = Math.max(0, Math.min(16 - k.w, x)); z = Math.max(0, Math.min(16 - k.d, z));
  var stp = { brick: sel.brick, colour: sel.colour, x: x, y: freeTop(x, z, k), z: z };
  st.free = st.free || []; st.free.push(stp); save(); click(true);
  if(three && freeGroup){ var m = brickMesh(stp), y = m.position.y; m.position.y = y + 3; freeGroup.add(m); dropping.push({ m: m, y: y, t0: performance.now() }); }
}
function showFree(){
  $("lcpIdle").hidden = true; vis($("lcpMoon"), false); vis($("lcpRing"), true);
  $("lcpName").hidden = false; $("lcpName").innerHTML = "<span>Free build</span>";
  var panel = $("lcpBuild"); panel.hidden = false;
  panel.innerHTML = '<div class="lcp-pal">' + FREE_BRICKS.map(function(b){ return '<button type="button" data-brick="' + b + '" aria-pressed="' + (b === sel.brick) + '">' + brickSVG(b, sel.colour) + '</button>'; }).join("") + '</div>' +
    '<div class="lcp-cols">' + FREE_COLS.map(function(c){ return '<button type="button" data-colour="' + c + '" style="background:' + COL[c] + '" aria-label="' + c + '" aria-pressed="' + (c === sel.colour) + '"></button>'; }).join("") +
    '<button type="button" id="lcpUndo" class="lcp-q">Undo</button><button type="button" id="lcpFreePic" class="lcp-q">Save picture</button></div>';
  [].forEach.call(panel.querySelectorAll("[data-brick]"), function(b){ b.onclick = function(){ sel.brick = b.getAttribute("data-brick"); showFreePanelState(); }; });
  [].forEach.call(panel.querySelectorAll("[data-colour]"), function(b){ b.onclick = function(){ sel.colour = b.getAttribute("data-colour"); showFreePanelState(true); }; });
  $("lcpUndo").onclick = function(){ if(!(st.free || []).length) return; st.free.pop(); save(); if(freeGroup){ freeGroup.remove(freeGroup.children[freeGroup.children.length - 1]); } };
  $("lcpFreePic").onclick = function(){
    try{ renderer.render(scene, camera); var a = document.createElement("a"); a.href = renderer.domElement.toDataURL("image/png"); a.download = "lc-free-build.png"; document.body.appendChild(a); a.click(); a.remove(); }catch(e){}
  };
  if(three){
    if(port){ scene.remove(port); port = null; }
    if(pivot) scene.remove(pivot);
    pivot = new THREE.Group(); scene.add(pivot);
    model = new THREE.Group(); model.position.set(-8, 0, -8); pivot.add(model);
    var base = brickMesh({ brick: "p16x16", colour: "grey", x: 0, y: 0, z: 0 }); model.add(base);
    freeGroup = new THREE.Group(); model.add(freeGroup);
    (st.free || []).forEach(function(f){ freeGroup.add(brickMesh(f)); });
    frameOn({ cx: 0, cz: 0, y1: 4, size: 14 });
  }
}
function showFreePanelState(recolour){
  [].forEach.call($("lcpBuild").querySelectorAll("[data-brick]"), function(b){
    b.setAttribute("aria-pressed", b.getAttribute("data-brick") === sel.brick ? "true" : "false");
    if(recolour) b.innerHTML = brickSVG(b.getAttribute("data-brick"), sel.colour);
  });
  [].forEach.call($("lcpBuild").querySelectorAll("[data-colour]"), function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-colour") === sel.colour ? "true" : "false"); });
}
function tapFree(e){
  ray = ray || new THREE.Raycaster();
  var v = new THREE.Vector2((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
  ray.setFromCamera(v, camera);
  var hits = ray.intersectObject(model, true); if(!hits.length) return;
  var p = model.worldToLocal(hits[0].point.clone()), k = BR[sel.brick];
  freePlace(Math.floor(p.x - k.w / 2 + 0.5), Math.floor(p.z - k.d / 2 + 0.5));
}

/* ---------- the space port ---------- */
function showPort(){
  $("lcpBuild").hidden = true; vis($("lcpRing"), false); $("lcpName").hidden = true;
  if(three){
    if(pivot){ scene.remove(pivot); pivot = null; model = null; }
    if(port) scene.remove(port);
    /* a landing pad top drawn like the booklet: studs round the rim, a dashed ring and a landing cross */
    function padTex(done){
      var key = done ? "done" : "wait"; padTex.c = padTex.c || {};
      if(padTex.c[key]) return padTex.c[key];
      var cv = document.createElement("canvas"); cv.width = cv.height = 256; var g = cv.getContext("2d");
      g.fillStyle = done ? "#ef7724" : "#e6eef4"; g.fillRect(0, 0, 256, 256);
      g.strokeStyle = "#12304a"; g.lineWidth = 3;
      for(var i = 0; i < 16; i++){ var an = i / 16 * Math.PI * 2, x = 128 + Math.cos(an) * 104, y = 128 + Math.sin(an) * 104; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fillStyle = done ? "#f6a46a" : "#ffffff"; g.fill(); g.stroke(); }
      g.setLineDash(done ? [] : [14, 10]); g.lineWidth = 6; g.strokeStyle = done ? "#12304a" : "#007291";
      g.beginPath(); g.arc(128, 128, 76, 0, 7); g.stroke(); g.setLineDash([]);
      if(!done){ g.strokeStyle = "#ef7724"; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.moveTo(128, 88); g.lineTo(128, 168); g.moveTo(88, 128); g.lineTo(168, 128); g.stroke(); }
      var t = new THREE.CanvasTexture(cv); padTex.c[key] = t; return t;
    }
    port = new THREE.Group(); ships = [];
    var ground = new THREE.Mesh(new THREE.CylinderGeometry(70, 70, 1, 48), new THREE.MeshLambertMaterial({ color: "#9fb9ca" }));
    ground.position.y = -0.5; port.add(ground);
    var all = SETS.filter(function(s){ return !s.secret || st.secret; });
    var cols = camera.aspect < 0.8 ? 2 : 5, gap = 16, rows = Math.ceil(all.length / cols);
    all.forEach(function(set, i){
      var px = ((i % cols) - (cols - 1) / 2) * gap, pz = Math.floor(i / cols) * -gap;
      var padDone = st.done.indexOf(set.id) >= 0, side = new THREE.MeshLambertMaterial({ color: padDone ? "#ef7724" : "#b9ccd9" });
      var pad = new THREE.Mesh(new THREE.CylinderGeometry(6, 6.4, 0.4, 32), [side, new THREE.MeshLambertMaterial({ map: padTex(padDone) }), side]);
      pad.position.set(px, 0.2, pz); port.add(pad);
      /* an ink rim, like the booklet drawings: solid when a ship is parked, dashed when the pad is waiting */
      var pts = []; for(var a = 0; a <= 48; a++){ var an = a / 48 * Math.PI * 2; pts.push(new THREE.Vector3(px + Math.cos(an) * 6.2, 0.42, pz + Math.sin(an) * 6.2)); }
      var parked = st.done.indexOf(set.id) >= 0;
      var rim = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), parked ? new THREE.LineBasicMaterial({ color: "#12304a" }) : new THREE.LineDashedMaterial({ color: "#5d7a8c", dashSize: 0.9, gapSize: 0.7 }));
      if(!parked) rim.computeLineDistances();
      port.add(rim);
      if(st.done.indexOf(set.id) >= 0){
        var g = modelGroup(set, 99, 0), b = g.userData.b, sc = Math.min(1.3, 11 / b.size);
        var holder = new THREE.Group(); g.position.set(-b.cx, 0, -b.cz); holder.add(g); holder.scale.setScalar(sc);
        holder.position.set(px, 0.4, pz); holder.userData = { home: 0.4, t0: 0 }; port.add(holder); ships.push(holder);
      }
    });
    scene.add(port);
    var cz = -(rows - 1) * gap / 2;
    var span = Math.max(cols * gap, rows * gap * 0.75), dist = span * (camera.aspect < 0.8 ? 1.9 : 0.95);
    camera.position.set(0, dist * 0.8, cz + dist * 0.85); camera.lookAt(0, 0, cz + gap * (camera.aspect < 0.8 ? 1.1 : 0.35));
  }
  vis($("lcpMoon"), true);
  var free = D.bagsFree(D.load(D.today()));
  var idle = $("lcpIdle"); idle.hidden = false;
  if(LOOK){
    idle.innerHTML = '<p>' + st.done.length + (st.done.length === 1 ? " ship" : " ships") + ' parked</p>' + (free ? '<a class="lcp-go" href="/lc-home-irxefim/port.html">' + bagSVG(free) + 'Open a bag</a>' : "");
  }else if(free){
    idle.innerHTML = '<button class="lcp-go" type="button" id="lcpOpen">' + bagSVG(free) + 'Open a bag</button>';
    $("lcpOpen").onclick = openBag;
  }else{
    var day = D.load(D.today()), tot = D.total(day);
    idle.innerHTML = (D.bagsEarned(day) >= D.MAX_BAGS ? '<p>That is every bag for today</p>' : '<p>Next bag in ' + D.dur(D.BAG_SECS - (tot % D.BAG_SECS)) + '</p>') +
      '<a class="lcp-q" href="/lc-home-irxefim/">Home</a>';
  }
}
function openBag(){
  var day = D.load(D.today());
  if(!D.spendBag(day)) { showPort(); return; }
  st.breakEnds = Date.now() + BREAK_MS; save();
  click(true);
  route();
}

/* ---------- the break clock: a ring that empties, no numbers ---------- */
function ring(){
  /* five minutes shown as a brick that empties from the top: no numbers */
  var left = Math.max(0, st.breakEnds - Date.now()), f = left / BREAK_MS, h = 38 * f;
  $("lcpRing").innerHTML = '<rect x="6" y="16" width="48" height="40" fill="#f4f8fb" stroke="#12304a" stroke-width="2.5"/>' +
    '<rect x="7.5" y="' + (54.5 - h).toFixed(1) + '" width="45" height="' + h.toFixed(1) + '" fill="#20adca"/>' +
    '<rect x="12" y="7" width="12" height="10" fill="#f4f8fb" stroke="#12304a" stroke-width="2.5"/><rect x="36" y="7" width="12" height="10" fill="#f4f8fb" stroke="#12304a" stroke-width="2.5"/>';
}
var wasBuilding = false;
/* flying a finished build is part of a break: the Fly button shows only while one runs */
function flyBtn(){
  var b = $("lcpFly"); if(!b) return;
  var can = three && !!window.LCFly && onBreak() && st.done.length > 0 && !LCFly.on() && $("lcpDone").hidden && $("lcpChoose").hidden;
  vis(b, can);
}
function tick(){
  if(window.LCFly && LCFly.on() && !onBreak()) LCFly.end("time");
  flyBtn();
  if(wasBuilding && !onBreak() && $("lcpDone").hidden){
    wasBuilding = false;
    $("lcpBuild").hidden = true; $("lcpBack").hidden = false; vis($("lcpRing"), false);
  }
  if(onBreak()) ring();
}

/* ---------- spin the model by dragging ---------- */
var drag = null;
function bindDrag(){
  var el = $("lcpStage");
  el.addEventListener("pointerdown", function(e){ drag = { x: e.clientX, moved: 0 }; });
  window.addEventListener("pointermove", function(e){
    if(!drag || carry) return; var dx = e.clientX - drag.x; drag.x = e.clientX; drag.moved += Math.abs(dx);
    if(pivot) pivot.rotation.y += dx * 0.01; else if(port) port.rotation.y += dx * 0.004;
  });
  window.addEventListener("pointerup", function(e){
    var wasTap = drag && drag.moved < 6; drag = null;
    if(wasTap && port && three) tapPort(e);
    else if(wasTap && three && freeMode() && model && e.target && e.target.tagName === "CANVAS") tapFree(e);
  });
}
var ray = null;
function tapPort(e){
  ray = ray || new THREE.Raycaster();
  var v = new THREE.Vector2((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
  ray.setFromCamera(v, camera);
  for(var i = 0; i < ships.length; i++){
    if(ray.intersectObject(ships[i], true).length){ ships[i].userData.t0 = performance.now(); click(true); return; }
  }
}

/* the moon keeps the secret set until three ships are parked */
function moonTap(){
  if(st.done.length >= 3 && !st.secret){
    st.secret = true; st.queue.splice(Math.min(st.at.set + 1, st.queue.length), 0, "spacedog"); save();
    toast("Something is waiting in your next bag...");
    if(!building()) showPort();
  }else toast(st.secret ? "The moon waves." : "The moon is keeping a secret.");
}

/* ---------- the loop ---------- */
var lastT = 0;
function frame(){
  if(!three || !renderer) return;
  if(window.LCFly && LCFly.on()) return;
  var t = performance.now();
  if(ghost){ var p = 0.5 + 0.5 * Math.sin(t / 260); ghost.children[0].material.opacity = 0.18 + 0.3 * p; }
  dropping = dropping.filter(function(d){
    var h = d.h || 3, k = Math.min(1, (t - d.t0) / 300), e = k * k;
    d.m.position.y = d.y + h * (1 - e);
    if(k >= 1 && !d.landed){ d.landed = t; d.m.position.y = d.y; puff(d.m); }
    if(d.landed){
      var q = Math.min(1, (t - d.landed) / 260), sq = 1 - 0.18 * Math.sin(q * Math.PI) * (1 - q * 0.4);
      d.m.scale.set(1 + (1 - sq) * 0.5, sq, 1 + (1 - sq) * 0.5);
      if(q >= 1){ d.m.scale.set(1, 1, 1); return false; }
    }
    return true;
  });
  puffs = puffs.filter(function(p){
    var k = (t - p.t0) / 420; if(k >= 1){ model && model.remove(p.m); return false; }
    p.m.position.x = p.x + p.dx * k * 1.6; p.m.position.z = p.z + p.dz * k * 1.6; p.m.position.y = p.y + k * 0.4;
    p.m.material.opacity = 0.8 * (1 - k); p.m.scale.setScalar(1 + k * 1.5); return true;
  });
  if(spin && pivot){
    var ks = Math.min(1, (t - spin.t0) / 900), es = ks < 0.5 ? 2 * ks * ks : 1 - Math.pow(-2 * ks + 2, 2) / 2;
    pivot.rotation.y = spin.r0 + es * Math.PI * 2; pivot.position.y = Math.sin(ks * Math.PI) * 0.6;
    if(ks >= 1){ spin = null; pivot.position.y = 0; }
  }
  if(lifting){
    var k2 = (t - lifting.t0) / 1400;
    lifting.g.position.y = Math.max(0, k2 - 0.15) * Math.max(0, k2 - 0.15) * 30;
  }
  ships.forEach(function(s){
    if(!s.userData.t0) return;
    var k3 = (t - s.userData.t0) / 2600;
    if(k3 >= 1){ s.userData.t0 = 0; s.position.y = s.userData.home; return; }
    s.position.y = s.userData.home + Math.sin(k3 * Math.PI) * 10;
  });
  if(pivot && !drag && !lifting && !dropping.length && !spin && !carry) pivot.rotation.y += 0.0015;
  renderer.render(scene, camera);
}
function loop(){ frame(); requestAnimationFrame(loop); }

/* ---------- which screen ---------- */
function route(){
  shot = null;
  $("lcpBack").hidden = true;
  if(building()){ wasBuilding = true; ring(); showBuild(); }
  else if(freeMode()){ wasBuilding = true; ring(); showFree(); }
  else { wasBuilding = false; showPort(); }
  flyBtn();
}

initThree();
bindDrag();
$("lcpMoon").addEventListener("click", moonTap);
route();
setInterval(tick, 500);
if(three) loop();

/* what the flight (fly.js) borrows from the port */
window.LCPortKit = {
  renderer: function(){ return renderer; }, three: function(){ return three; },
  modelGroup: modelGroup, setById: setById, coverURL: coverURL, brickMesh: brickMesh,
  state: function(){ return st; }, save: save, onBreak: onBreak, click: click, route: route,
  breakLeft: function(){ return Math.max(0, st.breakEnds - Date.now()); }, BREAK_MS: BREAK_MS, ring: ring
};
if($("lcpFly")) $("lcpFly").addEventListener("click", function(){
  if(!window.LCFly || !onBreak()) return;
  if(st.done.length === 1) LCFly.start(st.done[0]); else LCFly.pick();
});
flyBtn();

window.LCPort = {
  _breakOver: function(){ st.breakEnds = Date.now() - 1; save(); },
  ready: true,
  freeCount: function(){ return (st.free || []).length; },
  choosing: function(){ return !$("lcpChoose").hidden; },
  ghostScreen: function(){
    var s = curStep(); if(!s || !model) return [0, 0];
    var k = BR[s.brick], v = new THREE.Vector3(s.x + k.w / 2, s.y * PH + k.h * PH / 2, s.z + k.d / 2); model.localToWorld(v); v.project(camera);
    var r = renderer.domElement.getBoundingClientRect();
    return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height];
  },
  state: function(){ return { building: building(), free: freeMode(), done: st.done.slice(), at: { set: st.at.set, bag: st.at.bag, step: st.at.step } }; },
  where: function(){ return st.queue[st.at.set] + ":" + st.at.bag + ":" + st.at.step; },
  brickSVG: brickSVG
};
})();
