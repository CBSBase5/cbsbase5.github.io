/* ==========================================================
   Base 5 Lessons - Human and Social
   Myths and legends, Together: Myths then and now.
   The HQ activity, done as a group on the board (2 Dec 2026):
   myth, legend or urban myth; the Lambton Worm; how an urban
   myth grows (played for real); then a then and now card.
   30 minutes (Cultural Calendar slot, Mon 14 Dec). Step 1. ASCII only.
   ========================================================== */
(function(){
var A = window.LART, S = A.svg, T = A.T, P = A.person, I = A.icon, INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", GREEN = "#1e9e5a", PURPLE = "#7b4b8f", CREAM = "#fffdf8";

/* the Lambton Worm: a river, a hill, and a very long worm wrapped round it */
function worm(w, h, big){
  var g = A.scene(w, h, { ground: h - 140, time: big ? "dusk" : "day", sun: [w * 0.86, h * 0.18] });
  g += '<path d="M-20 ' + (h - 90) + 'Q' + (w * 0.3) + ' ' + (h - 150) + ' ' + (w * 0.6) + ' ' + (h - 80) + 'T' + (w + 20) + ' ' + (h - 100) + 'V' + (h + 20) + 'H-20Z" fill="#7fc8e0"/>';
  g += '<path d="M' + (w * 0.45) + ' ' + (h - 140) + 'Q' + (w * 0.6) + ' ' + (h * 0.3) + ' ' + (w * 0.75) + ' ' + (h - 140) + 'Z" fill="#a9cf8a" stroke="' + INK + '" stroke-width="4"/>';
  if(big){
    var cx = w * 0.6, cy = h * 0.5;
    g += '<g class="breathe"><path d="M' + (w * 0.4) + ' ' + (h - 150) + 'C' + (w * 0.42) + ' ' + (h * 0.3) + ' ' + (w * 0.8) + ' ' + (h * 0.32) + ' ' + (w * 0.78) + ' ' + (h * 0.55) + 'S' + (w * 0.45) + ' ' + (h * 0.62) + ' ' + (w * 0.5) + ' ' + (h * 0.42) + 'S' + (w * 0.7) + ' ' + (h * 0.3) + ' ' + (w * 0.72) + ' ' + (h * 0.4) + '" stroke="#6b7a3a" stroke-width="46" fill="none" stroke-linecap="round"/>' +
      '<path d="M' + (w * 0.4) + ' ' + (h - 150) + 'C' + (w * 0.42) + ' ' + (h * 0.3) + ' ' + (w * 0.8) + ' ' + (h * 0.32) + ' ' + (w * 0.78) + ' ' + (h * 0.55) + 'S' + (w * 0.45) + ' ' + (h * 0.62) + ' ' + (w * 0.5) + ' ' + (h * 0.42) + 'S' + (w * 0.7) + ' ' + (h * 0.3) + ' ' + (w * 0.72) + ' ' + (h * 0.4) + '" stroke="#9aab55" stroke-width="30" fill="none" stroke-linecap="round" stroke-dasharray="4 26"/>' +
      '<circle cx="' + (w * 0.72) + '" cy="' + (h * 0.4) + '" r="34" fill="#6b7a3a" stroke="' + INK + '" stroke-width="4"/><circle cx="' + (w * 0.72 - 10) + '" cy="' + (h * 0.4 - 8) + '" r="6" fill="' + YELLOW + '"/><circle cx="' + (w * 0.72 + 12) + '" cy="' + (h * 0.4 - 8) + '" r="6" fill="' + YELLOW + '"/></g>';
    g += P(w * 0.2, h - 130, 2, { pose: "out", top: STEEL(), hat: "helmet", hatCol: "#9aa3a6", mood: "worried" });
  } else {
    g += P(w * 0.28, h - 130, 2, { pose: "point", top: TEAL, hat: "cap", hatCol: ORANGE, mood: "wow" }) + '<path d="M' + (w * 0.36) + ' ' + (h - 220) + 'q10 -16 22 -4t22 -4" stroke="#6b7a3a" stroke-width="9" fill="none" stroke-linecap="round"/>';
    g += '<g transform="translate(' + (w * 0.8) + ' ' + (h - 140) + ')"><rect x="-50" y="-70" width="100" height="70" fill="#c2b49a" stroke="' + INK + '" stroke-width="4"/><path d="M-60 -70h120" stroke="' + INK + '" stroke-width="8"/><ellipse cx="0" cy="-70" rx="40" ry="10" fill="' + INK + '"/></g>';
  }
  return g;
}
function STEEL(){ return "#6c7a80"; }
/* how a story grows: four speech bubbles getting bigger */
function grows(){
  var g = '<rect width="1400" height="520" fill="#f6f0fa"/>', lines = ["A man found a worm.", "A man found a huge worm.", "A man found a worm the size of a bus.", "A worm ate a whole village. My cousin saw it."];
  lines.forEach(function(l, i){
    var x = 60 + i * 330, w = 280 + i * 20;
    g += '<g data-s="' + (i + 1) + '">' + P(x + 70, 500, 1.1, { pose: i === 3 ? "out" : "stand", top: [TEAL, ORANGE, GREEN, PINK][i], skin: A.skins[i % 4], mood: i === 3 ? "wow" : "happy" }) +
      '<rect x="' + x + '" y="' + (40 + (3 - i) * 20) + '" width="' + (w - 20) + '" height="' + (150 + i * 30) + '" rx="22" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="4"/>' +
      '<foreignObject x="' + (x + 14) + '" y="' + (52 + (3 - i) * 20) + '" width="' + (w - 48) + '" height="' + (130 + i * 30) + '"><div xmlns="http://www.w3.org/1999/xhtml" style="font:700 ' + (24 + i * 2) + 'px Atkinson Hyperlegible,Verdana,sans-serif;color:#0a2f38;line-height:1.2">' + l + '</div></foreignObject></g>';
  });
  return S("0 0 1400 520", g);
}
function opt(inner, vb){ return S(vb || "-110 -120 220 150", inner); }

window.B5LESSON = {
  id: "hs-tog-1",
  title: "Myths then and now",
  mins: 30,
  cover: { line: "The HQ activity, done together. Gods, heroes, a very long worm, and the stories people still swear are true.", art: S("0 0 1000 640", worm(1000, 640, true)) },

  words: [
    { w: "Myth", d: "a very old story that explains how the world works" },
    { w: "Legend", d: "a story about a hero or place, maybe with a bit of truth" },
    { w: "Urban myth", d: "a story from today, passed on as true, usually not" }
  ],

  warm: {
    wordle: { word: "LEGEND", hint: "Robin Hood, King Arthur, or your mate who once ate 40 nuggets.", say: "Six letters." },
    wyr: {
      a: "Meet a real dragon for five minutes", b: "Find out every legend was made up",
      artA: opt('<path d="M-80 0q20 -80 80 -70q50 10 70 -30q10 40 -30 70q-40 30 -120 30z" fill="' + GREEN + '" stroke="' + INK + '" stroke-width="4"/><circle cx="40" cy="-70" r="6" fill="' + YELLOW + '"/>'),
      artB: opt(I("book", 0, 0, 1.4)),
      twist: "Some dragon legends may have started with real dinosaur fossils. Ancient people dug up huge bones and needed a story to explain them.",
      say: "Ask: would five minutes with a dragon be fun or terrifying?"
    }
  },

  opener: [
    { take: "If loads of people believe a story, it is probably true.", flip: "Millions believe dogs only see in black and white. Scientists have checked: dogs see blues and yellows. Lots of people repeating something is how myths survive, not proof." }
  ],

  objective: {
    formal: "tell myths, legends and urban myths apart, and compare old stories with today's.",
    mission: "Sort the stories, meet a legendary worm, and watch a myth grow in this room.",
    success: ["Spot a myth, a legend and an urban myth", "Say what an old story was warning about", "Say what old and new myths share"],
    say: "This is the HQ activity, done together. Nobody has to have opened it."
  },

  sections: [
    {
      kind: "hook", title: "Three kinds of story.", mins: 8,
      slides: [
        {
          type: "sort", title: "Myth, legend or urban myth?", q: "Sort the stories.",
          bins: ["Myth (gods, explains things)", "Legend (heroes)", "Urban myth (today)"],
          cards: [
            { t: "Thor makes the thunder", b: 0 }, { t: "Winter comes when a goddess is sad", b: 0 },
            { t: "Robin Hood hides in Sherwood Forest", b: 1 }, { t: "King Arthur pulls a sword from a stone", b: 1 },
            { t: "Gum stays in you for seven years", b: 2 }, { t: "Alligators live in the city drains", b: 2 }
          ],
          why: "Gods explaining nature: myths. Heroes who might have been real: legends. Stories from today passed on as true: urban myths. (Gum passes through you in a few days.)",
          say: "The gum one always starts an argument."
        },
        {
          type: "predict", title: "Bonnie science",
          q: "\"Dogs can only see in black and white.\" Scientists checked. So that story is...",
          opts: ["A modern myth: passed on as true, but it is not", "A fact, because lots of people say it", "An old legend about a hero"],
          a: 0,
          why: "Dogs see blues and yellows. Bonnie is unbothered either way.",
          say: "Link back to the hot take."
        }
      ],
      check: { q: "An old story that explains thunder or the seasons is a...", opts: ["Myth", "Urban myth", "News report"], a: 0, why: "A myth." }
    },
    {
      kind: "explore", title: "A legend from the North East.", mins: 9,
      slides: [
        { title: "The Lambton Worm", bleed: true, kicker: "Part 1", text: "John skips church to go fishing. He catches a tiny, ugly worm, throws it down a well, and forgets it.",
          art: S("0 0 1600 900", worm(1600, 900, false)),
          do: { how: "think", ask: "What do you think happens to the worm?", a: "Find out next." } },
        { title: "Years later", bleed: true, cardRight: true, kicker: "Part 2", text: "The worm grows so big it wraps round a hill and eats the sheep.", pts: ["John comes home in spiky armour", "The worm wraps round him, and is cut to pieces on the spikes"], build: true, ptsFrom: 1,
          art: S("0 0 1600 900", worm(1600, 900, true)),
          do: { how: "shout", ask: "Old stories carry a warning. What could this one be warning about?", a: "A small problem can grow if you ignore it. (And maybe: do not skip church, which was the rule back then.)" } },
        { type: "hot", take: "Old legends are just made up nonsense.", flip: "They carry real information: what people feared, what rules they lived by, and sometimes real places. Lambton is a real family in County Durham, and Worm Hill is a real hill." }
      ],
      check: { q: "Why might the story say John skipped church that day?", opts: ["It hints the trouble was a punishment for breaking the rules of the time", "It tells you the time", "No reason at all"], a: 0, why: "Old stories put details in on purpose." }
    },
    {
      kind: "explain", title: "Myths did not stop.", mins: 7,
      slides: [
        { title: "Pass it on", art: grows(), stack: true, artWidth: 1350,
          do: { how: "pair", ask: "Play it for real: Jay whispers a short story to one person, it goes round the room, and the last person says it out loud.", a: "It changes every time it is passed on. That is exactly how an urban myth grows." },
          say: "Use something boring: 'Bonnie ate a biscuit by the door.' Click through the four bubbles after the room has played." },
        {
          type: "predict", title: "Who saw it?",
          q: "Urban myths nearly always happened to \"my cousin's mate\". Why not a real name?",
          opts: ["It sounds true, but nobody can check it", "Because the cousin is famous", "Because names are not allowed in stories"],
          a: 0,
          why: "Close enough to sound true, too far away to check. That is what keeps an urban myth alive."
        }
      ]
    }
  ],

  make: {
    title: "Then and now card",
    intro: "Everyone picks an old story and a story from today. What do they share?",
    fields: [
      { id: "old", label: "An old myth or legend", ph: "The Lambton Worm", opts: ["The Lambton Worm", "Thor and the thunder", "Robin Hood", "King Arthur", "Icarus and the wax wings"] },
      { id: "now", label: "A story from today", ph: "Gum stays in you for 7 years", opts: ["Gum stays in you for 7 years", "Alligators in the drains", "Dogs see in black and white", "A story from TikTok", "A school ghost story"] },
      { id: "same", label: "What they share", ph: "Both are warnings", opts: ["Both are told as if true", "Both are warnings", "Both change when retold", "Both are a bit scary"] }
    ],
    say: "Go round, passing is fine. A school ghost story counts: every school has one."
  },

  realworld: {
    title: "Story collectors and myth busters",
    text: "Folklorists travel around collecting the stories people tell, old and new. Fact checkers and science shows bust modern myths, like the one about gum.",
    art: S("0 0 560 420", '<rect width="560" height="420" fill="#f6f0fa"/>' + I("book", 280, 300, 2.6) + A.bonnie(450, 380, 0.6, "happy")),
    do: { how: "think", ask: "Which story about this school would a folklorist want to write down?", a: "Every school has one." }
  },

  exit: [
    { q: "\"My cousin's mate saw it\" is a sign of...", opts: ["An urban myth", "A history book", "A legend about a god"], a: 0, why: "An urban myth." },
    { q: "The Lambton Worm is a...", opts: ["Legend", "Urban myth", "Science fact"], a: 0, why: "A legend from the North East." }
  ],

  driving: {
    angle: "If we could time travel, we could be there the first time the Lambton Worm story was told and find out what really happened. Should we, or would it spoil the legend?",
    opts: ["Go and find out", "Leave the legend alone", "It depends"],
    say: "Would knowing for sure make the story better or worse?"
  },

  surprise: { at: "sections.1.slides.1", kind: "bird", x: 1460, y: 160, say: "The worm was famous for eating sheep. Birds were left alone. Birds always know." }
};
})();
