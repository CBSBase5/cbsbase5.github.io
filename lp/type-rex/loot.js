/* ==========================================================
   Type Rex - unlockables with wild rarities (no DOM, runs in Node)
   Two ways in:
     drops  a race or a train stop typed at 92% accuracy or better
            rolls one drop. Odds below; a pity counter makes the
            61st drop without a Legendary a Legendary or better.
            Accuracy caps the best drop (capFor): 92% Legendary,
            96% Exotic, 99% Meteor, 99% and a win Extinct. A roll
            above the cap comes down to it and remembers what it
            nearly was (nearly).
            A rarity he already owns all of falls back to a lower
            one; when nothing is left it is a duplicate.
     feats  some things can only be earned, never dropped.
   TypeRexLoot.RARITY, ITEMS
   TypeRexLoot.rollRarity(rng)          -> rarity id
   TypeRexLoot.roll(S, acc, rng, { won }) -> null | { item, rarity, nearly? } | { dup: true, rarity, nearly? }
   TypeRexLoot.capFor(acc, won) / oddsText(rarity)
   TypeRexLoot.checkFeats(S)            -> [items newly earned]
   TypeRexLoot.owns(S, id) / give(S, id) / item(id)
   S.loot = { owned: { id: "YYYY-MM-DD" }, drops, sinceLegend }
   ASCII only.
   ========================================================== */
