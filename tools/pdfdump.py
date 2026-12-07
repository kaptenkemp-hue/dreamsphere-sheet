"""Dump page content-stream vector operators of a simple PDF (stdlib only). Usage: python -I pdfdump.py in.pdf out.txt"""
import re, sys, zlib

data = open(sys.argv[1], "rb").read()
out = []
for m in re.finditer(rb"stream\r?\n", data):
    start = m.end()
    end = data.find(b"endstream", start)
    raw = data[start:end]
    try:
        txt = zlib.decompress(raw)
    except Exception:
        continue
    if b" re" in txt or b" m\n" in txt or b" l\n" in txt or b" c\n" in txt:
        out.append(txt.decode("latin-1"))
open(sys.argv[2], "w", encoding="utf-8").write("\n=====STREAM=====\n".join(out))
print(len(out), "streams;", sum(len(o) for o in out), "chars")
m = re.search(rb"/MediaBox\s*\[[^\]]*\]", data)
print(m.group(0) if m else "no mediabox")
