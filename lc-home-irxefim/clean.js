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
    return cfg;
  }
};
