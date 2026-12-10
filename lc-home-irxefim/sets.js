/* ==========================================================
   LC at home - the brick sets for the space port
   Our own bricks and our own ships: no real brands, no real
   films, and nothing with weapons. Ships carry, rescue and
   explore.

   Each set has 3 bags; each bag is a list of steps.
   A step is "brick colour x y z" (the colour may sit anywhere after the brick):
     x and z  studs (x across, z front to back; noses point +z)
     y        plates up from the ground (a brick is 3 plates)
   Bricks: LCBRICKS below (w across, d deep, h in plates).
   LCTray(step, seed) gives the step's brick and two others
   that differ by size or colour, in a mixed order.
   ASCII only.
   ========================================================== */
(function(){
"use strict";
var B = {
  "2x4":  { w: 2, d: 4, h: 3, kind: "brick" }, "4x2": { w: 4, d: 2, h: 3, kind: "brick" },
  "2x2":  { w: 2, d: 2, h: 3, kind: "brick" }, "1x2": { w: 1, d: 2, h: 3, kind: "brick" },
  "2x1":  { w: 2, d: 1, h: 3, kind: "brick" }, "1x1": { w: 1, d: 1, h: 3, kind: "brick" },
  "p2x4": { w: 2, d: 4, h: 1, kind: "plate" }, "p4x2": { w: 4, d: 2, h: 1, kind: "plate" },
  "p2x2": { w: 2, d: 2, h: 1, kind: "plate" }, "p2x6": { w: 2, d: 6, h: 1, kind: "plate" },
  "p4x4": { w: 4, d: 4, h: 1, kind: "plate" }, "p4x6": { w: 4, d: 6, h: 1, kind: "plate" },
  "p6x6": { w: 6, d: 6, h: 1, kind: "plate" }, "p16x16": { w: 16, d: 16, h: 1, kind: "plate" },
  "slope": { w: 2, d: 2, h: 3, kind: "slope" },
  "round": { w: 1, d: 1, h: 3, kind: "round" },
  "cone":  { w: 1, d: 1, h: 3, kind: "cone" },
  "dish":  { w: 2, d: 2, h: 1, kind: "dish" },
  "window": { w: 1, d: 2, h: 3, kind: "window" },
  "face":  { w: 2, d: 2, h: 3, kind: "face" }
};
var C = {
  teal: "#007291", orange: "#ef7724", white: "#f4f1ea", grey: "#8c979b", dark: "#2b3a40", cyan: "#20adca",
  yellow: "#ffc94a", black: "#22282b", brown: "#9c6b45", tan: "#c8956a", glass: "#bfe6ef"
};
function S(id, name, bags, secret){
  return { id: id, name: name, secret: !!secret, bags: bags.map(function(bag){
    return bag.map(function(line){
      var p = line.split(/\s+/), brick = p.shift(), colour = null, n = [];
      p.forEach(function(t){ if(/^-?\d+$/.test(t)) n.push(+t); else colour = t; });
      return { brick: brick, colour: colour, x: n[0], y: n[1], z: n[2] };
    });
  }) };
}
var SETS = [
  S("hauler", "Cargo hauler", [
    ["p4x6 grey 0 0 0", "4x2 white 0 1 0", "4x2 white 0 1 4", "1x2 teal 0 1 2", "1x2 teal 3 1 2"],
    ["2x2 orange 1 1 2", "4x2 teal 0 4 0", "4x2 teal 0 4 4", "2x2 orange 1 4 2", "1x2 white 0 4 2", "1x2 white 3 4 2"],
    ["p2x4 orange -2 3 1", "p2x4 orange 4 3 1", "slope white 1 7 4", "window 1 7 2 glass", "round grey 0 7 0", "round grey 3 7 0"]
  ]),
  S("rover", "Moon rover", [
    ["p4x6 grey 0 0 0", "round black -1 0 0", "round black 4 0 0", "round black -1 0 5", "round black 4 0 5"],
    ["4x2 white 0 1 0", "4x2 white 0 1 4", "2x2 teal 1 1 2", "1x2 orange 0 1 2", "1x2 orange 3 1 2"],
    ["window glass 1 4 4", "window glass 2 4 4", "2x2 white 1 4 0", "dish grey 1 7 0", "1x1 teal 3 4 0"]
  ]),
  S("pad", "Landing pad and tower", [
    ["p6x6 grey 0 0 0", "p2x2 orange 2 1 2", "round yellow 0 1 0", "round yellow 5 1 0", "round yellow 0 1 5", "round yellow 5 1 5"],
    ["2x2 teal 7 0 0", "2x2 teal 7 3 0", "2x2 white 7 6 0", "1x1 orange 7 0 2"],
    ["window glass 7 9 0", "window glass 8 9 0", "p2x2 white 7 12 0", "dish grey 7 13 0", "round orange 7 14 0"]
  ]),
  S("shuttle", "Rescue shuttle", [
    ["2x4 white 1 0 0", "2x4 white 1 0 4", "p2x4 orange -1 1 2", "p2x4 orange 3 1 2"],
    ["2x4 orange 1 3 0", "2x2 white 1 3 4", "slope white 1 3 6", "1x1 grey -1 2 2"],
    ["window glass 1 6 4", "window glass 2 6 4", "slope white 1 6 6", "cone orange 1 6 1", "cone orange 2 6 1"]
  ]),
  S("robot", "Robot helper", [
    ["1x2 grey 0 0 0", "1x2 grey 2 0 0", "1x2 grey 0 3 0", "1x2 grey 2 3 0"],
    ["4x2 teal -0 6 0", "4x2 teal 0 9 0", "1x2 orange -1 9 0", "1x2 orange 4 9 0"],
    ["p2x2 grey 1 12 0", "face white 1 13 0", "round orange 1 16 0", "round yellow 2 16 1"]
  ]),
  S("satellite", "Satellite", [
    ["2x2 white 0 0 0", "2x2 white 0 3 0", "p4x2 teal -4 4 0", "p4x2 teal 2 4 0"],
    ["2x2 orange 0 6 0", "dish white 0 9 0", "round grey 0 10 0", "cone orange 1 10 1"],
    ["p4x2 teal -8 4 0", "p4x2 teal 6 4 0", "round yellow 1 10 0", "1x1 white 0 10 1"]
  ]),
  S("truck", "Fuel truck", [
    ["p2x6 grey 0 1 0", "round black -1 0 0", "round black 2 0 0", "round black -1 0 5", "round black 2 0 5"],
    ["2x2 white 0 2 4", "window glass 0 5 4", "window glass 1 5 4", "p2x2 orange 0 8 4"],
    ["2x4 orange 0 2 0", "2x4 orange 0 5 0", "p2x4 white 0 8 0", "round grey 0 9 1"]
  ]),
  S("station", "Space station module", [
    ["4x2 white 0 0 0", "4x2 white 0 0 2", "4x2 white 0 3 0", "4x2 white 0 3 2"],
    ["p4x4 teal 0 6 0", "2x2 orange 1 7 1", "dish grey 1 10 1", "round white 1 11 1"],
    ["p4x2 teal -4 3 1", "p4x2 teal 4 3 1", "cone orange 2 11 2", "1x1 grey 2 11 1"]
  ]),
  S("cruiser", "Star cruiser", [
    ["2x4 white 1 0 0", "2x4 white 1 0 4", "2x2 white 1 0 8", "slope white 1 0 10"],
    ["p2x4 teal -1 1 1", "p2x4 teal 3 1 1", "p2x2 teal -3 1 2", "p2x2 teal 5 1 2"],
    ["2x4 teal 1 3 2", "window glass 1 3 7", "window glass 2 3 7", "round orange 1 3 0", "round orange 2 3 0"],
    ["p2x4 white 1 6 2", "cone orange 1 7 3", "cone yellow 2 7 4", "1x1 white 1 6 6"]
  ]),
  S("spacedog", "Space dog", [
    ["1x1 brown 0 0 0", "1x1 brown 1 0 0", "1x1 brown 0 0 3", "1x1 brown 1 0 3"],
    ["2x4 brown 0 3 0", "2x2 tan 0 6 0", "round tan 0 6 2", "round tan 1 6 2"],
    ["face brown 0 6 3", "round brown -1 6 3", "round brown 2 6 3", "round tan 0 9 3"]
  ], true)
];
/* the tray: the right brick plus two that differ by size or by colour */
var SWAP = { "2x4": ["2x2", "4x2"], "4x2": ["2x4", "2x2"], "2x2": ["2x4", "1x2"], "1x2": ["2x1", "1x1"], "2x1": ["1x2", "2x2"],
  "1x1": ["1x2", "round"], "p2x4": ["p2x2", "2x4"], "p4x2": ["p2x4", "p2x2"], "p2x2": ["2x2", "p2x4"], "p2x6": ["p2x4", "p4x6"],
  "p4x4": ["p4x2", "p6x6"], "p4x6": ["p4x4", "p6x6"], "p6x6": ["p4x6", "p4x4"], "slope": ["2x2", "1x2"], "round": ["cone", "1x1"],
  "cone": ["round", "1x1"], "dish": ["p2x2", "round"], "window": ["1x2", "2x2"], "face": ["2x2", "slope"] };
var OTHER = { teal: "orange", orange: "teal", white: "grey", grey: "white", dark: "white", cyan: "orange", yellow: "orange",
  black: "grey", brown: "tan", tan: "brown", glass: "white" };
function tray(st, seed){
  var sw = SWAP[st.brick] || ["2x2", "1x1"];
  var a = { brick: sw[(seed || 0) % 2], colour: st.colour };
  var b = { brick: st.brick, colour: OTHER[st.colour] || "grey" };
  if(seed % 3 === 2) b = { brick: sw[((seed || 0) + 1) % 2], colour: st.colour };
  var out = [{ brick: st.brick, colour: st.colour, right: true }, a, b];
  var r = ((seed || 0) * 7 + 3) % 3;
  return out.slice(r).concat(out.slice(0, r));
}
window.LCBRICKS = B;
window.LCCOLOURS = C;
window.LCSETS = SETS;
window.LCTray = tray;
})();
