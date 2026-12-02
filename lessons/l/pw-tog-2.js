/* ==========================================================
   Base 5 Lessons - Physical World and Exploration
   Adventure activities, Together: Adventure day.
   The HQ activity, done as a group on the board (2 Dec 2026):
   what counts as an adventure activity, kit and the safety talk,
   comfort, stretch and too much, box breathing done for real, and
   looking back, then an adventure badge made together.
   45 minutes (Tuesday 1:15). Milestone step 2. ASCII only.
   ========================================================== */
(function(){
var A = window.LART, S = A.svg, T = A.T, P = A.person, I = A.icon, INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", GREEN = "#1e9e5a", OLIVE = "#7a7f1e", STEEL = "#6c7a80", WOOD = "#b5793f", CREAM = "#fffdf8";

/* an outdoor centre: high ropes between poles, a lake with a kayak, a hill */
function centre(w, h){
  var gy = h - 130, g = A.scene(w, h, { ground: gy, time: "day", sun: [w * 0.9, 110] });
  g += '<path d="M' + (w * 0.55) + ' ' + gy + 'q' + (w * 0.2) + ' -30 ' + (w * 0.45) + ' 0v130h-' + (w * 0.45) + 'z" fill="#7fc8e0"/>';
  g += '<g class="float"><g transform="translate(' + (w * 0.76) + ' ' + (gy + 30) + ') scale(2)">' + '<path d="M-60 0q60 18 120 0q-60 -16 -120 0z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="3"/>' + '</g>' + P(w * 0.76, gy + 24, 1.1, { pose: "sit", top: TEAL, hat: "helmet", noShadow: true }) + '</g>';
  [0.08, 0.3, 0.5].forEach(function(x){ g += '<rect x="' + (w * x - 10) + '" y="' + (gy - 380) + '" width="20" height="380" fill="' + WOOD + '" stroke="' + INK + '" stroke-width="3"/>'; });
  g += '<path d="M' + (w * 0.08) + ' ' + (gy - 330) + 'Q' + (w * 0.19) + ' ' + (gy - 300) + ' ' + (w * 0.3) + ' ' + (gy - 330) + 'M' + (w * 0.3) + ' ' + (gy - 330) + 'Q' + (w * 0.4) + ' ' + (gy - 300) + ' ' + (w * 0.5) + ' ' + (gy - 330) + '" stroke="' + INK + '" stroke-width="6" fill="none"/>';
  g += '<path d="M' + (w * 0.08) + ' ' + (gy - 380) + 'L' + (w * 0.5) + ' ' + (gy - 380) + '" stroke="' + PINK + '" stroke-width="4"/>';
  g += P(w * 0.2, gy - 310, 1.2, { pose: "balance", top: GREEN, hat: "helmet", hatCol: YELLOW, mood: "happy" });
  g += P(w * 0.4, gy + 4, 1.4, { pose: "point", top: ORANGE, hat: "cap", hatCol: TEAL }) + A.bonnie(w * 0.48, gy, 0.55, "happy");
  return g;
}
/* comfort, stretch, too much: three rings */
function zones(build){
  var b = function(n){ return build ? ' data-s="' + n + '"' : ""; }, g = '<rect width="900" height="620" fill="#eef0d4"/>';
  g += '<g' + b(3) + '><circle cx="450" cy="310" r="290" fill="#f4c6d4" stroke="' + INK + '" stroke-width="4"/>' + T(450, 66, "TOO MUCH", 36, { a: "middle", f: 1, c: "#a8314f" }) + '</g>';
  g += '<g' + b(2) + '><circle cx="450" cy="310" r="200" fill="' + YELLOW + '" stroke="' + INK + '" stroke-width="4"/>' + T(450, 160, "STRETCH", 36, { a: "middle", f: 1 }) + T(450, 196, "where you learn", 24, { a: "middle" }) + '</g>';
  g += '<g' + b(1) + '><circle cx="450" cy="330" r="110" fill="#bfe6ef" stroke="' + INK + '" stroke-width="4"/>' + T(450, 330, "COMFORT", 32, { a: "middle", f: 1 }) + T(450, 364, "easy and safe", 22, { a: "middle" }) + '</g>';
  return S("0 0 900 620", g);
}
/* box breathing: a square traced round */
function box(){
  var g = '<rect width="700" height="560" rx="30" fill="#e1edf5"/><rect x="170" y="100" width="360" height="360" rx="10" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="8"/>';
  g += '<rect class="dash" x="170" y="100" width="360" height="360" rx="10" fill="none" stroke="' + TEAL + '" stroke-width="14"/>';
  g += T(350, 80, "In for 4", 34, { a: "middle", f: 1 }) + T(570, 290, "Hold 4", 32, { f: 1 }) + T(350, 520, "Out for 4", 34, { a: "middle", f: 1 }) + T(30, 290, "Hold 4", 32, { f: 1 });
  g += '<g class="breathe"><circle cx="350" cy="280" r="70" fill="' + YELLOW + '" opacity=".8" stroke="' + INK + '" stroke-width="4"/></g>';
  return S("0 0 700 560", g);
}
function opt(inner, vb){ return S(vb || "-110 -130 220 150", inner); }

window.B5LESSON = {
  id: "pw-tog-2",
  title: "Adventure day",
  mins: 45,
  cover: { line: "The HQ activity, done together. Ropes, kayaks and climbing walls: the kit, the safety talk, and finding your own stretch.", art: S("0 0 1100 680", centre(1100, 680)) },

  words: [
    { w: "Instructor", d: "the trained person who keeps it safe" },
    { w: "Carabiner", d: "the metal clip that joins you to the rope" },
    { w: "Stretch zone", d: "a bit wobbly, and where you learn" },
    { w: "Challenge by choice", d: "you pick how far to go" }
  ],

  warm: {
    wordle: { word: "KAYAK", hint: "A little boat you paddle. Reads the same backwards.", say: "Five letters." },
    wyr: {
      a: "Zip wire over a lake", b: "Kayak across the same lake",
      artA: opt('<path d="M-100 -110L100 -20" stroke="' + INK + '" stroke-width="4"/>' + P(0, -10, 0.6, { pose: "up", top: PINK, hat: "helmet" }) + '<path d="M-110 20q55 -16 110 0t110 0" stroke="#7fc8e0" stroke-width="10" fill="none"/>'),
      artB: opt('<path d="M-60 -20q60 18 120 0q-60 -16 -120 0z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="3"/>' + P(0, -24, 0.6, { pose: "sit", top: TEAL, hat: "helmet", noShadow: true }) + '<path d="M-110 0q55 -16 110 0t110 0" stroke="#7fc8e0" stroke-width="10" fill="none"/>'),
      twist: "The zip wire is over in seconds, the kayak takes ages. People who are nervous of heights often find the kayak harder, because it lasts longer.",
      say: "Ask: which would make your heart thump more?"
    }
  },

  opener: [
    { take: "If you are scared, you should not do adventure activities.", flip: "Nearly everyone feels nervous at the bottom of a climbing wall, instructors included. A thumping heart means your body is getting ready, not that you are in danger. You choose how far to go." },
    { take: "Coming down halfway counts as giving up.", flip: "Instructors call it a win if it was your stretch. Getting to the third hold, coming down and trying again later is exactly how people get better." }
  ],

  recap: {
    items: [
      { q: "The calls on a climbing wall?", a: "Take, slack, lower, climb when ready." },
      { q: "When do climbers do a buddy check?", a: "Before every climb." },
      { q: "What goes on a route card?", a: "Where, who with, back by when." }
    ],
    say: "From Tuesdays."
  },

  objective: {
    formal: "describe the kit, safety routines and choices that make an adventure activity safe, and reflect on a challenge.",
    mission: "Get the whole crew ready for an adventure day: kit, safety talk, your own stretch, and how to look back on it.",
    success: ["Know what the kit and the safety talk are for", "Pick a stretch that suits you", "Look back on a challenge in a useful way"],
    say: "This is the HQ activity, done together. Nobody has to have opened it."
  },

  sections: [
    {
      kind: "hook", title: "What counts as an adventure?", mins: 9,
      slides: [
        { title: "The outdoor centre", bleed: true, kicker: "Adventure day", text: "Something active, with a bit of challenge, often up high or on water, run by an instructor who keeps it safe.",
          art: S("0 0 1600 900", centre(1600, 900)),
          do: { how: "point", ask: "Point to the one you would try first, and the one you would leave till last.", a: "Any answer counts. That is challenge by choice." } },
        {
          type: "sort", title: "Where does it happen?", q: "Sort the activities.",
          bins: ["Up high", "On water", "On the ground"],
          cards: [
            { t: "Climbing wall", b: 0 }, { t: "High ropes", b: 0 }, { t: "Zip wire", b: 0 },
            { t: "Kayaking", b: 1 }, { t: "Paddle boarding", b: 1 },
            { t: "Hill walk", b: 2 }, { t: "Orienteering", b: 2 }
          ],
          why: "Orienteering is finding your way round a course with a map and a compass. It is a race, a puzzle and a walk at once.",
          say: "Ask if anyone knows orienteering before checking."
        },
        {
          type: "predict", title: "Who is in charge?",
          q: "At the outdoor centre, who keeps everyone safe?",
          opts: ["The instructor", "Whoever is bravest", "Whoever is oldest"],
          a: 0,
          why: "Instructors are trained and checked. Listening to them is the biggest safety tip there is.",
          say: "Quick one."
        }
      ],
      check: { q: "What makes something an adventure activity?", opts: ["Challenge, with the risk managed by trained people and kit", "It has to be dangerous", "It has to be a race"], a: 0, why: "Challenge, managed." }
    },
    {
      kind: "explore", title: "Kit and the safety talk.", mins: 15,
      slides: [
        {
          type: "sort", title: "Every bit of kit has a job", q: "Head, middle, link or feet?",
          bins: ["Protects your head", "Holds you on the rope", "Joins you to the line", "Stops you slipping"],
          cards: [
            { t: "Helmet", b: 0 }, { t: "Harness", b: 1 }, { t: "Carabiner (clip)", b: 2 }, { t: "Lanyard (short rope)", b: 2 }, { t: "Grippy shoes", b: 3 }
          ],
          why: "Head, middle, link, feet. Every bit has one job, and the instructor checks every bit.",
          say: "Lanyard is the new word: the short rope between your harness and your clips."
        },
        { title: "The safety talk", pts: ["Listen to the safety talk", "Helmet and harness on", "The instructor checks your kit", "Clip on", "Have a go"], build: true, ptsFrom: 1,
          art: S("0 0 900 600", A.scene(900, 600, { ground: 520, time: "day", sun: [800, 90] }) + P(260, 530, 2.2, { pose: "point", top: ORANGE, hat: "cap", hatCol: TEAL }) + P(520, 530, 1.9, { pose: "stand", top: GREEN, hat: "helmet", mood: "happy", skin: A.skins[2] }) + P(680, 530, 1.9, { pose: "stand", top: PINK, hat: "helmet", hatCol: YELLOW, skin: A.skins[1] })),
          do: { how: "shout", ask: "Before each click: what comes next?", a: "Talk, kit on, kit checked, clip on, go. Checking before clipping on is what keeps you safe." } },
        {
          type: "predict", title: "The golden rule",
          q: "On high ropes you have two clips. How many should be on the safety line?",
          opts: ["At least one, all the time", "None, once you are confident", "Only on the tricky bits"],
          a: 0,
          why: "Always at least one. You move one clip at a time, so you are never unclipped, even for a second.",
          say: "'Only on the tricky bits' sounds sensible. It is not."
        },
        { type: "hot", take: "If the instructor checks your kit, you do not need to listen to the safety talk.", flip: "The talk tells you what to do when you are up there and the instructor is on the ground. The check makes sure the kit is right; the talk makes sure you are." }
      ],
      check: { q: "Who checks your kit before you clip on?", opts: ["The instructor", "Nobody", "Your mate, by guessing"], a: 0, why: "The instructor, every time." },
      deeper: { q: "Why do high ropes use two clips instead of one?", a: "So you can move one clip past a post while the other one stays on. You are never unclipped." }
    },
    {
      kind: "explain", title: "Your stretch, and looking back.", mins: 10,
      slides: [
        { title: "Comfort, stretch, too much", art: zones(true), artWidth: 820,
          text: "Adventure days work on challenge by choice: you pick how far to go.",
          do: { how: "think", ask: "Climbing to the first coloured hold, for someone who has never climbed: which zone?", a: "Stretch. And next time, it might be comfort." },
          say: "Three clicks: comfort, stretch, too much." },
        { title: "Box breathing, for real", art: box(), artWidth: 640,
          text: "In for 4, hold for 4, out for 4, hold for 4. Your heart slows down.",
          do: { how: "hands", ask: "Let's all do two boxes together, slowly. Jay counts.", a: "4 + 4 + 4 + 4 = 16 counts a box. Three boxes is about a minute." },
          say: "Actually do it. Anyone can just watch." },
        {
          type: "predict", title: "Looking back",
          q: "Which is the most useful thing to notice after a climb?",
          opts: ["I got to the third hold, and my legs did most of the work", "It was fine", "I was rubbish", "Everyone else was better"],
          a: 0,
          why: "It says how far you got and what worked, so next time you know to use your legs more. 'It was fine' tells you nothing next time.",
          say: "'It was fine' is what everyone says. Push for specific."
        }
      ],
      check: { q: "Where do you learn the most?", opts: ["The stretch zone", "The comfort zone", "The too much zone"], a: 0, why: "A bit wobbly is where learning happens." }
    }
  ],

  make: {
    title: "Adventure badge",
    intro: "Everyone picks an activity and a stretch goal that suits them, and what helps them have a go.",
    fields: [
      { id: "act", label: "What I would try", ph: "The climbing wall", opts: ["Climbing wall", "High ropes", "Zip wire", "Kayaking", "Paddle boarding", "Hill walk"] },
      { id: "goal", label: "My stretch goal", ph: "Halfway up", opts: ["Just putting the kit on", "The first two holds", "Halfway", "All the way", "Watch first, then decide"] },
      { id: "help", label: "What helps me have a go", ph: "Box breathing", opts: ["Box breathing", "A friend cheering", "Going first", "Going last", "Knowing I can come down"] }
    ],
    say: "Go round. Passing is fine. 'Watch first, then decide' is a real goal and it counts."
  },

  realworld: {
    title: "Outdoor instructors do this every day",
    text: "Climbing instructors, lifeguards and outdoor centre staff check kit, give safety talks and help people find their stretch zone. It is a real job, and you start with a weekend course.",
    art: S("0 0 560 420", A.scene(560, 420, { ground: 370, time: "day", sun: [480, 80] }) + P(200, 380, 1.4, { pose: "wave", top: ORANGE, hat: "cap", hatCol: TEAL, mood: "happy" }) + I("helmet", 380, 370, 1.4)),
    do: { how: "think", ask: "Would you rather be the instructor or the one having a go?", a: "Both are good answers." }
  },

  exit: [
    { q: "On high ropes, how many clips stay on?", opts: ["At least one, always", "None", "Both, never move them"], a: 0, why: "At least one." },
    { q: "Climbing halfway and coming down is...", opts: ["A win, if that was your stretch", "Giving up", "Against the rules"], a: 0, why: "Challenge by choice." },
    { q: "Box breathing is...", opts: ["In 4, hold 4, out 4, hold 4", "Holding your breath as long as you can", "Breathing into a box"], a: 0, why: "Four sides of four." }
  ],

  driving: {
    angle: "Time travel would be the biggest adventure of all. If we could, should we, as long as there was a really good safety talk first?",
    opts: ["Yes, with the talk", "No, too much", "It depends"],
    say: "What would be on the safety talk?"
  },

  surprise: { at: "sections.2.slides.1", kind: "bird", x: 1460, y: 160, say: "Birds have never needed a harness. Show offs." }
};
})();
