"""Generate docs/audit/AS-BUILT.md: every Page 2 specialization item as implemented, per class and subclass (stdlib only).
Usage: python -I audit_asbuilt_md.py <data/classes dir> <out.md>"""
import glob, json, os, re, sys

def load(path):
    s = open(path, encoding="utf-8").read()
    s = re.sub(r"^\s*//.*$", "", s, flags=re.M)
    body = s[s.index("= {", s.index("classes[")) + 2:].rstrip().rstrip(";")
    body = re.sub(r"([{,]\s*)([A-Za-z_]\w*|\d+)\s*:", r'\1"\2":', body)
    body = re.sub(r",(\s*[}\]])", r"\1", body)
    return json.loads(body)

def scale(v):
    if isinstance(v, dict): return " / ".join("%s: %s" % (k, scale(x)) for k, x in v.items())
    return str(v)

def cap(it):
    c = it.get("capacity")
    if it["kind"] == "tracker":
        if c == "level": return "= class level" + (" (field above 12)")
        if isinstance(c, dict):
            if c.get("pb"): return "PB"
            if "mod" in c: return ("%s× " % c["mult"] if c.get("mult") else "") + ("%s + " % c["plus"] if c.get("plus") else "") + c["mod"] + " mod (min %s)" % c.get("min", 1)
            if "per" in c: return "%s × level%s%s" % (c["per"], " + %s" % c["plus"] if c.get("plus") else "", " + %s mod" % c["addMod"] if c.get("addMod") else "") + " (current / max field)"
            return scale(c)
        return str(c)
    if it["kind"] == "lines": return scale(it["count"]) + " write-in lines"
    if it["kind"] == "record": return scale(it["count"]) + " write-in fields"
    if it["kind"] == "usetrack": return scale(it["rows"]) + " rows of write-in name + %s marks" % it.get("marks", 3)
    if it["kind"] in ("style", "checklist"): return "pick %s of %d" % (scale(it["picks"]), len(it["options"]))
    if it["kind"] == "value": return scale(it["values"])
    return ""

def row(it):
    kinds = {"tracker": "tracker", "lines": "write-in lines", "checklist": "checklist", "style": "fighting style", "record": "recording field", "value": "value", "usetrack": "manual option-use rows"}
    k = kinds[it["kind"]]
    if it["kind"] == "tracker": k = "dice pool" if it.get("die") else ("resource pool" if it.get("cat") == "pool" or (isinstance(it.get("capacity"), dict) and "per" in it["capacity"]) else "limited-use")
    extra = []
    if it.get("die"): extra.append("die " + scale(it["die"]))
    if it.get("note") is not None: extra.append("label: " + scale(it["note"]))
    if it.get("opt"): extra.append("only with optional feature `%s` on" % it["opt"])
    if it.get("of"): extra.append("hidden when an optional feature replaces `%s`" % it["of"])
    return "| %s | %s | %s | %s | %s | %s |" % (it.get("label", "Fighting Style"), it["level"], k, cap(it), scale(it.get("rest", "") or "-"), "; ".join(extra) or "-")

out = ["# As-built Page 2 specializations (generated from `data/classes/*.js`)", "",
       "Regenerate with `python -I tools/audit_asbuilt_md.py data/classes docs/audit/AS-BUILT.md`. Rest tags: SR = regained on a short rest (and on a long rest), LR = long rest only, Special = see label.", ""]
tot = {}
for f in sorted(glob.glob(os.path.join(sys.argv[1], "*.js"))):
    c = load(f)
    out += ["## " + c["name"], ""]
    for title, items in [("Base class", c.get("specializations", []))] + [(s["name"] + " (level %d)" % s["grantLevel"], s.get("specializations", [])) for s in c["subclasses"]]:
        out.append("### " + title)
        if not items: out += ["", "_No Page 2 representation: its features are passive, unlimited or have a designated place on another page (see the class matrix)._", ""]; continue
        out += ["", "| Item | Lvl | Representation | Capacity / count | Recharge | Labels / gating |", "|---|---|---|---|---|---|"]
        for it in items:
            out.append(row(it)); tot[it["kind"]] = tot.get(it["kind"], 0) + 1
        out.append("")
out.insert(3, "Item counts by kind: " + ", ".join("%s %d" % kv for kv in sorted(tot.items())) + ".\n")
open(sys.argv[2], "w", encoding="utf-8").write("\n".join(out))
print(tot)
