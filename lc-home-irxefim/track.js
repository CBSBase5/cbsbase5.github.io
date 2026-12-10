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
  try{ var day = D.record(sum, SUBJ[m[1]], new Date()); if(day) refresh(day); }catch(e){}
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
  ".lch-home{position:fixed;right:14px;bottom:14px;z-index:2147482400;display:flex;align-items:center;gap:10px;padding:8px 16px 8px 8px;border-radius:999px;" +
    "background:#fffdf8;color:#0a2f38;border:3px solid #007291;box-shadow:0 4px 0 #0a2f38;font:700 1.05rem/1 'Atkinson Hyperlegible',Verdana,sans-serif;text-decoration:none}" +
  ".lch-home svg{width:40px;height:40px}" +
  ".lch-toast{position:fixed;left:50%;bottom:86px;transform:translateX(-50%);z-index:2147482600;width:min(92vw,420px);background:#fffdf8;color:#0a2f38;" +
    "border:3px solid #ef7724;border-radius:22px 18px 24px 16px;box-shadow:0 8px 24px rgba(10,47,56,.25);padding:16px 18px;display:flex;gap:14px;align-items:center;" +
    "font:700 1.15rem/1.4 'Atkinson Hyperlegible',Verdana,sans-serif;animation:lchUp .5s ease}" +
  ".lch-toast svg{width:64px;height:64px;flex:none}" +
  ".lch-toast .lch-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}" +
  ".lch-toast a,.lch-toast button{font:inherit;font-size:1rem;border-radius:999px;padding:9px 16px;border:3px solid #007291;cursor:pointer;text-decoration:none}" +
  ".lch-toast a{background:#007291;color:#fffdf8}.lch-toast button{background:#fffdf8;color:#007291}" +
  "@keyframes lchUp{from{opacity:0;transform:translate(-50%,20px)}to{opacity:1;transform:translate(-50%,0)}}" +
  ".lch-mic{display:inline-flex;align-items:center;gap:8px;margin:8px 0 0;padding:8px 14px 8px 10px;border-radius:999px;border:3px solid #007291;background:#fffdf8;color:#007291;" +
    "font:700 1rem/1 'Atkinson Hyperlegible',Verdana,sans-serif;cursor:pointer}" +
  ".lch-mic svg{width:22px;height:22px}.lch-mic.on{background:#007291;color:#fffdf8}" +
  "@media (prefers-reduced-motion:reduce){.lch-toast{animation:none}}";
(d.head || d.documentElement).appendChild(css);

var BAG = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 22h36l4 34H10z" fill="#ef7724" stroke="#0a2f38" stroke-width="3" stroke-linejoin="round"/>' +
  '<path d="M24 22v-6a8 8 0 0 1 16 0v6" fill="none" stroke="#0a2f38" stroke-width="3"/><rect x="22" y="34" width="20" height="12" rx="2" fill="#007291"/>' +
  '<circle cx="27" cy="34" r="3" fill="#007291"/><circle cx="37" cy="34" r="3" fill="#007291"/></svg>';
function ring(frac){
  var r = 15, c = 2 * Math.PI * r, f = Math.max(0, Math.min(1, frac));
  return '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="' + r + '" fill="#fef8f4" stroke="#e3ddd2" stroke-width="6"/>' +
    '<circle cx="20" cy="20" r="' + r + '" fill="none" stroke="#007291" stroke-width="6" stroke-linecap="round" stroke-dasharray="' + (c * f).toFixed(1) + ' ' + c.toFixed(1) + '" transform="rotate(-90 20 20)"/>' +
    '<path d="M13 22l7-6 7 6v6h-14z" fill="#ef7724"/></svg>';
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
    toast(ring(1) + '<div>That is your three hours. Brilliant.<div class="lch-row"><a href="/lc-home-irxefim/">Home</a><button type="button">Keep going</button></div></div>');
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
