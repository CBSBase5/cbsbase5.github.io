/* ==========================================================
   Base 5 Lessons - English, Reading detective, step 3
   Prove it: say it, quote it, explain how it proves it.
   Lesson bank (2 Dec 2026), three levels on the working slides
   (HQ activities: Prove it, Between the lines, Case file).
   About 35 minutes. ASCII only.
   ========================================================== */
(function(){
var A = window.LART, E = window.EMART, S = A.svg, T = A.T, P = A.person, INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", PURPLE = "#8a3fa0", CREAM = "#fffdf8", HL = "#ffe58a";

/* say it, quote it, explain it: three stacked blocks */
function sqe(build){
  var b = function(n){ return build ? ' data-s="' + n + '"' : ""; }, g = '<rect width="1300" height="560" fill="#f2e4f6"/>';
  var rows = [["SAY IT", "Mr Patel is nervous.", TEAL], ["QUOTE IT", "\"His hands shook as he held the letter.\"", ORANGE], ["EXPLAIN IT", "Shaking hands show fear, so he is worried about what the letter says.", PURPLE]];
  rows.forEach(function(r, i){
    g += '<g' + b(i + 1) + '><rect x="60" y="' + (40 + i * 170) + '" width="240" height="140" rx="20" fill="' + r[2] + '" stroke="' + INK + '" stroke-width="4"/>' + T(180, 124 + i * 170, r[0], 34, { a: "middle", f: 1, c: CREAM }) +
      E.note(340, 40 + i * 170, 900, 140, r[1], i === 1 ? HL : CREAM, 0) + '</g>';
  });
  return S("0 0 1300 560", g);
}
function opt(inner, vb){ return S(vb || "-110 -120 220 150", inner); }

window.B5LESSON = {
  id: "en-infer-3",
  title: "Prove it",
  mins: 35,
  levels: ["Rookie", "Detective", "Inspector"],
  cover: { line: "You have worked something out. Now prove it: say it, quote it, and explain how the quote proves it.", art: sqe(false) },

  words: [
    { w: "Quote", d: "the exact words from the text, in speech marks" },
    { w: "Evidence", d: "the part of the text that proves your point" },
    { w: "Explain", d: "say how the evidence proves it" }
  ],

  warm: {
    wordle: { word: "PROOF", hint: "What a detective needs before anyone believes them.", say: "Five letters." },
    wyr: {
      a: "Be right but unable to prove it", b: "Be wrong but sound totally convincing",
      artA: opt(T(0, -40, "?!", 70, { a: "middle", f: 1, c: TEAL })),
      artB: opt(T(0, -40, "!!", 70, { a: "middle", f: 1, c: PINK })),
      twist: "In exams and in court, the first one loses. Proof is what turns being right into being believed.",
      say: "Hands up for a side."
    }
  },

  opener: [
    { take: "A good quote is a long quote.", flip: "The best quotes are short: just the words that prove your point. A whole paragraph makes the reader do your detective work for you." }
  ],

  objective: {
    formal: "support a point about a text with a quotation and explain how it proves the point.",
    mission: "Build a case like a detective: make a point, back it with a quote, and explain how it proves it.",
    success: ["Make a clear point", "Pick a short, exact quote", "Explain how the quote proves it"],
    say: "Three levels on the working slides. Everyone picks their own."
  },

  sections: [
    {
      kind: "hook", title: "Say it, quote it, explain it.", mins: 8,
      slides: [
        { title: "The case", art: sqe(true), stack: true, artWidth: 1250,
          do: { how: "shout", ask: "Before each click: what comes next?", a: "Say it (the point), quote it (the proof), explain it (how it proves it)." } },
        {
          type: "predict", title: "Best quote",
          q: "Point: the room was a mess. Which quote proves it best?",
          opts: ["\"Clothes covered every inch of the floor.\"", "\"The room had a window.\"", "\"It was Tuesday.\""],
          a: 0,
          why: "It proves the point directly. A window and Tuesday are true, but prove nothing."
        }
      ]
    },
    {
      kind: "explore", title: "Build the case.", mins: 13,
      slides: [
        { type: "tiers", do: "Have a go on paper or a mini whiteboard. Hold it up when Jay counts down from 3.", title: "Pick the proof", q: "\"The wind howled. Branches cracked and fell. Mum would not let anyone go outside.\"", tiers: [
            { q: "Point: it is stormy. Which words prove it?", a: "\"The wind howled\" (or \"Branches cracked and fell\")." },
            { q: "Point: Mum thinks it is dangerous. Quote the proof and say why it proves it.", a: "\"Mum would not let anyone go outside\": she is keeping them safe, so she thinks it is dangerous." },
            { q: "Point: the writer makes the storm seem alive. Quote the word that does it, and explain.", a: "\"Howled\": wind cannot howl, animals do, so it sounds like a wild creature." }
          ],
          say: "Short quotes only. Underline the words on the board with D (draw)." },
        { type: "tiers", do: "Hold up 1, 2 or 3 fingers for your level, then have a go in your head. Thumbs up when you have it.", title: "Explain it", q: "\"Ava checked the clock for the fifth time and tapped her foot.\"", tiers: [
            { q: "Ava is waiting for something. Which two clues show it?", a: "Checking the clock, and tapping her foot." },
            { q: "Finish the explanation: \"Checking the clock five times shows...\"", a: "...she is impatient: she keeps wanting to know how long is left." },
            { q: "Write a full point, quote and explanation about how Ava feels.", a: "Ava is impatient. \"Checked the clock for the fifth time\" shows she cannot stop thinking about the time, so she wants the wait to be over." }
          ] },
        { type: "hot", take: "If the quote is good, you do not need to explain it.", flip: "The explanation is where the marks are. The quote is the evidence; explaining it is you showing you understand why it proves the point." }
      ],
      check: { q: "A quote goes in...", opts: ["Speech marks", "Capital letters", "Brackets"], a: 0, why: "Speech marks show they are the writer's exact words." }
    },
    {
      kind: "explain", title: "Weigh it up.", mins: 6,
      slides: [
        { title: "Two readings", art: E.page(1200, 420, { paras: ["\"Tom laughed loudly at the joke, then went quiet and stared at his phone.\""], tag: "Case file" }), stack: true, artWidth: 1050,
          do: { how: "pair", ask: "Is Tom happy or upset? Make a case for one, with a quote.", a: "Either can be argued: 'laughed loudly' for happy; 'went quiet and stared' for upset. The best case uses the most evidence, and admits the other side." } }
      ]
    }
  ],

  make: {
    title: "Case file",
    intro: "Tom laughed, then went quiet and stared at his phone. Everyone makes a point and picks the quote that proves it.",
    fields: [
      { id: "point", label: "My point", ph: "Tom is upset", opts: ["Tom is upset", "Tom is happy", "Tom got a message", "Tom is pretending"] },
      { id: "quote", label: "My quote", ph: "went quiet", opts: ["\"laughed loudly\"", "\"went quiet\"", "\"stared at his phone\"", "\"then\""] },
      { id: "explain", label: "It proves it because", ph: "He changed suddenly", opts: ["He changed suddenly", "Laughing means happy", "Something on the phone upset him", "He is hiding how he feels"] }
    ],
    say: "Go round, passing is fine. Different cases are good: push for the quote."
  },

  realworld: {
    title: "Where you'd use this",
    text: "GCSE and Functional Skills reading papers, arguing your case with a company, or proving to a mate that you did say it: point, proof, explain wins arguments.",
    art: S("0 0 560 420", '<rect width="560" height="420" fill="#f2e4f6"/>' + A.icon("book", 280, 320, 2.6)),
    do: { how: "think", ask: "Where else do people have to prove what they say?", a: "Courts, science, refunds, referee decisions..." }
  },

  exit: [
    { q: "The three steps are...", opts: ["Say it, quote it, explain it", "Read it, copy it, stop", "Guess, check, move on"], a: 0, why: "Point, proof, explain." },
    { q: "The best quotes are...", opts: ["Short and exact", "Long and complete", "Made up"], a: 0, why: "Just the words that prove it." }
  ],

  driving: {
    angle: "If we could time travel, a historian could check every quote ever written about the past. Should they, or should old writing be trusted?",
    opts: ["Check everything", "Trust it", "It depends"],
    say: "Who wrote it, and why, matters."
  },

  surprise: { at: "sections.1.slides.0", kind: "bird", x: 1460, y: 160, say: "Evidence: this bird has been on this slide the whole time. Case closed." }
};
})();
