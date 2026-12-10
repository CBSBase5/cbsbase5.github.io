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
function tidy(){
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
