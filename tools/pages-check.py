"""GitHub Pages readiness check (stdlib only): every asset referenced by index.html exists, paths are relative, nothing external.
Usage: python -I pages-check.py <project root>"""
import os, re, sys
root = sys.argv[1]
html = open(os.path.join(root, "index.html"), encoding="utf-8").read()
refs = re.findall(r'(?:src|href)="([^"]+)"', html)
bad = []
for r in refs:
    if r.startswith("data:"): continue
    if re.match(r"^(https?:)?//", r) or r.startswith("/"): bad.append("not relative/external: " + r); continue
    if not os.path.isfile(os.path.join(root, r)): bad.append("missing: " + r)
for need in (".nojekyll", "index.html"):
    if not os.path.exists(os.path.join(root, need)): bad.append("missing " + need)
size = sum(os.path.getsize(os.path.join(d, f)) for d, _, fs in os.walk(root) if ".git" not in d and os.sep + "out" not in d for f in fs)
print("assets referenced:", len(refs), "| total size MB: %.1f" % (size / 1e6))
print("PAGES READY" if not bad else "PROBLEMS:\n" + "\n".join(bad))