(function(root){
"use strict";

var RARITY = [
  { id: "common",    name: "Common",    odds: 60,    color: "#b9c4d0" },
  { id: "rare",      name: "Rare",      odds: 27,    color: "#2de2e6" },
  { id: "epic",      name: "Epic",      odds: 9.5,   color: "#b05cff" },
  { id: "legendary", name: "Legendary", odds: 2.8,   color: "#ffc53d" },
  { id: "mythic",    name: "Mythic",    odds: 0.6,   color: "#ff2e88" },
  { id: "exotic",    name: "Exotic",    odds: 0.08,  color: "spectrum" },
  { id: "cosmic",    name: "Cosmic",    odds: 0.015, color: "#8f7bff" },
  { id: "meteor",    name: "Meteor",    odds: 0.004, color: "#ff4d1a" },
  { id: "extinct",   name: "Extinct",   odds: 0.001, color: "#f4e2b8" }
];
var MIN_ACC = 92, PITY = 60;

function I(id, kind, name, rarity, extra){ var o = { id: id, kind: kind, name: name, rarity: rarity, drop: true }; for(var k in (extra || {})){ o[k] = extra[k]; } return o; }
function F(id, kind, name, rarity, feat, hint){ return { id: id, kind: kind, name: name, rarity: rarity, drop: false, feat: feat, hint: hint }; }

var ITEMS = [
  /* common */
  I("pinkline", "trail", "Pink Line", "common"),
  I("iceline", "trail", "Ice Line", "common"),
  I("shades", "drip", "Clip-on Shades", "common"),
  I("night", "wrap", "Night Shift", "common"),
  I("mint", "wrap", "Mint Fizz", "common"),
  /* rare */
  I("lowrider", "car", "Lowrider", "rare"),
  I("sunset", "wrap", "Sunset Fade", "rare"),
  I("palm", "wrap", "Palm Print", "rare"),
  I("flame", "trail", "Flame", "rare"),
  I("headphones", "drip", "Headphones", "rare"),
  /* epic */
  I("vice", "car", "Vice Coupe", "epic"),
  I("monster", "car", "Monster Truck", "epic"),
  I("chrome", "wrap", "Chrome", "epic"),
  I("lightning", "trail", "Lightning", "epic"),
  I("chain", "drip", "Gold Chain", "epic"),
  /* legendary */
  I("airboat", "car", "Swamp Fan", "legendary"),
  I("holo", "wrap", "Holo Shift", "legendary"),
  I("letters", "trail", "Letter Storm", "legendary"),
  I("crown", "drip", "Crown", "legendary"),
  /* mythic */
  I("flamingo", "car", "Flamingo", "mythic"),
  I("galaxy", "wrap", "Galaxy", "mythic"),
  I("spectrum", "trail", "Spectrum", "mythic"),
  I("halo", "drip", "Halo", "mythic"),
  /* exotic */
  I("prism", "wrap", "Prism", "exotic"),
  I("stardust", "trail", "Stardust", "exotic"),
  I("lasers", "drip", "Laser Eyes", "exotic"),
  /* cosmic */
  I("nebula", "wrap", "Nebula", "cosmic"),
  I("blackhole", "trail", "Black Hole", "cosmic"),
  I("astro", "drip", "Astro Helmet", "cosmic"),
  /* meteor */
  I("fireball", "car", "Fireball", "meteor"),
  I("lava", "wrap", "Lava Flow", "meteor"),
  I("meteorshower", "trail", "Meteor Shower", "meteor"),
  /* extinct */
  I("amber", "wrap", "Amber", "extinct"),
  I("extinction", "trail", "Extinction Event", "extinct"),
  I("fossil", "drip", "Fossil Crown", "extinct"),
  /* feats: earned, never dropped */
  F("afterburn", "trail", "Afterburn", "epic", "streak250", "250 clean in a row"),
  F("solidgold", "wrap", "Solid Gold", "legendary", "perfectSpicy", "100% accuracy on Full throttle"),
  F("phantom", "car", "Phantom", "legendary", "fast80", "80 wpm at 98% on Full throttle"),
  F("examready", "drip", "Pencil Behind the Ear", "legendary", "sprint45", "a 45 minute Sprint with 300 words"),
  F("timemachine", "car", "The Time Machine", "mythic", "book", "ride the whole book on Long haul"),
  F("goldrex", "car", "Golden Rex", "exotic", "streak500", "500 clean in a row"),
  F("bigbrows", "drip", "Big Brows", "legendary", "beatJay", "beat Jay in a boss race"),
  F("zoomies", "trail", "Zoomies", "legendary", "beatBonnie", "beat Bonnie in a boss race")
];
var BY = {}; ITEMS.forEach(function(it){ BY[it.id] = it; });
var RANK = {}; RARITY.forEach(function(r, i){ RANK[r.id] = i; });

var FEATS = {
  streak250: function(S){ return (S.bestStreak || 0) >= 250; },
  streak500: function(S){ return (S.bestStreak || 0) >= 500; },
  book: function(S){ return !!(S.novel && S.novel.ch >= 13) || !!(S.feats && S.feats.book); },
  perfectSpicy: function(S){ return !!(S.feats && S.feats.perfectSpicy); },
  fast80: function(S){ return !!(S.feats && S.feats.fast80); },
  sprint45: function(S){ return !!(S.feats && S.feats.sprint45); },
  beatJay: function(S){ return !!(S.boss && S.boss.jay >= 1); },
  beatBonnie: function(S){ return !!(S.boss && S.boss.bonnie >= 1); }
};

function state(S){
  if(!S.loot || typeof S.loot !== "object") S.loot = {};
  if(!S.loot.owned) S.loot.owned = {};
  if(!isFinite(S.loot.drops)) S.loot.drops = 0;
  if(!isFinite(S.loot.sinceLegend)) S.loot.sinceLegend = 0;
  return S.loot;
}
function today(){ var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
function owns(S, id){ return !!(S && S.loot && S.loot.owned && S.loot.owned[id]); }
function give(S, id){ state(S).owned[id] = state(S).owned[id] || today(); }

function rollRarity(rng, from){
  var pool = RARITY.slice(from || 0), total = pool.reduce(function(a, r){ return a + r.odds; }, 0), x = rng() * total, acc = 0;
  for(var i = 0; i < pool.length; i++){ acc += pool[i].odds; if(x < acc) return pool[i].id; }
  return pool[pool.length - 1].id;
}

function capFor(acc, won){
  if(acc >= 99) return won ? "extinct" : "meteor";
  if(acc >= 96) return "exotic";
  return "legendary";
}
function oddsText(r){
  var o = RARITY[RANK[r]].odds;
  if(o >= 1) return o + "%";
  return "1 in " + String(Math.round(100 / o)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function roll(S, acc, rng, opts){
  if(!(acc >= MIN_ACC)) return null;
  rng = rng || Math.random;
  var L = state(S), cap = capFor(acc, !!(opts && opts.won)), nearly = null;
  var rarity = L.sinceLegend >= PITY ? rollRarity(rng, RANK.legendary) : rollRarity(rng);
  if(RANK[rarity] > RANK[cap]){ nearly = rarity; rarity = cap; }
  L.drops++;
  if(RANK[rarity] >= RANK.legendary) L.sinceLegend = 0; else L.sinceLegend++;
  for(var r = RANK[rarity]; r >= 0; r--){
    var left = ITEMS.filter(function(it){ return it.drop && RANK[it.rarity] === r && !L.owned[it.id]; });
    if(left.length){
      var it = left[Math.floor(rng() * left.length) % left.length];
      give(S, it.id);
      return nearly ? { item: it, rarity: rarity, nearly: nearly } : { item: it, rarity: rarity };
    }
  }
  return nearly ? { dup: true, rarity: rarity, nearly: nearly } : { dup: true, rarity: rarity };
}

function checkFeats(S){
  var got = [];
  ITEMS.forEach(function(it){
    if(it.feat && !owns(S, it.id) && FEATS[it.feat] && FEATS[it.feat](S)){ give(S, it.id); got.push(it); }
  });
  return got;
}

var TypeRexLoot = { RARITY: RARITY, ITEMS: ITEMS, MIN_ACC: MIN_ACC, PITY: PITY, rollRarity: rollRarity, roll: roll, capFor: capFor, oddsText: oddsText, checkFeats: checkFeats,
  owns: owns, give: give, item: function(id){ return BY[id] || null; }, rarity: function(id){ return RARITY[RANK[id]]; } };
if(typeof module !== "undefined" && module.exports) module.exports = TypeRexLoot;
else root.TypeRexLoot = TypeRexLoot;
})(this);
