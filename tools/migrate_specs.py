"""One-off migration: merge data/specializations/<class>.js into data/classes/<class>.js as `specializations` arrays
on the class and on each subclass (single source of truth). Usage: python -I migrate_specs.py <project root>"""
import glob, json, os, re, sys
root = sys.argv[1]

def loose(path, marker):
    s = open(path, encoding="utf-8").read()
    s = re.sub(r"^\s*//.*$", "", s, flags=re.M)
    body = s[s.index("= {", s.index(marker)) + 2:].rstrip().rstrip(";")
    body = re.sub(r'([{,]\s*)([A-Za-z_]\w*|\d+)\s*:', r'\1"\2":', body)
    body = re.sub(r",(\s*[}\]])", r"\1", body)
    return json.loads(body)

def lit(v):
    if isinstance(v, dict):
        return "{ " + ", ".join("%s: %s" % (k if re.fullmatch(r"[A-Za-z_]\w*|\d+", k) else json.dumps(k), lit(x)) for k, x in v.items()) + " }"
    if isinstance(v, list):
        return "[" + ", ".join(lit(x) for x in v) + "]"
    return json.dumps(v, ensure_ascii=False)

def block(items, indent):
    pad = " " * indent
    return pad + "specializations: [\n" + "".join(pad + "  " + lit(it) + ",\n" for it in items) + pad + "],\n"

SUB = r'name: %s,(?:\s*source: "[^"]*",)?\s*grantLevel: \d+,[ ]*\n'
for sf in sorted(glob.glob(os.path.join(root, "data", "specializations", "*.js"))):
    base = os.path.basename(sf)
    spec = loose(sf, "DS_SPECS")
    cf = os.path.join(root, "data", "classes", base)
    text = open(cf, encoding="utf-8").read()
    if "specializations:" in text:
        print(base, "already migrated"); continue
    for sub, items in spec.get("subclasses", {}).items():
        m = re.search(SUB % re.escape(json.dumps(sub)), text)
        if not m: sys.exit("%s: subclass %s not found" % (base, sub))
        text = text[:m.end()] + block(items, 6) + text[m.end():]
    if spec.get("class"):
        i = text.index("  subclasses: [")
        text = text[:i] + block(spec["class"], 2) + text[i:]
    open(cf, "w", encoding="utf-8").write(text)
    print(base, "class items", len(spec.get("class", [])), "subclasses", len(spec.get("subclasses", {})))
