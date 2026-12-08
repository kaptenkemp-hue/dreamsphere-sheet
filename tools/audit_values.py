"""Audit Page 2 `value` specializations against the numbers Page 1 prints for the same feature (stdlib only).
Usage: python -I audit_values.py <project root> [--apply]   (--apply deletes the fully-duplicated rows from data/classes/*.js)"""
import glob, json, os, re, sys
root = sys.argv[1]; apply = "--apply" in sys.argv

def load(path):
    s = open(path, encoding="utf-8").read(); s = re.sub(r"^\s*//.*$", "", s, flags=re.M)
    body = s[s.index("= {", s.index("classes[")) + 2:].rstrip().rstrip(";")
    body = re.sub(r'([{,]\s*)([A-Za-z_]\w*|\d+)\s*:', r'\1"\2":', body); body = re.sub(r",(\s*[}\]])", r"\1", body)
    return json.loads(body)

def at(m, lvl):
    best = None; bk = -1
    for k, v in m.items():
        if int(k) <= lvl and int(k) > bk: bk, best = int(k), v
    return best
norm = lambda x: re.sub(r"[^a-z0-9]", "", x.lower())
tok = lambda t: set(re.findall(r"\d+d\d+|d\d+|\d+/\d+|\d+", t.lower()))

removals = []
for f in sorted(glob.glob(os.path.join(root, "data", "classes", "*.js"))):
    c = load(f)
    groups = [("(class)", c.get("specializations", []), c["features"], 1)]
    for sc in c["subclasses"]:
        groups.append((sc["name"], sc.get("specializations", []), sc["features"] + c["features"], sc["grantLevel"]))
    for where, items, feats, grant in groups:
        for it in items:
            if it["kind"] != "value": continue
            lab = norm(it["label"]); match = None; best = None
            for ft in feats:   # best match = the longest Page 1 feature name contained in the label (or containing it)
                fn = norm(ft["name"])
                if fn and (fn in lab or lab in fn):
                    score = (fn == lab, fn in lab, len(fn))
                    if match is None or score > best: match, best = ft, score
            shown = False; why = "no matching Page 1 feature"
            if match is not None:
                if not match.get("scale"): why = "Page 1 feature '%s' prints no number" % match["name"]
                else:
                    ok = True
                    for lvl in range(max(it["level"], grant), 21):
                        v = at(it["values"], lvl)
                        if v is None: continue
                        p1 = match["name"] + " (" + str(at(match["scale"], lvl)) + ")" if at(match["scale"], lvl) is not None else match["name"]
                        vt = tok(str(v))
                        if not vt or not vt <= tok(p1): ok = False; why = "L%d value %r not in Page 1 text %r" % (lvl, v, p1); break
                    shown = ok
                    if ok: why = "every number already printed by Page 1 '%s'" % match["name"]
            print("%-9s %-24s %-22s %s -> %s" % (c["name"], where[:24], it["label"][:22], "REMOVE" if shown else "keep  ", why))
            if shown: removals.append((f, it["label"]))
if apply:
    for f, lab in removals:
        s = open(f, encoding="utf-8").read()
        t = re.sub(r'[ ]*\{ kind: "value", label: %s, [^\n]*\},\n' % re.escape(json.dumps(lab)), "", s)
        if t == s: print("could not remove", f, lab)
        open(f, "w", encoding="utf-8").write(t)
    print("removed", len(removals), "value rows")
