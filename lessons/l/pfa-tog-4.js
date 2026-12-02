/* ==========================================================
   Base 5 Lessons - Preparation for Adulthood
   Careers for the future, Together: Career explorer.
   The HQ activity, done as a group on the board (2 Dec 2026):
   what a job profile is, reading one, picking facts worth keeping,
   then a career fact file made together. In the bank (the upgraded
   careers lesson 2 covers it on the timetable). 30 minutes.
   Milestone step 2. ASCII only.
   ========================================================== */
(function(){
var A = window.LART, S = A.svg, T = A.T, P = A.person, I = A.icon, INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", GREEN = "#1e9e5a", NAVY = "#3f6f8f", CREAM = "#fffdf8";

/* a job profile page for a zookeeper */
function profile(build){
  var b = function(n){ return build ? ' data-s="' + n + '"' : ""; };
  var g = '<rect width="1300" height="640" fill="#e1edf5"/><rect x="40" y="30" width="1220" height="580" rx="24" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="5"/>';
  g += '<rect x="40" y="30" width="1220" height="100" rx="24" fill="' + NAVY + '"/>' + T(80, 98, "Job profile: Zookeeper", 46, { f: 1, c: CREAM });
  var rows = [["What you do", "Feed animals, clean enclosures, check they are healthy, talk to visitors"], ["Where", "Zoos, safari parks, wildlife centres. Outdoors, in all weather"], ["Hours", "40 hours a week, including weekends and holidays"], ["Pay", "Starts at about 21,600 pounds a year"], ["How to get in", "An apprenticeship, or a college course in animal care"]];
  rows.forEach(function(r, i){
    var y = 190 + i * 88;
    g += '<g' + b(i + 1) + '><rect x="80" y="' + (y - 40) + '" width="260" height="62" rx="12" fill="' + [TEAL, ORANGE, PINK, GREEN, NAVY][i] + '"/>' + T(210, y + 2, r[0], 28, { a: "middle", f: 1, c: CREAM }) +
      '<foreignObject x="370" y="' + (y - 42) + '" width="860" height="70"><div xmlns="http://www.w3.org/1999/xhtml" style="font:700 33px Atkinson Hyperlegible,Verdana,sans-serif;color:#0a2f38;line-height:1.1">' + r[1] + '</div></foreignObject></g>';
  });
  return S("0 0 1300 640", g);
}
function opt(inner, vb){ return S(vb || "-110 -130 220 150", inner); }

window.B5LESSON = {
  id: "pfa-tog-4",
  title: "Career explorer",
  mins: 30,
  cover: { line: "The HQ activity, done together. Read a job profile like a detective, keep the facts that matter, and make a fact file.", art: S("0 0 1300 640", profile(false)) },

  words: [
    { w: "Job profile", d: "a page about one job: what, where, hours, pay, how in" },
    { w: "Specific", d: "exact: a number, a name, a place" },
    { w: "Apprenticeship", d: "training at work while you get paid" }
  ],

  warm: {
    wordle: { word: "CAREER", hint: "Not just a job: the path of jobs you take through life.", say: "Six letters." },
    wyr: {
      a: "Work with animals, outdoors, in all weather", b: "Work with computers, indoors, all year",
      artA: opt(I("tree", -40, -10, 1) + A.bonnie(40, -20, 0.5, "happy")),
      artB: opt(I("phone", 0, 0, 1.2)),
      twist: "Some jobs are both: wildlife camera operators set up cameras in forests and then watch the footage on a laptop.",
      say: "Hands up for a side."
    }
  },

  opener: [
    { take: "The most useful fact about a job is whether it is cool.", flip: "Cool changes. Hours, pay and how to get in do not. 'Starts at 21,600 pounds and you can start with an apprenticeship' helps you plan; 'it is cool' does not." }
  ],

  objective: {
    formal: "read a job profile and pick out specific facts about a career.",
    mission: "Read a real style job profile together, find the facts that matter, and make a career fact file.",
    success: ["Know what each section of a profile tells you", "Read facts from a profile", "Pick specific facts over opinions"],
    say: "This is the HQ activity, done together."
  },

  sections: [
    {
      kind: "hook", title: "A page about one job.", mins: 8,
      slides: [
        { title: "Read a job profile", art: profile(true), stack: true, artWidth: 1250,
          do: { how: "shout", ask: "Before each click: what will this section tell us?", a: "What you do, where, hours, pay, how to get in." } },
        {
          type: "sort", title: "Which section answers it?", q: "Sort the questions.",
          bins: ["Hours", "Pay", "How to get in"],
          cards: [{ t: "Would I work weekends?", b: 0 }, { t: "Is it a 9 to 5?", b: 0 }, { t: "How much does it start at?", b: 1 }, { t: "Could I afford a flat?", b: 1 }, { t: "Do I need college?", b: 2 }, { t: "Is there an apprenticeship?", b: 2 }],
          why: "Each question has its own section. That is what makes profiles quick to read.",
          say: "The flat one is the argument: pay, but also where."
        }
      ]
    },
    {
      kind: "explore", title: "Facts worth keeping.", mins: 9,
      slides: [
        {
          type: "predict", title: "Hours in a day",
          q: "40 hours a week, over 5 days. How many hours a day?",
          opts: ["8", "5", "10", "40"],
          a: 0,
          why: "40 divided by 5 is 8. About 8 till 4, or 7 till 3 for zookeepers, who start early.",
          say: "Divide."
        },
        {
          type: "sort", title: "Fact or not?", q: "Which ones are facts you could keep?",
          bins: ["A fact to keep", "Not a fact"],
          cards: [{ t: "Zookeepers work outdoors in all weather", b: 0 }, { t: "It starts at about 21,600 pounds", b: 0 }, { t: "You can get in through an apprenticeship", b: 0 }, { t: "Zookeepers are the coolest people", b: 1 }, { t: "It is really, really good", b: 1 }],
          why: "Facts are specific and you can check them. 'Coolest people' is an opinion. A nice one, but an opinion.",
          say: "Link to fact and opinion in English."
        },
        { type: "hot", take: "If a job sounds boring once, you should cross it off forever.", flip: "Lots of people find the interesting bit of a job only once they look closer: a 'boring' accounting job might be at a football club. Check one more fact before you cross it off." }
      ]
    },
    {
      kind: "explain", title: "Your career hunt.", mins: 6,
      slides: [
        { title: "Where to look", pts: ["The National Careers Service website", "Ask someone who does the job", "Careers adviser at school or college", "Forums and comments: check them somewhere else"], build: true, ptsFrom: 1,
          art: S("0 0 700 500", '<rect width="700" height="500" rx="30" fill="#e1edf5"/>' + I("globe", 220, 260, 2.2) + P(480, 440, 1.6, { pose: "point", top: NAVY, mood: "happy" })),
          do: { how: "think", ask: "Which one would you trust most, and why?", a: "Official sites and people who do the job. A forum can be a start, but check it somewhere else." } }
      ]
    }
  ],

  make: {
    title: "Career fact file",
    intro: "Everyone picks a career and two specific facts worth keeping.",
    fields: [
      { id: "job", label: "The career", ph: "Zookeeper", opts: ["Zookeeper", "Chef", "Electrician", "Game designer", "Vet nurse", "Mechanic", "Paramedic"] },
      { id: "f1", label: "Fact 1", ph: "Works outdoors in all weather", opts: ["Works outdoors", "Works weekends", "Starts with an apprenticeship", "Needs a college course", "Starts early in the morning"] },
      { id: "f2", label: "Fact 2", ph: "Starts at about 21,600 pounds", opts: ["Pay starts around 20,000 pounds", "About 40 hours a week", "You can work your way up", "There are jobs all over the UK", "It will still exist in 3026"] }
    ],
    say: "Go round, passing is fine. If anyone does not know the facts, 'I would find out' counts: type it in."
  },

  realworld: {
    title: "Everyone uses these",
    text: "Careers advisers, people changing jobs and parents helping their kids all read job profiles. The National Careers Service has hundreds of them, free.",
    art: S("0 0 560 420", '<rect width="560" height="420" fill="#e1edf5"/>' + I("briefcase", 280, 280, 2.4)),
    do: { how: "think", ask: "Which job would you look up first tonight?", a: "Anything counts." }
  },

  exit: [
    { q: "Which section tells you how to get the job?", opts: ["How to get in", "Hours", "Pay"], a: 0, why: "How to get in." },
    { q: "Which is a fact?", opts: ["It starts at about 21,600 pounds", "It is the best job ever", "It is boring"], a: 0, why: "Specific and checkable." }
  ],

  driving: {
    angle: "A job profile from 1926 would list lamplighter and knocker upper. If we could time travel, should we bring back a job that vanished?",
    opts: ["Yes, bring one back", "No, they went for a reason", "It depends"],
    say: "Which vanished job would you bring back?"
  },

  surprise: { at: "sections.0.slides.1", kind: "bird", x: 1460, y: 170, say: "Zookeepers look after birds too. This one would like a pay rise." }
};
})();
