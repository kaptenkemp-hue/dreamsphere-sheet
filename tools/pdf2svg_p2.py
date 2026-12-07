"""Convert Page 2 (ReportLab, plain PDF coordinates, y up) to static SVG markup in a 612 x 792 y-down frame.
Usage: python -I pdf2svg_p2.py content.txt out.svg summary.txt"""
import re, sys
src = open(sys.argv[1], "rb").read().decode("latin-1")
tokens = re.compile(r"\((?:\.|[^\)])*\)|\[[^\]]*\]|/\S+|[^\s\[\]()/]+").findall(src)
H = 792
def num(x):
    s = ("%.4f" % x).rstrip("0").rstrip("."); return "0" if s in ("-0", "") else s
def col(v): return "#%02x%02x%02x" % tuple(round(float(x) * 255) for x in v)
st = {"fill": "#000000", "stroke": "#000000", "lw": 1.0}; stack = []
out, summ, path, pts, ops = [], [], [], [], []
font, size = "F1", 8.0
def P(x, y): return num(x) + " " + num(H - y)
for t in tokens:
    if t[0] in "([/" or re.fullmatch(r"-?[\d.]+", t): ops.append(t); continue
    a, ops = ops, []
    if t == "q": stack.append(dict(st)); continue
    if t == "Q": st = stack.pop(); continue
    if t == "cm": continue
    if t == "rg": st["fill"] = col(a[:3]); continue
    if t == "RG": st["stroke"] = col(a[:3]); continue
    if t == "w": st["lw"] = float(a[0]); continue
    if t == "Tf": font, size = a[0][1:], float(a[1]); continue
    if t in ("J", "j", "d", "TL", "T*", "BT", "ET", "W", "W*"): continue
    if t == "Tm":
        tm = [float(v) for v in a[:6]]; continue
    if t == "Tj":
        s = a[0][1:-1].replace("\(", "(").replace("\)", ")").replace("\\\\", "\\")
        s = s.replace("\177", "•")
        bold = ' font-weight="bold"' if font == "F2" else ""
        out.append('<text x="%s" y="%s" font-size="%s" fill="%s"%s>%s</text>' % (num(tm[4]), num(H - tm[5]), num(size), st["fill"], bold, s.replace("&", "&amp;")))
        summ.append("TEXT %-34s x=%.2f y=%.2f size=%s %s" % (s, tm[4], H - tm[5], size, font)); continue
    if t == "m": path.append("M" + P(float(a[0]), float(a[1]))); pts.append((float(a[0]), H - float(a[1]))); continue
    if t == "l": path.append("L" + P(float(a[0]), float(a[1]))); pts.append((float(a[0]), H - float(a[1]))); continue
    if t == "c":
        v = [float(x) for x in a[:6]]
        path.append("C" + " ".join(P(v[i], v[i + 1]) for i in (0, 2, 4))); pts.append((v[4], H - v[5])); continue
    if t == "h": path.append("Z"); continue
    if t == "re":
        x, y, w, h = [float(v) for v in a[:4]]
        path.append("M%s h%s v%s h%s Z" % (P(x, y + h), num(w), num(h), num(-w))); pts += [(x, H - y), (x + w, H - y - h)]; continue
    if t == "n": path, pts = [], []; continue
    if t in ("S", "f", "f*", "B", "B*"):
        d = " ".join(path)
        fill = t != "S"; stroke = t in ("S", "B", "B*")
        at = 'd="%s" fill="%s"' % (d, st["fill"] if fill else "none")
        if stroke: at += ' stroke="%s" stroke-width="%s"' % (st["stroke"], num(st["lw"]))
        if fill: at += ' fill-rule="evenodd"'
        out.append("<path %s/>" % at)
        xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
        if pts: summ.append("PATH %-2s x=%.1f..%.1f y=%.1f..%.1f lw=%s %s" % (t, min(xs), max(xs), min(ys), max(ys), st["lw"], d[:60]))
        path, pts = [], []; continue
    print("unhandled", t, a[:3])
open(sys.argv[2], "w", encoding="utf-8").write("\n".join(out)); open(sys.argv[3], "w", encoding="utf-8").write("\n".join(summ))
print(len(out), "elements")
