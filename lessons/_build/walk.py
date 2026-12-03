#!/usr/bin/env python3
"""
Walks Base 5 board lessons in a real (headless) browser.

For each lesson id: open /lessons/present.html?l=<id>&preview=1 (every
part of a split lesson), press Next until the end slide, and fail on any
console error or page error. On a Make it together slide: type an answer
for the first person, pass for the second, reload, and check both
survived (the pass shows as a dash, never red).

    python3 lessons/_build/walk.py [id ...]     (no ids: every ready lesson)
ASCII only.
"""
import json, os, re, sys, threading
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
PORT = int(os.environ.get("WALK_PORT", "8124"))


def serve():
    class Quiet(SimpleHTTPRequestHandler):
        def log_message(self, *a, **k):
            pass
    srv = ThreadingHTTPServer(("127.0.0.1", PORT), partial(Quiet, directory=ROOT))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


def all_ids(page):
    page.goto("http://127.0.0.1:%d/lessons/" % PORT)
    return page.evaluate("""() => { const o = []; B5LESSONS.series.forEach(s => s.lessons.forEach(l => { if(l.ready) o.push([l.id, B5LESSONS.nParts(l)]); })); return o; }""")


def walk_one(page, lid, part, errors):
    url = "http://127.0.0.1:%d/lessons/present.html?l=%s%s&preview=1" % (PORT, lid, "&p=%d" % part if part else "")
    page.goto(url)
    page.wait_for_selector("#stage .frame", timeout=15000)
    page.wait_for_timeout(300)
    made = False
    for _ in range(600):
        k = page.eval_on_selector("#stage .frame", "e => e.getAttribute('data-k')")
        if k == "make" and not made:
            made = True
            check_make(page, errors, lid)
        if k == "end":
            wants = page.evaluate("() => { const L = window.B5LESSON || {}; return !!(L.make || (L.sections || []).some(s => (s.slides || []).some(x => x.type === 'make'))); }")
            last = page.evaluate("() => { const m = B5LESSONS.byLesson[%s]; return !m.split || %d === B5LESSONS.nParts(m); }" % (json.dumps(lid), part))
            if wants and last and not made:
                errors.append("%s: lesson has a make but no Make it together slide showed" % lid)
            return True
        page.keyboard.press("ArrowRight")
        page.wait_for_timeout(25)
    errors.append("%s: never reached the end slide" % lid)
    return False


def check_make(page, errors, lid):
    rows = page.query_selector_all("#stage .mkrow")
    if not rows:
        errors.append("%s: make slide has no rows" % lid)
        return
    cell = rows[0].query_selector(".mkcell")
    if cell is None:
        errors.append("%s: make row has no cell" % lid)
        return
    cell.click()
    opt = page.query_selector("#stage .mkpick button[data-mo]")
    if opt:
        opt.click()
        if len(rows) > 1:
            nxt = page.evaluate("() => { const p = document.querySelector('#stage .mkpick b'); return p ? p.textContent : ''; }")
            second = page.evaluate("() => document.querySelectorAll('#stage .mkrow .mkwho')[1].textContent")
            if nxt != second:
                errors.append("%s: after a pick the picker did not move down to %s (got %r)" % (lid, second, nxt))
    else:
        inp = page.query_selector("#stage .mkin")
        if inp is None:
            errors.append("%s: no way to fill a make cell" % lid)
            return
        inp.fill("Test answer")
        inp.press("Enter")
    if len(rows) > 1:
        page.query_selector_all("#stage .mkrow")[1].query_selector(".mkpass").click()
    page.wait_for_timeout(100)
    before = page.eval_on_selector_all("#stage .mkrow", "rs => rs.map(r => r.textContent.replace(/\\s+/g, ' ').trim())")
    page.reload()
    page.wait_for_selector("#stage .frame[data-k=make]", timeout=15000)
    after = page.eval_on_selector_all("#stage .mkrow", "rs => rs.map(r => r.textContent.replace(/\\s+/g, ' ').trim())")
    if before != after:
        errors.append("%s: make answers did not survive a reload: %r vs %r" % (lid, before[:2], after[:2]))
    first = page.evaluate("() => document.querySelector('#stage .mkrow .mkwho').textContent")
    mine = page.evaluate("(w) => window.B5Present.summary(w)", first)
    if "(made together)" not in mine:
        errors.append("%s: %s's Buddy line does not carry what they made: %s" % (lid, first, mine[:160]))
    ok = page.evaluate("() => window.B5Present.picture().then(c => c.height > 300, () => false)")
    if not ok:
        errors.append("%s: the summary picture would not draw" % lid)
    if len(rows) > 1:
        red = page.evaluate("() => { const r = document.querySelectorAll('#stage .mkrow')[1]; const c = getComputedStyle(r).color + getComputedStyle(r).background; return /rgb\\(2[0-5][0-9], ?[0-9]{1,2}, ?[0-9]{1,2}\\)/.test(c); }")
        if red:
            errors.append("%s: a passed row shows in red" % lid)
        txt = page.evaluate("() => document.querySelectorAll('#stage .mkrow')[1].textContent")
        if "-" not in txt:
            errors.append("%s: a passed row does not show a dash" % lid)


def main():
    want = sys.argv[1:]
    srv = serve()
    bad = []
    with sync_playwright() as p:
        b = p.chromium.launch()
        ctx = b.new_context(viewport={"width": 1600, "height": 900})
        page = ctx.new_page()
        errors = []
        page.on("console", lambda m: errors.append("console: " + m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: errors.append("pageerror: " + str(e)))
        ids = all_ids(page)
        if want:
            ids = [x for x in ids if x[0] in want]
            missing = set(want) - set(x[0] for x in ids)
            for m in missing:
                bad.append("%s: not a ready lesson in the plan" % m)
        for lid, n in ids:
            for part in (range(1, n + 1) if n else [0]):
                errors.clear()
                page.evaluate("() => localStorage.clear()")
                walk_one(page, lid, part, errors)
                errs = [e for e in errors if "favicon" not in e and "Failed to load resource" not in e]
                tag = lid + ("#%d" % part if part else "")
                if errs:
                    bad.append(tag + ": " + "; ".join(errs[:4]))
                    print("FAIL", tag, errs[:4])
                else:
                    print("ok  ", tag)
        b.close()
    srv.shutdown()
    if bad:
        print("\n%d problem(s)" % len(bad))
        sys.exit(1)
    print("\nall walked")


if __name__ == "__main__":
    main()
