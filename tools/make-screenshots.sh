#!/bin/sh
# UI screenshots (desktop + 360/390px phone frames). Needs the local server: python -m http.server 8792 --bind 127.0.0.1 (from the project root).
EDGE="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
ROOT="$(pwd -W)"
B=http://127.0.0.1:8792
mkdir -p screenshots
shot() { "$EDGE" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=2 --virtual-time-budget=20000 --window-size="$2" --screenshot="$ROOT/screenshots/$1.png" "$3" >/dev/null 2>&1; }
shot desktop-1-empty 1280,1000 "$B/index.html"
shot desktop-2-three-classes 1280,1000 "$B/index.html#Fighter|10|Battle%20Master|;Artificer|4|Armorer|;Bard|6|College%20of%20Lore|"
shot desktop-3-subclass-locked 1280,1000 "$B/index.html#Fighter|2||;Wizard|1||;Cleric|1|Life%20Domain|"
shot desktop-4-page2-tab 1280,1000 "$B/index.html?page=2#Fighter|10|Battle%20Master|;Artificer|4|Armorer|;Bard|6|College%20of%20Lore|"
shot mobile-360-390-configured 800,1300 "$B/tests/mobile.html#Fighter|10|Battle%20Master|;Artificer|4|Armorer|;Bard|6|College%20of%20Lore|"
shot mobile-360-390-empty 800,1300 "$B/tests/mobile.html#Cleric|1||"
