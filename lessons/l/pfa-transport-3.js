/* ==========================================================
   Base 5 Lessons - Preparation for Adulthood
   Transport and travel, lesson 3 of 3: When it goes wrong
   30 minutes (Friday PFA): one warm up. Leads into "Read the signs".
   Rebuilt 1 Dec 2026: real scenarios, something to do on every slide.
   The 23 Nov rework is folded in. ASCII only.
   ========================================================== */
(function(){
var A = window.LART, S = A.svg, T = A.T, I = A.icon, P = A.person, INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", SLATE = "#3f6f8f";

function board(){
  return S("0 0 560 300", '<rect x="20" y="20" width="520" height="220" rx="12" fill="' + INK + '"/>' +
    T(50, 70, "10:12  College", 30, { f: 1, c: YELLOW }) + T(510, 70, "On time", 26, { a: "end", c: "#9fe0b4" }) +
    T(50, 130, "10:20  Town Centre", 30, { f: 1, c: YELLOW }) + '<g class="twinkle">' + T(510, 130, "Delayed", 26, { a: "end", c: YELLOW }) + '</g>' +
    T(50, 190, "10:35  Hospital", 30, { f: 1, c: YELLOW }) + T(510, 190, "Cancelled", 26, { a: "end", c: "#ffb38a" }) +
    '<path d="M150 240v40M410 240v40" stroke="' + INK + '" stroke-width="10"/>');
}

/* a station platform at teatime, the board says cancelled */
function station(){
  var g = '<rect width="1600" height="900" fill="#d9e4ea"/><rect y="0" width="1600" height="300" fill="#b9c9d2"/>';
  for(var x = 0; x < 1600; x += 200) g += '<path d="M' + x + ' 0L' + (x + 100) + ' 300" stroke="#9fb2bd" stroke-width="10"/>';
  g += '<rect x="0" y="700" width="1600" height="200" fill="#8a9399"/><path d="M0 700H1600" stroke="' + YELLOW + '" stroke-width="16"/><path d="M0 700H1600" stroke="' + INK + '" stroke-width="3"/>';
  g += '<g transform="translate(1180 330)"><rect x="-260" y="-70" width="520" height="250" rx="14" fill="#10232b" stroke="' + INK + '" stroke-width="6"/><path d="M-120 -70V-150M120 -70V-150" stroke="' + INK + '" stroke-width="8"/>' +
    T(-230, -20, "17:40 Westbury", 34, { c: "#ffc247", f: 1 }) + '<g class="pulse">' + T(-230, 30, "CANCELLED", 44, { c: "#ff6b5e", f: 1 }) + '</g>' +
    T(-230, 90, "18:10 Westbury", 34, { c: "#ffc247", f: 1 }) + T(-230, 136, "Platform 2", 28, { c: "#bfe6ef" }) + '</g>';
  g += P(820, 700, 2.1, { pose: "think", top: PINK, mood: "worried", skin: A.skins[2] }) + P(1480, 700, 1.9, { pose: "stand", top: SLATE, hat: "cap", hatCol: INK, flip: true, mood: "happy" }) + A.card(1480, 760, 150, 44, "Staff", 22, YELLOW, 0);
  return g;
}
/* a person asleep on a bus, the stop going past the window */
function asleep(){
  var g = '<rect width="760" height="480" fill="#e2557a"/><rect x="30" y="40" width="700" height="240" rx="20" fill="#8fd3ec" stroke="' + INK + '" stroke-width="6"/>';
  g += '<g class="drive"><rect x="420" y="150" width="20" height="130" fill="' + INK + '"/><rect x="380" y="110" width="100" height="60" rx="8" fill="#fffdf8" stroke="' + INK + '" stroke-width="4"/>' + T(430, 150, "Your stop", 20, { a: "middle", f: 1 }) + '</g>';
  g += '<rect x="0" y="300" width="760" height="180" fill="#f0e6d6"/><rect x="200" y="300" width="260" height="120" rx="20" fill="' + TEAL + '" stroke="' + INK + '" stroke-width="5"/>';
  g += P(330, 420, 1.3, { pose: "sit", top: ORANGE, mood: "" }) + '<g class="zz">' + T(380, 210, "z z z", 36, { f: 1 }) + '</g>';
  return S("0 0 760 480", g);
}

window.B5LESSON = {
  id: "pfa-transport-3",
  title: "When it goes wrong",
  mins: 30,
  startMins: 4,
  finishMins: 5,
  cc: [ { week: "Christmas Around the World", line: "December is the busiest month for trains and buses, and the one most likely to have delays. Plan B season." } ],
  cover: { line: "Delays, missed stops and a dead phone. Every traveller has a bad day. Here's how to handle one.", art: board() },

  warm: {
    wordle: { word: "DELAY", hint: "When the bus or train is late, the board says this.", say: "Five letters." },
    wyr: { a: "A train that's 20 minutes late", b: "A bus that's 10 minutes early and leaves without you",
      artA: S("-110 -200 220 220", P(0, 0, 0.95, { pose: "think", top: TEAL, mood: "worried" })),
      artB: S("-110 -200 220 220", P(0, 0, 0.95, { pose: "point", top: ORANGE, mood: "wow" })),
      twist: "Early buses are rarer than late ones, but they happen. Being at the stop a few minutes early beats both.", say: "Ask: which is worse?" }
  },

  opener: [
    { take: "If you get lost, you should just keep going until it looks familiar.", flip: "It is the most common mistake. Stopping, checking where you are and asking someone working nearby usually gets you home much faster." }
  ],

  recap: {
    items: [
      { q: "What is 14:30 on a timetable?", a: "Half past 2 in the afternoon." },
      { q: "There and back on the same day: which ticket?", a: "A return, usually." }
    ],
    say: "From last time."
  },

  objective: {
    formal: "make a sensible plan B when a journey goes wrong, and know who to ask for help.",
    mission: "Be the calmest person at the bus stop when everything goes wrong.",
    success: ["Name things that can go wrong", "Pick a good plan B", "Know who is safe to ask for help"],
    say: "Read the mission."
  },

  sections: [
    {
      kind: "hook", title: "Things that go wrong.", mins: 6,
      slides: [
        { title: "17:38. Platform 1.", bleed: true, cardRight: false, text: "You're two minutes from going home. The board changes.",
          art: S("0 0 1600 900", station()),
          do: { how: "shout", ask: "What's the first thing you would do?", a: "Stop, breathe, read the board: there's an 18:10 from platform 2." },
          say: "Let a few people answer before revealing." },
        { title: "It happens to everyone", stack: true, artWidth: 1300, text: "Every traveller meets these sooner or later:",
          art: A.iconRow([["bus", "Late or cancelled"], ["map", "Missed your stop"], ["phone", "Phone died"], ["walk", "Lost"], ["coin", "Not enough money"]], { build: true, s: 0.9, h: 240 }),
          do: { how: "hands", ask: "Hands up if any of these has happened to you.", a: "Almost everyone. It is normal." },
          say: "Ask: which has happened to you, or someone you know?" }
      ],
      check: { q: "When a journey goes wrong, the first thing to do is...", opts: ["Stop, breathe, and think about plan B", "Ring home straight away", "Get on the next bus anywhere"], a: 0, why: "Stop and think first. Ringing someone is a great plan B once you know what is happening." }
    },
    {
      kind: "explore", title: "Good plan B, or not?", mins: 11,
      slides: [
        { title: "Read the board", text: "Station and bus stop screens tell you what's changed:", art: board(),
          do: { how: "shout", ask: "The screen says 'Cancelled'. What do you look for next?", a: "The next train or bus to the same place, or a replacement bus." },
          say: "Point out the platform numbers." },
        {
          type: "sort", title: "Good plan B, or not?", q: "Sort the ideas.",
          bins: ["Good plan B", "Not a good idea"],
          cards: [
            { t: "Missed my stop: get off at the next one and go back", b: 0 }, { t: "Missed my stop: stay on to the end of the line", b: 1 },
            { t: "Phone died: ask the driver or station staff", b: 0 }, { t: "Lost: go into a shop and ask someone working there", b: 0 },
            { t: "Lost: accept a lift from a stranger", b: 1 }, { t: "Train cancelled: check the board or ask staff", b: 0 },
            { t: "Lost my ticket: tell staff honestly", b: 0 }, { t: "Lost my ticket: hide in the toilet", b: 1 }
          ],
          why: "Staff deal with lost tickets every day. Being honest usually means paying again, or a small fine at worst.",
          say: "The toilet one should get a laugh."
        },
        { title: "Two stops too far", text: "You nod off on the bus home. You wake up as your stop goes past the window.", art: asleep(), wideArt: true,
          do: { how: "pair", ask: "Plan B, in three steps?", a: "Get off at the next stop, cross the road, get a bus back the other way." },
          say: "Ask: would you need a new ticket? (Sometimes. Ask the driver.)" },
        {
          type: "predict", title: "3% battery",
          q: "You're running late and your phone is on 3%. Best use of it?",
          opts: ["One quick text: where you are and your plan", "Check where your friends are online", "Save it and say nothing"],
          a: 0,
          why: "One text, sent now, stops anyone worrying and costs almost no battery. Then put it away.",
          say: "Saving it is tempting, but nobody knows where you are."
        },
        { type: "hot", take: "It is embarrassing to ask for help when you are lost.", flip: "Station and bus staff help lost people all day. It is literally part of their job, and asking early saves hours." }
      ],
      check: { q: "Your phone is dead and you are lost in town. Who is safest to ask?", opts: ["Someone working: shop staff, a driver, station staff", "A friendly looking person on the street", "Someone your age"], a: 0, why: "People in uniform or behind a counter are working there, and others can see them." }
    },
    {
      kind: "explain", title: "Your back up card.", mins: 4,
      slides: [
        { title: "A back up card", text: "Phones die. A small card in your pocket or bag doesn't.",
          pts: ["Who to call if something goes wrong, and their number", "A second person, in case the first doesn't answer", "Keep it somewhere you'll always have it"],
          build: true, ptsFrom: 1,
                    art: S("0 0 480 300", '<rect x="60" y="40" width="360" height="220" rx="18" fill="#fffdf8" stroke="' + INK + '" stroke-width="4"/><rect x="60" y="40" width="360" height="56" rx="18" fill="' + SLATE + '"/><rect x="60" y="76" width="360" height="20" fill="' + SLATE + '"/>' +
            T(240, 80, "If I need help", 26, { a: "middle", f: 1, c: "#fff" }) + T(90, 140, "Call: ...............", 24) + T(90, 190, "Or: ..................", 24) + T(90, 236, "I'm going to: .........", 22)),
          do: { how: "think", ask: "Whose number would go first on your card?", a: "Someone who usually answers. Then a second, just in case." },
          say: "Nobody needs to write real numbers here. Ask: where would you keep yours?" },
        {
          type: "vote", title: "Hardest bit?", q: "Which would you find hardest?",
          opts: ["Asking staff for help", "Phoning home to say I'm late", "Working out a new route", "Waiting calmly"],
          why: "All normal. Each one gets easier the more you do it, and the first go is the hardest.",
          say: "No wrong answers."
        }
      ],
      check: { q: "Why carry a card as well as a phone?", opts: ["Phones run out of battery or get lost", "Cards work in more places", "Bus drivers ask to see it"], a: 0, why: "A card never runs out of battery." }
    }
  ],

  /* 2 Dec 2026: the HQ activity's task, made together (see the lesson bank design) */
  make: {
    title: "Plan B card",
    intro: "Everyone picks a thing that could go wrong and their plan B.",
    fields: [
      {"id": "wrong", "label": "If this happens", "ph": "The bus does not come", "opts": ["The bus does not come", "I miss my stop", "My phone dies", "The train is cancelled"]},
      {"id": "planb", "label": "My plan B", "ph": "Check for the next one", "opts": ["Check for the next one", "Ask staff or the i", "Get off at the next stop", "Tell someone"]},
      {"id": "tell", "label": "Who I would tell", "ph": "A parent or carer", "opts": ["A parent or carer", "Jay", "Holly", "A friend", "Staff at the station"]}
    ],
    say: "Go round. Passing is fine."
  },
  realworld: {
    title: "Calm travellers get home",
    text: "Delays, cancellations and wrong turns happen to everyone, every day. People who stop, check, and ask the right person usually get home only a little late.",
    art: board(),
    do: { how: "pair", ask: "What is your plan B if your bus home is cancelled?", a: "Next bus, a different route, or ring your back up person." },
    say: "Ask: what would yours be?"
  },

  exit: [
    { q: "Missed your stop. Best plan B?", opts: ["Get off at the next one and go back", "Stay on to the end of the route", "Ask the driver to stop right away"], a: 0, why: "Next stop, then back. The driver can only stop at stops." },
    { q: "Who is safest to ask for help?", opts: ["Someone working there", "A stranger offering a lift", "Someone in a car"], a: 0, why: "Someone working there. Never take a lift from a stranger." },
    { q: "Phone on 3%. Best move?", opts: ["One quick text with your plan", "Scroll until it dies", "Turn it off and tell nobody"], a: 0, why: "One text so nobody worries." }
  ],

  driving: {
    angle: "If you could time travel back five minutes to catch a bus you just missed, would it be worth using a time machine for?",
    opts: ["Absolutely", "No, I'll get the next one", "Only if it's raining"],
    say: "Just for fun."
  },

  surprise: { at: "sections.1.slides.2", kind: "bird", x: 1450, y: 150, say: "Pigeons never miss their stop. They just get off wherever they like." }
};
})();

