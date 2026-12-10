/* LC at home: tidies an activity pack before it runs.
   The horror theme is taken out completely (it cannot be picked, and a fresh
   round never rotates onto it), and LC's starting theme becomes time travel.
   Nothing else in the pack changes. ASCII only. */
window.LCClean = {
  pack: function(cfg){
    if(!cfg) return cfg;
    if(cfg.themes && cfg.themes.horror){
      var th = {};
      Object.keys(cfg.themes).forEach(function(k){ if(k !== "horror") th[k] = cfg.themes[k]; });
      cfg.themes = th;
    }
    if(cfg.themes){
      var tf = {};
      Object.keys(cfg.themeFor || {}).forEach(function(k){ tf[k] = cfg.themeFor[k]; });
      tf.LC = cfg.themes.time ? "time" : Object.keys(cfg.themes)[0];
      cfg.themeFor = tf;
    }
    /* moving up by itself: a level waiting from a strong chunk last time (track.js) is put on the save now,
       before the engine reads it; the level list is kept so track.js knows what comes next */
    try{
      if(cfg.levels && cfg.id){ window.LCLEVELS = window.LCLEVELS || {}; window.LCLEVELS[cfg.id] = cfg.levels.map(function(l){ return l.id; }); }
      var up = JSON.parse(localStorage.getItem("b5.lchome.levelup.v1") || "{}"), lv = window.HQ && window.HQ.prefix === "b5.lchome." ? up[cfg.id] : null;
      if(lv){
        var k = "b5.lchome." + cfg.id + ".v1", stt = JSON.parse(localStorage.getItem(k) || "null");
        if(stt){ stt.level = lv; localStorage.setItem(k, JSON.stringify(stt)); }
        delete up[cfg.id]; localStorage.setItem("b5.lchome.levelup.v1", JSON.stringify(up));
      }
    }catch(e){}
    return cfg;
  }
};
