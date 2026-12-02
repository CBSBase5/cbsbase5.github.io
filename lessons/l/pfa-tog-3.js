/* ==========================================================
   Base 5 Lessons - Preparation for Adulthood
   Careers for the future, Together: Careers fair scout.
   The HQ activity, done as a group on the board (2 Dec 2026):
   what a careers fair is, open questions (asked for real, with
   Jay playing a stall), a scout plan with breaks built in, then
   a scout report made together.
   30 minutes (Friday PFA, Fri 18 Dec). Milestone step 1. ASCII only.
   ========================================================== */
(function(){
var A = window.LART, S = A.svg, T = A.T, P = A.person, I = A.icon, INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", GREEN = "#1e9e5a", NAVY = "#3f6f8f", CREAM = "#fffdf8";

/* a hall of stalls with banners */
function hall(w, h){
  var g = '<rect width="' + w + '" height="' + h + '" fill="#e9e3f2"/><rect y="' + (h * 0.72) + '" width="' + w + '" height="' + (h * 0.28) + '" fill="#cfc2a8"/>';
  for(var k = 0; k < 14; k++) g += '<path d="M' + (k * w / 13) + ' ' + (h * 0.72) + 'L' + (k * w / 13 - 80) + ' ' + h + '" stroke="#b9ab90" stroke-width="3"/>';
  var stalls = [["CHEF", ORANGE, "fire"], ["VET", GREEN, "star"], ["COLLEGE", NAVY, "book"], ["GAMES", PINK, "phone"]];
  stalls.forEach(function(s, i){
    var x = w * (0.13 + i * 0.25), y = h * 0.72;
    g += '<rect x="' + (x - 140) + '" y="' + (y - 420) + '" width="280" height="80" rx="12" fill="' + s[1] + '" stroke="' + INK + '" stroke-width="4"/>' + T(x, y - 368, s[0], 38, { a: "middle", f: 1, c: CREAM }) +
      '<path d="M' + (x - 120) + ' ' + (y - 340) + 'V' + (y - 120) + 'M' + (x + 120) + ' ' + (y - 340) + 'V' + (y - 120) + '" stroke="' + INK + '" stroke-width="6"/>' +
      '<rect x="' + (x - 150) + '" y="' + (y - 130) + '" width="300" height="110" rx="10" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="4"/>' + '<g transform="translate(' + x + ' ' + (y - 40) + ')">' + I(s[2], 0, 0, 0.8) + '</g>';
    g += P(x + (i % 2 ? -50 : 50), y - 128, 1.0, { pose: i % 2 ? "wave" : "point", top: s[1], skin: A.skins[i], mood: "happy" });
  });
  g += P(w * 0.38, h * 0.95, 1.7, { pose: "walk", top: TEAL, hat: "cap", hatCol: ORANGE }) + A.bonnie(w * 0.46, h * 0.93, 0.6, "happy");
  return g;
}
function opt(inner, vb){ return S(vb || "-110 -130 220 150", inner); }

window.B5LESSON = {
  id: "pfa-tog-3",
  title: "Careers fair scout",
  mins: 30,
  cover: { line: "The HQ activity, done together. A hall full of jobs, and a scout's guide to getting the good stuff out of it.", art: S("0 0 1400 800", hall(1400, 800)) },

  words: [
    { w: "Stall", d: "a table at a fair, run by people who do a job" },
    { w: "Open question", d: "starts with what, how or why; gets a real answer" },
    { w: "Apprenticeship", d: "training at work while you get paid" }
  ],

  warm: {
    wordle: { word: "SCOUT", hint: "Someone sent ahead to look around and report back.", say: "Five letters." },
    wyr: {
      a: "A job that is the same every single day", b: "A job that is different every day, but you never know what is coming",
      artA: opt('<rect x="-80" y="-110" width="160" height="110" rx="12" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="4"/><path d="M-60 -80h120M-60 -55h120M-60 -30h120" stroke="' + TEAL + '" stroke-width="8" stroke-linecap="round"/>'),
      artB: opt('<rect x="-80" y="-110" width="160" height="110" rx="12" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="4"/>' + T(0, -36, "?!", 60, { a: "middle", f: 1, c: PINK })),
      twist: "Paramedics, journalists and vets get the surprise days. Lots of people find they like a mix: a routine with a surprise now and then.",
      say: "Ask what job would be the most surprising."
    }
  },

  opener: [
    { take: "You should know what job you want before you go to a careers fair.", flip: "Nobody expects you to. A fair is for finding jobs you did not know existed. Most people leave with a job on their list they had never heard of that morning." }
  ],

  objective: {
    formal: "plan how to find out about jobs at a careers fair, using open questions.",
    mission: "Get ready to scout a careers fair: what to ask, how to pace it, and what to bring home.",
    success: ["Ask an open question", "Plan breaks into the day", "Bring home three jobs and why"],
    say: "This is the HQ activity, done together. Nobody has to have opened it."
  },

  sections: [
    {
      kind: "hook", title: "A room full of jobs.", mins: 6,
      slides: [
        { title: "The careers fair", bleed: true, kicker: "Scout mission", text: "Stalls, leaflets and people who do the job. Look, listen, ask if you like. Nobody signs you up to anything.",
          art: S("0 0 1600 900", hall(1600, 900)),
          do: { how: "point", ask: "Point to the stall you would visit first. And one you would never visit?", a: "The never one is worth a look: wild cards are where surprises come from." } },
        {
          type: "sort", title: "Would you find it there?", q: "At a careers fair?",
          bins: ["You might find this", "Probably not"],
          cards: [{ t: "Leaflets about jobs", b: 0 }, { t: "People who do the job", b: 0 }, { t: "Free pens", b: 0 }, { t: "A maths test", b: 1 }, { t: "A job you have to start Monday", b: 1 }],
          why: "Free pens are, sadly, the most reliable thing at any fair. Nothing there is compulsory.",
          say: "Quick one."
        }
      ]
    },
    {
      kind: "explore", title: "Questions open up a job.", mins: 12,
      slides: [
        {
          type: "sort", title: "Open or closed?", q: "Which ones get a real answer?",
          bins: ["Open: gets a real answer", "Closed: yes or no"],
          cards: [
            { t: "What do you do all day?", b: 0 }, { t: "How did you get into it?", b: 0 }, { t: "Why did you pick this job?", b: 0 },
            { t: "Do you like it?", b: 1 }, { t: "Is it hard?", b: 1 }, { t: "Is it good?", b: 1 }
          ],
          why: "What, how and why get them talking. Closed questions are still handy for quick facts, like whether there is an apprenticeship.",
          say: "Open ones start with what, how or why."
        },
        { title: "Try it: Jay's stall", art: S("0 0 900 600", '<rect width="900" height="600" fill="#e9e3f2"/><rect x="120" y="60" width="660" height="110" rx="16" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="5"/>' + T(450, 136, "MYSTERY JOB", 56, { a: "middle", f: 1, c: CREAM }) + '<rect x="100" y="380" width="700" height="160" rx="14" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="5"/>' + A.jay(450, 380, 1.4, "happy") + A.bonnie(720, 370, 0.7, "happy")),
          text: "Jay has a secret job. Open questions only.",
          do: { how: "hands", ask: "Hands up to ask Jay an open question about his secret job. Can the room work it out?", a: "Jay picks any job: zookeeper, chef, astronaut. What, how and why questions find it fastest." },
          say: "Pick a job in your head. Only answer open questions properly; closed ones get a yes or no." },
        {
          type: "predict", title: "The follow up",
          q: "The chef says: \"I start at 6am.\" Best next question?",
          opts: ["What happens between 6am and lunch?", "OK, thanks.", "Is that bad?", "Do you like eggs?"],
          a: 0,
          why: "It picks up what they just said and opens it up. That is a follow up question: the scout's best move.",
          say: "'Do you like eggs?' is fair, but it is closed."
        }
      ],
      check: { q: "Which question will tell you most?", opts: ["What do you do in a normal day?", "Is it good?", "Can I have a pen?"], a: 0, why: "A normal day gets them describing the real job." }
    },
    {
      kind: "explain", title: "The scout plan.", mins: 5,
      slides: [
        { title: "Before, during, after", pts: ["Before: star a few stalls on the list", "During: start with one you like; breaks are part of the plan", "After: write down three jobs, while you remember"], build: true, ptsFrom: 1,
          art: S("0 0 700 520", '<rect width="700" height="520" rx="30" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="4"/>' + T(350, 90, "SCOUT SHEET", 44, { a: "middle", f: 1, c: NAVY }) + [0, 1, 2].map(function(k){ return '<circle cx="110" cy="' + (180 + k * 100) + '" r="26" fill="' + YELLOW + '" stroke="' + INK + '" stroke-width="3"/>' + T(110, 192 + k * 100, String(k + 1), 30, { a: "middle", f: 1 }) + '<path d="M160 ' + (180 + k * 100) + 'H600" stroke="' + INK + '" stroke-width="4" stroke-dasharray="10 10"/>'; }).join("")),
          do: { how: "think", ask: "The hall gets loud and busy. What is your move?", a: "A break in a quieter spot, then carry on if you want to. Breaks are part of the plan." } }
      ]
    }
  ],

  make: {
    title: "Scout report",
    intro: "Everyone picks a job that caught their eye, a question they would ask, and the way in they would want to know about.",
    fields: [
      { id: "job", label: "A job that caught my eye", ph: "Vet nurse", opts: ["Chef", "Vet nurse", "Game designer", "Electrician", "Zookeeper", "Mechanic", "YouTuber"] },
      { id: "q", label: "The question I would ask", ph: "What is a normal day?", opts: ["What is a normal day?", "How did you get in?", "What do you need to learn?", "What is the best bit?", "What is the worst bit?"] },
      { id: "way", label: "The way in I want to know about", ph: "An apprenticeship", opts: ["An apprenticeship", "A college course", "Starting at the bottom", "University", "Not sure yet"] }
    ],
    say: "Go round, passing is fine. 'Not sure yet' is a real answer."
  },

  realworld: {
    title: "Careers advisers scout for a living",
    text: "Careers advisers spend their days helping people find jobs they did not know existed. The questions you practised today are the ones they use.",
    art: S("0 0 560 420", '<rect width="560" height="420" fill="#e9e3f2"/>' + P(200, 380, 1.4, { pose: "point", top: NAVY, mood: "happy" }) + P(380, 380, 1.3, { pose: "think", top: ORANGE, skin: A.skins[2] })),
    do: { how: "think", ask: "Who would you ask about jobs, outside school?", a: "Family, friends' parents, people at a shop you like..." }
  },

  exit: [
    { q: "Which is an open question?", opts: ["How did you get into it?", "Do you like it?", "Is it hard?"], a: 0, why: "How." },
    { q: "At a careers fair, a break in a quiet spot is...", opts: ["Part of the plan", "Not allowed", "Giving up"], a: 0, why: "Part of the plan." }
  ],

  driving: {
    angle: "Jump back 100 years and lots of today's jobs did not exist. If we could time travel forward 100 years, should we, just to see what jobs there will be?",
    opts: ["Yes, show me", "No, I'll find out", "It depends"],
    say: "What job might exist in 2126?"
  },

  surprise: { at: "sections.1.slides.1", kind: "bird", x: 1460, y: 170, say: "Bird job: professional worm finder. Hours: early. Pay: worms." }
};
})();
