"""Extract the page content stream of a ReportLab PDF (stdlib only). Usage: python -I extract_stream.py in.pdf out.txt"""
import re, sys, zlib, base64
d = open(sys.argv[1], "rb").read()
best = None
for m in re.finditer(rb"stream\r?\n", d):
    s = m.end(); e = d.find(b"endstream", s); raw = d[s:e].strip()
    for f in (lambda r: zlib.decompress(r), lambda r: zlib.decompress(base64.a85decode(r.rstrip(b"~>")))):
        try:
            t = f(raw)
            if b" re" in t or b" c\n" in t or b" m\n" in t:
                if best is None or len(t) > len(best): best = t
            break
        except Exception:
            pass
open(sys.argv[2], "wb").write(best)
print(len(best), "bytes;", re.findall(rb"/MediaBox\s*\[[^\]]*\]", d)[:1])
