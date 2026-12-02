#!/usr/bin/env python3
"""Opens pages that read /lessons/plan.js and fails on any page error.
    python3 lessons/_build/pages.py    ASCII only."""
import sys, threading
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from playwright.sync_api import sync_playwright
import os
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
PAGES = ["/lessons/", "/lessons/bank.html", "/", "/teacher/", "/nojay/", "/day/?w=6&d=mon", "/day/?w=7&d=mon"]
class Q(SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = ThreadingHTTPServer(("127.0.0.1", 8126), partial(Q, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
bad = 0
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1400, "height": 900})
    for u in PAGES:
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        r = pg.goto("http://127.0.0.1:8126" + u); pg.wait_for_timeout(1200)
        if r is None or r.status >= 400: errs.append("status %s" % (r.status if r else "none"))
        if u == "/lessons/bank.html":
            n = pg.evaluate("() => document.querySelectorAll('.bt').length")
            if n != 15: errs.append("bank shows %d targets, wanted 15" % n)
        print(("ok   " if not errs else "FAIL ") + u, errs[:3]); bad += bool(errs)
        pg.remove_listener("pageerror", pg.listeners("pageerror")[0]) if hasattr(pg, "listeners") else None
    b.close()
srv.shutdown()
sys.exit(1 if bad else 0)
