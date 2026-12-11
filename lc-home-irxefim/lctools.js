/* ==========================================================
   LC at home: a hands-on tool with every question (11 Dec 2026)

   Every scored question carries a visual manipulative matched to
   what it asks, always on screen between the question and the
   answer bricks. The tool supports the thinking; it never gives the
   answer away (that is what the help ladder is for).

   LCTools.plan(activityId, step)  ->  { tool, ...params }   (pure, tested in node)
   LCTools.mount(body, activityId, step)                      (draws it)

   Maths: array (rows, sharing, packing), numline, grid, factor,
          family, scale, clock, counter, money, units (cards)
   English: strip (capitals and full stops), umbrella (main idea),
          colour (ideas and paragraphs), pointer (words that point
          back), factop, cards (end marks, link words, formats,
          layout, burger, person, time words)
   Wider: cards (signs, materials, signals, zones, transport, jobs,
          stories, steps, warm ups, plans), frame (push and tip
          tests), views (plan or elevation), breathe (box breathing)
   ASCII only.
   ========================================================== */
(function(){
"use strict";
var W = typeof window !== "undefined" ? window : this;

/* ---------- reading a question (no DOM needed) ---------- */
var ENT = { "&times;": "x", "&divide;": "/", "&minus;": "-", "&#176;": " deg", "&deg;": " deg", "&pound;": "GBP", "&amp;": "&", "&quot;": '"', "&#39;": "'", "&nbsp;": " ", "&ndash;": "-", "&mdash;": "-" };
function text(h){
  return String(h == null ? "" : h).replace(/<[^>]+>/g, " ").replace(/&[#a-z0-9]+;/gi, function(e){ return ENT[e] != null ? ENT[e] : " "; })
    .replace(/\[\[([^\]]+)\]\]/g, "$1").replace(/\s+/g, " ").trim();
}
function nums(t){ return (String(t).match(/\d+(?:\.\d+)?/g) || []).map(Number); }
function opts(s){ return (s.options || []).map(text).join(" | "); }
function all(s){ return text(s.q) + " | " + opts(s) + " | " + (s.items || []).map(text).join(" | ") + " | " + (s.cards || []).map(function(c){ return text(c[0]); }).join(" | ") + " | " + (s.pairs || []).map(function(p){ return text(p[0]) + " " + text(p[1]); }).join(" | "); }
/* the passage part of a question (the a2task box), when it has one */
function passage(s){ var m = String(s.q || "").match(/<(?:div|p)[^>]*class="a2task"[^>]*>([\s\S]*?)<\/(?:div|p)>/); return m ? text(m[1]) : ""; }
function sentences(t){ return (String(t).match(/[^.!?]+[.!?]+/g) || []).map(function(x){ return x.trim(); }).filter(function(x){ return x.length > 2; }); }

/* ---------- maths detectors ---------- */
function mult(t){
  /* the fact being asked about: after "What is" if there is one, else the first */
  var w = t.match(/what is\s+(\d+)\s*x\s*(\d+)/i); if(w) return { a: +w[1], b: +w[2], c: +w[1] * +w[2] };
  var m = t.match(/(\d+)\s*x\s*(\d+)(?:\s*=\s*(\d+))?/); return m ? { a: +m[1], b: +m[2], c: m[3] ? +m[3] : +m[1] * +m[2] } : null;
}
function arrayOf(t){
  var m;
  /* short easy wording: "30 items. 10 in each pack. How many packs?" is packing, "3 boxes. 9 items in each." is rows */
  if((m = t.match(/(\d+)\s+(\w+)\.\s*(\d+)\s+in each\s+\w+\.\s*How many\s+(\w+)/i)) && m[4].toLowerCase() !== m[2].toLowerCase()) return { tool: "array", pack: +m[1], g: +m[3] };
  if((m = t.match(/(\d+)\s+\w+(?:\s+\w+){0,2}\.\s*(\d+)\s+\w+(?:\s+\w+){0,2}\s+in each/i))) return { tool: "array", r: +m[1], c: +m[2] };
  if((m = t.match(/(\d+)\s+rows?\s+of\s+(\d+)/i))) return { tool: "array", r: +m[1], c: +m[2] };
  if((m = t.match(/(\d+)\s+(?:\w+\s+){0,3}(?:rows|packs|boxes|feeders|lots|bags|groups|tables|teams|bird feeders)\b[^.?]*?(?:with\s+)?(\d+)\s+(?:\w+\s+){0,2}(?:each|in each)/i))) return { tool: "array", r: +m[1], c: +m[2] };
  if((m = t.match(/(\d+)\s+(?:\w+\s+){0,3}in each\s+\w+\.?\s*(?:There are|There's)\s+(\d+)/i))) return { tool: "array", r: +m[2], c: +m[1] };
  if((m = t.match(/(\d+)\s+(?:\w+\s+){0,3}in each\s+\w+\.\s*(\d+)\s+\w+/i))) return { tool: "array", r: +m[2], c: +m[1] };
  if((m = t.match(/(\d+)\s+\w+(?:\s+\w+){0,3}\.\s*(\d+)\s+\w+\s+each/i))) return { tool: "array", r: +m[1], c: +m[2] };
  if((m = t.match(/(\d+)\s+(?:\w+\s+){0,3}(?:dogs|people|birds|friends|cars|spiders|tables)[^.?]*?(?:has|have|with)\s+(\d+)/i))) return { tool: "array", r: +m[1], c: +m[2] };
  if((m = t.match(/(\d+)\s+\w+[^?]*?Each (?:one )?has\s+(\d+)/i))) return { tool: "array", r: +m[1], c: +m[2] };
  if((m = t.match(/shares?\s+(\d+)\s+[^.?]*?between\s+(?:the\s+)?(\d+)/i))) return { tool: "array", share: +m[1], k: +m[2] };
  if((m = t.match(/(\d+)\s+(?:\w+\s+){0,3}(?:to pack|to share|to set out)?[^.?]*?(?:in|into)\s+(?:packs|groups|boxes|bags|rows)\s+of\s+(\d+)/i))) return { tool: "array", pack: +m[1], g: +m[2] };
  if((m = t.match(/(\d+)\s+hours a week,\s*over\s+(\d+)\s+days/i))) return { tool: "array", share: +m[1], k: +m[2] };
  return null;
}
function timesOf(t){ var m = t.match(/\b(\d{1,2})[:.](\d{2})\s*(am|pm)?/i); return m ? m[1] + ":" + m[2] : null; }

/* ---------- the rules, activity by activity ---------- */
function r_times(t, s, A){
  var ff = mult(t), dv = t.match(/(\d+)\s*\/\s*(\d+)\s*=\s*(\d+)/);
  if(/divide fact|who is right/i.test(t) || (ff && dv)){ if(ff) return { tool: "family", a: ff.a, b: ff.b, c: ff.c }; if(dv) return { tool: "family", a: +dv[2], b: +dv[3], c: +dv[1] }; return { tool: "family", a: 2, b: 6, c: 12 }; }
  if(/famil/i.test(t)){ var f = mult(t) || mult(A); if(f) return { tool: "family", a: f.a, b: f.b, c: f.c }; return { tool: "family", a: 3, b: 8, c: 24 }; }
  var a = arrayOf(t); if(a) return a;
  var m = t.match(/(\d+)\s*\/\s*(\d+)/); if(m) return { tool: "array", share: +m[1], k: +m[2] };
  var x = mult(t); if(x) return { tool: "array", r: x.a, c: x.b };
  if(/double/i.test(t)) return { tool: "array", r: 4, c: nums(t).filter(function(n){ return n > 4; })[0] || 7 };
  if(/order|smallest|slip|quick|reps|cool down|any order/i.test(t)) return { tool: "array", r: 3, c: 5, free: true };
  var y = mult(A); if(y) return { tool: "array", r: y.a, c: y.b };
  return { tool: "array", r: 3, c: 5, free: true };
}
function r_div(t, s, A){
  var m;
  if(/even|odd/i.test(t)){ if((m = t.match(/after\s+(\d+)/i))) return { tool: "numline", from: +m[1] - 3, to: +m[1] + 5, step: 1 }; return { tool: "grid", max: 100, mult: [2] }; }
  if((m = t.match(/between\s+(\d+)\s+and\s+(\d+)/i))) return { tool: "numline", from: +m[1], to: +m[2], step: 1 };
  if((m = t.match(/(\d+)\s+(?:\w+\s+){0,3}and wants[^.?]*?of\s+(\d+)/i))) return { tool: "array", pack: +m[1], g: +m[2] };
  if((m = t.match(/(\d+)\s+(?:\w+\s+){0,3}[^?]*?groups\s+of\s+(\d+)/i))) return { tool: "array", pack: +m[1], g: +m[2] };
  var by = (t.match(/by\s+(\d+)/gi) || []).map(function(x){ return +x.replace(/\D/g, ""); });
  if(/clue|pass|drawer|description|own case/i.test(t)) by = [2, 5, 10];
  return { tool: "grid", max: 100, mult: by.length ? by : [2, 5, 10] };
}
function r_factors(t, s, A){
  var m;
  if((m = t.match(/multiples?\s+of\s+(\d+)/i)) && !/factor/i.test(t)) return { tool: "grid", max: 100, mult: [+m[1]], years: /year/i.test(t) };
  if((m = t.match(/(\d+)(?:st|nd|rd|th)\s+multiple\s+of\s+(\d+)/i))) return { tool: "numline", from: 0, to: +m[2] * (+m[1] + 1), step: +m[2] };
  if(/multiple of 4[^.?]*factor of 16|factor of 16[^.?]*multiple of 4/i.test(t) || /I am a multiple/i.test(t)) return { tool: "grid", max: 20, mult: [4] };
  if(/leap year|years/i.test(t)) return { tool: "grid", max: 100, mult: [4], years: true };
  if((m = t.match(/factors?\s+(?:pairs\s+)?of\s+(\d+)/i)) || (m = t.match(/factors of (\d+)/i))) return { tool: "factor", n: +m[1] };
  if((m = t.match(/(?:does|has)\s+(\d+)\s+have|factors\s+does\s+(\d+)/i))) return { tool: "factor", n: +(m[1] || m[2]) };
  if((m = t.match(/(\d+)\s+(?:\w+\s+){0,2}to set out in equal/i))) return { tool: "factor", n: +m[1] };
  if((m = t.match(/Think about (\d+)/i))) return { tool: "factor", n: +m[1] };
  if((m = t.match(/(\d+) is a ______ of (\d+)/))) return { tool: "factor", n: +m[2] };
  return { tool: "factor", n: nums(t).filter(function(n){ return n > 3 && n <= 48; })[0] || 12 };
}
function r_measure(t, s, A){
  var tm = timesOf(t);
  if(tm || /hour|minutes/i.test(t)) return { tool: "clock", start: tm || "3:00", step: 5 };
  if(/unit|cm\b|km\b|kg\b|litre|tool|ml\b|write down how long/i.test(A) && !/jug|heavy|how long is|where does it end|ruler has snapped/i.test(t)) return { tool: "cards", deck: "units" };
  var m;
  if((m = t.match(/from\s+(\d+)\s+to\s+(\d+)/i))) return { tool: "numline", from: Math.max(0, +m[1] - 1), to: +m[2] + 1, step: 1, mark: [+m[1], +m[2]] };
  if(/order|least to most/i.test(t)) return { tool: "cards", deck: "units" };
  return { tool: "scale" };
}
function r_temp(t, s, A){
  var m;
  if((m = t.match(/(\d+)\s*deg\s*C[^?]*?(\d+)\s*deg\s*C[^?]*?how many degrees/i))) return { tool: "numline", from: Math.min(+m[1], +m[2]) - 2, to: Math.max(+m[1], +m[2]) + 2, step: 1, mark: [+m[1], +m[2]], temp: true };
  if(/how many degrees warmer/i.test(t)) return { tool: "scale", temp: true };
  if(/order|coldest|sort|match|makes sense|hot or not|hotter|warmer/i.test(t)) return { tool: "numline", from: -10, to: 50, step: 10, temp: true };
  return { tool: "scale", temp: true };
}
function r_scale(t, s, A){
  if(/where should|your eyes/i.test(t)) return { tool: "cards", deck: "reading" };
  if(/fuel/i.test(t)) return { tool: "cards", deck: "fuel" };
  if(/thermometer|temperature|deg/i.test(t)) return { tool: "scale", temp: true };
  var m;
  if((m = t.match(/needs\s+(\d+)\s*ml/i))) return { tool: "numline", from: 0, to: +m[1] + 100, step: 100, mark: [+m[1]] };
  if(/empty bird feeder|weighs it again/i.test(t)) return { tool: "scale" };
  return { tool: "scale" };
}
function r_gym(t, s, A){ return r_times(t, s, A); }

function capSentence(t){
  /* the sentence to fix: the lower case run after the question part */
  if(/\)\s+\S/.test(t)) return t.slice(t.lastIndexOf(")") + 1).trim();
  var parts = t.split(/[?:]\s+/), last = parts[parts.length - 1];
  if(/^\(The first word/i.test(last)) last = parts[parts.length - 1].replace(/^\([^)]*\)\s*/, "");
  var m = t.match(/(?:\? |: |\) )([a-z][^|]*?)$/);
  var sent = (m ? m[1] : last).trim();
  if(!/[.?!]$/.test(sent) && /^[a-z]/.test(sent) && /needs a capital|capital letter/i.test(t) && sent.split(" ").length > 2 && !/how many full stops|sentences are hiding|where should the full stop/i.test(t)) sent += ".";
  return sent;
}
function r_caps(t, s, A){
  if(/why does|which one has|which one is|fixed properly|commas|short form|apostrophe|list|postcard|sort the words|patrol/i.test(t)) {
    if(/comma|list/i.test(t)) return { tool: "cards", deck: "commas" };
    if(/short form|apostrophe|I'm|do not/i.test(A)) return { tool: "cards", deck: "apostrophe" };
    return { tool: "cards", deck: "capitals" };
  }
  if(/end mark/i.test(t)) return { tool: "cards", deck: "marks" };
  var sent = capSentence(t);
  if(sent && sent.split(" ").length >= 3) return { tool: "strip", sentence: sent, mode: /full stop|sentences are hiding|how many sentences/i.test(t) ? "stops" : /capital/i.test(t) ? "caps" : "both" };
  return { tool: "cards", deck: "capitals" };
}
function r_marks(t, s, A){ return { tool: "cards", deck: /exclamation[^.?]*feeling|strong feeling|calm/i.test(t) ? "feelings" : "marks" }; }
function r_main(t, s, A){
  if(/title|too small|too big/i.test(t) || s.type === "match") return { tool: "umbrella", title: true };
  return { tool: "umbrella" };
}
function r_between(t, s, A){
  if(/feel|nervous|scared|worried|feeling/i.test(t)) return { tool: "cards", deck: "faces" };
  return { tool: "colour", detective: true };
}
function r_prove(t, s, A){
  if(/burger|point|evidence|explain|proof/i.test(t) && !/feeling\?|feel at the start\?/i.test(t)) return { tool: "cards", deck: "burger" };
  if(/feel/i.test(t)) return { tool: "cards", deck: "faces" };
  return { tool: "colour", detective: true };
}
function r_fact(t, s, A){
  if(/count the/i.test(t)) return { tool: "counter" };
  if(/how many sentences/i.test(t)) return { tool: "colour", sentencesOnly: true };
  return { tool: "factop" };
}
function r_together(t, s, A){
  if(/how many paragraphs|which box is a paragraph|what is a paragraph|when should a new paragraph/i.test(t)) return { tool: "cards", deck: "paragraph" };
  if(/point back/i.test(t)) return { tool: "pointer" };
  return { tool: "colour" };
}
function r_links(t, s, A){
  if(/point back/i.test(t)) return { tool: "pointer" };
  return { tool: "cards", deck: "links" };
}
function r_format(t, s, A){
  if(/first person|I or we|who is I|he walked|slips out/i.test(t)) return { tool: "cards", deck: "person" };
  if(/order|stops|time word|finally|out of place|logical order|gap/i.test(t)) return { tool: "cards", deck: "timewords" };
  return { tool: "cards", deck: "formats" };
}
function r_sign(t, s, A){ return { tool: "cards", deck: "layout" }; }
function r_marker(t, s, A){
  if(/order word|jumbled|last thing|finally/i.test(t)) return { tool: "cards", deck: "timewords" };
  return { tool: "cards", deck: "layout" };
}
function r_stand(t, s, A){
  if(/count/i.test(t)) return { tool: "counter" };
  if(/frame|shape|triangle|wobble|joint/i.test(t)) return { tool: "frame", mode: "push" };
  if(/tower|knock|tip|base|legs|steadier/i.test(t)) return { tool: "frame", mode: "tip" };
  if(/material|weight|squash/i.test(t)) return { tool: "cards", deck: "forces" };
  return { tool: "frame", mode: "both" };
}
function r_arch(t, s, A){
  var m;
  if(/square|metre/i.test(t)) return { tool: "counter", grid: true };
  if(/symbol/i.test(t)) return { tool: "cards", deck: "plansymbols" };
  if(/steps/i.test(t)) return { tool: "cards", deck: "steps" };
  return { tool: "views" };
}
function r_myths(t, s, A){ return { tool: "cards", deck: /then|now|both/i.test(t) && /sort|both/i.test(t) ? "thennow" : "story" }; }
function r_hidden(t, s, A){ return { tool: "cards", deck: "story" }; }
function r_expedition(t, s, A){
  var m;
  if((m = t.match(/Each square is (\d+)/i))) return { tool: "counter", grid: true, per: +m[1] };
  if(/checkpoint|map/i.test(t)) return { tool: "cards", deck: "mapkey" };
  if(/pack|forecast|bag|cold|windy/i.test(t)) return { tool: "cards", deck: "weather" };
  if(/later than|route card/i.test(t)) return { tool: "cards", deck: "hazards" };
  if(/km|pm|am|minute|hour/i.test(t)) return { tool: "clock", start: timesOf(t) || "1:00", step: 15 };
  return { tool: "cards", deck: "hazards" };
}
function r_adventure(t, s, A){
  if(/breath/i.test(t)) return { tool: "breathe" };
  if(/zone|never climbed/i.test(t)) return { tool: "cards", deck: "zones" };
  if(/heart is thumping|could help/i.test(t)) return { tool: "breathe" };
  if(/kit|clip|instructor|in charge|order/i.test(t)) return { tool: "cards", deck: "safety" };
  return { tool: "cards", deck: "zones" };
}
function r_move(t, s, A){
  if(/steadiest|one leg|balance|land|knees/i.test(t)) return { tool: "frame", mode: "tip" };
  if(/order|steps|throw|laces/i.test(t)) return { tool: "cards", deck: "steps" };
  return { tool: "cards", deck: "moves" };
}
function r_helps(t, s, A){
  if(/order|steps/i.test(t)) return { tool: "cards", deck: "steps" };
  if(/practice plan|first step|small/i.test(t)) return { tool: "cards", deck: "steps" };
  if(/warm up/i.test(t)) return { tool: "cards", deck: "warmups" };
  return { tool: "cards", deck: "helpers" };
}
function r_careers(t, s, A){
  var m;
  if((m = t.match(/(\d+)\s+hours a week,\s*over\s+(\d+)\s+days/i))) return { tool: "array", share: +m[1], k: +m[2] };
  if(/question/i.test(t)) return { tool: "cards", deck: "questions" };
  if(/loud|busy|break/i.test(t)) return { tool: "breathe" };
  if(/order|plan/i.test(t)) return { tool: "cards", deck: "steps" };
  return { tool: "cards", deck: "jobs" };
}
function r_travel(t, s, A){
  if(/GBP|cost|single|return|ticket/i.test(t)) return { tool: /how much|cost/i.test(t) ? "money" : "cards", deck: "tickets" };
  if(/11pm|10\.30|last bus|time/i.test(t)) return { tool: "clock", start: timesOf(t) || "10:30", step: 15 };
  if(/order|catching a bus/i.test(t)) return { tool: "cards", deck: "steps" };
  if(/turn up|calm/i.test(t)) return { tool: "breathe" };
  return { tool: "cards", deck: "transport" };
}
function r_signs(t, s, A){
  if(/timetable|bus take|bus from|column|What time/i.test(t)) return { tool: "clock", start: timesOf(t) || "9:00", step: 5 };
  if(/how many/i.test(t)) return { tool: "counter" };
  if(/road|corner|map/i.test(t)) return { tool: "cards", deck: "mapkey" };
  if(/turn up/i.test(t)) return { tool: "cards", deck: "steps" };
  return { tool: "cards", deck: "signs" };
}
function r_material(t, s, A){
  if(/how many/i.test(t)) return { tool: "counter" };
  if(/natural|made by people|raw/i.test(t)) return { tool: "cards", deck: "natural" };
  return { tool: "cards", deck: "materials" };
}
function r_yesno(t, s, A){
  if(/signal|tummy|feel it|body/i.test(t)) return { tool: "cards", deck: "signals" };
  if(/order|plan/i.test(t)) return { tool: "cards", deck: "steps" };
  return { tool: "cards", deck: "traffic" };
}
function r_group(t, s, A){
  if(/new paragraph|reasons to start/i.test(t)) return { tool: "cards", deck: "paragraph" };
  if(/order|sensible order/i.test(t)) return { tool: "cards", deck: "paragraph" };
  if(/fact file|box/i.test(t)) return { tool: "colour" };
  return { tool: "colour" };
}
function r_cformat(t, s, A){
  if(/letter|greeting|sign off|Dear/i.test(t)) return { tool: "cards", deck: "letter" };
  if(/instruction|steps|seed/i.test(t) && !/format is this/i.test(t)) return { tool: "cards", deck: "instructions" };
  return { tool: "cards", deck: "formats" };
}
function r_proof(t, s, A){ return r_caps(t, s, A); }

var RULES = {
  "times-facts": r_times, "core-times-table-gym": r_gym, "divisibility": r_div, "factors-multiples": r_factors,
  "measure-it": r_measure, "hot-or-not": r_temp, "read-the-scale": r_scale, "core-scale-spotter": r_scale,
  "capitals-stops": r_caps, "proofread": r_proof, "end-marks": r_marks,
  "main-idea": r_main, "between-lines": r_between, "prove-it": r_prove,
  "fact-check": r_fact, "says-who": r_fact,
  "belong-together": r_together, "paragraph-focus": r_together, "core-group-it": r_group,
  "link-words": r_links, "pick-format": r_format, "my-travelogue": r_format, "core-format-match": r_cformat,
  "signposts": r_sign, "core-marker-hunt": r_marker,
  "what-makes-it-stand": r_stand, "draw-like-an-architect": r_arch,
  "myths-then-and-now": r_myths, "hidden-messages": r_hidden,
  "design-an-expedition": r_expedition, "adventure-day": r_adventure, "move-balance-control": r_move, "what-helps-me-move": r_helps,
  "careers-fair-scout": r_careers, "career-explorer": r_careers, "getting-around": r_travel, "read-the-signs": r_signs,
  "what-is-it-made-of": r_material, "my-yes-my-no": r_yesno
};
var KINDS = ["lens", "array", "numline", "grid", "factor", "family", "scale", "clock", "counter", "money", "strip", "umbrella", "colour", "pointer", "factop", "cards", "frame", "views", "breathe", "keywords"];

function plan(id, s){
  id = String(id || "").replace(/^a2-/, "");
  var t = text(s.q), A = all(s), rule = RULES[id], p = null;
  /* a few things are the same wherever they turn up */
  if(/point back/i.test(t)) p = { tool: "pointer" };
  else if(/count the|how many triangles|how many bus stops|how many of the things/i.test(t)) p = { tool: "counter" };
  else if(rule) try{ p = rule(t, s, A); }catch(e){ p = null; }
  if(!p) p = { tool: "keywords" };
  if(p.tool === "colour" || p.tool === "umbrella" || p.tool === "pointer"){
    var ps = passage(s) || "";
    p.sentences = sentences(ps).slice(0, 8);
    if(!p.sentences.length){
      var src = (s.cards || []).map(function(c){ return text(c[0]); }).concat((s.items || []).map(text));
      if(!src.length) src = sentences(t).filter(function(x){ return !/\?$/.test(x) && !/^(Which|What|Why|How|Who|Where|When|Pick|Sort|Match|Put|Write|Copy|Finish)\b/.test(x); }).slice(0, 8);
      p.sentences = src.slice(0, 8);
    }
    if(p.tool === "pointer"){ p.words = (p.sentences.join(" ") || t).split(/\s+/).slice(0, 40); }
    /* nothing to colour: a picture question gets the magnifying lens, a paragraph question the paragraph cards */
    if(!p.sentences.length && p.tool !== "pointer") p = p.detective || p.tool === "umbrella" ? { tool: "lens" } : { tool: "cards", deck: "paragraph" };
  }
  return p;
}

W.LCTools = W.LCTools || {};
W.LCTools.plan = plan;
W.LCTools.kinds = KINDS;
W.LCTools._text = text;
})();
