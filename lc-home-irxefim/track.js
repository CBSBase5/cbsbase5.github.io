/* ==========================================================
   LC at home - on every activity page
   1. Watches the activity engine's saves and adds them to
      today's log (LCDay), so learning time, chunks, LC's own
      words and what he made all reach the evidence email.
   2. A small Home button that fills up with today's time.
   3. A calm note when a new bag of bricks is ready.
   4. "Speak it": a microphone beside every typing box, where
      the browser can turn speech into words (Chrome, Edge).
      Tablet and phone keyboards have their own microphone.
   Loaded before /egw/engine.js. ASCII only.
   ========================================================== */
(function(){
"use strict";
if(window.LCTrack || !window.LCDay) return;
var D = window.LCDay, PRE = "b5.lchome.", d = document;
var SUBJ = {};
var P = window.LCPLAN || {};
Object.keys(P).forEach(function(s){ (P[s] || []).forEach(function(it){ SUBJ[it.id] = s; }); });

/* ---------- 1. the engine's saves ---------- */
var busy = false, lastFree = null, lastTotal = null;
function onSave(k, v){
  if(busy) return;
  /* the engine saves Autumn 2 activities as b5.lchome.a2-<id>.v1 */
  var m = /^b5\.lchome\.(?:a2-)?([a-z0-9\-]+)\.v1$/.exec(k);
  if(!m || !SUBJ[m[1]]) return;
  var st = null; try{ st = JSON.parse(v); }catch(e){ return; }
  if(!st || !st.summary) return;
  var sum = {}; Object.keys(st.summary).forEach(function(x){ sum[x] = st.summary[x]; }); sum.id = m[1];
  busy = true;
  try{ var day = D.record(sum, SUBJ[m[1]]); if(day) refresh(day); }catch(e){}
  /* a strong chunk moves the activity up a level next time it opens (clean.js applies it) */
  try{
    var LV = "b5.lchome.chunks.v1", UP = "b5.lchome.levelup.v1";
    var prev = JSON.parse(localStorage.getItem(LV) || "{}"), up = JSON.parse(localStorage.getItem(UP) || "{}");
    var cfgLv = window.LCLEVELS && window.LCLEVELS[st.summary.id] || ["mild", "medium", "spicy"];
    var nl = D.levelUp(prev[st.summary.id], st.summary, cfgLv);
    prev[st.summary.id] = st.summary.chunkStates || [];
    localStorage.setItem(LV, JSON.stringify(prev));
    if(nl){ up[st.summary.id] = nl; localStorage.setItem(UP, JSON.stringify(up)); }
  }catch(e){}
  busy = false;
}
try{
  var S = window.Storage && Storage.prototype, orig = S && S.setItem;
  if(orig){
    S.setItem = function(k, v){
      orig.apply(this, arguments);
      try{ if(this === window.localStorage) onSave(String(k), String(v)); }catch(e){}
    };
  }
}catch(e){}

/* ---------- 2 and 3. the Home button and the bag note ---------- */
var css = d.createElement("style");
css.textContent =
  ".lch-home{position:fixed;right:14px;bottom:14px;z-index:2147482400;display:flex;align-items:center;gap:10px;padding:6px 16px 6px 6px;" +
    "background:#f4f8fb;color:#12304a;border:2px solid #12304a;box-shadow:0 4px 0 #12304a;font:800 1.4rem/1 'Barlow Condensed','Arial Narrow',sans-serif;text-decoration:none}" +
  ".lch-home svg{width:44px;height:44px}" +
  ".lch-toast{position:fixed;left:50%;bottom:86px;transform:translateX(-50%);z-index:2147482600;width:min(92vw,440px);background:#f4f8fb;color:#12304a;" +
    "border:2px solid #12304a;box-shadow:8px 8px 0 #8fa9bb;padding:14px 16px;display:flex;gap:14px;align-items:center;" +
    "font:800 1.5rem/1.2 'Barlow Condensed','Arial Narrow',sans-serif;animation:lchUp .4s ease}" +
  ".lch-toast svg{width:64px;height:64px;flex:none}" +
  ".lch-toast .lch-row{display:flex;gap:10px;flex-wrap:wrap;margin-top:10px}" +
  ".lch-toast a,.lch-toast button{font:700 1.05rem/1 'Atkinson Hyperlegible',Verdana,sans-serif;padding:10px 16px;border:2px solid #12304a;box-shadow:0 3px 0 #12304a;cursor:pointer;text-decoration:none}" +
  ".lch-toast a{background:#ef7724;color:#fff}.lch-toast button{background:#f4f8fb;color:#12304a}" +
  "@keyframes lchUp{from{opacity:0;transform:translate(-50%,16px)}to{opacity:1;transform:translate(-50%,0)}}" +
  ".lch-mic{display:inline-flex;align-items:center;gap:8px;margin:8px 0 0;padding:8px 14px 8px 10px;border:2px solid #12304a;background:#f4f8fb;color:#12304a;box-shadow:0 3px 0 #12304a;" +
    "font:700 1rem/1 'Atkinson Hyperlegible',Verdana,sans-serif;cursor:pointer}" +
  ".lch-mic svg{width:22px;height:22px}.lch-mic.on{background:#007291;color:#fff}" +
  "@media (prefers-reduced-motion:reduce){.lch-toast{animation:none}}";
(d.head || d.documentElement).appendChild(css);

var BAG = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 22h36l4 34H10z" fill="#ef7724" stroke="#12304a" stroke-width="3" stroke-linejoin="round"/>' +
  '<path d="M24 22v-6a8 8 0 0 1 16 0v6" fill="none" stroke="#12304a" stroke-width="3"/></svg>';
function ring(frac){
  /* a brick that fills from the bottom as today's three hours add up */
  var f = Math.max(0, Math.min(1, frac)), h = 26 * f;
  return '<svg viewBox="0 0 44 44" aria-hidden="true"><rect x="5" y="12" width="34" height="26" fill="#f4f8fb" stroke="#12304a" stroke-width="2"/>' +
    '<rect x="6" y="' + (37 - h).toFixed(1) + '" width="32" height="' + h.toFixed(1) + '" fill="#007291"/>' +
    '<rect x="9" y="6" width="9" height="7" fill="#f4f8fb" stroke="#12304a" stroke-width="2"/><rect x="26" y="6" width="9" height="7" fill="#f4f8fb" stroke="#12304a" stroke-width="2"/></svg>';
}
var homeBtn = null;
function mountHome(){
  if(homeBtn || !d.body) return;
  homeBtn = d.createElement("a");
  homeBtn.className = "lch-home";
  homeBtn.href = "/lc-home-irxefim/";
  homeBtn.setAttribute("aria-label", "Home base");
  d.body.appendChild(homeBtn);
  refresh(D.load(D.dayKey(new Date())));
}
function toast(html, ms){
  var old = d.querySelector(".lch-toast"); if(old) old.remove();
  var t = d.createElement("div"); t.className = "lch-toast"; t.setAttribute("role", "status");
  t.innerHTML = html; d.body.appendChild(t);
  var no = t.querySelector("button"); if(no) no.onclick = function(){ t.remove(); };
  if(ms) setTimeout(function(){ if(t.parentNode) t.remove(); }, ms);
}
function refresh(day){
  var free = D.bagsFree(day), tot = D.total(day);
  if(homeBtn) homeBtn.innerHTML = ring(tot / D.DAY_GOAL) + "<span>Home</span>";
  if(lastFree !== null && free > lastFree && d.body){
    toast(BAG + '<div>A bag of bricks is ready.<div class="lch-row"><a href="/lc-home-irxefim/port.html">Build now</a><button type="button">Keep going</button></div></div>');
  }else if(lastTotal !== null && lastTotal < D.DAY_GOAL && tot >= D.DAY_GOAL && d.body){
    toast(ring(1) + '<div>Today is built. Three hours.<div class="lch-row"><a href="/lc-home-irxefim/">Home</a><button type="button">Keep going</button></div></div>');
  }
  lastFree = free; lastTotal = tot;
}

/* ---------- 4. speak it ---------- */
var REC = window.SpeechRecognition || window.webkitSpeechRecognition;
var MIC = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4M8 21h8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
function addMic(box){
  if(!REC || box.getAttribute("data-lch-mic")) return;
  box.setAttribute("data-lch-mic", "1");
  var b = d.createElement("button");
  b.type = "button"; b.className = "lch-mic"; b.innerHTML = MIC + "<span>Speak it</span>";
  var rec = null;
  b.onclick = function(){
    if(rec){ try{ rec.stop(); }catch(e){} return; }
    try{ rec = new REC(); }catch(e){ return; }
    rec.lang = "en-GB"; rec.interimResults = false; rec.maxAlternatives = 1;
    rec.onresult = function(ev){
      var said = ""; for(var i = ev.resultIndex; i < ev.results.length; i++) said += ev.results[i][0].transcript;
      said = said.trim(); if(!said) return;
      box.value = (box.value ? box.value.replace(/\s+$/, "") + " " : "") + said;
      box.dispatchEvent(new Event("input", { bubbles: true }));
    };
    rec.onend = rec.onerror = function(){ rec = null; b.classList.remove("on"); b.querySelector("span").textContent = "Speak it"; };
    b.classList.add("on"); b.querySelector("span").textContent = "Listening... tap to stop";
    try{ rec.start(); }catch(e){ rec = null; b.classList.remove("on"); }
  };
  box.parentNode.insertBefore(b, box.nextSibling);
}
function scan(){
  [].forEach.call(d.querySelectorAll("textarea, input[type=text]:not([inputmode=numeric]):not([inputmode=decimal])"), function(box){
    if(box.offsetParent !== null || box.type === "textarea") addMic(box);
  });
}

function start(){
  mountHome();
  if(REC){ scan(); try{ new MutationObserver(function(){ scan(); }).observe(d.body, { childList: true, subtree: true }); }catch(e){} }
}
if(d.readyState === "loading") d.addEventListener("DOMContentLoaded", start); else start();
window.LCTrack = { refresh: refresh };
})();
