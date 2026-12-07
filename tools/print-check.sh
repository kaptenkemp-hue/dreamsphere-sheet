#!/bin/sh
# Prints several configurations to PDF with headless Edge and reports page count + media box (must be 1 page, 612x792).
EDGE="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
mkdir -p out
i=0
for H in "" "Bard|4|College%20of%20Eloquence|;Warlock|4|The%20Great%20Old%20One|" "Fighter|20|Battle%20Master|;Wizard|20|School%20of%20Evocation|;Monk|20|Way%20of%20Mercy|" "Cleric|20|Twilight%20Domain|;Druid|20|Circle%20of%20Wildfire|;Barbarian|20|Path%20of%20the%20Ancestral%20Guardian|" "Artificer|1||"; do
  i=$((i+1))
  "$EDGE" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="$(pwd -W)/out/print_$i.pdf" "file:///$(pwd -W)/index.html#$H" >/dev/null 2>&1
  python -I -c "
import re,sys
d=open('out/print_$i.pdf','rb').read()
print('config $i: pages', len(re.findall(rb'/Type\s*/Page[^s]',d)), re.findall(rb'/MediaBox\s*\[[^\]]*\]',d)[:1])"
done
# Page 2 only and both pages
for U in "index.html?sheet=2#Fighter|10|Battle%20Master|;Artificer|4|Armorer|;Bard|6|College%20of%20Lore|" "index.html?sheet=all#Fighter|10|Battle%20Master|;Artificer|4|Armorer|;Bard|6|College%20of%20Lore|"; do
  i=$((i+1))
  "$EDGE" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="$(pwd -W)/out/print_$i.pdf" "file:///$(pwd -W)/$U" >/dev/null 2>&1
  python -I -c "
import re
d=open('out/print_$i.pdf','rb').read()
print('config $i: pages', len(re.findall(rb'/Type\s*/Page[^s]',d)), re.findall(rb'/MediaBox\s*\[[^\]]*\]',d)[:1])"
done
