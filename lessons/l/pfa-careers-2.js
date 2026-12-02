/* ==========================================================
   Base 5 Lessons - Preparation for Adulthood
   Careers for the future, lesson 2 of 3: Jobs that vanished, jobs that appeared
   30 minutes (Friday PFA): one warm up. Leads into "Career explorer".
   Rebuilt 1 Dec 2026: story first, something to do on every slide,
   surprising answers. The 23 Nov rework is folded in. ASCII only.
   ========================================================== */
(function(){
var A = window.LART, S = A.svg, T = A.T, I = A.icon, P = A.person, INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", WOOD = "#b5793f";

function lamp(x, y, lit){
  return '<g transform="translate(' + x + ' ' + y + ')"><path d="M0 0V-200" stroke="' + INK + '" stroke-width="8"/><path d="M-22 -200h44l-8 -40h-28z" fill="' + (lit ? YELLOW : "#c9c1b3") + '" stroke="' + INK + '" stroke-width="4"/>' +
    (lit ? '<circle class="pulse" cx="0" cy="-220" r="40" fill="' + YELLOW + '" opacity=".35"/>' : "") + '</g>';
}
function drone(x, y){
  return '<g class="float" transform="translate(' + x + ' ' + y + ')"><rect x="-30" y="-10" width="60" height="20" rx="8" fill="' + TEAL + '" stroke="' + INK + '" stroke-width="3"/><path d="M-30 -6L-56 -20M30 -6L56 -20" stroke="' + INK + '" stroke-width="4"/>' +
    '<ellipse cx="-56" cy="-24" rx="22" ry="5" fill="#c9ccd0" stroke="' + INK + '" stroke-width="2"/><ellipse cx="56" cy="-24" rx="22" ry="5" fill="#c9ccd0" stroke="' + INK + '" stroke-width="2"/><circle cx="0" cy="12" r="6" fill="' + INK + '"/></g>';
}

/* a street at dusk, a lamplighter with his pole; lamps light on build steps */
function street(w, h, build){
  var g = A.scene(w, h, { ground: h - 70, time: "dusk", sun: [w * 0.85, 140], hills: false });
  for(var i = 0; i < 6; i++){
    var hx = 40 + i * (w / 6), hh = 260 + (i % 3) * 50;
    g += '<rect x="' + hx + '" y="' + (h - 70 - hh) + '" width="' + (w / 6 - 30) + '" height="' + hh + '" fill="' + ["#b5654a", "#8f5e4a", "#a3735a"][i % 3] + '" stroke="' + INK + '" stroke-width="4"/>';
    for(var r = 0; r < 3; r++) g += '<rect x="' + (hx + 30) + '" y="' + (h - 40 - hh + r * 80) + '" width="44" height="50" fill="' + (r === 1 && i % 2 ? YELLOW : "#4a5a66") + '" stroke="' + INK + '" stroke-width="3"/>';
  }
  g += '<rect x="0" y="' + (h - 70) + '" width="' + w + '" height="70" fill="#6b6f73"/>';
  [0.18, 0.42, 0.66].forEach(function(f, i){ g += build ? '<g>' + lamp(w * f, h - 70, false) + '</g><g data-s="' + (i + 1) + '">' + lamp(w * f, h - 70, true) + '</g>' : lamp(w * f, h - 70, i < 2); });
  g += P(w * 0.5, h - 70, 2, { pose: "reach", top: "#3b4a52", hat: "cap", hatCol: INK, flip: true }) + '<path d="M' + (w * 0.5 - 60) + ' ' + (h - 400) + 'L' + (w * 0.44 + 10) + ' ' + (h - 300) + '" stroke="' + WOOD + '" stroke-width="10" stroke-linecap="round"/>';
  return g;
}
/* a person walking, a backpack of skills that go with them */
function backpack(){
  var g = A.scene(760, 480, { ground: 420, sun: [660, 80] });
  ["Office", "Farm", "Garage", "Hospital"].forEach(function(n, i){ var x = 90 + i * 170; g += '<rect x="' + (x - 50) + '" y="250" width="100" height="170" rx="6" fill="' + ["#c8664a", "#7a7f1e", "#3f6f8f", "#e2557a"][i] + '" stroke="' + INK + '" stroke-width="4"/><rect x="' + (x - 22) + '" y="330" width="44" height="90" fill="#fffdf8" stroke="' + INK + '" stroke-width="3"/>' + T(x, 240, n, 24, { a: "middle", f: 1 }); });
  g += '<g class="drive">' + P(380, 470, 1.6, { pose: "walk", top: ORANGE, mood: "happy" }) + '<rect x="330" y="250" width="44" height="70" rx="12" fill="' + TEAL + '" stroke="' + INK + '" stroke-width="4"/></g>';
  [["On time", 1], ["Kind", 2], ["Fixer", 3], ["Calm", 4]].forEach(function(c, i){ g += '<g data-s="' + c[1] + '">' + A.card(140 + i * 160, 90 + (i % 2) * 50, 140, 50, c[0], 26, YELLOW, i % 2 ? 3 : -3) + '</g>'; });
  return S("0 0 760 480", g);
}

window.B5LESSON = {
  id: "pfa-careers-2",
  title: "Jobs that vanished, jobs that appeared",
  mins: 30,
  cc: [
    { week: "Christmas Around the World", line: "Some jobs only appear at Christmas: tree farmers, market stall holders, the grotto Santa and thousands of extra delivery drivers." },
    { week: "STEAM for Good", line: "Lots of brand new jobs use science and tech to help: wind turbine engineers, and drone pilots who check crops and search for missing walkers." }
  ],
  startMins: 4,
  finishMins: 5,
  cover: { line: "Lamplighters, knocker uppers, drone pilots. Jobs come and go. What does that mean for you?", art: S("0 0 700 420", A.scene(700, 420, { ground: 380, time: "dusk", sun: [600, 90] }) + lamp(160, 380, true) + lamp(300, 380, false) + drone(520, 170) + A.bird(620, 260, 0.8)) },

  warm: {
    wordle: { word: "ROBOT", hint: "A machine that can do jobs people used to do.", say: "Five letters." },
    wyr: {
      a: "Be a knocker upper in 1900", b: "Be a drone pilot in 2050",
      artA: S("0 0 300 200", A.scene(300, 200, { ground: 180, time: "night", sun: [240, 40] }) + '<rect x="60" y="80" width="100" height="100" fill="#c8664a" stroke="' + INK + '" stroke-width="3"/><rect x="85" y="100" width="30" height="30" fill="' + YELLOW + '"/><path d="M200 180L120 105" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>'),
      artB: S("0 0 300 200", A.scene(300, 200, { ground: 180 }) + drone(150, 90)),
      twist: "Knocker uppers walked the streets before dawn tapping on bedroom windows with long poles, so people woke up for work. Cheap alarm clocks put them out of a job.",
      say: "Explain the knocker upper after the vote, if nobody knows."
    }
  },

  opener: [
    { take: "Robots and AI will take all the jobs.", flip: "Every big new technology has killed some jobs and created others. Lamplighters vanished, but electricians appeared. Jobs that need caring, fixing and calming people are hardest to replace." }
  ],

  recap: {
    items: [
      { q: "What's the difference between a job and a career?", a: "A job is now. A career is the road your jobs make over time." },
      { q: "What's an apprenticeship?", a: "Paid work with training built in." }
    ],
    say: "From the last careers Friday."
  },

  objective: {
    formal: "describe how jobs change over time and which skills stay useful.",
    mission: "Find out which jobs disappeared, which ones are new, and which skills never go out of date.",
    success: ["Name a job that disappeared", "Name a job that's new", "Say which skills stay useful"],
    say: "Read the mission."
  },

  sections: [
    {
      kind: "hook", title: "Jobs that disappeared.", mins: 6,
      slides: [
        { title: "London, 1900. Dusk.", bleed: true, cardRight: true, text: "Every evening, thousands of men walk the streets with long poles. By morning, they walk round again.",
          art: S("0 0 1600 900", street(1600, 900, true)),
          do: { how: "shout", ask: "What do you think his job is?", a: "Lamplighter: lighting the gas street lamps, one by one." },
          say: "Click to light the lamps. Let them guess before the reveal." },
        {
          type: "predict", title: "The lamplighter",
          q: "Why did the lamplighter job disappear?",
          opts: ["Electric street lights switch on by themselves", "Gas got too expensive", "Lamplighters went on strike"],
          a: 0,
          why: "Electric lights didn't need anyone to light them. A few lamplighters still work in London today, looking after the old gas lamps."
        },
        {
          type: "predict", title: "Plot twist",
          q: "In the 1940s, a 'computer' was...",
          opts: ["A person whose job was doing sums all day", "A machine the size of a room", "A kind of calculator watch"],
          a: 0,
          why: "Computer was a job title. Rooms full of people did calculations by hand, including for the first space flights. The machines took the name, and the job.",
          say: "Most will pick the machine. That's the point."
        }
      ],
      check: { q: "What usually makes a job disappear?", opts: ["New technology does it instead", "People get bored of it", "The government bans it"], a: 0, why: "Usually technology: lights, alarm clocks, machines." }
    },
    {
      kind: "explore", title: "Gone, changed, and new.", mins: 11,
      slides: [
        {
          type: "sort", title: "Gone, changed, or new?", q: "Where does each job belong?",
          bins: ["Mostly vanished", "Changed a lot", "Brand new"],
          cards: [
            { t: "Lamplighter", b: 0 }, { t: "Knocker upper", b: 0 }, { t: "Switchboard operator", b: 0 },
            { t: "Farmer", b: 1 }, { t: "Postal worker", b: 1 }, { t: "Bank cashier", b: 1 },
            { t: "App developer", b: 2 }, { t: "Drone pilot", b: 2 }, { t: "Wind turbine technician", b: 2 }
          ],
          why: "Most jobs don't vanish: they change. Farmers now use GPS tractors and drones.",
          say: "Bank cashier is the arguable one: there are far fewer than there used to be."
        },
        {
          type: "predict", title: "Already here",
          q: "Which of these jobs is a robot already doing somewhere?",
          opts: ["Flipping burgers", "Delivering shopping along the pavement", "Milking cows", "All three"],
          a: 3,
          why: "All three. Burger robots exist in America, little delivery robots trundle round Milton Keynes, and lots of UK dairy farms use milking robots.",
          say: "Let each corner argue its one."
        },
        {
          title: "What makes a job last?",
          text: "Machines are good at repeating things. People are still better at:",
          pts: ["Caring for people and animals", "Fixing things that are all different", "Making new ideas", "Talking, calming, explaining"],
          build: true, ptsFrom: 1, bleed: true,
          art: S("0 0 1600 900", A.scene(1600, 900, { ground: 820 }) + drone(1250, 260) + P(1000, 820, 2.2, { pose: "think", top: TEAL }) + P(1350, 820, 2.2, { pose: "wave", top: PINK, skin: A.skins[2], flip: true, mood: "happy" }) + '<g class="float">' + A.bonnie(1180, 790, 0.9) + '</g>'),
          do: { how: "point", ask: "Point to the skill on this list you are best at.", a: "Every one of them is a skill machines still struggle with." },
          say: "Ask: which of these are you already good at?"
        },
        { type: "hot", take: "Being a YouTuber is a real job.", flip: "For some it is: they earn a living, pay tax and work long hours. For most it is a hobby. Like music or football, a few make it big and many do it for fun." }
      ],
      check: { q: "Which skill is a machine worst at?", opts: ["Calming someone who is upset", "Spotting a pattern in a million numbers", "Driving a forklift in a warehouse", "Translating a sentence"], a: 0, why: "Calming people needs reading feelings and building trust. Machines can already do the others, at least partly." }
    },
    {
      kind: "explain", title: "Jobs of the future.", mins: 6,
      slides: [
        { title: "Skills travel with you", text: "Job titles change. What you're good at comes with you.", art: backpack(), wideArt: true,
          do: { how: "pair", ask: "Name one skill you have that would work in any job.", a: "Being on time, being kind, fixing things, staying calm. They all travel." },
          say: "Click through the four cards." },
        {
          type: "vote", title: "Still here in 3026?", q: "Which job is most likely to still exist in 1,000 years?",
          opts: ["Nurse", "Chef", "Farmer", "YouTuber"],
          why: "Nobody knows. Jobs looking after people, food and animals have lasted thousands of years so far.",
          say: "Ask for a reason each."
        }
      ],
      check: { q: "When new technology arrives, usually...", opts: ["Some jobs go, some change, and new jobs appear", "Every job disappears", "Nothing changes for years"], a: 0, why: "Some go, new ones arrive, and lots of jobs just change." }
    }
  ],

  /* 2 Dec 2026: the HQ activity "Career explorer", done together (its make: a career fact file) */
  make: {
    title: "Career fact file",
    intro: "Pick a job that exists now, or one you think will exist by 3026. Give it one real fact: what people do, or how they get in.",
    fields: [
      { id: "job", label: "The career", ph: "Drone pilot", opts: ["Drone pilot", "Game designer", "Electrician", "Vet nurse", "Chef", "Wind turbine engineer", "Content creator", "Mechanic"] },
      { id: "f1", label: "One fact", ph: "You can get in through an apprenticeship", opts: ["You can start with an apprenticeship", "It needs a licence or qualification", "It did not exist 30 years ago", "It is outdoors a lot", "Robots cannot do it yet", "It needs good people skills"] },
      { id: "f2", label: "Still here in 3026?", ph: "Yes, but changed", opts: ["Yes", "Yes, but changed a lot", "Probably not", "No idea, and that's fine"] }
    ],
    say: "Go round, passing is fine. If two pick the same job, great: compare facts. Ask the 3026 question last: it links to the driving question."
  },
  realworld: {
    title: "Your skills travel with you",
    text: "Being reliable, kind, good with your hands, good at sorting problems: those move with you from job to job, whatever the job is called in 20 years.",
    art: S("0 0 560 400", A.scene(560, 400, { ground: 360, time: "dusk", sun: [460, 80] }) + lamp(140, 360, true) + drone(400, 160)),
    do: { how: "hands", ask: "Hands up if you'd like a job that doesn't exist yet.", a: "Some of you will have one. Nobody had heard of an app developer in 2005." },
    say: "Ask: which skill would you take with you?"
  },

  exit: [
    { q: "A knocker upper used to...", opts: ["Wake people up by tapping on windows", "Knock down old houses", "Collect rent"], a: 0, why: "Before alarm clocks were cheap, they tapped on windows with a long stick." },
    { q: "Which is the newest job?", opts: ["Drone pilot", "Train driver", "Electrician"], a: 0, why: "Drone pilots are a job of the last 15 years or so." },
    { q: "In the 1940s, a computer was...", opts: ["A person doing sums", "A laptop", "A games console"], a: 0, why: "A job title. The machines took the name." }
  ],

  driving: {
    angle: "If you could time travel to 1900 and tell a knocker upper that alarm clocks are coming, should you?",
    opts: ["Yes, warn them", "No, let it happen", "Pass"],
    say: "Ask: what could they do with the warning?"
  },

  surprise: { at: "sections.1.slides.2", kind: "bird", x: 1450, y: 150, say: "Birds have been doing the same job for millions of years: early worm collection. Very secure." }
};
})();

