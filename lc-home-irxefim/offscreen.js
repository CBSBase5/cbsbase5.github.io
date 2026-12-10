/* ==========================================================
   LC at home - off screen booklet pages
   Practical tasks for his wider (Explore) targets, done away
   from the screen. A grown up taps Done and it counts as
   Explore learning time (LCDay.recordOffscreen), once a day
   each. Pictures drawn in code, booklet line art. ASCII only.
   ========================================================== */
(function(){
"use strict";
var K = ' stroke="#12304a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
function person(x, y, pose){
  /* a simple booklet figure; pose "one" stands on one leg */
  var legs = pose === "one" ? '<path d="M' + x + ' ' + (y + 40) + 'l-6 34M' + x + ' ' + (y + 40) + 'l18 14l-6 12"' + K + ' fill="none"/>' :
    '<path d="M' + x + ' ' + (y + 40) + 'l-10 34M' + x + ' ' + (y + 40) + 'l10 34"' + K + ' fill="none"/>';
  return '<circle cx="' + x + '" cy="' + (y - 12) + '" r="12" fill="#f4f8fb"' + K + '/>' +
    '<path d="M' + x + ' ' + y + 'v40"' + K + ' fill="none"/>' +
    (pose === "one" ? '<path d="M' + (x - 26) + ' ' + (y + 6) + 'h52"' + K + ' fill="none"/>' : '<path d="M' + (x - 18) + ' ' + (y + 26) + 'l18 -18l18 18"' + K + ' fill="none"/>') + legs;
}
var PIC = {
  tower: '<rect x="70" y="150" width="60" height="30" fill="#007291"' + K + '/><path d="M80 150l8 -34h24l8 34z" fill="#f4f8fb"' + K + '/><rect x="84" y="86" width="32" height="30" fill="#ef7724"' + K + '/>' +
    '<path d="M90 86l10 -26l10 26z" fill="#f4c430"' + K + '/><path d="M40 180h120"' + K + ' fill="none"/><path d="M150 60v120M144 66h12M144 120h12M144 174h12"' + K + ' fill="none"/>',
  balance: person(100, 60, "one") + '<path d="M40 176h120"' + K + ' fill="none"/><circle cx="160" cy="60" r="16" fill="#f4f8fb"' + K + '/><path d="M160 50v10l7 5"' + K + ' fill="none"/>',
  sky: '<path d="M40 110a22 22 0 0 1 34 -22a28 28 0 0 1 52 8a20 20 0 0 1 4 40h-82a14 14 0 0 1 -8 -26z" fill="#f4f8fb"' + K + '/>' +
    '<circle cx="150" cy="50" r="18" fill="#f4c430"' + K + '/><path d="M40 176h120"' + K + ' fill="none"/><path d="M60 150l10 18M100 150l10 18"' + K + ' fill="none" stroke-dasharray="4 6"/>',
  walk: '<rect x="36" y="40" width="128" height="120" fill="#e8f1f6"' + K + '/><path d="M56 140c20 -40 40 0 60 -40s30 -30 36 -50" fill="none" stroke="#ef7724" stroke-width="5" stroke-dasharray="8 6" stroke-linecap="round"/>' +
    '<circle cx="56" cy="140" r="8" fill="#007291"' + K + '/><path d="M152 30v22l14 -6z" fill="#f4c430"' + K + '/>',
  job: '<rect x="50" y="80" width="100" height="70" fill="#007291"' + K + '/><path d="M80 80v-14h40v14"' + K + ' fill="none"/><path d="M50 108h100"' + K + ' fill="none"/>' +
    '<rect x="92" y="100" width="16" height="16" fill="#f4c430"' + K + '/><path d="M40 176h120"' + K + ' fill="none"/>',
  bus: '<rect x="40" y="70" width="120" height="70" rx="6" fill="#ef7724"' + K + '/><rect x="52" y="82" width="26" height="22" fill="#e8f1f6"' + K + '/><rect x="86" y="82" width="26" height="22" fill="#e8f1f6"' + K + '/><rect x="120" y="82" width="26" height="22" fill="#e8f1f6"' + K + '/>' +
    '<circle cx="70" cy="146" r="12" fill="#12304a"/><circle cx="130" cy="146" r="12" fill="#12304a"/><path d="M30 176h140"' + K + ' fill="none"/>',
  story: '<path d="M40 60h80v50h-50l-18 18v-18h-12z" fill="#f4f8fb"' + K + '/><path d="M54 78h52M54 92h36"' + K + ' fill="none"/>' +
    '<path d="M100 120h64v40h-10v14l-14 -14h-40z" fill="#007291"' + K + '/><path d="M112 136h38"' + K + ' stroke="#f4f8fb" fill="none"/>',
  no: person(70, 70) + person(140, 70) + '<path d="M96 70h20"' + K + ' fill="none"/><rect x="88" y="30" width="44" height="26" fill="#f4f8fb"' + K + '/><text x="110" y="49" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="18" fill="#12304a">No</text>'
};
window.LCOFF = [
  { id: "kitchen-tower", title: "Kitchen tower", mins: 15, pic: "tower",
    steps: ["Find six safe things in the kitchen. Cups, tubs, boxes.", "Build the tallest tower you can.", "Which shape at the bottom kept it standing?"] },
  { id: "one-leg", title: "Balance check", mins: 10, pic: "balance",
    steps: ["Stand on one leg. A grown up counts.", "Swap legs. Which side is steadier?", "Try it with your eyes shut, if you fancy."] },
  { id: "sky-watch", title: "Sky watch", mins: 10, pic: "sky",
    steps: ["Go outside or look out of a window.", "Draw the clouds you can see.", "Is it going to rain later? Guess, then check."] },
  { id: "walk-plan", title: "Plan a short walk", mins: 20, pic: "walk",
    steps: ["Pick somewhere close by with a grown up.", "Decide what to take: coat, water, phone.", "Go, and spot three things on the way."] },
  { id: "first-job", title: "Ask about a job", mins: 15, pic: "job",
    steps: ["Ask a grown up about their first job.", "What did they like? What was hard?", "Draw them at work."] },
  { id: "bus-times", title: "Next bus", mins: 15, pic: "bus",
    steps: ["With a grown up, find the bus or train near you.", "When is the next one into town?", "How long would the trip take?"] },
  { id: "family-story", title: "Family story", mins: 15, pic: "story",
    steps: ["Ask a grown up for a story about the family.", "Is any of it a bit made up?", "Tell it back in your own words."] },
  { id: "kind-no", title: "Saying no kindly", mins: 10, pic: "no",
    steps: ["A grown up asks you for something silly.", "Say no, kindly and clearly.", "Swap round and try again."] }
];
window.LCOFFPIC = function(id){ return '<svg viewBox="0 0 200 200" aria-hidden="true">' + (PIC[id] || "") + '</svg>'; };
/* the next task for today: one not done today, in order, never the same as yesterday's last */
window.LCOFFNEXT = function(day){
  var done = function(t){ return !!(day && day.acts && day.acts["off-" + t.id]); };
  var seen = {}; try{ seen = JSON.parse(localStorage.getItem("b5.lchome.offseen.v1") || "{}"); }catch(e){}
  var list = window.LCOFF.filter(function(t){ return !done(t); });
  list.sort(function(a, b){ return (seen[a.id] || 0) - (seen[b.id] || 0); });
  return list[0] || null;
};
})();
