/* LC at home: tells the shared activity scripts (in /egw/) whose space this is.
   Loaded first on every page in this folder. No sign in, no codes, nothing synced:
   progress stays on this device. world "SP" picks the calm space port look in the
   play and fun layers; helpers and note replace the school wording at the end of
   an activity. ASCII only. */
window.HQ = {
  who: "LC",
  prefix: "b5.lchome.",
  base: "/lc-home-irxefim/",
  hq: "Home base",
  readAloud: true,
  easyRead: true,
  jayView: false,
  world: "SP",
  sky: false,
  helpers: ["On my own", "With a grown up at home"],
  note: "This goes in today's message to Jay when you send it."
};
/* reading voice: the most natural English voice on the device (British first), or the one a grown up picked */
window.B5SPEAK_NICE = true;
window.B5SPEAK_KEY = "b5.lchome.voice.v1";
/* Preview for Jay (Dec 2026): open the page with ?preview (or ?preview=2026-12-14 to pretend it is that day).
   For the rest of that tab nothing is saved on the device (everything goes to this tab's session storage),
   the tour is skipped and a strip at the top says it is a preview. */
(function(){
  var m = /[?&]preview(?:=(\d{4}-\d\d-\d\d))?(?:&|$)/.exec(location.search), flag = null;
  try{
    if(m) sessionStorage.setItem("lch.preview", m[1] || "on");
    if(/[?&]endpreview(?:&|$)/.test(location.search)) sessionStorage.removeItem("lch.preview");
    flag = sessionStorage.getItem("lch.preview");
  }catch(e){ flag = null; }
  if(!flag) return;
  window.LCPREVIEW = true;
  if(flag !== "on") window.LCPREVIEW_DATE = flag;
  try{
    var S = Storage.prototype, ss = window.sessionStorage, ls = window.localStorage, g = S.getItem, st = S.setItem, rm = S.removeItem;
    S.getItem = function(k){ return g.call(this === ls ? ss : this, k); };
    S.setItem = function(k, v){ return st.call(this === ls ? ss : this, k, v); };
    S.removeItem = function(k){ return rm.call(this === ls ? ss : this, k); };
    st.call(ss, "b5.lchome.tour.v1", "1");
    if(g.call(ss, "b5.lc.read.v1") === null) st.call(ss, "b5.lc.read.v1", JSON.stringify({ on: false }));
    st.call(ss, "b5.lchome.readinit.v1", "1");
  }catch(e){}
  document.addEventListener("DOMContentLoaded", function(){
    var b = document.createElement("div");
    b.setAttribute("style", "position:sticky;top:0;z-index:2147483600;background:#f4c430;color:#12304a;border-bottom:2px solid #12304a;padding:8px 14px;font:700 16px/1.3 'Atkinson Hyperlegible',Verdana,sans-serif;display:flex;gap:12px;align-items:center;flex-wrap:wrap");
    b.innerHTML = "Preview" + (window.LCPREVIEW_DATE ? " of " + window.LCPREVIEW_DATE : "") + ". Nothing here is saved on this device. <a href=\"/lc-home-irxefim/?endpreview\" style=\"color:#12304a\">Leave preview</a>";
    document.body.insertBefore(b, document.body.firstChild);
  });
})();
/* read it to me starts switched on the first time this device opens the page; after that it is LC's choice */
(function(){
  try{
    if(!localStorage.getItem("b5.lchome.readinit.v1")){
      localStorage.setItem("b5.lchome.readinit.v1", "1");
      localStorage.setItem("b5.lc.read.v1", JSON.stringify({ on: true }));
    }
    var t = localStorage.getItem("b5.lchome.tint.v1");
    if(t) document.documentElement.setAttribute("data-tint", t);
  }catch(e){}
})();
