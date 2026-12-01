#!/usr/bin/env python3
"""
Builds /lp/type-rex/novel.js: H. G. Wells, The Time Machine (1895),
public domain, in thirteen chapters cut into legs of about five minutes
(110 to 190 words, cut only at the end of a sentence).

Source: Project Gutenberg #35 via the GITenberg mirror on GitHub, cached
next to this script as tm.txt. Also writes chapters.json (the cleaned
chapter text) for the test.
    python3 lp/type-rex/_build/make_novel.py
Speech keeps the book's own single quotes. ASCII only.
"""
import json, os, re, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "novel.js")
CACHE = os.path.join(HERE, "tm.txt")
URL = "https://raw.githubusercontent.com/GITenberg/The-Time-Machine_35/master/35.txt"
ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"]


def source():
    if not os.path.exists(CACHE):
        with urllib.request.urlopen(URL) as r, open(CACHE, "wb") as f:
            f.write(r.read())
    t = open(CACHE, encoding="ascii", errors="strict").read().replace("\r\n", "\n")
    s = t.index("\n", t.index("*** START"))
    e = t.index("*** END")
    return t[s:e]


def chapters(body):
    lines = body.split("\n")
    heads = []
    for i, l in enumerate(lines):
        if l.strip() in ROMAN + ["EPILOGUE"] and not lines[i - 1].strip() and not lines[i + 1].strip():
            heads.append(i)
    assert len(heads) == 13, heads
    out = []
    for k, h in enumerate(heads):
        end = heads[k + 1] if k + 1 < len(heads) else len(lines)
        out.append("\n".join(lines[h + 1:end]))
    return out


def clean(chunk):
    paras = []
    for p in re.split(r"\n\s*\n", chunk):
        p = " ".join(l.strip() for l in p.split("\n")).strip()
        if not p or p.startswith("End of Project Gutenberg"):
            continue
        p = re.sub(r"\s*\[Footnote:.*?\]", "", p)
        p = re.sub(r"_([^_]+)_", r"\1", p)
        p = re.sub(r"\s*--\s*", " - ", p)
        p = re.sub(r"\s+", " ", p).strip()
        paras.append(p)
    return paras


def words(s):
    return len([w for w in s.split() if re.search(r"[A-Za-z0-9]", w)])


def units(paras):
    """sentences, each tagged with whether a new paragraph starts before it"""
    out = []
    for p in paras:
        parts, start = [], 0
        for m in re.finditer(r"[.?!]['\"]?\s+(?=['\"(]?[A-Z])", p):
            parts.append(p[start:m.end()].strip())
            start = m.end()
        parts.append(p[start:].strip())
        for i, s in enumerate(parts):
            out.append((s, i == 0))
    return out


def legs(paras):
    us = units(paras)
    total = sum(words(s) for s, _ in us)
    k = max(1, round(total / 150.0))
    target = total / float(k)
    out, cur, curw, done = [], "", 0, 0
    for s, newp in us:
        w = words(s)
        if cur and (curw + w > 190 or (curw >= 110 and done + curw + w / 2.0 > target * (len(out) + 1))):
            out.append(cur)
            done += curw
            cur, curw = "", 0
        sep = "" if not cur else ("\n" if newp else " ")
        cur += sep + s
        curw += w
    if cur:
        if curw < 40 and out:
            out[-1] += "\n" + cur if us[-1][1] else " " + cur
        else:
            out.append(cur)
    return out


def main():
    chs = chapters(source())
    data, plain = [], []
    for i, c in enumerate(chs):
        paras = clean(c)
        plain.append("\n".join(paras))
        title = "Epilogue" if i == 12 else "Chapter " + ROMAN[i]
        data.append({"n": i + 1, "title": title, "legs": legs(paras)})
    book = {"title": "The Time Machine", "author": "H. G. Wells", "year": 1895, "chapters": data}
    js = ("/* Type Rex - The Time Machine by H. G. Wells (1895), public domain.\n"
          "   BUILT by lp/type-rex/_build/make_novel.py from Project Gutenberg #35.\n"
          "   Do not edit by hand. ASCII only. */\n"
          "(function(root){\nvar TYPEREX_NOVEL = " + json.dumps(book, ensure_ascii=True) + ";\n"
          "if(typeof module !== \"undefined\" && module.exports) module.exports = TYPEREX_NOVEL;\n"
          "else root.TYPEREX_NOVEL = TYPEREX_NOVEL;\n})(this);\n")
    open(OUT, "w").write(js)
    json.dump(plain, open(os.path.join(HERE, "chapters.json"), "w"), ensure_ascii=True)
    print("novel.js: %d chapters, %d legs" % (len(data), sum(len(c["legs"]) for c in data)))


if __name__ == "__main__":
    main()
