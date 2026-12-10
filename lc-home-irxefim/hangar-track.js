/* ==========================================================
   LC at home - hangar activity pages
   Watches the activity engine's saves (b5.lchangar.<id>.v1) and
   turns each finished chunk into a crate of parts for the
   hangar ship (b5.lchangar.crates.v1 = { earned, opened }).
   Keeps a small log of extra chunks for grown ups
   (b5.lchangar.log.v1 = { "YYYY-MM-DD": { chunks, secs } }).
   Nothing here touches the three hour day. ASCII only.
   ========================================================== */
(function(){
"use strict";
if(window.LCHangarTrack) return;
var d = document;
function readJ(k, dflt){ try{ return JSON.parse(localStorage.getItem(k) || "null") || dflt; }catch(e){ return dflt; } }
function writeJ(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
function today(){ return window.LCDay ? window.LCDay.today() : new Date().toISOString().slice(0, 10); }
var busy = false;
function onSave(k, v){
  if(busy) return;
  var m = /^b5\.lchangar\.(a2-[a-z0-9\-]+)\.v1$/.exec(k); if(!m) return;
  var st = null; try{ st = JSON.parse(v); }catch(e){ return; }
  if(!st || !st.summary) return;
  busy = true;
  try{
    var seen = readJ("b5.lchangar.seen.v1", {}), was = seen[m[1]] || { chunksDone: 0, secs: 0 };
    var cd = +st.summary.chunksDone || 0, secs = +st.summary.secs || 0;
    var fresh = secs < was.secs, addC = fresh ? 0 : Math.max(0, cd - was.chunksDone), addS = fresh ? 0 : Math.max(0, secs - was.secs);
    seen[m[1]] = { chunksDone: cd, secs: secs }; writeJ("b5.lchangar.seen.v1", seen);
    if(addC || addS){
      var log = readJ("b5.lchangar.log.v1", {}), t = today(); log[t] = log[t] || { chunks: 0, secs: 0 };
      log[t].chunks += addC; log[t].secs += addS; writeJ("b5.lchangar.log.v1", log);
    }
    if(addC){
      var cr = readJ("b5.lchangar.crates.v1", { earned: 0, opened: 0 }); cr.earned += addC; writeJ("b5.lchangar.crates.v1", cr);
      toast();
    }
  }catch(e){}
  busy = false;
}
try{
  var S = Storage.prototype, orig = S.setItem;
  S.setItem = function(k, v){ orig.apply(this, arguments); try{ if(this === window.localStorage || window.LCPREVIEW) onSave(String(k), String(v)); }catch(e){} };
}catch(e){}

var CRATE = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 22l24-10 24 10v28l-24 10-24-10z" fill="#c99a5b" stroke="#12304a" stroke-width="3" stroke-linejoin="round"/>' +
  '<path d="M8 22l24 10 24-10M32 32v28" fill="none" stroke="#12304a" stroke-width="3" stroke-linejoin="round"/><path d="M20 17l24 10" stroke="#12304a" stroke-width="3"/></svg>';
function toast(){
  if(!d.body) return;
  var old = d.querySelector(".lch-toast"); if(old) old.remove();
  var t = d.createElement("div"); t.className = "lch-toast"; t.setAttribute("role", "status");
  t.innerHTML = CRATE + '<div>A crate is ready.<div class="lch-row"><a href="/lc-home-irxefim/hangar.html">Open it</a><button type="button">Keep going</button></div></div>';
  d.body.appendChild(t); t.querySelector("button").onclick = function(){ t.remove(); };
}
var css = d.createElement("style");
css.textContent =
  ".lch-hangar{position:fixed;right:14px;bottom:14px;z-index:2147482400;display:flex;align-items:center;gap:10px;padding:6px 16px 6px 6px;background:#f4f8fb;color:#12304a;border:2px solid #12304a;box-shadow:0 4px 0 #12304a;font:800 1.4rem/1 'Barlow Condensed','Arial Narrow',sans-serif;text-decoration:none}" +
  ".lch-hangar svg{width:42px;height:42px}" +
  ".lch-toast{position:fixed;left:50%;bottom:86px;transform:translateX(-50%);z-index:2147482600;width:min(92vw,440px);background:#f4f8fb;color:#12304a;border:2px solid #12304a;box-shadow:8px 8px 0 #8fa9bb;padding:14px 16px;display:flex;gap:14px;align-items:center;font:800 1.5rem/1.2 'Barlow Condensed','Arial Narrow',sans-serif}" +
  ".lch-toast svg{width:64px;height:64px;flex:none}.lch-toast .lch-row{display:flex;gap:10px;flex-wrap:wrap;margin-top:10px}" +
  ".lch-toast a,.lch-toast button{font:700 1.05rem/1 'Atkinson Hyperlegible',Verdana,sans-serif;padding:10px 16px;border:2px solid #12304a;box-shadow:0 3px 0 #12304a;cursor:pointer;text-decoration:none}" +
  ".lch-toast a{background:#ef7724;color:#fff}.lch-toast button{background:#f4f8fb;color:#12304a}";
(d.head || d.documentElement).appendChild(css);
function start(){
  var a = d.createElement("a"); a.className = "lch-hangar"; a.href = "/lc-home-irxefim/hangar.html";
  a.innerHTML = CRATE + "<span>Hangar</span>"; d.body.appendChild(a);
}
if(d.readyState === "loading") d.addEventListener("DOMContentLoaded", start); else start();
window.LCHangarTrack = { toast: toast };
})();
