# Page 2 — Class Specializations

The CLASS SPECIALIZATIONS box is the only dynamic part of Page 2. The rest of Page 2 is the supplied template, verbatim vector art, never modified by any selection (a test hashes it before and after ~3,500 renders).

## What it shows (only what the character has unlocked)
- **Fighting Style:** one merged checklist for every column, no duplicate options, number of picks summed (Champion gets a second pick at 10). Options are the real eligible lists (Fighter, Paladin, Ranger, College of Swords) and respect `allowedBooks`.
- **Option checklists:** permanent picks (Pact Boon, Totem spirits, Dragon Ancestor, Land terrain, Hunter's Prey and the other Hunter choices, ...).
- **Write-in lines, scaled by level:** Eldritch Invocations, Infusions, Metamagic, Maneuvers, Runes, Elemental Disciplines, Arcane Shot options, Expertise, Favored Enemy / Natural Explorer, Mystic Arcanum, ...
- **Automatic values:** Sneak Attack, Martial Arts, Rage damage, Brutal Critical, Divine Strike, Song of Rest, Unarmored Movement, Wild Shape / Circle Forms CR, ...
- **Resource trackers:** capacity plus empty circles (Ki, Sorcery Points, Rage, Superiority Dice, Psionic Energy Dice, Channel Divinity, Wild Shape, Bardic Inspiration, ...) or a "___ / N" field for big pools (Lay on Hands, Arcane Ward). Uses that depend on an ability modifier or proficiency bonus show 5 / 6 circles labelled "CHA mod" / "PB".
- Not shown: ordinary features and their trackers (Second Wind, Action Surge, ...), rules text, spell slots (all on Page 1 or out of scope).

## Layout
Fixed outer rectangle (x 24..588, y 610..754). Inside, a flexible 3-column grid: groups take 1, 2 or 3 columns by content need (several orderings are tried and the most compact is used), write-in lines and options flow into sub-columns, trackers flow like text. If space is tight everything scales down uniformly (down to 0.76 in the worst tested builds); nothing is removed or truncated. Tests render all 2,466 single-class cases plus 286 level-20 class triples and 600 random three-class builds and assert: no content outside the box, no overlapping groups, and every fillable mark present.

## Data notes and judgement calls
- Authored per class from complete 5e.tools data (class tables, optional-feature lists) and checked by lint (`tools/lint_specs.py`); official 2014 sources only.
- Channel Divinity for Paladins is omitted (one use per rest at every level, so a single-use feature); Bard Bardic Inspiration shows "SR/LR" (long rest before level 5, short rest after).
- Armorer trackers (Defensive Field, Guardian Pull) are listed regardless of the current armor model; Wizard War Magic Power Surge fits loosely; Rogue Phantom's "Soul Trinkets" is the Tokens of the Departed pool.
- Sorcerer dragon ancestry damage types come from the PHB table as known to the author, not parsed from the data files.
- Tasha's optional Ranger/Monk features are not offered as specializations (they replace features and add no permanent picks).
- Worst case readability: only in extreme three-class level-20 builds does text scale to about 76%, which puts the smallest tags near 4 pt. Typical builds are at 100%.
