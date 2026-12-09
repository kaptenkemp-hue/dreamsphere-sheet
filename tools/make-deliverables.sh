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

# ---- Page 3 review set (previews/page3/) ----
mkdir -p previews/page3
render3() {  # name hash [extra query]
  "$EDGE" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=2 --window-size=816,1056 --screenshot="$ROOT/previews/page3/$1.png" "file:///$ROOT/index.html?sheet=3$3#$2" >/dev/null 2>&1
  "$EDGE" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="$ROOT/previews/page3/$1.pdf" "file:///$ROOT/index.html?sheet=3$3#$2" >/dev/null 2>&1
  python -I -c "
import re
d=open(r'$ROOT/previews/page3/$1.pdf','rb').read()
print('page3/$1: pdf pages', len(re.findall(rb'/Type\s*/Page[^s]',d)), re.findall(rb'/MediaBox\s*\[[^\]]*\]',d)[:1])"
}
render3 1-blank ""
render3 2-bard4-warlock4 "$C2" "&fill=1"
render3 3-fighter10-artificer4-bard6 "$C3"
render3 4-rogue7-monk5-paladin6 "Rogue|7|Thief|;Monk|5|Way%20of%20the%20Open%20Hand|;Paladin|6|Oath%20of%20Devotion|"
render3 5-three-casters-INT-WIS-CHA "Wizard|5|School%20of%20Evocation|;Cleric|5|Life%20Domain|;Bard|5|College%20of%20Lore|"
render3 6-subclass-caster-eldritch-knight "Fighter|5|Eldritch%20Knight|"
render3 7-no-spellcasting "Fighter|10|Champion|;Barbarian|5|Path%20of%20the%20Berserker|;Monk|8|Way%20of%20the%20Open%20Hand|"
# the whole sheet as one 3-page PDF (what the Print button produces for three casters)
"$EDGE" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="$ROOT/previews/page3/full-sheet-3-casters.pdf" "file:///$ROOT/index.html#Wizard|5|School%20of%20Evocation|;Cleric|5|Life%20Domain|;Bard|5|College%20of%20Lore|" >/dev/null 2>&1
"$EDGE" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="$ROOT/previews/page3/full-sheet-non-caster.pdf" "file:///$ROOT/index.html#Fighter|10|Champion|;Barbarian|5|Path%20of%20the%20Berserker|;Monk|8|Way%20of%20the%20Open%20Hand|" >/dev/null 2>&1
# actual-size close-ups (3x, about 288 dpi): casting boxes + cantrips, and a levelled box with MAX / USED
"$EDGE" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=3 --window-size=816,1056 --screenshot="$ROOT/out/p3-3x.png" "file:///$ROOT/index.html?sheet=3&fill=1#$C2" >/dev/null 2>&1
python -I tools/crop_png.py out/p3-3x.png previews/page3/closeup-top-and-cantrips.png 14 14 310 352
python -I tools/crop_png.py out/p3-3x.png previews/page3/closeup-levelled-boxes.png 300 200 598 450

# Page 4 (Equipment & Inventory): blank, standard (3 attunement slots), Artificer 10 / 14 / 18 (4 / 5 / 6 slots), multiclass with an Artificer
render p4-1-blank 4 ""
"$EDGE" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="$ROOT/previews/blank-complete-four-pages.pdf" "file:///$ROOT/index.html" >/dev/null 2>&1
render p4-2-standard-fighter5 4 "Fighter|5|Champion|"
render p4-3-artificer10 4 "Artificer|10|Alchemist|"
render p4-4-artificer14 4 "Artificer|14|Armorer|"
render p4-5-artificer18 4 "Artificer|18|Battle%20Smith|"
render p4-6-multiclass-fighter20-artificer14-bard6 4 "Fighter|20|Champion|;Artificer|14|Artillerist|;Bard|6|College%20of%20Lore|"

# Page 5 (Companions & Connections) previews and the complete five-page PDFs
render p5-1-blank-no-companions 5 ""
render p5-2-battle-smith-steel-defender 5 "Artificer|15|Battle%20Smith|"
render p5-3-beast-master-ranger-companion 5 "Ranger|11|Beast%20Master|"
render p5-4-drakewarden-drake-companion 5 "Ranger|15|Drakewarden|"
render p5-5-warlock-chain-familiar 5 "Warlock|9|The%20Fiend|comp-chain-familiar"
render p5-6-two-companions-steel-defender-wildfire 5 "Artificer|9|Battle%20Smith|;Druid|6|Circle%20of%20Wildfire|"
render p5-7-three-companions 5 "Artificer|15|Battle%20Smith|;Ranger|15|Drakewarden|;Bard|10|College%20of%20Creation|"
render p5-8-densest-primal-steel-hound 5 "Artificer|20|Battle%20Smith|;Ranger|20|Beast%20Master|tcoe-ranger-primal-companion;Sorcerer|20|Shadow%20Magic|"
render p5-9-more-than-three-qualify 5 "Artificer|5|Battle%20Smith|comp-homunculus;Ranger|5|Drakewarden|;Warlock|5|The%20Fiend|comp-chain-familiar+comp-manual"
render p5-10-noabil-eldritch-cannon-echo-knight 5 "Artificer|9|Artillerist|;Fighter|10|Echo%20Knight|"
render p5-11-undead-servant-necromancy-simulacrum 5 "Wizard|14|School%20of%20Necromancy|comp-undead-servant+comp-simulacrum"
render p5-12-spores-fungal-zombie-great-old-one-thrall 5 "Druid|6|Circle%20of%20Spores|;Warlock|14|The%20Great%20Old%20One|"
render p5-13-densest-new-undead-chain-steed 5 "Cleric|20|Life%20Domain|comp-undead-servant+comp-find-steed;Warlock|20|The%20Fiend|comp-chain-familiar;Artificer|20|Battle%20Smith|"
"$EDGE" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="$ROOT/previews/blank-complete-five-pages.pdf" "file:///$ROOT/index.html" >/dev/null 2>&1

# the complete five-page sheet for the three-companion build of p5-7 (Page 1 through Page 5)
"$EDGE" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="$ROOT/previews/all-five-pages-battle-smith-drakewarden-creation.pdf" "file:///$ROOT/index.html#Artificer|15|Battle%20Smith|;Ranger|15|Drakewarden|;Bard|10|College%20of%20Creation|" >/dev/null 2>&1
