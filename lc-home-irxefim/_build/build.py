"""
LC at home: builds the activity pages and the plan.

Run from the repo root:  python3 lc-home-irxefim/_build/build.py

Reads the Autumn 2 plan (data/a2/_build/plan.py) and takes every activity
that covers one of LC's milestones, plus LC's core target activities.
Writes:
  lc-home-irxefim/plan.js           window.LCPLAN, by subject, core first
  lc-home-irxefim/a2-<slug>.html    one calm page per activity
Do not edit the generated files by hand. ASCII only.
"""
import hashlib, html, json, os, sys
sys.dont_write_bytecode = True

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
HOME = "lc-home-irxefim"
BASE = "/" + HOME + "/"
sys.path.insert(0, os.path.join(ROOT, "data", "a2", "_build"))
import plan  # noqa: E402

WHO = "LC"
SUBJ = {"English": "english", "Maths": "maths"}


def subj_of(name):
    return SUBJ.get(name, "pillar")


def acts():
    core = [(c[0], c[1], c[2]) for c in plan.CORE if WHO in c[4]]
    rest = [(a[0], a[1], a[2]) for a in plan.ACTS if any(x[0] == WHO for x in a[3])]
    out = {"maths": [], "english": [], "pillar": []}
    for slug, title, subject in core + rest:
        out[subj_of(subject)].append({"id": slug, "title": title, "subject": subject,
                                      "href": BASE + "a2-" + slug + ".html"})
    return out


def ver(path):
    with open(path, "rb") as f:
        return hashlib.sha1(f.read()).hexdigest()[:6]


def ver_of(rel):
    return ver(os.path.join(ROOT, rel.lstrip("/")))


PAGE = """<!DOCTYPE html>
<html lang="en-GB" data-skin="paper">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>{title} - Home base</title>
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/lc-home-irxefim/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;800&family=Atkinson+Hyperlegible:wght@400;700&display=swap" rel="stylesheet">
<script src="/lc-home-irxefim/conf.js?v={v_conf}"></script>
<link rel="stylesheet" href="/egw/egw.css?v={v_egwcss}">
<link rel="stylesheet" href="/data/a2/a2.css?v={v_a2css}">
<link rel="stylesheet" href="/lc-home-irxefim/home.css?v={v_homecss}">
<link rel="stylesheet" href="/lc-home-irxefim/act.css?v={v_actcss}">
<link rel="stylesheet" href="/lc-home-irxefim/lcq.css?v={v_lcqcss}">
<link rel="stylesheet" href="/lc-home-irxefim/lckit.css?v={v_lckitcss}">
</head>
<body class="subj-{bodysubj} lch-act">
<header class="hq lch-top">
  <div class="hqwrap">
    <a class="hqmark" href="/lc-home-irxefim/"><span class="hqlogo">LC</span><span class="hqname">Home base<small>{subjname}</small></span></a>
  </div>
</header>

<div class="wrap qwrap">
  <div class="weektheme"><h2>{title}</h2></div>
  <div id="egwApp"></div>
</div>

<!-- LC at home. Content: /data/a2/{slug}.js. Built by lc-home-irxefim/_build/build.py, do not edit here. -->
<script src="/data/a2/art.js?v={v_art}"></script>
<script src="/data/a2/{slug}.js?v={v_pack}"></script>
<script src="/lc-home-irxefim/clean.js?v={v_clean}"></script>
<script src="/lc-home-irxefim/plan.js?v={v_plan}"></script>
<script src="/lc-home-irxefim/day.js?v={v_day}"></script>
<script src="/lc-home-irxefim/track.js?v={v_track}"></script>
<script src="/lc-home-irxefim/lcplay.js?v={v_lcplay}"></script>
<script src="/lc-home-irxefim/lctools.js?v={v_lctools}"></script>
<script src="/lc-home-irxefim/lckit.js?v={v_lckit}"></script>
<script src="/lc-home-irxefim/lcfun.js?v={v_lcfun}"></script>
<script src="/lc-home-irxefim/lcmini.js?v={v_lcmini}"></script>
<script src="/egw/engine.js?v={v_engine}"></script>
<script>EGW.run(LCClean.pack(window.A2PACKS["{slug}"]));</script>
<script src="/lc-home-irxefim/act.js?v={v_actjs}"></script>
<script src="/lc/readaloud.js?v={v_read}"></script>
<script src="/lc-home-irxefim/credit.js?v={v_credit}"></script>
</body>
</html>
"""

