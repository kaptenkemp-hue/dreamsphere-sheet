# Page 2 specializations: final report (rounds 4 to 6)

Earlier rounds (audit, implementation, optional features, Page 1 values, overflow): `REPORT-rounds-1-3.md`, `DISPOSITION.md`, `AS-BUILT.md`, `OPTIONAL-REPLACEMENTS.md`, `PAGE1-VALUES.md`, `PAGE3-DEFERRED.md`, `PAGE5-COMPANIONS.md`, and the per-class matrices.

## Summary of rounds 4 and 5
- **Round 4:** Bardic Inspiration could not be reproduced as missing on the deployed site, but it sat as one unlabelled row under a generic DICE POOLS heading; Page 2 was reorganised into one block per class (heading, base selections, base trackers, subclass selections, subclass trackers; shared groups such as Fighting Style in a SHARED block). A rendered-presence test now checks every expected row is drawn under a class heading.
- **Round 5:** the 23 ability-modifier capacities (Bardic Inspiration, Flash of Genius, Divine Sense, Unerring Eye and so on) became manual `___ / formula` fields; the headingless layout was replaced by class blocks that continue in another column under a compact `CLASS · cont.` heading, or by run-in class names, so class identity is never dropped.

## Round 6 (proficiency bonus)

## Proficiency bonus (this round)
- All **29 proficiency-bonus trackers** are manual `____ / PB` fields (my earlier count of 18 was wrong; this is the full set found by scanning every class and subclass with every optional feature on): Artificer: Defensive Field; Artificer: Guardian Pull; Barbarian: Infectious Fury; Barbarian: Call the Hunt; Barbarian: Magic Awareness; Barbarian: Bolstering Magic; Cleric: Emboldening Bond; Cleric: Steps of Night; Druid: Cosmic Omen; Druid: Cauterizing Flames; Fighter: Giant's Might; Fighter: Runic Shield; Monk: Breath of the Dragon; Monk: Wings Unfurled; Ranger: Favored Foe; Ranger: Tireless; Ranger: Nature's Veil; Ranger: Writhing Tide; Ranger: Swarming Dispersal; Ranger: Perfected Bond; Rogue: Wails from the Grave; Rogue: Soul Trinkets; Sorcerer: Restore Balance; Sorcerer: Lunar Boons; Warlock: Tentacle of the Deeps; Warlock: Elemental Gift; Warlock: Form of Dread; Wizard: Bladesong; Wizard: Manifest Mind.
- Nothing computes proficiency bonus or total level anywhere (a test scans for it and asserts every PB capacity is a field). Standard multiclass and gestalt characters are treated identically; no combined-level assumption exists. Proficiency bonus itself remains the blank PROFICIENCY BONUS box on Page 1.
- Counts determined by the applicable class level alone remain fixed circles (Action Surge, Indomitable, Rage, Superiority Dice, Channel Divinity, Wild Shape and so on); ability-dependent capacities remain manual fields.

## Verification
- Regression **1,468 passed, 0 failed** (3 new checks: all 29 PB capacities are fields, no PB calculation, gestalt build).
- Overflow: 0 of 262 single builds; 0 of 16,848 three-class builds (default 8,409 class blocks + 15 run-in; every option on: 8,409 blocks, 11 split, 4 run-in). Print flows pass (3 pages, 1 for blank; Page 2 PDF is one US Letter page, MediaBox 612 x 792 pt).
- **Actual-size print check:** the sheet is exactly US Letter (612 x 792 pt), so 1 pt on paper = 1/72 in. Measured on the rendered page: tracker and selection circles 6.0 pt = 2.1 mm across (5.3 pt = 1.9 mm in the tightest crowded builds); smallest text 5.8 pt (2.0 mm em) in every single-class build, 5.1 pt tags and 5.6 pt body at the tightest crowded level; write-in lines 12 pt (4.2 mm) pitch and 70 pt (24.7 mm) wide at the standard size, 9 pt (3.2 mm) and 54 pt (19 mm) at the floor; `___` parts of current / max fields 30 pt (10.6 mm), Portent / Overchannel fields 19 pt (6.7 mm), invocation-use name fields 58 pt (20 mm). Previews at 300 dpi (`screens/p-actual300-*.png`) show all text crisp and every field separate.
- **Honest assessment:** printed, the text is small but legible and the ticks and fields are usable; the handwriting rows (4.2 mm standard, 3.2 mm at the floor) suit small printing or pencil, not large handwriting. That is a consequence of the fixed 136 pt box; the standard size is used by 7,369 of 8,424 crowded builds and by every single-class build.
- Mobile 360 / 390 px unchanged (rerun below).
