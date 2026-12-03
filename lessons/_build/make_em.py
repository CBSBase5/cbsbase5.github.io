#!/usr/bin/env python3
"""
Builds English and Maths lesson bank files (/lessons/l/<id>.js) from
compact specs in lessons/_build/em_specs/*.py (2 Dec 2026). Each spec
module has LESSONS = [dict, ...]. Any value written as J("...") is put
in the file as raw JavaScript (pictures from LART and EMART); everything
else is written as JSON. Same running order as every board lesson:
cover, warm up, hot take, hook, explore (three levels), explain, make it
together, real world, exit votes, the big question.

    python3 lessons/_build/make_em.py [spec ...]    ASCII only.
"""
import importlib.util, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "l")


class J(str):
    """raw JavaScript"""


def js(v, ind=2):
    pad = " " * ind
    if isinstance(v, J):
        return str(v)
    if isinstance(v, dict):
        if not v:
            return "{}"
        return "{\n" + ",\n".join(pad + "  " + json.dumps(k) + ": " + js(x, ind + 2) for k, x in v.items()) + "\n" + pad + "}"
    if isinstance(v, list):
        if not v:
            return "[]"
        return "[\n" + ",\n".join(pad + "  " + js(x, ind + 2) for x in v) + "\n" + pad + "]"
    return json.dumps(v, ensure_ascii=True)


HEAD = """/* ==========================================================
   Base 5 Lessons - %(subject)s: %(series)s, step %(step)s
   %(title)s. Lesson bank (2 Dec 2026): taught together on the
   board, with three levels on the working slides. Built by
   lessons/_build/make_em.py from em_specs/%(spec)s.py: edit the spec,
   not this file. ASCII only.
   ========================================================== */
(function(){
var A = window.LART, E = window.EMART, S = A.svg, T = A.T, P = A.person, I = A.icon;
var INK = "#0a2f38", TEAL = "#007291", ORANGE = "#ef7724", YELLOW = "#ffc247", PINK = "#e2557a", PURPLE = "#8a3fa0", BLUE = "#1f6fb8", GREEN = "#1e9e5a", CREAM = "#fffdf8", HL = "#ffe58a", HL2 = "#cdeefa", HL3 = "#f9d2dd";
function opt(inner, vb){ return S(vb || "-110 -120 220 150", inner); }
/* a real world scene: a street, someone using it, Bonnie, and the thing itself on a big tile */
function rw(ic){
  var g = A.scene(560, 420, { ground: 360, time: "day", sun: [490, 70] });
  g += '<g class="float"><circle cx="360" cy="190" r="96" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="5"/>' + I(ic, 360, 250, 1.5) + '</g>';
  g += P(150, 370, 1.35, { pose: "point", top: ORANGE, hat: "cap", hatCol: TEAL, mood: "happy" }) + A.bonnie(250, 366, 0.5, "happy");
  return S("0 0 560 420", g);
}
%(helpers)s
window.B5LESSON = %(body)s;
})();
"""


ICON_WORDS = [("pizza", "pizza"), ("chip", "pizza"), ("food", "pizza"), ("book", "book"), ("read", "book"), ("story", "book"), ("write", "pencil"), ("letter", "pencil"),
    ("diary", "pencil"), ("paragraph", "pencil"), ("punctuat", "pencil"), ("detective", "glass"), ("clue", "glass"), ("check", "glass"), ("say", "speech"), ("talk", "speech"),
    ("argument", "speech"), ("question", "speech"), ("hot", "thermo"), ("cold", "thermo"), ("degree", "thermo"), ("measure", "ruler"), ("ruler", "ruler"), ("metre", "ruler"),
    ("time", "clock"), ("hour", "clock"), ("minute", "clock"), ("late", "clock"), ("calculat", "calc"), ("sum", "calc"), ("times", "calc"), ("number", "calc"), ("house", "house"),
    ("room", "house"), ("home", "house"), ("carpet", "house"), ("paint", "house"), ("football", "ball"), ("ball", "ball"), ("sport", "ball"), ("money", "coin"), ("pound", "coin"),
    ("price", "coin"), ("wage", "coin"), ("bill", "coin"), ("bus", "bus"), ("train", "train"), ("walk", "walk"), ("bike", "bike"), ("cycl", "bike"), ("map", "map"), ("trip", "map"),
    ("road", "map"), ("journey", "map"), ("phone", "phone"), ("text", "phone"), ("online", "phone"), ("rain", "cloud"), ("weather", "cloud"), ("sea", "boat"), ("boat", "boat"),
    ("love", "heart"), ("friend", "heart"), ("win", "star"), ("best", "star"), ("calculator", "calc"), ("know", "glass"), ("trick", "star")]
