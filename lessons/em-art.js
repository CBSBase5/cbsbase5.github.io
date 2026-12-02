/* ==========================================================
   Base 5 Lessons - English and Maths drawing kit (2 Dec 2026)
   Small pictures the English and Maths board lessons share,
   all drawn in code. Uses window.LART. ASCII only.
     page(w, h, o)     a sheet of text: o.title, o.paras [html], o.hl { index: colour },
                       o.tag (a sticky label), o.font (px)
     note(x, y, w, h, html, fill, rot)   a sticky note with wrapped text
     line(min, max, o) a number line: o.w, o.marks [[value, label, colour]], o.step
     bar(parts, o)     a bar model: parts [[size, label, colour]], o.w, o.total
     thermo(t, o)      a thermometer reading t (C), o.min, o.max
     ruler(len, o)     a ruler in cm with an object o.obj cm long
     grid(w, h, u)     squared paper
   ========================================================== */
(function(){
"use strict";
var A = window.LART, INK = "#0a2f38", CREAM = "#fffdf8", FONT = "Atkinson Hyperlegible,Verdana,sans-serif";
function esc(s){ return String(s); }
function fo(x, y, w, h, html, px, extra){
  return '<foreignObject x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"><div xmlns="http://www.w3.org/1999/xhtml" style="font:' + (px || 28) + 'px ' + FONT + ';color:' + INK + ';line-height:1.3;' + (extra || "") + '">' + html + '</div></foreignObject>';
}
function page(w, h, o){
  o = o || {};
  var g = '<rect x="10" y="14" width="' + (w - 20) + '" height="' + (h - 20) + '" rx="18" fill="' + INK + '"/><rect x="0" y="0" width="' + (w - 20) + '" height="' + (h - 20) + '" rx="18" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="4"/>';
  var y = 30, px = o.font || 36;
  if(o.title){ g += fo(36, y - 6, w - 90, px * 2, '<b style="font-family:Archivo,Arial Black,sans-serif;font-size:' + (px + 6) + 'px">' + o.title + '</b>', px); y += px * 1.9; }
  var html = (o.paras || []).map(function(p, i){
    var c = o.hl && o.hl[i];
    return '<p style="margin:0 0 ' + Math.round(px * 0.5) + 'px;padding:4px 8px;border-radius:8px;' + (c ? 'background:' + c + ';box-shadow:inset 6px 0 0 ' + INK + ';' : '') + '">' + p + '</p>';
  }).join("");
  g += fo(30, y, w - 80, h - y - 30, html, px);
  if(o.tag) g += A.card(w - 170, 34, 230, 54, o.tag, 24, "#ffc247", 4);
  return A.svg("0 0 " + w + " " + h, g);
}
function note(x, y, w, h, html, fill, rot, px){
  return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ')"><rect x="6" y="8" width="' + w + '" height="' + h + '" rx="10" fill="' + INK + '" opacity=".25"/><rect width="' + w + '" height="' + h + '" rx="10" fill="' + (fill || "#ffe58a") + '" stroke="' + INK + '" stroke-width="3"/>' + fo(14, 12, w - 28, h - 20, html, px || 28) + '</g>';
}
function line(min, max, o){
  o = o || {};
  var w = o.w || 1200, x0 = 60, x1 = w - 60, step = o.step || 1, sc = (x1 - x0) / (max - min), g = '<rect width="' + w + '" height="260" fill="' + (o.bg || "#e0ecf8") + '" rx="20"/>';
  g += '<path d="M' + (x0 - 20) + ' 150H' + (x1 + 20) + '" stroke="' + INK + '" stroke-width="6"/>';
  for(var v = min; v <= max + 1e-9; v += step){ var x = x0 + (v - min) * sc; g += '<path d="M' + x + ' 132V168" stroke="' + INK + '" stroke-width="4"/>' + A.T(x, 210, String(Math.round(v * 100) / 100), 26, { a: "middle", b: 1 }); }
  (o.marks || []).forEach(function(m){ var x = x0 + (m[0] - min) * sc; g += '<path d="M' + x + ' 150V70" stroke="' + (m[2] || "#ef7724") + '" stroke-width="6"/><circle cx="' + x + '" cy="150" r="12" fill="' + (m[2] || "#ef7724") + '" stroke="' + INK + '" stroke-width="3"/>' + (m[1] ? A.card(x, 48, Math.max(90, m[1].length * 17), 48, m[1], 24, CREAM, 0) : ""); });
  return A.svg("0 0 " + w + " 260", g);
}
function bar(parts, o){
  o = o || {};
  var w = o.w || 1200, tot = parts.reduce(function(a, p){ return a + p[0]; }, 0), x = 40, sc = (w - 80) / tot, g = '<rect width="' + w + '" height="220" rx="20" fill="#e0ecf8"/>';
  parts.forEach(function(p){ var pw = p[0] * sc; g += '<rect x="' + x + '" y="70" width="' + pw + '" height="90" fill="' + (p[2] || "#bfe6ef") + '" stroke="' + INK + '" stroke-width="4"/>' + A.T(x + pw / 2, 126, p[1], 30, { a: "middle", f: 1 }); x += pw; });
  if(o.total) g += '<path d="M40 44H' + (w - 40) + '" stroke="' + INK + '" stroke-width="3"/><path d="M40 34v20M' + (w - 40) + ' 34v20" stroke="' + INK + '" stroke-width="3"/>' + A.card(w / 2, 40, Math.max(120, o.total.length * 18), 44, o.total, 24, CREAM, 0);
  return A.svg("0 0 " + w + " 220", g);
}
function thermo(t, o){
  o = o || {};
  var mn = o.min == null ? -10 : o.min, mx = o.max == null ? 40 : o.max, top = 40, bot = 420, sc = (bot - top) / (mx - mn), y = bot - (t - mn) * sc, g = '<rect width="300" height="520" rx="24" fill="#e0ecf8"/>';
  g += '<rect x="120" y="' + (top - 10) + '" width="40" height="' + (bot - top + 30) + '" rx="20" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="4"/><circle cx="140" cy="' + (bot + 40) + '" r="36" fill="#e2557a" stroke="' + INK + '" stroke-width="4"/>';
  g += '<rect x="130" y="' + y + '" width="20" height="' + (bot - y + 30) + '" fill="#e2557a"/>';
  for(var v = mn; v <= mx; v += 5){ var yy = bot - (v - mn) * sc; g += '<path d="M160 ' + yy + 'h' + (v % 10 === 0 ? 30 : 16) + '" stroke="' + INK + '" stroke-width="3"/>' + (v % 10 === 0 ? A.T(200, yy + 9, v + "", 26, { b: 1 }) : ""); }
  return A.svg("0 0 300 520", g);
}
function ruler(len, o){
  o = o || {};
  var u = o.u || 60, w = len * u + 80, g = '<rect width="' + w + '" height="260" rx="20" fill="#e0ecf8"/>';
  if(o.obj) g += '<rect x="40" y="40" width="' + (o.obj * u) + '" height="60" rx="14" fill="' + (o.col || "#ef7724") + '" stroke="' + INK + '" stroke-width="4"/>' + (o.label ? A.T(40 + o.obj * u / 2, 80, o.label, 26, { a: "middle", f: 1 }) : "");
  g += '<rect x="20" y="110" width="' + (len * u + 40) + '" height="110" rx="8" fill="#ffe58a" stroke="' + INK + '" stroke-width="4"/>';
  for(var i = 0; i <= len * 10; i++){ var x = 40 + i * u / 10, h = i % 10 === 0 ? 46 : i % 5 === 0 ? 32 : 20; g += '<path d="M' + x + ' 110v' + h + '" stroke="' + INK + '" stroke-width="' + (i % 10 === 0 ? 3 : 1.5) + '"/>' + (i % 10 === 0 ? A.T(x, 190, String(i / 10), 24, { a: "middle", b: 1 }) : ""); }
  return A.svg("0 0 " + w + " 260", g);
}
function grid(w, h, u){
  var g = '<rect width="' + w + '" height="' + h + '" fill="#f4f8fd"/>';
  for(var x = 0; x <= w; x += u) g += '<path d="M' + x + ' 0V' + h + '" stroke="#1f6fb8" stroke-opacity=".2" stroke-width="2"/>';
  for(var y = 0; y <= h; y += u) g += '<path d="M0 ' + y + 'H' + w + '" stroke="#1f6fb8" stroke-opacity=".2" stroke-width="2"/>';
  return g;
}
window.EMART = { page: page, note: note, line: line, bar: bar, thermo: thermo, ruler: ruler, grid: grid, fo: fo };
})();
