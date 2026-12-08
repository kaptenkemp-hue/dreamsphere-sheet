"""Convert the ReportLab content stream of the reference sheet into static SVG markup (token based).

Usage: python -I pdf2svg.py ref-content.txt out_art.svg summary.txt
Output coordinates are the sheet frame: y down, 600 x 780 units; the page places it with
translate(12,13.8) scale(.98) inside a 612 x 792 pt (US Letter) viewBox.
"""
import re, sys

src = open(sys.argv[1], "rb").read().decode("latin-1")

tok_re = re.compile(r"\((?:\\.|[^\\)])*\)|\[[^\]]*\]|/\S+|[^\s\[\]()/]+")
tokens = tok_re.findall(src)


def mul(a, b):
    return (
        a[0] * b[0] + a[1] * b[2], a[0] * b[1] + a[1] * b[3],
        a[2] * b[0] + a[3] * b[2], a[2] * b[1] + a[3] * b[3],
        a[4] * b[0] + a[5] * b[2] + b[4], a[4] * b[1] + a[5] * b[3] + b[5],
    )


def num(x):
    s = ("%.4f" % x).rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


def col(v):
    return "#%02x%02x%02x" % tuple(round(float(x) * 255) for x in v)


SAVE_CY = {115.0, 211.0, 307.0}      # saving-throw bubbles (unchanged)
RING_R, DOT_R, LEFT_CX = 6.2, 3.4, 14.6  # skill marks: outer ring / inner circle radii (sheet units), left-column centre
SKILL_BUBBLES = []
state = {"fill": "#000000", "stroke": "#000000", "lw": 1.0}
stack = []
# Frame matrix maps PDF user space -> sheet frame (y down): undo .98 scale/offset and the 780 flip.
# Page matrix = .98 scale, 12/13.8 offset, with the outer y flip; we express everything relative to
# the frame by dividing it out.
page = (0.98, 0, 0, 0.98, 12, 13.8)
ctm = (1, 0, 0, 1, 0, 0)
out, summary = [], []
path, pts = [], []
operands = []
tm = (1, 0, 0, 1, 0, 0)
text_run = None
font_size = 9


def to_frame(m):
    """After the stream's own outer matrices (.98 scale, flip), m is relative to the frame."""
    return m


