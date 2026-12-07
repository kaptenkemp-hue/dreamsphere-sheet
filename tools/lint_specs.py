"""Lint data/specializations/*.js against data/classes/*.js (stdlib only). Usage: python -I lint_specs.py <project root>"""
import glob, json, os, re, sys
root = sys.argv[1]
ALLOWED = {"PHB", "DMG", "XGtE", "TCoE", "SCAG", "EGtW", "VRGtR", "MToF", "GGtR", "FToD", "SCC", "BGG", "DSotDQ", "ERLW", "AI", "MOoT"}
KINDS = {"style", "checklist", "lines", "value", "tracker"}
def load(path, marker):
    s = open(path, encoding="utf-8").read()
    s = re.sub(r"^\s*//.*$", "", s, flags=re.M)
    i = s.index("= {", s.index(marker)) + 2
    body = s[i:].rstrip().rstrip(";")
    body = re.sub(r'([{,]\s*)([A-Za-z_]\w*|\d+)\s*:', r'\1"\2":', body)
    body = re.sub(r",(\s*[}\]])", r"\1", body)
    return json.loads(body)
errors, n_items = [], 0
def scale_ok(m, where):
    if not isinstance(m, dict) or not m: errors.append(where + ": scale must be a non-empty map"); return
    for k in m:
        if not k.isdigit() or not 1 <= int(k) <= 20: errors.append(where + ": bad scale key " + k)
for f in sorted(glob.glob(os.path.join(root, "data", "specializations", "*.js"))):
    base = os.path.basename(f)
    cf = os.path.join(root, "data", "classes", base)
    if not os.path.exists(cf): errors.append(base + ": no matching class file"); continue
    try:
        spec = load(f, "DS_SPECS"); cls = load(cf, "classes[")
    except Exception as e:
        errors.append(base + ": PARSE ERROR " + str(e)); continue
    subs = {s["name"]: s for s in cls["subclasses"]}
    groups = [("class", spec.get("class", []), 1)]
    for k, items in spec.get("subclasses", {}).items():
        if k not in subs: errors.append("%s: unknown subclass key %r" % (base, k)); continue
        groups.append((k, items, subs[k]["grantLevel"]))
    for where, items, minlvl in groups:
        for it in items:
            n_items += 1
            w = "%s/%s/%s" % (base, where, it.get("label", it.get("kind")))
            k = it.get("kind")
            if k not in KINDS: errors.append(w + ": bad kind " + str(k)); continue
            lv = it.get("level")
            if not isinstance(lv, int) or not (minlvl <= lv <= 20): errors.append("%s: bad level %r (min %d)" % (w, lv, minlvl))
            if k != "style":
                lab = it.get("label", "")
                if not lab or len(lab) > 26: errors.append(w + ": label missing or > 26 chars")
            if k in ("style", "checklist"):
                if not it.get("options"): errors.append(w + ": no options")
                for o in it.get("options", []):
                    if not o.get("n") or o.get("s") not in ALLOWED: errors.append("%s: option %r bad name/source" % (w, o))
                p = it.get("picks")
                if isinstance(p, dict): scale_ok(p, w + " picks")
                elif not isinstance(p, int) or p < 1: errors.append(w + ": picks must be int>=1 or scale")
            if k == "lines":
                c = it.get("count")
                if isinstance(c, dict): scale_ok(c, w + " count")
                elif not isinstance(c, int) or c < 1: errors.append(w + ": count")
            if k == "value":
                v = it.get("values")
                scale_ok(v, w + " values")
                if isinstance(v, dict):
                    for x in v.values():
                        if len(str(x)) > 14: errors.append("%s: value %r longer than 14 chars" % (w, x))
            if k == "tracker":
                c = it.get("capacity")
                if isinstance(c, dict):
                    if set(c) <= {"mod", "min", "pb", "per", "of", "plus"} and c: pass
                    else: scale_ok(c, w + " capacity")
                elif c != "level" and not isinstance(c, int): errors.append(w + ": capacity")
                if it.get("rest") not in (None, "SR", "LR", "SR/LR"): errors.append(w + ": rest")
print("items:", n_items)
print("\n".join(errors) if errors else "NO ERRORS")
