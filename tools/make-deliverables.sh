#!/bin/sh
# Renders preview PNGs (sheet only, 2x) and printable PDFs for the review configurations into previews/.
# Needs Edge (Windows). Usage: sh tools/make-deliverables.sh
EDGE="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
ROOT="$(pwd -W)"
mkdir -p previews
render() {  # name hash
  "$EDGE" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=2 --window-size=816,1056 \
    --screenshot="$ROOT/previews/$1.png" "file:///$ROOT/index.html?sheet#$2" >/dev/null 2>&1
  "$EDGE" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="$ROOT/previews/$1.pdf" "file:///$ROOT/index.html#$2" >/dev/null 2>&1
  python -I -c "
import re
d=open(r'$ROOT/previews/$1.pdf','rb').read()
print('$1: pdf pages', len(re.findall(rb'/Type\s*/Page[^s]',d)), re.findall(rb'/MediaBox\s*\[[^\]]*\]',d)[:1])"
}
render 1-blank ""
render 2-bard4-warlock4 "Bard|4|College%20of%20Eloquence|;Warlock|4|The%20Great%20Old%20One|"
render 3-fighter10-artificer4-bard6 "Fighter|10|Battle%20Master|;Artificer|4|Armorer|;Bard|6|College%20of%20Lore|"
render 4-demanding-three-class "Monk|20|Way%20of%20Mercy|;Paladin|20|Oath%20of%20Redemption|;Artificer|20|Battle%20Smith|"
