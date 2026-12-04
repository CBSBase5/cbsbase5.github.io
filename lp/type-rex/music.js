/* ==========================================================
   Type Rex - the race soundtrack (Web Audio, no files)
   A synthwave loop in A minor (Am F C G) that builds with the race:
     always      kick, bass, pad
     close race  + hats
     boss race   + snare
     final straight + hats, snare, arp, and the tempo lifts
   TypeRexMusic.layers(state) / bpm(state) / notes(step, bar, layers)
     the pattern, testable in Node
   TypeRexMusic.start(ac) / set(state) / stop() / current() / playing()
     the player, in the browser; quiet under everything else
   ASCII only.
   ========================================================== */
(function(root){
"use strict";
var CHORDS = [
  { root: 0, tones: [0, 3, 7] },     /* Am */
  { root: -4, tones: [-4, 0, 3] },   /* F  */
  { root: 3, tones: [3, 7, 10] },    /* C  */
  { root: -2, tones: [-2, 2, 5] }    /* G  */
];
function f(n){ return 110 * Math.pow(2, n / 12); }

function layers(s){
  s = s || {};
  var L = ["kick", "bass", "pad"];
  if(s.close || s.final) L.push("hats");
  if(s.boss || s.final) L.push("snare");
  if(s.final) L.push("arp");
  return L;
}
function bpm(s){ return s && s.final ? 124 : 112; }

function notes(step, bar, L){
  var ch = CHORDS[((bar % 4) + 4) % 4], out = [], on = function(x){ return L.indexOf(x) >= 0; };
  if(on("kick") && step % 4 === 0) out.push({ inst: "kick", freq: 55, dur: 0.25 });
  if(on("snare") && (step === 4 || step === 12)) out.push({ inst: "snare", freq: 200, dur: 0.18 });
  if(on("hats") && step % 4 === 2) out.push({ inst: "hat", freq: 4000, dur: 0.05 });
  if(on("bass") && step % 2 === 0) out.push({ inst: "bass", freq: f(ch.root + (step % 4 === 0 ? -12 : 0)), dur: 0.18 });
  if(on("pad") && step === 0) ch.tones.forEach(function(tn){ out.push({ inst: "pad", freq: f(tn + 12), dur: 1.9 }); });
  if(on("arp")) out.push({ inst: "arp", freq: f(ch.tones[step % 3] + (step >= 8 ? 36 : 24)), dur: 0.1 });
  return out;
}

/* ---------------- the player (browser only) ---------------- */
var P = { ac: null, out: null, timer: null, next: 0, step: 0, bar: 0, state: {}, on: false, noise: null };
function noiseBuf(ac){
  if(P.noise) return P.noise;
  var b = ac.createBuffer(1, ac.sampleRate * 0.3, ac.sampleRate), d = b.getChannelData(0);
  for(var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  P.noise = b; return b;
}
function env(g, t, peak, dur, attack){
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + (attack || 0.005));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
}
function play(n, t){
  var ac = P.ac, g = ac.createGain(); g.connect(P.out);
  if(n.inst === "kick"){
    var o = ac.createOscillator(); o.type = "sine"; o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
    env(g, t, 0.9, n.dur); o.connect(g); o.start(t); o.stop(t + n.dur + 0.05);
  }else if(n.inst === "snare" || n.inst === "hat"){
    var s = ac.createBufferSource(), hp = ac.createBiquadFilter(); s.buffer = noiseBuf(ac);
    hp.type = "highpass"; hp.frequency.value = n.inst === "hat" ? 7000 : 1500;
    env(g, t, n.inst === "hat" ? 0.18 : 0.4, n.dur); s.connect(hp); hp.connect(g); s.start(t); s.stop(t + n.dur + 0.05);
  }else{
    var o2 = ac.createOscillator(), lp = ac.createBiquadFilter();
    o2.type = n.inst === "bass" ? "sawtooth" : n.inst === "arp" ? "square" : "triangle";
    o2.frequency.setValueAtTime(n.freq, t);
    lp.type = "lowpass"; lp.frequency.value = n.inst === "bass" ? 600 : n.inst === "arp" ? 2600 : 1800;
    env(g, t, n.inst === "bass" ? 0.35 : n.inst === "arp" ? 0.07 : 0.06, n.dur, n.inst === "pad" ? 0.3 : 0.008);
    o2.connect(lp); lp.connect(g); o2.start(t); o2.stop(t + n.dur + 0.05);
  }
}
function tick(){
  var ac = P.ac; if(!ac || !P.on) return;
  var L = layers(P.state), stepDur = 60 / bpm(P.state) / 4;
  while(P.next < ac.currentTime + 0.12){
    notes(P.step, P.bar, L).forEach(function(n){ try{ play(n, P.next); }catch(e){} });
    P.next += stepDur; P.step++;
    if(P.step === 16){ P.step = 0; P.bar = (P.bar + 1) % 4; }
  }
}
function start(ac){
  if(P.on || !ac) return;
  try{
    P.ac = ac; P.out = ac.createGain(); P.out.gain.value = 0.0001; P.out.connect(ac.destination);
    P.out.gain.setTargetAtTime(0.09, ac.currentTime, 0.3);
    P.next = ac.currentTime + 0.05; P.step = 0; P.bar = 0; P.on = true;
    P.timer = setInterval(tick, 25);
  }catch(e){ P.on = false; }
}
function stop(){
  if(!P.on) return;
  P.on = false; clearInterval(P.timer);
  var out = P.out, ac = P.ac;
  try{ out.gain.setTargetAtTime(0.0001, ac.currentTime, 0.15); setTimeout(function(){ try{ out.disconnect(); }catch(e){} }, 900); }catch(e){}
}
function set(s){ P.state = s || {}; }

var TypeRexMusic = { layers: layers, bpm: bpm, notes: notes, start: start, stop: stop, set: set,
  current: function(){ return layers(P.state); }, playing: function(){ return P.on; } };
if(typeof module !== "undefined" && module.exports) module.exports = TypeRexMusic;
else root.TypeRexMusic = TypeRexMusic;
})(this);