/* ---------- 1 Dec 2026: word bank, Deeper cards and a spicy exit vote (read by lessons/engine.js) ---------- */
(function(L){
if(!L || !window.LART) return;
var A = window.LART, S = A.svg, I = A.icon, INK = "#0a2f38";
function pic(inner){ return S("-110 -110 220 130", inner); }
function word(t, fill){ return S("-60 -100 120 110", '<circle cx="0" cy="-45" r="48" fill="' + (fill || "#ffc247") + '"/>' + A.T(0, -32, t, 40, { a: "middle", f: 1 })); }
L.words = [
  { w: "Career", d: "the road your jobs make over time", icon: "briefcase" },
  { w: "Technology", d: "new tools and machines that change how work is done", icon: "bolt" },
  { w: "Skill", d: "something you are good at, or getting good at", icon: "star" }
];
L.sections[0].deeper = { q: "Which job do you think new technology will change most in the next 20 years? Who might be needed instead?", a: "Any reasoned answer. Drivers and checkout staff are often named, and new jobs grow around building, fixing and checking the machines." };
L.sections[1].deeper = { q: "A robot can flip burgers. Why might a restaurant still choose a person?", a: "Robots cost a lot to buy and fix, only do one job, and lots of customers want a friendly face and someone who can sort out a problem." };
L.sections[2].deeper = { q: "Which of your skills would be hardest for a machine to copy, and why?", a: "Anything very human: reading someone's mood, calming a situation, making people laugh, fixing something you have never seen before." };
L.exit.push({ spicy: true, q: "When a big new technology arrives, what usually happens to jobs overall?", opts: ["Some go, many change, and new ones appear", "Most disappear for good", "Nothing much changes"], a: 0, why: "Steam, electricity and computers all did this. The new jobs are often ones nobody could have imagined before." });
})(window.B5LESSON);
