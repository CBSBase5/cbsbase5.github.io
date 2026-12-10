/* ==========================================================
   LC at home - brick drawing shared by the hangar
   The same bricks as the space port: brickSVG(key, colour) draws a
   brick picture in code (SVG), brickMesh(step) builds a Three.js
   brick with studs and an ink outline. Copied from port.js so the
   space port stays exactly as it is. ASCII only.
   ========================================================== */
(function(){
"use strict";
var BR = window.LCBRICKS, COL = window.LCCOLOURS;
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
var THREE = window.THREE;
var U = 1, PH = 0.4;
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
window.LCBrickSVG = brickSVG;
window.LCBrickMesh = function(step, ghostly){ return brickMesh(step, ghostly); };
window.LCBrickPH = PH;
})();
