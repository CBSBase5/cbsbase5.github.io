/* LC at home: small touches on activity pages (home and hangar).
   The engine's "Mission 2 of 4" label becomes a numbered bag picture, like the bags in a brick
   booklet, so there is less to read. Watches the page because the engine redraws as it goes. ASCII only. */
(function(){
"use strict";
function bag(n){
  return '<svg class="lch-bag" viewBox="0 0 46 54" aria-hidden="true"><path d="M7 17h32l4 34H3z" fill="#ef7724" stroke="#12304a" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<path d="M15 17v-5a8 8 0 0 1 16 0v5" fill="none" stroke="#12304a" stroke-width="2.4"/>' +
    '<text x="23" y="44" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="19" fill="#fff">' + n + '</text></svg>';
}
var ICON = {
  maths: '<svg viewBox="0 0 54 54" aria-hidden="true"><rect x="4" y="4" width="46" height="46" fill="#007291" stroke="#12304a" stroke-width="2.5"/><path d="M14 18h10M19 13v10M31 18h10M14 36l8-8M22 36l-8-8M31 33h10M31 39h10" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></svg>',
  eng: '<svg viewBox="0 0 54 54" aria-hidden="true"><rect x="4" y="4" width="46" height="46" fill="#ef7724" stroke="#12304a" stroke-width="2.5"/><path d="M12 38l8-22 8 22M15 31h10" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="37" cy="33" r="5.5" stroke="#fff" stroke-width="3.5" fill="none"/><path d="M42.5 27v11" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></svg>',
  home: '<svg viewBox="0 0 54 54" aria-hidden="true"><rect x="4" y="4" width="46" height="46" fill="#f4c430" stroke="#12304a" stroke-width="2.5"/><circle cx="27" cy="27" r="15" stroke="#12304a" stroke-width="3" fill="none"/><path d="M27 15l5 12-5 12-5-12z" fill="#12304a"/></svg>'
};
/* the start page gets the activity's name, with its subject square */
function title(){
  var sc = document.getElementById("startCard");
  if(!sc || sc.querySelector(".lch-title")) return;
  var b = document.body.className, k = /subj-maths/.test(b) ? "maths" : /subj-eng/.test(b) ? "eng" : "home";
  var name = (document.title || "").replace(/\s+-\s+.*$/, "");
  var t = document.createElement("div"); t.className = "lch-title";
  t.innerHTML = ICON[k] + "<h1></h1>"; t.querySelector("h1").textContent = name;
  sc.insertBefore(t, sc.firstChild);
}
function tidy(){
  title();
  var l = document.getElementById("chunkLabel");
  if(l && !l.querySelector(".lch-bag")){
    var m = /(\d+)\s*(?:of\s*(\d+))?/.exec(l.textContent || "");
    if(m){ l.setAttribute("data-lch", "1"); l.setAttribute("aria-label", "Part " + m[1] + (m[2] ? " of " + m[2] : "")); l.innerHTML = bag(m[1]); }
  }
}
function start(){
  tidy();
  try{ new MutationObserver(function(){ var l = document.getElementById("chunkLabel"); if(l && !l.querySelector(".lch-bag")) tidy(); })
    .observe(document.getElementById("egwApp") || document.body, { childList: true, subtree: true, characterData: true }); }catch(e){}
}
if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
