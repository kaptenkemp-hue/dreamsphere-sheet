#!/bin/sh
# usage: shot2.sh name "Class|lvl|Sub|opt" [more cols joined with ~]   -> docs/audit/screens/<name>.png (Page 2 box crop)
EDGE="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"; ROOT="$(pwd -W)"; mkdir -p out docs/audit/screens
"$EDGE" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=3 --window-size=816,1056 --screenshot="$ROOT/out/a.png" "file:///$ROOT/index.html?sheet=2#$2" >/dev/null 2>&1
python -I tools/crop_png.py out/a.png "docs/audit/screens/$1.png" 22 588 590 758 >/dev/null; echo "$1"
