#!/bin/sh
# Prints configurations to PDF with headless Edge and checks page count and size (US Letter 612 x 792 pt).
# Default (no ?sheet) = the real behaviour: every page that has content prints; the blank sheet prints Page 1 only.
EDGE="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
mkdir -p out
ROOT="$(pwd -W)"
C3="Fighter|10|Battle%20Master|;Artificer|4|Armorer|;Bard|6|College%20of%20Lore|"
check() {  # label url expected
  "$EDGE" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="$ROOT/out/pc.pdf" "file:///$ROOT/$2" >/dev/null 2>&1
  python -I -c "
import re
d=open('out/pc.pdf','rb').read(); n=len(re.findall(rb'/Type\s*/Page[^s]',d)); mb=re.findall(rb'/MediaBox\s*\[[^\]]*\]',d)[:1]
print(('PASS ' if n==$3 and mb==[b'/MediaBox [0 0 612 792]'] else 'FAIL ')+'$1'.ljust(46), 'pages', n, 'expected $3', mb)"
}
check "blank sheet (Page 1 only)"                  "index.html#" 1
check "Fighter/Artificer/Bard: casters, 3 pages"   "index.html#$C3" 3
check "Fighter Champion only (non-caster): 3 pages" "index.html#Fighter|10|Champion|" 3
check "Bard 1: casts, 3 pages"                     "index.html#Bard|1||" 3
check "Paladin 1: not yet casting, still 3 pages"  "index.html#Paladin|1||" 3
check "Barbarian/Monk/Rogue: no casting, 3 pages"  "index.html#Barbarian|5||;Monk|8||;Rogue|7||" 3
check "preview mode ?sheet=1 (Page 1 only)"        "index.html?sheet=1#$C3" 1
check "preview mode ?sheet=2 (Page 2 only)"        "index.html?sheet=2#$C3" 1
check "preview mode ?sheet=3 (Page 3 only)"        "index.html?sheet=3#$C3" 1
check "preview mode ?sheet=all"                    "index.html?sheet=all#$C3" 3
