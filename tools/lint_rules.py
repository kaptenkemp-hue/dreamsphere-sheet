"""Lint the rules database files (stdlib only). Usage: python -I lint_rules.py <data/classes dir> [--scales]"""
import glob, json, os, re, sys

d = sys.argv[1]
show_scales = "--scales" in sys.argv
errors, stats = [], []
BANNED = re.compile(r"unearthed|playtest|\bUA\b|homebrew|\(UA\)", re.I)


def load(path):
    s = open(path, encoding="utf-8").read()
    s = re.sub(r"^\s*//.*$", "", s, flags=re.M)
    body = s[s.index("= {", s.index("classes[")) + 2:].rstrip().rstrip(";")
    body = re.sub(r"([{,]\s*)([A-Za-z_]\w*|\d+)\s*:", r'\1"\2":', body)
    body = re.sub(r",(\s*[}\]])", r"\1", body)
    return json.loads(body)


total_sub = total_feat = 0
for f in sorted(glob.glob(os.path.join(d, "*.js"))):
    try:
        c = load(f)
    except Exception as e:
        errors.append("%s: PARSE ERROR %s" % (os.path.basename(f), e)); continue
    name = c["name"]
    def chk(feat, where, minlvl=1):
        if not (1 <= feat["level"] <= 20): errors.append("%s %s: bad level %r" % (name, where, feat))
        if "name" not in feat or not feat["name"]: errors.append("%s %s: no name" % (name, where))
        if "page1" not in feat or not isinstance(feat["page1"], bool): errors.append("%s %s: page1 missing %s" % (name, where, feat.get("name")))
        if not feat.get("source"): errors.append("%s %s: no source %s" % (name, where, feat.get("name")))
        if BANNED.search(json.dumps(feat)): errors.append("%s %s: banned word %s" % (name, where, feat))
        sc = feat.get("scale")
        if sc:
            keys = sorted(int(k) for k in sc)
            if keys[0] != feat["level"]: errors.append("%s %s: scale must start at level: %s" % (name, where, feat["name"]))
            if show_scales: print("SCALE", name, where, feat["name"], sc)
        if minlvl and feat["level"] < minlvl: errors.append("%s %s: level %d < grant %d: %s" % (name, where, feat["level"], minlvl, feat["name"]))
    sf = [f for f in c["features"] if f["name"] in ("Spellcasting", "Pact Magic")]
    if bool(sf) != bool(c.get("spellcasting")) or (sf and sf[0]["level"] != c["spellcasting"]["level"]): errors.append(name + ": spellcasting data does not match the Spellcasting/Pact Magic feature")
    for ft in c["features"]: chk(ft, "base"); total_feat += 1
    for ft in c.get("optional", []): chk(ft, "optional")
    seen = set()
    for sc in c["subclasses"]:
        if sc["name"] in seen: errors.append("%s duplicate subclass %s" % (name, sc["name"]))
        seen.add(sc["name"])
        if BANNED.search(sc["name"] + sc.get("source", "")): errors.append("%s: banned subclass %s" % (name, sc["name"]))
        if sc["grantLevel"] not in (1, 2, 3): errors.append("%s %s: bad grantLevel" % (name, sc["name"]))
        if not sc["features"]: errors.append("%s %s: no features" % (name, sc["name"]))
        for ft in sc["features"]: chk(ft, sc["name"], sc["grantLevel"]); total_feat += 1
        for ft in sc.get("optional", []): chk(ft, sc["name"] + " (optional)", sc["grantLevel"])
        ssf = [f for f in sc["features"] if f["name"] == "Spellcasting"]
        if bool(ssf) != bool(sc.get("spellcasting")) or (ssf and ssf[0]["level"] != sc["spellcasting"]["level"]): errors.append("%s %s: subclass spellcasting data does not match its Spellcasting feature" % (name, sc["name"]))
        if sum(1 for ft in sc["features"] if ft["page1"]) == 0: errors.append("%s %s: no page-1 features" % (name, sc["name"]))
        total_sub += 1
    stats.append("%-10s subclasses=%2d base=%2d optional=%d" % (name, len(c["subclasses"]), len(c["features"]), len(c.get("optional", []))))
print("\n".join(stats))
print("TOTAL subclasses", total_sub, "features", total_feat)
print("\n".join(errors) if errors else "NO ERRORS")
