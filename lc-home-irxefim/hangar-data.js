/* ==========================================================
   LC at home - the hangar ship and its parts
   The hull is LC's own little ship. Each crate (one for every
   extra chunk done in the hangar) offers two parts or paint jobs
   he does not have yet; he picks one and snaps it on. Parts sit
   in slots; he can swap between the parts he owns any time.
   Steps use the same "brick colour x y z" lines as sets.js
   (x and z in studs, y in plates, nose pointing +z). ASCII only.
   ========================================================== */
(function(){
"use strict";
function L(lines){
  return lines.map(function(line){
    var p = line.split(/\s+/), brick = p.shift(), colour = null, n = [];
    p.forEach(function(t){ if(/^-?\d+$/.test(t)) n.push(+t); else colour = t; });
    return { brick: brick, colour: colour, x: n[0], y: n[1], z: n[2] };
  });
}
var HULL = L([
  "p4x6 grey 0 0 0", "4x2 white 0 1 0", "4x2 white 0 1 4", "2x2 teal 1 1 2", "1x2 white 0 1 2", "1x2 white 3 1 2",
  "4x2 teal 0 4 0", "2x4 white 1 4 2", "1x2 teal 0 4 2", "1x2 teal 3 4 2"
]);
function P(id, name, lines){ return { id: id, name: name, steps: L(lines) }; }
var SLOTS = [
  { id: "nose", name: "Nose", parts: [
    P("slope", "Sloped nose", ["slope white 1 1 6"]),
    P("cones", "Twin cones", ["cone orange 1 1 6", "cone orange 2 1 6"]),
    P("blunt", "Blunt nose", ["2x2 teal 1 1 6"]),
    P("lamps", "Headlights", ["round yellow 1 1 6", "round yellow 2 1 6"]) ] },
  { id: "cockpit", name: "Cockpit", parts: [
    P("canopy", "Glass canopy", ["window glass 1 7 4", "window glass 2 7 4"]),
    P("low", "Low canopy", ["slope teal 1 7 4"]),
    P("half", "Half canopy", ["window glass 1 7 4", "1x2 white 2 7 4"]) ] },
  { id: "wings", name: "Wings", parts: [
    P("orange", "Orange wings", ["p2x4 orange -2 3 1", "p2x4 orange 4 3 1"]),
    P("teal", "Teal wings", ["p2x4 teal -2 3 1", "p2x4 teal 4 3 1"]),
    P("yellow", "Yellow wings", ["p2x4 yellow -2 3 1", "p2x4 yellow 4 3 1"]),
    P("stubby", "Stubby wings", ["p2x2 orange -2 3 2", "p2x2 orange 4 3 2"]) ] },
  { id: "tips", name: "Wing tips", parts: [
    P("yellow", "Yellow tip lights", ["round yellow -2 4 2", "round yellow 5 4 2"]),
    P("blue", "Blue tip lights", ["round cyan -2 4 2", "round cyan 5 4 2"]),
    P("cones", "Tip cones", ["cone orange -2 4 2", "cone orange 5 4 2"]),
    P("blocks", "Tip blocks", ["1x1 white -2 4 2", "1x1 white 5 4 2"]) ] },
  { id: "engines", name: "Engines", parts: [
    P("twin", "Twin engines", ["round grey 1 1 -1", "round grey 2 1 -1"]),
    P("flames", "Flame jets", ["cone orange 1 1 -1", "cone orange 2 1 -1"]),
    P("glow", "Blue glow", ["round cyan 1 1 -1", "round cyan 2 1 -1"]),
    P("wide", "Wide engine", ["2x1 grey 1 1 -1"]) ] },
  { id: "fin", name: "Tail fin", parts: [
    P("slope", "Sloped fin", ["slope teal 1 7 0"]),
    P("tall", "Tall fin", ["1x2 orange 1 7 0"]),
    P("light", "Fin with a light", ["1x2 teal 1 7 0", "round orange 1 10 0"]) ] },
  { id: "beacon", name: "Beacon", parts: [
    P("yellow", "Yellow beacon", ["round yellow 0 7 0"]),
    P("spike", "Orange spike", ["cone orange 0 7 0"]),
    P("blue", "Blue beacon", ["round cyan 0 7 0"]) ] },
  { id: "antenna", name: "Antenna", parts: [
    P("mast", "Antenna mast", ["round grey 3 7 0", "cone white 3 10 0"]),
    P("dish", "Dish", ["dish white 3 7 0"]),
    P("box", "Signal box", ["1x1 orange 3 7 1"]) ] }
];
/* paint jobs recolour the white parts of the hull */
var PAINTS = [
  { id: "white", name: "Classic white", main: "white" },
  { id: "orange", name: "Sunset orange", main: "orange" },
  { id: "grey", name: "Moon grey", main: "grey" },
  { id: "yellow", name: "Banana yellow", main: "yellow" },
  { id: "dark", name: "Night blue", main: "dark" }
];
/* everything a crate can hold, as keys "slot:part" or "paint:id"; classic white is already his */
function all(){
  var out = [];
  SLOTS.forEach(function(s){ s.parts.forEach(function(p){ out.push({ key: s.id + ":" + p.id, slot: s.id, part: p }); }); });
  PAINTS.forEach(function(p){ if(p.id !== "white") out.push({ key: "paint:" + p.id, slot: "paint", part: p }); });
  return out;
}
/* two different things he does not own yet, the same two for the same crate number */
function offer(owned, seed){
  var left = all().filter(function(x){ return !owned[x.key]; }), n = left.length, s = (seed || 1) * 9301 + 49297;
  function rnd(){ s = (s * 9301 + 49297) % 233280; return s / 233280; }
  for(var i = n - 1; i > 0; i--){ var j = Math.floor(rnd() * (i + 1)), t = left[i]; left[i] = left[j]; left[j] = t; }
  return left.slice(0, 2);
}
/* the ship as it stands: hull in its paint plus each equipped part */
function build(equip){
  equip = equip || {};
  var paint = PAINTS.filter(function(p){ return p.id === (equip.paint || "white"); })[0] || PAINTS[0];
  var steps = HULL.map(function(s){ return { brick: s.brick, colour: s.colour === "white" ? paint.main : s.colour, x: s.x, y: s.y, z: s.z }; });
  SLOTS.forEach(function(sl){
    var p = sl.parts.filter(function(q){ return q.id === equip[sl.id]; })[0];
    if(p) steps = steps.concat(p.steps.map(function(s){ return { brick: s.brick, colour: s.colour, x: s.x, y: s.y, z: s.z, slot: sl.id }; }));
  });
  return steps;
}
window.LCHANGAR = { hull: HULL, slots: SLOTS, paints: PAINTS, all: all, offer: offer, build: build };
})();