SUBJNAME = {"maths": "Maths", "english": "English", "pillar": "Explore"}

# hangar pages: the same activities, kept apart from the day (own saves, no day tracker, crates instead)
HANGAR = (PAGE
          .replace('<script src="/lc-home-irxefim/conf.js?v={v_conf}"></script>',
                   '<script src="/lc-home-irxefim/conf.js?v={v_conf}"></script>\n<script src="/lc-home-irxefim/hangar-conf.js?v={v_hconf}"></script>')
          .replace(' - Home base</title>', ' - Hangar</title>')
          .replace('<span class="hqname">Home base<small>{subjname}</small></span>', '<span class="hqname">Hangar<small>Extra chunk</small></span>')
          .replace('href="/lc-home-irxefim/"><span class="hqlogo">', 'href="/lc-home-irxefim/hangar.html"><span class="hqlogo">')
          .replace('<script src="/lc-home-irxefim/track.js?v={v_track}"></script>', '<script src="/lc-home-irxefim/hangar-track.js?v={v_htrack}"></script>')
          .replace('<script src="/lc-home-irxefim/plan.js?v={v_plan}"></script>\n', ''))


def main():
    out = acts()
    plan_js = ("/* LC at home: every activity, by subject, core targets first. Built by\n"
               "   lc-home-irxefim/_build/build.py from data/a2/_build/plan.py. Do not edit. ASCII only. */\n"
               "window.LCPLAN = " + json.dumps(out, indent=1) + ";\n")
    with open(os.path.join(ROOT, HOME, "plan.js"), "w") as f:
        f.write(plan_js)
    v = {k: ver_of(p) for k, p in {
        "v_conf": HOME + "/conf.js", "v_egwcss": "egw/egw.css", "v_a2css": "data/a2/a2.css",
        "v_homecss": HOME + "/home.css", "v_art": "data/a2/art.js", "v_clean": HOME + "/clean.js",
        "v_plan": HOME + "/plan.js", "v_day": HOME + "/day.js", "v_track": HOME + "/track.js",
        "v_engine": "egw/engine.js", "v_read": "lc/readaloud.js",
        "v_actcss": HOME + "/act.css", "v_lcplay": HOME + "/lcplay.js", "v_lcfun": HOME + "/lcfun.js", "v_credit": HOME + "/credit.js", "v_lctools": HOME + "/lctools.js", "v_lckit": HOME + "/lckit.js", "v_lckitcss": HOME + "/lckit.css", "v_lcmini": HOME + "/lcmini.js", "v_lcqcss": HOME + "/lcq.css", "v_actjs": HOME + "/act.js",
        "v_hconf": HOME + "/hangar-conf.js", "v_htrack": HOME + "/hangar-track.js"}.items()}
    n = 0
    for subj, items in out.items():
        for it in items:
            page = PAGE.format(title=html.escape(it["title"]), slug=it["id"], subjname=SUBJNAME[subj],
                               bodysubj={"maths": "maths", "english": "eng", "pillar": "home"}[subj],
                               v_pack=ver_of("data/a2/" + it["id"] + ".js"), **v)
            with open(os.path.join(ROOT, HOME, "a2-" + it["id"] + ".html"), "w") as f:
                f.write(page)
            hpage = HANGAR.format(title=html.escape(it["title"]), slug=it["id"], subjname=SUBJNAME[subj],
                                  bodysubj={"maths": "maths", "english": "eng", "pillar": "home"}[subj],
                                  v_pack=ver_of("data/a2/" + it["id"] + ".js"), **v)
            with open(os.path.join(ROOT, HOME, "h-" + it["id"] + ".html"), "w") as f:
                f.write(hpage)
            n += 1
    print("built", n, "pages:", {k: len(x) for k, x in out.items()})


if __name__ == "__main__":
    main()
