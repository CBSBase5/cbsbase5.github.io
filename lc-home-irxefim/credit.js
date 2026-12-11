/* LC at home: the footer on every page (11 Dec 2026).
   The school's name (with its logo once the file is added as cbs-logo.png
   and LOGO below is set to true) and "Made by Jay". ASCII only. */
(function(){
"use strict";
var LOGO = false;   /* set to true once /lc-home-irxefim/cbs-logo.png is in place */
function add(){
  if(document.querySelector(".lc-credit")) return;
  var css = document.createElement("style");
  css.textContent =
    ".lc-credit{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;margin:28px auto 0;padding:16px 16px 22px;" +
    "border-top:2px solid var(--rule,#8fa9bb);max-width:960px;font:700 .95rem/1.2 var(--body,'Atkinson Hyperlegible',sans-serif);color:var(--ink2,#3d5a70)}" +
    ".lc-credit img{height:34px;width:auto;display:block}" +
    ".lc-credit .lc-by{font:800 1.15rem/1 var(--num,'Barlow Condensed',sans-serif);color:var(--ink,#12304a)}" +
    ".lc-credit svg{width:22px;height:16px;flex:none}" +
    "@media (max-width:700px){.lc-credit{margin-bottom:64px}}" +
    "@media print{.lc-credit{margin-bottom:0}}";
  document.head.appendChild(css);
  var f = document.createElement("footer");
  f.className = "lc-credit";
  f.innerHTML = (LOGO ? '<img src="/lc-home-irxefim/cbs-logo.png" alt="Chilton Bridge School">' : '<span>Chilton Bridge School</span>') +
    '<svg viewBox="0 0 22 16" aria-hidden="true"><rect x="4" y="1.5" width="4" height="3" fill="#f4c430" stroke="#12304a" stroke-width="1.3"/><rect x="14" y="1.5" width="4" height="3" fill="#f4c430" stroke="#12304a" stroke-width="1.3"/><rect x="1.5" y="4.5" width="19" height="10" fill="#f4c430" stroke="#12304a" stroke-width="1.5"/></svg>' +
    '<span class="lc-by">Made by Jay</span>';
  document.body.appendChild(f);
}
if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", add); else add();
})();
