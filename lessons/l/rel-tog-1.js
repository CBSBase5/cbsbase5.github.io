/* ==========================================================
   Base 5 Lessons - Relational (PSHE and RSE)
   Assertiveness in relationships, Together: My yes, my no.
   The HQ activity, done as a group on the board (2 Dec 2026),
   over three 15 minute PHSE slots: body signals, saying no,
   hearing someone else's no, then a yes and no card made
   together. In the bank (the upgraded Relational week 6 covers it
   on the timetable). Takes in steps 1 to 3. ASCII only.
   Low demand throughout: nobody shares anything personal unless
   they choose to; every example is about made up people.
   ========================================================== */
(function(){
var A = window.LART, S = A.svg, T = A.T, P = A.person, I = A.icon, INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", GREEN = "#1e9e5a", PURPLE = "#6a5acd", CREAM = "#fffdf8";

/* a body with signal spots that light up */
function signals(build){
  var b = function(n){ return build ? ' data-s="' + n + '"' : ""; };
  var g = '<rect width="1000" height="620" fill="#e8e5fa"/>' + P(500, 580, 3, { pose: "stand", top: PURPLE, mood: "worried" });
  var spots = [[500, 140, "Hot cheeks", 760, 120], [500, 250, "Thumping heart", 220, 230], [500, 330, "Butterflies", 780, 330], [430, 330, "Clenched hands", 210, 420]];
  spots.forEach(function(s, i){
    g += '<g' + b(i + 1) + '><circle class="pulse" cx="' + s[0] + '" cy="' + s[1] + '" r="26" fill="' + ORANGE + '" opacity=".75"/><path d="M' + s[0] + ' ' + s[1] + 'L' + s[3] + ' ' + s[4] + '" stroke="' + INK + '" stroke-width="3" stroke-dasharray="8 6"/>' + A.card(s[3], s[4], 260, 56, s[2], 26, YELLOW, i % 2 ? 3 : -3) + '</g>';
  });
  return S("0 0 1000 620", g);
}
/* a traffic light: yes, not right now, no */
function lights(){
  var g = '<rect width="560" height="560" fill="#e8e5fa"/><rect x="190" y="40" width="180" height="460" rx="40" fill="' + INK + '"/>';
  [["#1e9e5a", "Yes"], ["#f0a80f", "Not right now"], ["#a8314f", "No"]].forEach(function(c, i){ g += '<circle cx="280" cy="' + (130 + i * 140) + '" r="54" fill="' + c[0] + '"/>' + T(400, 140 + i * 140, c[1], 28, { f: 1 }); });
  return S("0 0 560 560", g);
}
function opt(inner, vb){ return S(vb || "-110 -130 220 150", inner); }

window.B5LESSON = {
  id: "rel-tog-1",
  title: "My yes, my no",
  mins: 45,
  cover: { line: "The HQ activity, done together over three short sessions. How your body tells you, how to say no your way, and how to hear someone else's.", art: lights() },

  words: [
    { w: "Signal", d: "a feeling in your body that tells you something" },
    { w: "Assertive", d: "clear and calm, not a mouse, not a dragon" },
    { w: "Pressure", d: "pushing someone after they said no" }
  ],

  warm: {
    wordle: { word: "MAYBE", hint: "Not yes, not no.", say: "Five letters." },
    wyr: {
      a: "Always say exactly what you think", b: "Never say what you think",
      artA: opt(T(0, -50, "!!", 70, { a: "middle", f: 1, c: PINK })),
      artB: opt(T(0, -50, "...", 70, { a: "middle", f: 1, c: PURPLE })),
      twist: "Neither works well for long. Most people land in the middle: saying what they think, kindly, when it matters.",
      say: "Hands up for a side. Passing is fine."
    }
  },
  warms: {
    2: { wordle: { word: "NOPE", hint: "A casual way of saying no.", say: "Four letters." } },
    3: { wyr: { a: "Someone says no to you, straight out", b: "Someone says yes, but does not mean it", twist: "Most people, when they think about it, would rather have the honest no.", say: "Tap a side each." } }
  },

  opener: [
    { take: "If you say no, you have to give a reason.", flip: "No is a full answer. A reason can be kind, but you do not owe one. 'No thanks' is enough." }
  ],

  objective: {
    formal: "notice body signals, say no clearly, and respond respectfully when someone else says no.",
    mission: "Over three short sessions, build your own yes and no card.",
    success: ["Name some body signals", "Say no in a way that feels OK", "Show you have heard someone's no"],
    say: "All the examples are made up. Nobody has to share anything about themselves."
  },

  sections: [
    {
      kind: "hook", part: 1, title: "Your body often knows first.", mins: 9,
      slides: [
        { title: "Body signals", art: signals(true), artWidth: 900,
          text: "Sometimes your body says no before your head does.",
          do: { how: "think", ask: "Quietly, in your head: which of these signals do you notice most? No need to say.", a: "Everyone's are different. Noticing them is the first step." },
          say: "Four clicks. Keep it light and general." },
        {
          type: "predict", title: "A good first step",
          q: "Sam is asked to do something and notices a tight tummy. A good first step?",
          opts: ["Pause and notice it, then decide", "Ignore it and say yes fast", "Run away"],
          a: 0,
          why: "A pause gives your head time to catch up with your body. You can still say yes after, if you want to."
        },
        {
          type: "predict", title: "True or not?",
          q: "\"If I get a no feeling, something is wrong with me.\"",
          opts: ["Not true: it is a useful signal", "True"],
          a: 0, fixed: true,
          why: "A no feeling is your body doing its job. Everyone gets them."
        }
      ]
    },
    {
      kind: "explore", part: 2, title: "Ways of saying no.", mins: 10,
      slides: [
        { title: "Your way of saying no", art: lights(), artWidth: 520,
          pts: ["Words: \"No thanks.\"", "Your body: a shake of the head", "Not yet: \"Not right now.\"", "With another idea: \"No, but we could...\""], build: true, ptsFrom: 1,
          do: { how: "think", ask: "Which one feels most like you?", a: "Any of them. The clearest no is the one you will actually use." } },
        {
          type: "predict", title: "Which no is clearest?",
          q: "Someone asks to borrow your charger. Which no is clearest?",
          opts: ["\"No thanks, I need it.\"", "\"Erm, maybe, I don't know, it's just...\"", "Saying nothing and walking off"],
          a: 0,
          why: "Short, calm and clear. The middle one leaves them guessing, and the last one leaves them confused."
        },
        { type: "hot", take: "Saying no is rude.", flip: "A calm, clear no is respectful: it tells people where they stand. Saying yes when you mean no often causes more trouble later." }
      ]
    },
    {
      kind: "explain", part: 3, title: "When someone else says no.", mins: 8,
      slides: [
        {
          type: "sort", title: "Listening, or pressure?", q: "Someone has said no. Sort the replies.",
          bins: ["Listening to the no", "Pressure"],
          cards: [{ t: "\"No worries.\"", b: 0 }, { t: "\"OK, I'll ask someone else.\"", b: 0 }, { t: "\"Fair enough, maybe another time.\"", b: 0 }, { t: "\"Please please please please.\"", b: 1 }, { t: "\"Everyone else would.\"", b: 1 }, { t: "\"I thought you were my mate.\"", b: 1 }],
          why: "Pressure tricks: begging, everyone else, and making it about friendship. A real friend hears the no.",
          say: "The 'I thought you were my mate' one is the sneaky one."
        },
        {
          type: "predict", title: "If someone keeps pushing",
          q: "You have said no, and someone keeps pushing. What could you do?",
          opts: ["Say it again calmly, then walk away and tell a trusted adult if you need to", "Give in so it stops", "Shout at them"],
          a: 0,
          why: "You do not have to give in. Repeat it, leave, and get help if you need to. Jay and Holly are always options."
        }
      ]
    }
  ],

  make: {
    title: "Yes and no card",
    intro: "Everyone picks how they like to say no, and how they show they have heard someone else's. Passing is completely fine.",
    fields: [
      { id: "signal", label: "My body tells me by", ph: "A tight tummy", opts: ["A tight tummy", "Hot cheeks", "A thumping heart", "Clenched hands", "Not sure yet", "Rather not say"] },
      { id: "say", label: "How I like to say no", ph: "No thanks", opts: ["\"No thanks.\"", "\"Not right now.\"", "A shake of the head", "\"No, but we could...\"", "Rather not say"] },
      { id: "hear", label: "When someone says no, I", ph: "Say no worries", opts: ["Say no worries", "Leave it", "Ask someone else", "Try another day", "Rather not say"] }
    ],
    say: "Keep it light. 'Rather not say' is on every list for a reason."
  },

  realworld: {
    title: "Yes and no, everywhere",
    text: "At home, with friends, online, at college and at work: saying no clearly and hearing other people's no keeps everyone safer and friendships stronger.",
    art: S("0 0 560 420", '<rect width="560" height="420" fill="#e8e5fa"/>' + P(200, 380, 1.4, { pose: "wave", top: PURPLE, mood: "happy" }) + P(370, 380, 1.4, { pose: "stand", top: TEAL, mood: "happy", skin: A.skins[2] })),
    do: { how: "think", ask: "Where online might someone need to say no?", a: "A friend request, a message, a game invite, sharing a photo." }
  },

  exit: [
    { q: "Do you have to give a reason when you say no?", opts: ["No, no is enough", "Yes, always", "Only to adults"], a: 0, why: "No is a full answer." },
    { q: "\"Everyone else would\" is...", opts: ["A pressure trick", "Listening", "A reason"], a: 0, why: "Pressure." }
  ],

  driving: {
    angle: "If we could time travel and someone asked you to come, would you feel OK saying no?",
    opts: ["Yes, I'd say no if I wanted", "I'd find it hard", "It depends"],
    say: "Any answer is fine."
  },

  surprise: { at: "sections.1.slides.0", kind: "bird", x: 1460, y: 170, say: "Bonnie says no to baths every single week. Very assertive. Not always successful." }
};
})();