/* ---------- 1 Dec 2026: word bank, Deeper cards and a spicy exit vote (read by lessons/engine.js) ---------- */
(function(L){
if(!L || !window.LART) return;
var A = window.LART, S = A.svg, I = A.icon, INK = "#0a2f38";
function pic(inner){ return S("-110 -110 220 130", inner); }
function word(t, fill){ return S("-60 -100 120 110", '<circle cx="0" cy="-45" r="48" fill="' + (fill || "#ffc247") + '"/>' + A.T(0, -32, t, 40, { a: "middle", f: 1 })); }
L.words = [
  { w: "Cancelled", d: "the train or bus is not running at all", icon: "ticket" },
  { w: "Plan B", d: "your second way to get there", icon: "map" },
  { w: "Platform", d: "where you wait for the train; it can change", icon: "train" }
];
L.sections[0].deeper = { q: "Your train is cancelled and the next one is 90 minutes away. Name two other ways home, and one reason to pick each.", a: "Any two with a reason: a bus (cheaper but slower), a taxi (fast but costs more), or ringing someone for a lift." };
L.sections[1].deeper = { q: "Why is someone in uniform or behind a counter a safer person to ask than a friendly stranger?", a: "They are at work, other people can see them, helping is part of their job, and you can find them again later." };
L.sections[2].deeper = { q: "Apart from phone numbers, what else would be worth putting on a back up card?", a: "Your postcode, the bus number home, any medical need someone should know, and enough money for one ticket." };
L.exit.push({ spicy: true, q: "Two minutes before your train, the board changes from Platform 2 to Platform 5. Best move?", opts: ["Check the board once more, then go straight to Platform 5", "Stay on Platform 2 in case it changes back", "Give up and get the next train"], a: 0, why: "Late platform changes happen. Check once, then move: trains still wait for nobody." });
})(window.B5LESSON);
