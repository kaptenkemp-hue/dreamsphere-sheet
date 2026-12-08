#!/bin/sh
# Renders preview PNGs (sheet only, 2x) and printable PDFs for the review configurations into previews/.
# Needs Edge (Windows). Usage: sh tools/make-deliverables.sh
EDGE="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
ROOT="$(pwd -W)"
mkdir -p previews
pdfinfo() { python -I -c "
import re
d=open(r'$ROOT/previews/$1.pdf','rb').read()
print('$1: pdf pages', len(re.findall(rb'/Type\s*/Page[^s]',d)), re.findall(rb'/MediaBox\s*\[[^\]]*\]',d)[:1])"; }
render() {  # name page(1|2) hash
  "$EDGE" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=2 --window-size=816,1056 \
    --screenshot="$ROOT/previews/$1.png" "file:///$ROOT/index.html?sheet=$2#$3" >/dev/null 2>&1
  "$EDGE" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="$ROOT/previews/$1.pdf" "file:///$ROOT/index.html?sheet=$2#$3" >/dev/null 2>&1
  pdfinfo "$1"
}
C2="Bard|4|College%20of%20Eloquence|;Warlock|4|The%20Great%20Old%20One|"
C3="Fighter|10|Battle%20Master|;Artificer|4|Armorer|;Bard|6|College%20of%20Lore|"
C4="Monk|20|Way%20of%20Mercy|;Paladin|20|Oath%20of%20Redemption|;Artificer|20|Battle%20Smith|"
render 1-blank 1 ""
render 2-bard4-warlock4 1 "$C2"
render 3-fighter10-artificer4-bard6 1 "$C3"
render 4-demanding-three-class 1 "$C4"
render p2-1-blank 2 ""
render p2-2-bard4-warlock4 2 "$C2"
render p2-3-fighter10-artificer4-bard6 2 "$C3"
render p2-4-demanding-three-class 2 "$C4"
render p2-5-filled-example "2&fill=1" "Warlock|9|The%20Fiend|;Fighter|10|Champion|;Rogue|7|Thief|"
# a two-page PDF of the whole sheet (Page 1 + Page 2) for the Fighter/Artificer/Bard build
"$EDGE" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="$ROOT/previews/all-pages-fighter10-artificer4-bard6.pdf" "file:///$ROOT/index.html?sheet=all#$C3" >/dev/null 2>&1
pdfinfo all-pages-fighter10-artificer4-bard6

# actual-size close-up (3x, ~288 dpi) of the Page 1 skills area, for judging how comfortable the concentric marks are
"$EDGE" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=3 --window-size=816,1056 --screenshot="$ROOT/out/p1-3x.png" "file:///$ROOT/index.html?sheet=1#$C2" >/dev/null 2>&1
python -I tools/crop_png.py out/p1-3x.png previews/p1-skills-closeup.png 14 128 598 332
