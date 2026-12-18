/* Box cover config for the eight vault games that had no box art. */
function ext(col, n, dark){
  var s=[]; for(var i=1;i<=n;i++) s.push(i+'px '+i+'px 0 '+col);
  s.push((n+3)+'px '+(n+3)+'px 0 '+(dark||'rgba(0,0,0,.45)'));
  return 'text-shadow:'+s.join(',')+';';
}
function T(txt, style){ return '<span style="display:inline-block;'+style+'">'+txt+'</span>'; }

var COVERS = {
  "jaygotchi": {
    vars:{base:"#b8306f",base2:"#5c1440",accent:"#ffe14d",sub:"#c9f0ff",ribbon:"#ffe14d",ribbonInk:"#3a2350",s1:"#ff3fa4",s2:"#2aa8ff",s3:"#ffe14d"},
    chip:"PET",
    title:T("JAYGOTCHI","font:900 104px/0.95 Archivo;color:#fffdf8;-webkit-text-stroke:5px #3a2350;paint-order:stroke fill;"+ext("#ff3fa4",8,"#000")),
    sub:"YOUR VERY OWN PET",
    ribbon:"FEED &middot; PLAY &middot; CUDDLE",
    burst:["1","BEST FRIEND!"],
    tag:"A GAME BY JAY",
    small:"Hatch it, feed it, play with it and keep it happy. What could go wrong?",
    players:"1<br>PLAYER",
    spine:T("JAYGOTCHI","font:900 46px/1 Archivo;color:#fffdf8;"+ext("#ff3fa4",4,"#000"))
  },
  "coin-op": {
    vars:{base:"#2a1450",base2:"#170a30",accent:"#ff5fc0",sub:"#7dff9c",ribbon:"#f2c94c",ribbonInk:"#2a1450",s1:"#ff5fc0",s2:"#20adca",s3:"#f2c94c"},
    chip:"ARCADE",
    title:T("COZY COIN","font:900 116px/0.95 Archivo;color:#fffdf8;-webkit-text-stroke:5px #0a2f38;paint-order:stroke fill;"+ext("#ff5fc0",8,"#000")),
    sub:"FIX IT. PLAY IT.",
    ribbon:"FIX &middot; PLAY &middot; DO IT UP",
    burst:["18","UPGRADES!"],
    tag:"A STEAM FOR GOOD GAME",
    small:"Bring a dusty old arcade back to life, one broken machine at a time.",
    players:"1<br>PLAYER",
    spine:T("COZY COIN","font:900 46px/1 Archivo;color:#fffdf8;"+ext("#ff5fc0",4,"#000"))
  },
  "goblin-watch": {
    vars:{base:"#0b3d2e",base2:"#06261c",accent:"#e63946",sub:"#ffd166",ribbon:"#e63946",ribbonInk:"#fffdf8",s1:"#e63946",s2:"#20adca",s3:"#ffd166"},
    chip:"TOWERS", shotStyle:"image-rendering:pixelated",
    title:T("GOBLIN WATCH","font:900 100px/0.92 Archivo;color:#fffdf8;-webkit-text-stroke:5px #0a2f38;paint-order:stroke fill;"+ext("#e63946",8,"#000")),
    sub:"SAVE THE TREE",
    ribbon:"BUILD &middot; FLICK &middot; TRAVEL",
    burst:["12","COUNTRIES!"],
    tag:"A CHRISTMAS AROUND THE WORLD GAME",
    small:"Real Christmas traditions from round the world keep sneaky goblins off the tree.",
    players:"1<br>PLAYER",
    spine:T("GOBLIN WATCH","font:900 42px/1 Archivo;color:#fffdf8;"+ext("#e63946",4,"#000"))
  },
  "the-hush": {
    vars:{base:"#141a33",base2:"#0b0f22",accent:"#ef7724",sub:"#7fe0f8",ribbon:"#ef7724",ribbonInk:"#fffdf8",s1:"#ef7724",s2:"#20adca",s3:"#f3d36b"},
    chip:"CARDS", shotStyle:"image-rendering:pixelated",
    title:T("THE HUSH","font:700 112px/1 Silk;color:#e6eaf2;"+ext("#5b6672",8,"#000")),
    sub:"TURN THE SCHOOL BACK ON",
    ribbon:"SPEAK &middot; STAND &middot; LISTEN",
    burst:["24","FRIENDS!"],
    tag:"AN ANTI BULLYING WEEK GAME",
    small:"Break the Hush, free your friends and light up the whole school.",
    players:"1<br>PLAYER",
    spine:T("THE HUSH","font:700 46px/1 Silk;color:#e6eaf2;"+ext("#5b6672",4,"#000"))
  },
  "good-goose": {
    vars:{base:"#0e3a4a",base2:"#082630",accent:"#ef7724",sub:"#d4ebf2",ribbon:"#fffaf0",ribbonInk:"#0a2f38",s1:"#ef7724",s2:"#20adca",s3:"#fffaf0"},
    chip:"SNEAKY",
    title:T("Good Goose","font:900 112px/1 Archivo;color:#fffdf8;-webkit-text-stroke:5px #0a2f38;paint-order:stroke fill;"+ext("#ef7724",8,"#000")),
    sub:"SECRETLY KIND",
    ribbon:"SNEAK &middot; HONK &middot; HELP",
    burst:["60","DEEDS!"],
    tag:"A GIVING TUESDAY GAME",
    small:"Waddle round a snowy village doing secret good deeds. Can they catch you?",
    players:"1<br>PLAYER",
    spine:T("Good Goose","font:900 46px/1 Archivo;color:#fffdf8;"+ext("#ef7724",4,"#000"))
  },
  "pigeon-post": {
    vars:{base:"#0d3340",base2:"#08222b",accent:"#ef7724",sub:"#ffd27a",ribbon:"#c8312f",ribbonInk:"#fffdf8",s1:"#ef7724",s2:"#20adca",s3:"#c8312f"},
    chip:"FLYING",
    title:T("Pigeon Post","font:900 112px/1 Archivo;color:#fffdf8;-webkit-text-stroke:5px #0a2f38;paint-order:stroke fill;"+ext("#ef7724",8,"#000")),
    sub:"FLY THE THANK YOUS",
    ribbon:"FLAP &middot; GLIDE &middot; DELIVER",
    burst:["5","NOTES!"],
    tag:"A REMEMBRANCE WEEK GAME",
    small:"Fly thank you notes across town, then meet Winkie, a real hero pigeon.",
    players:"1<br>PLAYER",
    spine:T("Pigeon Post","font:900 46px/1 Archivo;color:#fffdf8;"+ext("#ef7724",4,"#000"))
  },
  "deep-diya": {
    vars:{base:"#16123a",base2:"#0b0a24",accent:"#ffb627",sub:"#ffd27a",ribbon:"#ff4f81",ribbonInk:"#16123a",s1:"#ffb627",s2:"#3ff0d0",s3:"#ff4f81"},
    chip:"PIXEL",
    title:T("DEEP DIYA","font:700 104px/1 Silk;color:#ffd27a;"+ext("#c2551f",8,"#000")),
    sub:"SHOP BY DAY, SEA BY NIGHT",
    ribbon:"SERVE &middot; DIVE &middot; LIGHT",
    burst:["7","NIGHTS!"],
    tag:"A FESTIVALS OF LIGHT GAME",
    small:"Help Nani's shop and bring the light back for Diwali.",
    players:"1<br>PLAYER",
    spine:T("DEEP DIYA","font:700 46px/1 Silk;color:#ffd27a;"+ext("#c2551f",4,"#000"))
  },
  "chilton-trail": {
    vars:{base:"#0f3442",base2:"#082029",accent:"#ef7724",sub:"#9fe2ef",ribbon:"#ef7724",ribbonInk:"#0a2f38",s1:"#ef7724",s2:"#ffc247",s3:"#20adca"},
    chip:"SURVIVAL", shotStyle:"image-rendering:pixelated",
    title:T("The Chilton Trail","font:900 104px/1 Archivo;color:#ffc247;-webkit-text-stroke:5px #0a2f38;paint-order:stroke fill;"+ext("#007291",8,"#000")),
    sub:"THE LONG WAY HOME",
    ribbon:"SHOP &middot; CROSS &middot; SURVIVE",
    burst:["10","ERAS!"],
    tag:"SKARA BRAE TO BASE 5",
    small:"800 miles, two dogs and a lot of tombstones.",
    players:"1 OR<br>THE BASE",
    spine:T("The Chilton Trail","font:900 46px/1 Archivo;color:#ffc247;"+ext("#007291",4,"#000"))
  },
  "its-time": {
    vars:{base:"#1d1a4a",base2:"#120f33",accent:"#ff9a3c",sub:"#ffd27a",ribbon:"#ff9a3c",ribbonInk:"#1a1238",s1:"#ff9a3c",s2:"#ffd27a",s3:"#7fd6ff"},
    chip:"ARCADE", shot:"its-time-alt-gatesmash", shotStyle:"object-position:12% 50%",
    title:T("It's Time","font:900 italic 132px/1 Archivo;color:#ffb347;-webkit-text-stroke:5px #1a1238;paint-order:stroke fill;"+ext("#c2410c",9,"#000")),
    sub:"A TIME TRAVEL LAUNCHER",
    ribbon:"LAUNCH &middot; SMASH &middot; REPEAT",
    burst:["9","ERAS!"],
    tag:"EVERY YEAR AT ONCE",
    small:"Six time travellers. 27 lost inventions.",
    players:"1<br>PLAYER",
    spine:T("It's Time","font:900 italic 54px/1 Archivo;color:#ffb347;"+ext("#c2410c",4,"#000"))
  },
  "tiny-legends": {
    vars:{base:"#2a1d3a",base2:"#1a1126",accent:"#f6c945",sub:"#f3d9a4",ribbon:"#e98a3a",ribbonInk:"#1a1126",s1:"#e98a3a",s2:"#f6c945",s3:"#b48ad8"},
    chip:"PIXEL",
    title:T("TINY LEGENDS","font:700 98px/1 Silk;color:#f6c945;"+ext("#c2551f",8,"#000")),
    sub:"THE MEMORY HOUSE",
    ribbon:"FIGHT &middot; LISTEN &middot; REMEMBER",
    burst:["8","LEGENDS!"],
    tag:"AN ELDERLY APPRECIATION DAY GAME",
    small:"Five floors, 29 weapons and one locked door.",
    players:"1<br>PLAYER",
    spine:T("TINY LEGENDS","font:700 46px/1 Silk;color:#f6c945;"+ext("#c2551f",4,"#000"))
  },
  "last-stand": {
    vars:{base:"#13233a",base2:"#0b1526",accent:"#7fc8ff",sub:"#bfe3ff",ribbon:"#f6c945",ribbonInk:"#0b1526",s1:"#7fc8ff",s2:"#f6c945",s3:"#e05a4a"},
    chip:"PIXEL",
    title:'<span style="display:inline-flex;flex-direction:column;align-items:center;gap:6px">'+
      T("TINY LEGENDS","font:400 30px/1 Silk;letter-spacing:.3em;color:#f6c945")+
      T("LAST STAND","font:700 104px/1 Silk;color:#eaf4ff;"+ext("#3b6fb3",8,"#000"))+'</span>',
    sub:"HOLD ON TILL MORNING",
    ribbon:"BINGO NIGHT &middot; STORM NIGHT",
    burst:["4","BOSSES!"],
    tag:"AN ELDERLY APPRECIATION DAY GAME",
    small:"Rescue 13 neighbours and keep the hall standing.",
    players:"1 OR 2<br>PLAYERS",
    spine:T("LAST STAND","font:700 46px/1 Silk;color:#eaf4ff;"+ext("#3b6fb3",4,"#000"))
  },
  "jts-dugout": {
    vars:{base:"#0f2a1d",base2:"#081a11",accent:"#7ee08a",sub:"#c9f2c6",ribbon:"#f6c945",ribbonInk:"#081a11",s1:"#7ee08a",s2:"#f2f2ee",s3:"#f6c945"},
    chip:"MANAGER",
    title:T("JT's Dugout","font:400 116px/1 Slab;color:#f2f2ee;"+ext("#2f8a46",8,"#000")),
    sub:"RUN YOUR OWN CLUB",
    ribbon:"TRAIN &middot; PICK &middot; PLAY",
    burst:["3","CUPS!"],
    tag:"4 DIVISIONS &middot; 4 FORMATIONS",
    small:"The more you train, the luckier your team gets.",
    players:"1<br>MANAGER",
    spine:T("JT's Dugout","font:400 50px/1 Slab;color:#f2f2ee;"+ext("#2f8a46",4,"#000"))
  },
  "cue-the-sequence": {
    vars:{base:"#3a1f47",base2:"#22112b",accent:"#ffc247",sub:"#e9cdf2",ribbon:"#0a8fae",ribbonInk:"#fff",s1:"#ffc247",s2:"#0a8fae",s3:"#ef7724"},
    chip:"PHYSICS",
    title:'<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:.85">'+
      T("CUE THE","font:900 italic 34px/1 Archivo;letter-spacing:.12em;color:#e9cdf2")+
      T("SEQUENCE","font:900 italic 92px/1 Archivo;color:#f6c945;-webkit-text-stroke:4px #071a1b;paint-order:stroke fill;"+ext("#ef7724",8,"#000"))+'</span>',
    sub:"POOL AGAINST CHALKY",
    ribbon:"SPOT THE RULE &middot; POT THE BALL",
    burst:["&#8734;","LEVELS!"],
    tag:"SEQUENCES AND THE NTH TERM",
    small:"Chalky aims better every level. Do you?",
    players:"1<br>PLAYER",
    spine:T("CUE THE SEQUENCE","font:900 italic 44px/1 Archivo;color:#f6c945;"+ext("#ef7724",4,"#000"))
  },
  "paragraph-dash": {
    vars:{base:"#2a2108",base2:"#1a1404",accent:"#f6c945",sub:"#ffe79a",ribbon:"#ff6fa8",ribbonInk:"#1a1404",s1:"#f6c945",s2:"#ff6fa8",s3:"#5fd8de"},
    chip:"RUNNER", shotStyle:"height:118%;margin-top:-82px",
    title:'<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:.88">'+
      T("PARAGRAPH","font:900 italic 78px/1 Archivo;color:#f6c945;-webkit-text-stroke:4px #1a1404;paint-order:stroke fill;"+ext("#b0661a",7,"#000"))+
      T("DASH","font:900 italic 50px/1 Archivo;letter-spacing:.2em;color:#ff6fa8;-webkit-text-stroke:4px #1a1404;paint-order:stroke fill;"+ext("#8a1f4f",5,"#000"))+'</span>',
    sub:"STARRING JAY'S FACE",
    ribbon:"JUMP &middot; SORT &middot; DASH",
    burst:["5","WORLDS!"],
    tag:"ENGLISH PARAGRAPHS",
    small:"Every portal starts a new paragraph.",
    players:"1<br>PLAYER",
    spine:T("PARAGRAPH DASH","font:900 italic 44px/1 Archivo;color:#f6c945;"+ext("#b0661a",4,"#000"))
  },
  "chip-run": {
    vars:{base:"#0a3f50",base2:"#06232d",accent:"#ffd84a",sub:"#bfe6ff",ribbon:"#ffd84a",ribbonInk:"#071a2c",s1:"#ffd84a",s2:"#ff6b4a",s3:"#bfe6ff"},
    chip:"ARCADE",
    title:T("CHIP RUN","font:900 italic 136px/1 Archivo;color:#ffd84a;-webkit-text-stroke:5px #071a2c;paint-order:stroke fill;"+ext("#d2452c",9,"#000")),
    sub:"THE SEAGULLS WANT YOU",
    ribbon:"RUN &middot; GRAB &middot; ESCAPE",
    burst:["20","LEVELS!"],
    tag:"TIMES TABLES AT SPEED",
    small:"Four seagulls. One chip. Grab the vinegar.",
    players:"1<br>CHIP",
    spine:T("CHIP RUN","font:900 italic 56px/1 Archivo;color:#ffd84a;"+ext("#d2452c",4,"#000"))
  },
  "chess": {
    vars:{base:"#1b1b1f",base2:"#0f0f12",accent:"#e9c46a",sub:"#e8dcc0",ribbon:"#e9c46a",ribbonInk:"#0f0f12",s1:"#e9c46a",s2:"#f2f2ee",s3:"#8a5a2b"},
    chip:"STRATEGY", shotStyle:"object-position:50% 45%",
    title:'<span style="display:inline-flex;align-items:baseline;gap:14px">'+
      T("CHESS,","font:900 128px/1 Archivo;color:#f2efe6;"+ext("#8a5a2b",8,"#000"))+
      T("properly","font:700 italic 56px/1 Atk;color:#e9c46a;"+ext("#5a3a18",3,"#000"))+'</span>',
    sub:"NOT TRYING TO BE FAIR",
    ribbon:"THINK &middot; PLAN &middot; CHECKMATE",
    burst:["4","STRENGTHS"],
    tag:"A REAL CHESS ENGINE",
    small:"Strategy notes turn up when the game calls for them.",
    players:"1<br>PLAYER",
    spine:T("CHESS, properly","font:900 50px/1 Archivo;color:#f2efe6;"+ext("#8a5a2b",4,"#000"))
  },
  "timeline-tantrum": {
    vars:{base:"#24204a",base2:"#151230",accent:"#ef7724",sub:"#7fe8ff",ribbon:"#ef7724",ribbonInk:"#151230",s1:"#7ec850",s2:"#ef7724",s3:"#5fe0f0"},
    chip:"ARTILLERY",
    title:'<span style="display:inline-flex;align-items:baseline;gap:22px">'+
      T("TIMELINE","font:900 italic 112px/1 Archivo;color:#7ec850;-webkit-text-stroke:4px #151230;paint-order:stroke fill;"+ext("#2f6a24",8,"#000"))+
      T("TANTRUM","font:900 italic 112px/1 Archivo;color:#5fe0f0;-webkit-text-stroke:4px #151230;paint-order:stroke fill;"+ext("#ef7724",8,"#000"))+'</span>',
    sub:"STONE AGE TO FAR FUTURE",
    ribbon:"AIM &middot; BOOM &middot; DIG UP HISTORY",
    burst:["25","REAL FINDS!"],
    tag:"10,000 BC TO AD 3000",
    small:"Three squads, three eras and one very bad day for history.",
    players:"1 OR 2<br>PLAYERS",
    spine:T("TIMELINE TANTRUM","font:900 italic 50px/1 Archivo;color:#5fe0f0;"+ext("#ef7724",4,"#000"))
  },
  "boxman": {
    vars:{base:"#1c1838",base2:"#0f0c20",accent:"#d8b45c",sub:"#f6dc94",rule:"#d8b45c",ribbon:"#e2402f",ribbonInk:"#fff8e6",burst:"#e6cf8e",burstInk:"#1b1520",ink:"#1b1520",s1:"#b98a55",s2:"#e6cf8e",s3:"#e2402f"},
    chip:"ROGUELIKE", shotStyle:"transform:scale(1.14);transform-origin:52% 46%",
    title:'<span style="display:inline-flex;align-items:center;gap:18px">'+
      T("BOX-MAN","font:400 126px/1 Bangers;letter-spacing:.02em;color:#d9ae74;-webkit-text-stroke:3px #3a2614;paint-order:stroke fill;"+ext("#7a5530",9,"#000"))+
      T("UNBOXED!","font:400 50px/1 Bangers;letter-spacing:.04em;color:#fff8e6;background:#e2402f;padding:8px 14px 4px;border:4px solid #1b1520;transform:rotate(-6deg);box-shadow:6px 6px 0 #000")+'</span>',
    sub:"DESIGNED BY LW",
    ribbon:"BOX &middot; DODGE &middot; DELIVER",
    burst:["9","HEROES!"],
    tag:"A DELIVERY OF JUSTICE",
    small:"Four levels, a secret mode and one very cross man.",
    players:"1<br>PLAYER",
    spine:T("BOX-MAN","font:400 64px/1 Bangers;letter-spacing:.03em;color:#d9ae74;"+ext("#7a5530",4,"#000"))
  }
};
