#!/usr/bin/env python3
"""
Builds /lp/type-rex/words.js: a British English word list for the Sprint
check, expanded from the en-GB Hunspell dictionary (wooorm/dictionaries on
GitHub, from SCOWL, free to use). Words of letters and apostrophes only,
lowercase, sorted. The .dic and .aff are cached next to this script.
    python3 lp/type-rex/_build/make_words.py
ASCII only.
"""
import os, re, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "words.js")
BASE = "https://raw.githubusercontent.com/wooorm/dictionaries/main/dictionaries/en-GB/"


def fetch(name):
    path = os.path.join(HERE, "en-GB." + name.split(".")[1])
    if not os.path.exists(path):
        with urllib.request.urlopen(BASE + name) as r, open(path, "wb") as f:
            f.write(r.read())
    return open(path, encoding="utf-8").read().replace("\u2019", "'")


def rules(aff):
    out = {}
    lines = aff.split("\n")
    i = 0
    while i < len(lines):
        p = lines[i].split()
        if len(p) == 4 and p[0] in ("PFX", "SFX") and p[2] in ("Y", "N") and p[3].isdigit():
            kind, flag, cross, n = p[0], p[1], p[2] == "Y", int(p[3])
            rs = []
            for j in range(1, n + 1):
                q = lines[i + j].split()
                strip = "" if q[2] == "0" else q[2]
                add = q[3].split("/")[0]
                add = "" if add == "0" else add
                cond = q[4] if len(q) > 4 else "."
                rx = re.compile(("^" + cond) if kind == "PFX" else (cond + "$"))
                rs.append((strip, add, rx))
            out[flag] = (kind, cross, rs)
            i += n + 1
        else:
            i += 1
    return out


def expand(word, flags, R):
    forms = {word}
    sfx, pfx = [], []
    for f in flags:
        if f not in R:
            continue
        kind, cross, rs = R[f]
        for strip, add, rx in rs:
            if kind == "SFX" and rx.search(word) and word.endswith(strip):
                w = word[:len(word) - len(strip)] + add
                forms.add(w)
                if cross:
                    sfx.append(w)
            if kind == "PFX" and rx.search(word) and word.startswith(strip):
                w = add + word[len(strip):]
                forms.add(w)
                if cross:
                    pfx.append((strip, add))
    for strip, add in pfx:
        for w in sfx:
            if w.startswith(strip):
                forms.add(add + w[len(strip):])
    return forms


def main():
    R = rules(fetch("index.aff"))
    dic = fetch("index.dic").split("\n")[1:]
    words = set(["i", "a"])
    for line in dic:
        line = line.strip()
        if not line:
            continue
        w, _, fl = line.partition("/")
        if "c" in fl:
            continue
        for f in expand(w, fl, R):
            if re.match(r"^[A-Za-z][A-Za-z']*$", f) and not f.endswith("'"):
                words.add(f.lower())
    words = sorted(words)
    js = ("/* Type Rex - British English word list for the Sprint check.\n"
          "   BUILT by lp/type-rex/_build/make_words.py from the en-GB Hunspell\n"
          "   dictionary (SCOWL). Do not edit by hand. ASCII only. */\n"
          "(function(root){\nvar TYPEREX_WORDS = \"" + "\\n".join(words) + "\";\n"
          "if(typeof module !== \"undefined\" && module.exports) module.exports = TYPEREX_WORDS;\n"
          "else root.TYPEREX_WORDS = TYPEREX_WORDS;\n})(this);\n")
    open(OUT, "w").write(js)
    print("words.js: %d words, %d KB" % (len(words), len(js) // 1024))


if __name__ == "__main__":
    main()
