/* ==========================================================
   Base 5 Lessons - Preparation for Adulthood
   Transport and travel, Together: Getting around.
   The HQ activity, done as a group on the board (2 Dec 2026):
   the right transport for the trip, tickets and what they cost,
   catching a bus and plan B, then a journey ticket made together.
   30 minutes (Friday PFA). Milestone step 1. ASCII only.
   ========================================================== */
(function(){
var A = window.LART, S = A.svg, T = A.T, P = A.person, I = A.icon, INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", GREEN = "#1e9e5a", NAVY = "#3f6f8f", CREAM = "#fffdf8";

/* a street at dusk: a bus stop, a bus pulling in, someone with a hand out */
function busStop(w, h, handOut){
  var gy = h - 150, g = A.scene(w, h, { ground: gy, time: "dusk", sun: [w * 0.86, h * 0.2], hills: false });
  g += '<rect x="0" y="' + gy + '" width="' + w + '" height="150" fill="#5e6b70"/><path d="M0 ' + (gy + 75) + 'H' + w + '" stroke="' + CREAM + '" stroke-width="6" stroke-dasharray="50 34"/>';
  g += '<rect x="' + (w * 0.18) + '" y="' + (gy - 260) + '" width="12" height="260" fill="' + INK + '"/><circle cx="' + (w * 0.18 + 6) + '" cy="' + (gy - 280) + '" r="40" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="5"/>' + T(w * 0.18 + 6, gy - 268, "BUS", 28, { a: "middle", f: 1, c: PINK });
  g += P(w * 0.3, gy + 10, 2.2, { pose: handOut ? "point" : "stand", top: TEAL, hat: "cap", hatCol: ORANGE, mood: "happy" });
  g += '<g class="drive"><g transform="translate(' + (w * 0.68) + ' ' + (gy + 60) + ') scale(4.4)">' + I("bus", 0, 0, 1) + '</g></g>';
  return g;
}
function ticket(kind, price, col){
  return '<g><path d="M-150 -80h300v30a20 20 0 0 0 0 40v30h-300v-30a20 20 0 0 0 0 -40z" fill="' + col + '" stroke="' + INK + '" stroke-width="5"/><path d="M-90 -72v84" stroke="' + INK + '" stroke-width="3" stroke-dasharray="8 6"/>' +
    T(30, -40, kind, 30, { a: "middle", f: 1 }) + T(30, 6, price, 40, { a: "middle", f: 1, c: INK }) + '</g>';
}
function opt(inner, vb){ return S(vb || "-110 -110 220 130", inner); }

window.B5LESSON = {
  id: "pfa-tog-1",
  title: "Getting around",
  mins: 30,
  cover: { line: "The HQ activity, done together. Bus, train, coach or taxi: which one, what it costs, and what to do when it does not turn up.", art: S("0 0 1200 680", busStop(1200, 680, true)) },

  words: [
    { w: "Single", d: "a ticket one way", icon: "ticket" },
    { w: "Return", d: "a ticket there and back" },
    { w: "Timetable", d: "the set times something leaves" },
    { w: "Plan B", d: "what you do if plan A goes wrong" }
  ],

  warm: {
    wordle: { word: "TICKET", hint: "You need one before the bus goes anywhere.", say: "Six letters." },
    wyr: {
      a: "Every bus is free, but always 20 minutes late", b: "Every bus costs a fiver, but is always on time",
      artA: opt(I("bus", 0, 0, 1.2) + T(0, -80, "FREE", 30, { a: "middle", f: 1, c: GREEN })),
      artB: opt(I("bus", 0, 0, 1.2) + T(0, -80, "5 POUNDS", 26, { a: "middle", f: 1, c: PINK })),
      twist: "Some towns really have made buses free to cut traffic. People used them a lot more, even when they were a bit slower.",
      say: "Ask: which one would you pick for getting to college every day?"
    }
  },

  opener: [
    { take: "A taxi is always the best way to get somewhere.", flip: "It is door to door, but it is the most expensive by far: often ten times the bus fare. A taxi is a great plan B, not a plan A." }
  ],

  objective: {
    formal: "choose the right transport and ticket for a journey, and know what to do if it goes wrong.",
    mission: "Get the whole group across town, to another city and home again, without wasting money or getting stuck.",
    success: ["Pick transport for the trip", "Pick the ticket that costs least", "Have a plan B"],
    say: "This is the HQ activity, done together. Nobody has to have opened it."
  },

  sections: [
    {
      kind: "hook", title: "Which one for the job?", mins: 9,
      slides: [
        {
          type: "sort", title: "Bus, train or ferry?", q: "Which one for each trip?",
          bins: ["Bus", "Train", "Ferry"],
          cards: [
            { t: "Across town to the cinema", b: 0 }, { t: "To the shops in town", b: 0 },
            { t: "To London, 150 miles away", b: 1 }, { t: "Between two big cities", b: 1 },
            { t: "Out to the Isle of Wight", b: 2 }, { t: "Over to France with a car", b: 2 }
          ],
          why: "Bus for town, train for city to city, ferry when the sea is in the way. (France could be the tunnel train too. Outrageous, but true.)",
          say: "The France card is the argument."
        },
        {
          type: "predict", title: "The cheap way",
          q: "You need to get to another city as cheaply as possible. Time does not matter. Usually best?",
          opts: ["The coach", "The train", "A taxi"],
          a: 0,
          why: "Coaches are usually the cheapest between cities, but slower. The train is usually quicker. A taxi that far would cost a fortune.",
          say: "Most say train. That is the quick one, not the cheap one."
        },
        { title: "The last bus", art: S("0 0 1200 680", busStop(1200, 680, false) + A.card(980, 120, 380, 70, "Last bus 10:30pm", 34, YELLOW, 3)), artWidth: 1000,
          text: "The concert ends at 11pm. The last bus home is at 10:30pm.",
          do: { how: "shout", ask: "What is the plan? Shout ideas.", a: "Sort it before you go: book a taxi, arrange a lift, or leave a bit early for the bus. Waiting at a stop for a bus that is not coming is the one to avoid." } }
      ],
      check: { q: "A taxi is...", opts: ["Door to door, but the most expensive", "Always the cheapest", "Only for airports"], a: 0, why: "Door to door, costs the most." }
    },
    {
      kind: "explore", title: "What does it cost?", mins: 9,
      slides: [
        { title: "Single, return or day ticket", stack: true, artWidth: 1300,
          text: "The prices are made up examples: real ones change from place to place.",
          art: S("0 0 1300 260", '<g transform="translate(200 150) rotate(-3)">' + ticket("SINGLE", "\u00a32", "#bfe6ef") + '</g><g transform="translate(650 150) rotate(2)">' + ticket("RETURN", "\u00a33.50", YELLOW) + '</g><g transform="translate(1100 150) rotate(-2)">' + ticket("DAY", "\u00a35", "#f4c6d4") + '</g>'),
          do: { how: "think", ask: "You go there and back. Two singles or one return?", a: "Two singles: 2 + 2 = 4 pounds. A return is 3.50. The return saves 50p." } },
        {
          type: "predict", title: "Three trips",
          q: "You make 3 bus trips today. Singles are \u00a32 each. A day ticket is \u00a35. What do you save with the day ticket?",
          opts: ["\u00a31", "\u00a33", "Nothing: singles are cheaper", "\u00a35"],
          a: 0,
          why: "3 singles: 2 + 2 + 2 = 6 pounds. Day ticket 5 pounds. You save 1 pound, and you can hop on a fourth bus for free.",
          say: "Some will say 3: that is 5 take away 2."
        },
        {
          type: "predict", title: "Proof",
          q: "Under 19s often pay less. What do you need on the bus?",
          opts: ["Proof of your age, like a bus pass or ID card", "Nothing, just say you are young", "A note from Jay"],
          a: 0,
          why: "Drivers can ask. A young person's bus pass or an ID card sorts it.",
          say: "A note from Jay would be very funny though."
        }
      ],
      check: { q: "There and back on the same day, straight home after. Which ticket?", opts: ["A return", "A single", "Two day tickets"], a: 0, why: "There and back is exactly what a return is for." }
    },
    {
      kind: "explain", title: "Catching it, and plan B.", mins: 5,
      slides: [
        { title: "Catching a bus", pts: ["Check the time and which stop", "Get there a few minutes early", "Hand out when your bus comes", "Pay, or show your ticket", "Press the bell before your stop"], build: true, ptsFrom: 1,
          art: S("0 0 1200 680", busStop(1200, 680, true)),
          do: { how: "shout", ask: "Before each click: shout what comes next.", a: "Plan, wait, signal, pay, bell." } },
        {
          type: "predict", title: "No bus",
          q: "Your bus does not turn up. Calm first step?",
          opts: ["Check for the next one, and text whoever is expecting you", "Walk off somewhere new without telling anyone", "Give up on buses forever"],
          a: 0,
          why: "Check the sign or app for the next one, and let someone know. Most problems shrink once you have a plan B."
        }
      ]
    }
  ],

  make: {
    title: "Journey ticket",
    intro: "Everyone picks a real trip they would like to make. Where to, how, and which ticket?",
    fields: [
      { id: "to", label: "To", ph: "The seaside", opts: ["The seaside", "The cinema", "A football match", "A big city", "College", "A friend's house"] },
      { id: "how", label: "How I would get there", ph: "Bus, then a train", opts: ["Bus", "Train", "Bus, then a train", "Coach", "Walk or cycle", "A lift, with a taxi as plan B"] },
      { id: "ticket", label: "Ticket", ph: "A return", opts: ["A single", "A return", "A day ticket", "A bus pass", "None, walking"] }
    ],
    say: "Go round, passing is fine. Push on the ticket: would a return save anything?"
  },

  realworld: {
    title: "Getting around opens doors",
    text: "College, work, the doctor, seeing friends: getting there on your own means more choices. Before trains, most people hardly ever went far from the town they were born in.",
    art: S("0 0 560 420", A.scene(560, 420, { ground: 370, time: "day", sun: [480, 80] }) + '<g transform="translate(280 368) scale(2.6)">' + I("train", 0, 0, 1) + '</g>'),
    do: { how: "think", ask: "Where is one place you would like to get to on your own one day?", a: "Anywhere counts." }
  },

  exit: [
    { q: "Cheapest way between two cities, usually?", opts: ["Coach", "Taxi", "Plane"], a: 0, why: "The coach." },
    { q: "Two singles at \u00a32, or a return at \u00a33.50?", opts: ["The return: it saves 50p", "Two singles", "They cost the same"], a: 0, why: "4 pounds against 3.50." }
  ],

  driving: {
    angle: "If we could time travel, someone from 1800 could ride a modern bus. Should we bring them, or would it be too much of a shock?",
    opts: ["Bring them", "Too much of a shock", "It depends"],
    say: "What would they find strangest: the speed, the bell, contactless?"
  },

  surprise: { at: "sections.0.slides.2", kind: "bird", x: 1460, y: 170, say: "Pigeons ride the London Underground. Some of them seem to know their stop." }
};
})();