for t in tokens:
    if t[0] == "(":
        operands.append(t)
        continue
    if t[0] == "[" or t[0] == "/" or re.fullmatch(r"-?[\d.]+", t):
        operands.append(t)
        continue
    op = t
    a = operands
    operands = []
    if op == "q":
        stack.append((dict(state), ctm)); continue
    if op == "Q":
        state, ctm = stack.pop(); continue
    if op == "cm":
        ctm = mul(tuple(float(v) for v in a[:6]), ctm); continue
    if op == "rg":
        state["fill"] = col(a[:3]); continue
    if op == "RG":
        state["stroke"] = col(a[:3]); continue
    if op == "w":
        state["lw"] = float(a[0]); continue
    if op in ("J", "j", "d", "TL", "Tf", "T*", "BT", "ET", "W"):
        if op == "Tf":
            font_size = float(a[1])
        if op == "BT":
            tm = (1, 0, 0, 1, 0, 0)
        continue
    if op == "Tm":
        tm = tuple(float(v) for v in a[:6]); continue
    if op == "Tj":
        s = a[0][1:-1].replace("\\(", "(").replace("\\)", ")").replace("\\\\", "\\")
        full = mul(tm, ctm)
        # Express relative to the sheet frame: the first q block has .98 scale + 12/13.8 offset;
        # the stream flips y with (1 0 0 -1 0 780), text flips back with (1 0 0 -1 0 0).
        fx = (full[4] - 12) / 0.98
        fy = 780 - (full[5] - 13.8) / 0.98
        # glyph flip: full[3] positive -> upright in PDF space (y up) => frame is y-down; ok.
        fy = 780 - ((full[5] - 13.8) / 0.98)
        out.append('<text x="%s" y="%s" font-size="%s" fill="%s">%s</text>' % (
            num(fx), num(fy), num(font_size), state["fill"],
            s.replace("&", "&amp;").replace("<", "&lt;")))
        summary.append("TEXT %-28s x=%7.2f y=%7.2f size=%s" % (s, fx, fy, font_size))
        continue
    if op == "m":
        x, y = float(a[0]), float(a[1]); path.append("M%s %s" % (num(x), num(y))); pts.append((x, y)); continue
    if op == "l":
        x, y = float(a[0]), float(a[1]); path.append("L%s %s" % (num(x), num(y))); pts.append((x, y)); continue
    if op == "c":
        v = [float(x) for x in a[:6]]
        path.append("C" + " ".join(num(x) for x in v)); pts.append((v[4], v[5])); continue
    if op == "h":
        path.append("Z"); continue
    if op == "re":
        x, y, w, h = [float(v) for v in a[:4]]
        path.append("M%s %s h%s v%s h%s Z" % (num(x), num(y), num(w), num(h), num(-w)))
        pts += [(x, y), (x + w, y + h)]
        continue
    if op == "n":
        path, pts = [], []
        continue
    if op in ("S", "f*", "f", "B*", "B"):
        d = " ".join(path)
        if d == "M0 0 h600 v780 h-600 Z":
            path, pts = [], []
            continue
        filled = op != "S"
        stroked = op in ("S", "B*", "B")
        attrs = 'd="%s" fill="%s"' % (d, state["fill"] if filled else "none")
        if stroked:
            attrs += ' stroke="%s" stroke-width="%s"' % (state["stroke"], num(state["lw"]))
        if filled:
            attrs += ' fill-rule="evenodd"'
        xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
        if min(ys) >= 639 and max(ys) <= 750:
            path, pts = [], []  # class-feature rules are drawn dynamically (js/columns.js)
            continue
        w6 = abs((max(xs) - min(xs)) - 6) < 0.01 and abs((max(ys) - min(ys)) - 6) < 0.01 and d.count("C") == 4 and op == "S"
        cy = (min(ys) + max(ys)) / 2
        if w6 and cy not in SAVE_CY:
            # skill proficiency bubble -> concentric marks: outer ring (expertise) + inner circle (proficient). Saving throws keep the original bubble.
            cx = (min(xs) + max(xs)) / 2
            if cx < 100:
                cx = LEFT_CX
            sw = num(state["lw"])
            out.append('<circle class="sk-ring" cx="%s" cy="%s" r="%s" fill="none" stroke="%s" stroke-width="%s"/>' % (num(cx), num(cy), num(RING_R), state["stroke"], sw))
            out.append('<circle class="sk-dot" cx="%s" cy="%s" r="%s" fill="none" stroke="%s" stroke-width="%s"/>' % (num(cx), num(cy), num(DOT_R), state["stroke"], sw))
            SKILL_BUBBLES.append((cx, cy))
            path, pts = [], []
            continue
        out.append("<path %s/>" % attrs)
        summary.append("PATH %-2s x=%.1f..%.1f y=%.1f..%.1f lw=%s %s" % (
            op, min(xs), max(xs), min(ys), max(ys), state["lw"], d[:70]))
        path, pts = [], []
        continue
    print("unhandled op", op, a[:3])

# small legend for the three manual marks, in the free space under Athletics (left column)
LEG = []
def legend_row(cy, label, inner_filled, all_filled):
    cx = 18.0
    ring_fill = "#222222" if all_filled else "none"
    dot_fill = "#222222" if (inner_filled or all_filled) else "none"
    LEG.append('<circle cx="%s" cy="%s" r="4.6" fill="%s" stroke="#444444" stroke-width="0.6"/>' % (num(cx), num(cy), ring_fill)
               + '<circle cx="%s" cy="%s" r="2.5" fill="%s" stroke="#444444" stroke-width="0.6"/>' % (num(cx), num(cy), dot_fill)
               + '<text x="%s" y="%s" font-size="6.5" fill="#555555">%s</text>' % (num(cx + 8), num(cy + 2.2), label))
legend_row(156, "Not proficient", False, False)
legend_row(168, "Proficient", True, False)
legend_row(180, "Expertise", True, True)
out.append('<g class="sk-legend">' + "".join(LEG) + "</g>")

open(sys.argv[2], "w", encoding="utf-8").write("\n".join(out))
open(sys.argv[3], "w", encoding="utf-8").write("\n".join(summary))
print(len(out), "elements;", len(SKILL_BUBBLES), "skill bubbles made concentric")
