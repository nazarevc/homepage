#!/usr/bin/env python3
"""Build link previews for the news pages.

Reads news/news.json and compute/news.json. For each item that is not a post
on X, it fetches the page once and keeps the og/twitter title, description,
image and site name. Results go to news/previews.json and
compute/previews.json, keyed by item URL. A URL already in the file is not
fetched again. Pages that refuse or time out get an empty entry and are
retried after 7 days.

Run from the repo root:  python3 -I .github/scripts/previews.py
"""
import html
import json
import re
import sys
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urljoin, urlparse

UA = "nazare.io link preview (+https://nazare.io)"
RETRY_DAYS = 7
PAGES = [("news/news.json", "news/previews.json"),
         ("compute/news.json", "compute/previews.json")]


def items(path):
    N = json.load(open(path, encoding="utf-8"))
    if "items" in N:
        yield from N["items"]
    for g in N.get("digests", []):
        yield from g.get("items", [])


def is_x(u):
    return re.match(r"^https://(?:x|twitter)\.com/", u or "") is not None


def meta(doc, *names):
    for n in names:
        for pat in (r'<meta[^>]+(?:property|name)=["\']%s["\'][^>]*content=["\']([^"\']*)["\']',
                    r'<meta[^>]+content=["\']([^"\']*)["\'][^>]*(?:property|name)=["\']%s["\']'):
            m = re.search(pat % re.escape(n), doc, re.I)
            if m and m.group(1).strip():
                return html.unescape(m.group(1).strip())
    return ""


def clip(s, n):
    for _ in range(2):
        s = html.unescape(s)
    s = re.sub(r"\s+", " ", s).strip().replace("—", ", ").replace("–", "-")
    return s if len(s) <= n else s[: n - 1].rsplit(" ", 1)[0] + "…"


def fetch(u):
    try:
        req = urllib.request.Request(u, headers={"User-Agent": UA, "Accept": "text/html"})
        with urllib.request.urlopen(req, timeout=12) as r:
            if "html" not in r.headers.get("Content-Type", ""):
                return {"ts": int(time.time())}
            doc = r.read(400_000).decode(r.headers.get_content_charset() or "utf-8", "replace")
            final = r.geturl()
    except Exception:
        return {"ts": int(time.time())}
    t = meta(doc, "og:title", "twitter:title")
    if not t:
        m = re.search(r"<title[^>]*>(.*?)</title>", doc, re.I | re.S)
        t = html.unescape(m.group(1)) if m else ""
    d = meta(doc, "og:description", "twitter:description", "description")
    img = meta(doc, "og:image", "og:image:url", "twitter:image", "twitter:image:src")
    if img:
        img = urljoin(final, img)
        if not img.startswith("https://"):
            img = ""
    site = meta(doc, "og:site_name") or urlparse(final).netloc.removeprefix("www.")
    out = {"ts": int(time.time())}
    if t:
        out.update(t=clip(t, 140), d=clip(d, 300), i=img, s=clip(site, 60))
    return out


def main():
    now = time.time()
    for src, dst in PAGES:
        try:
            old = json.load(open(dst, encoding="utf-8"))
        except Exception:
            old = {}
        urls = sorted({x["u"] for x in items(src) if x.get("u") and not is_x(x["u"])})
        todo = [u for u in urls if u not in old or
                (not old[u].get("t") and now - old[u].get("ts", 0) > RETRY_DAYS * 86400)]
        with ThreadPoolExecutor(8) as ex:
            for u, p in zip(todo, ex.map(fetch, todo)):
                old[u] = p
        keep = {u: old[u] for u in urls if u in old}
        json.dump(keep, open(dst, "w", encoding="utf-8"), ensure_ascii=False, indent=0, sort_keys=True)
        ok = sum(1 for v in keep.values() if v.get("t"))
        print(f"{dst}: {len(todo)} fetched, {ok}/{len(keep)} with a preview")


if __name__ == "__main__":
    sys.exit(main())
