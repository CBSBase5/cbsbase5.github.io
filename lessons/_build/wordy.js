/* Lists the wordiest board slides across every lesson (3 Dec 2026): words a
   student has to read before anything is revealed (title, text, points, question,
   options, three level questions). Reveal text (why, answers, flips) is not counted.
   node lessons/_build/wordy.js [limit]    ASCII only. */
var fs = require("fs"), path = require("path"), vm = require("vm");
var dir = path.join(__dirname, "..", "l"), LIM = +(process.argv[2] || 38), out = [];
var stub = new Proxy(function(){ return ""; }, { get: function(t, k){ return k === "skins" ? ["", "", "", ""] : stub; }, apply: function(){ return ""; } });
function words(x){ return String(x || "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length; }
fs.readdirSync(dir).filter(function(f){ return /\.js$/.test(f); }).forEach(function(f){
  var ctx = { window: { LART: stub, EMART: stub } }; vm.createContext(ctx);
  try{ vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), ctx); }catch(e){ console.log("skip", f, e.message); return; }
  var L = ctx.window.B5LESSON;
  (L.sections || []).forEach(function(sec, si){ (sec.slides || []).forEach(function(sl, i){
    var isShow = !sl.type || sl.type === "show", tw = words(sl.text);
    if(isShow){ var pw = (sl.pts || []).reduce(function(a, p){ return a + words(p); }, 0); tw = (tw + pw > 25) ? (sl.pts && sl.pts.length ? 0 : Math.min(tw, 25)) : tw; }
    var n = words(sl.title) + tw + words(sl.q) + words(sl.take) + (sl.pts || []).reduce(function(a, p){ return a + words(p); }, 0) +
      (sl.opts || []).reduce(function(a, o){ return a + words(o.t || o); }, 0) + (sl.tiers || []).reduce(function(a, t){ return a + words(t.q); }, 0) / 3 +
      (sl.cards || []).reduce(function(a, c){ return a + words(c.t); }, 0) * 0.5;
    if(n > LIM) out.push([Math.round(n), f.replace(".js", "") + " s" + si + "." + i + " " + (sl.type || "show") + " " + String(sl.title || sl.take || "").slice(0, 40)]);
  }); });
});
out.sort(function(a, b){ return b[0] - a[0]; }).forEach(function(x){ console.log(x[0] + "\t" + x[1]); });
console.log(out.length + " slides over " + LIM + " words");
