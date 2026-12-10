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
