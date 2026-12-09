"""Rewrite the `specializations` arrays of data/classes/<slug>.js from a JSON spec (stdlib only).
Usage: python -I set_specs.py <data/classes/slug.js> <spec.json>
spec.json = {"class": [items], "subclasses": {"Subclass name": [items]}}; subclasses not listed keep/lose nothing unless listed ([] removes)."""
import json, re, sys

def js(v):
    if isinstance(v, dict):
        return "{ " + ", ".join((str(k) if re.fullmatch(r"\d+|[A-Za-z_]\w*", str(k)) else json.dumps(str(k))) + ": " + js(x) for k, x in v.items()) + " }"
    if isinstance(v, list):
        return "[" + ", ".join(js(x) for x in v) + "]"
    return json.dumps(v, ensure_ascii=False)

def block(items, ind):
    if not items: return ""
    return ind + "specializations: [\n" + "".join(ind + "  " + js(i) + ",\n" for i in items) + ind + "],\n"

path, specp = sys.argv[1], sys.argv[2]
src = open(path, encoding="utf-8").read()
spec = json.load(open(specp, encoding="utf-8"))
# drop every existing specializations block (2- or 6-space indent)
src = re.sub(r"^( {2}| {6})specializations: \[\n(?:.*\n)*?\1\],\n", "", src, flags=re.M)
# base class block goes before `  subclasses: [`
base = block(spec.get("class", []), "  ")
i = src.index("\n  subclasses: [")
src = src[:i + 1] + base + src[i + 1:]
for name, items in spec.get("subclasses", {}).items():
    nm = re.escape(json.dumps(name, ensure_ascii=False))
    m = re.search(r'^ {6}name: ' + nm + r',\n(?: {6}source: .*\n)? {6}grantLevel: \d+,\n', src, flags=re.M) or \
        re.search(r'^ {6}name: ' + nm + r', source: [^\n]*?, grantLevel: \d+,\n', src, flags=re.M)
    src = src[:m.end()] + block(items, "      ") + src[m.end():]
open(path, "w", encoding="utf-8", newline="\n").write(src)
print("ok", path, 1 if base else 0, "base block;", len(spec.get("subclasses", {})), "subclasses")