FALLBACK = ["star", "bolt", "globe", "book", "heart", "clock"]


def pick_icon(text, avoid=None):
    t = (text or "").lower()
    for k, ic in ICON_WORDS:
        if k in t and ic != avoid:
            return ic
    for ic in FALLBACK[(len(t) % len(FALLBACK)):] + FALLBACK:
        if ic != avoid:
            return ic


TIER_DO = ["Hold up 1, 2 or 3 fingers for your level, then have a go in your head. Thumbs up when you have it.",
           "Pick a level, whisper your answer to the person next to you, then Jay picks someone to share.",
           "Have a go on paper or a mini whiteboard. Hold it up when Jay counts down from 3.",
           "Point at your level. First person to stand up with an answer gets to say it.",
           "Pick a level and say your answer out loud together when Jay says go. Then switch level and try another."]


def build(spec_name):
    path = os.path.join(HERE, "em_specs", spec_name + ".py")
    sp = importlib.util.spec_from_file_location(spec_name, path)
    mod = importlib.util.module_from_spec(sp)
    mod.J = J
    sys.modules[spec_name] = mod
    src = open(path).read()
    exec(compile(src, path, "exec"), mod.__dict__)
    n = 0
    for L in mod.LESSONS:
        body = {"id": L["id"], "title": L["title"], "mins": L.get("mins", 35), "levels": L.get("levels", getattr(mod, "LEVELS", ["Mild", "Medium", "Spicy"])),
                "cover": L["cover"], "words": L["words"], "warm": L["warm"], "opener": L["opener"], "objective": L["objective"]}
        secs = []
        for kind in ("hook", "explore", "explain"):
            s = L[kind]
            sec = {"kind": kind, "title": s["title"], "mins": s.get("mins", {"hook": 8, "explore": 13, "explain": 6}[kind]), "slides": s["slides"]}
            if s.get("check"):
                sec["check"] = s["check"]
            if s.get("deeper"):
                sec["deeper"] = s["deeper"]
            secs.append(sec)
        body["sections"] = secs
        w = body["warm"].get("wyr")
        if w and "artA" not in w:
            ia = pick_icon(w["a"]); ib = pick_icon(w["b"], ia)
            w["artA"] = J('opt(\'<g class="float">\' + I("%s", 0, 0, 1.4) + \'</g>\')' % ia); w["artB"] = J('opt(\'<g class="sway">\' + I("%s", 0, 0, 1.4) + \'</g>\')' % ib)
        k = 0
        for sec in secs:
            for sl in sec["slides"]:
                if isinstance(sl, dict) and sl.get("type") == "tiers" and "do" not in sl:
                    sl["do"] = TIER_DO[(k + len(L["id"])) % len(TIER_DO)]; k += 1
        rwd = L["realworld"]
        m = re.search(r'I\("([a-z]+)", 280, 3[0-9]0, 2\.[0-9]\)', str(rwd.get("art", "")))
        if m:
            rwd["art"] = J('rw("%s")' % m.group(1))
        mk = dict(L["make"])
        mk.setdefault("say", "Go round. Passing is fine.")
        body["make"] = mk
        body["realworld"] = L["realworld"]
        body["exit"] = L["exit"]
        body["driving"] = L["driving"]
        if L.get("surprise"):
            body["surprise"] = L["surprise"]
        out = HEAD % {"subject": mod.SUBJECT, "series": mod.SERIES, "step": L["step"], "title": L["title"], "spec": spec_name,
                      "helpers": getattr(mod, "HELPERS", ""), "body": js(body, 0)}
        bad = [c for c in out if ord(c) > 126]
        if bad:
            raise SystemExit("%s: non ASCII %r" % (L["id"], bad[:5]))
        open(os.path.join(OUT, L["id"] + ".js"), "w").write(out)
        n += 1
    print(spec_name, n, "lessons")


if __name__ == "__main__":
    for name in sys.argv[1:] or sorted(f[:-3] for f in os.listdir(os.path.join(HERE, "em_specs")) if f.endswith(".py") and not f.startswith("_")):
        build(name)
