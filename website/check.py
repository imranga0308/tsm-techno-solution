#!/usr/bin/env python3
"""Pre-launch checks: internal links resolve, JSON-LD parses, anchors exist, CSS budget."""
import json
import os
import re
import sys
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.abspath(__file__))
PAGES = [f for f in os.listdir(ROOT) if f.endswith(".html")]
errors = []


class Collector(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.links = []      # (attr, value)
        self.ids = set()
        self.in_jsonld = False
        self.jsonld_chunks = []
        self._buf = []

    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        if "id" in d:
            self.ids.add(d["id"])
        for attr in ("href", "src"):
            if attr in d and d[attr]:
                self.links.append((attr, d[attr]))
        if tag == "script" and d.get("type") == "application/ld+json":
            self.in_jsonld = True
            self._buf = []

    def handle_endtag(self, tag):
        if tag == "script" and self.in_jsonld:
            self.in_jsonld = False
            self.jsonld_chunks.append("".join(self._buf))

    def handle_data(self, data):
        if self.in_jsonld:
            self._buf.append(data)


parsed = {}
for page in PAGES:
    with open(os.path.join(ROOT, page), encoding="utf-8") as f:
        c = Collector()
        c.feed(f.read())
        parsed[page] = c

for page, c in sorted(parsed.items()):
    # JSON-LD validity
    for i, chunk in enumerate(c.jsonld_chunks):
        try:
            json.loads(chunk)
        except json.JSONDecodeError as e:
            errors.append(f"{page}: JSON-LD block {i + 1} invalid: {e}")

    for attr, url in c.links:
        if url.startswith(("http://", "https://", "tel:", "mailto:")):
            continue
        if url.startswith("#"):
            frag = url[1:]
            if frag and frag not in c.ids:
                errors.append(f"{page}: anchor #{frag} not found on page")
            continue
        path, _, frag = url.partition("#")
        target = os.path.normpath(os.path.join(ROOT, path))
        if not os.path.isfile(target):
            errors.append(f"{page}: {attr}='{url}' -> missing file")
        elif frag and path in parsed and frag not in parsed[path].ids:
            errors.append(f"{page}: {url} -> anchor #{frag} missing in {path}")

css = os.path.join(ROOT, "css", "style.css")
size_kb = os.path.getsize(css) / 1024
print(f"CSS size: {size_kb:.1f} KB (budget 50 KB)")
if size_kb > 50:
    errors.append(f"style.css over budget: {size_kb:.1f} KB")

print(f"Checked {len(PAGES)} pages, "
      f"{sum(len(c.links) for c in parsed.values())} links, "
      f"{sum(len(c.jsonld_chunks) for c in parsed.values())} JSON-LD blocks")

if errors:
    print("\nFAILURES:")
    for e in errors:
        print(" -", e)
    sys.exit(1)
print("All checks passed.")
