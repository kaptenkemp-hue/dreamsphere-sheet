"""Assemble the real Page 3 content (main stream + white patch over the old heading + the CHARACTER NAME form) from the
approved reference PDF into ref-content-p3.txt. Stdlib only. Usage: python -I extract_page3.py in.pdf"""
import re, sys, zlib, os
d = open(sys.argv[1], "rb").read()
objs = {int(m.group(1)): m.group(2) for m in re.finditer(rb"(\d+) 0 obj\s*(.*?)endobj", d, re.S)}
page = [b for b in objs.values() if re.search(rb"/Type\s*/Page[^s]", b)][0]
def body(n):
    b = objs[n]; head = b[:b.index(b"stream")]; i = b.index(b"stream") + 7; j = b.rindex(b"endstream")
    return zlib.decompress(b[i:j].strip(b"\n")) if b"FlateDecode" in head else b[i:j]
out = b""
for n in [int(x) for x in re.findall(rb"(\d+) 0 R", re.search(rb"/Contents\[([^\]]*)\]", page).group(1))]:
    s = body(n)
    m = re.fullmatch(rb"\s*q /(\w+) Do Q\s*", s)           # a form XObject: resolve one or two levels
    if m:
        xo = int(re.search(rb"/" + m.group(1) + rb"\s+(\d+) 0 R", page).group(1)); s = body(xo)
        while True:
            m2 = re.fullmatch(rb"\s*/(\w+) Do\s*", s)
            if not m2: break
            ref = re.search(rb"/" + m2.group(1) + rb"\s+(\d+) 0 R", objs[xo]); xo = int(ref.group(1)); s = body(xo)
    out += s + b"\n"
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "ref-content-p3.txt"), "wb").write(out)
print("page 3 content assembled:", len(out), "bytes")
