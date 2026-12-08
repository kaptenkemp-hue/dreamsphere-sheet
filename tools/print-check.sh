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
check "three classes: both pages"                  "index.html#$C3" 2
check "one class (Bard 1): both pages"             "index.html#Bard|1||" 2
check "preview mode ?sheet=1 (Page 1 only)"        "index.html?sheet=1#$C3" 1
check "preview mode ?sheet=2 (Page 2 only)"        "index.html?sheet=2#$C3" 1
check "preview mode ?sheet=all"                    "index.html?sheet=all#$C3" 2
