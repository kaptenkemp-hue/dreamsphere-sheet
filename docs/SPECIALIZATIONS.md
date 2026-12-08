# Page 2 — Class Specializations

## Architecture (single source of truth)
- **One selection state** (class, subclass, level and optional-feature choices per column) lives in `js/app.js` and drives both pages; there is no separate Page 2 selection.
- **One definition per class and subclass** in `data/classes/<class>.js` holds both the Page 1 `features` and the Page 2 `specializations`, with the same `level` semantics. `DS.rules.columnModel(col)` returns `{features, specializations}` for a column; the locked-subclass and level gates are shared.
- `js/specs.js` only aggregates and consolidates what the selected columns unlocked; `js/sheet2.js` lays it out. Changing a class, subclass or level re-renders both pages from the same state.
- **Consolidation:** shared categories merge into one group (Fighting Style across Fighter/Paladin/Ranger/Champion/College of Swords; any write-in list or checklist with the same label or `category`, e.g. Bard + Rogue Expertise). Trackers and values stay one row per source.
- **Manual entries are kept.** Typed lines and ticked circles are stored under stable keys (`lines:expertise:2`, `style:Archery`, `trk:ki-points:monk:0`), independent of level, class order or subclass, so they survive level-ups, subclass changes and additions of other classes. Lowering a level hides surplus lines but does not delete them; raising it again restores them. Entries are kept in this browser only (localStorage). "Clear" removes them. Click a circle to tick it; click a line (or tab to it and press Enter or start typing) to type, and the value prints as ordinary text.

The CLASS SPECIALIZATIONS box is the only dynamic part of Page 2. The rest of Page 2 is the supplied template, verbatim vector art, never modified by any selection (a test hashes it before and after ~3,500 renders).

## What it shows (only what the character has unlocked)
- **Fighting Style:** one merged checklist for every column, no duplicate options, number of picks summed (Champion gets a second pick at 10). Options are the real eligible lists (Fighter, Paladin, Ranger, College of Swords) and respect `allowedBooks`.
- **Option checklists:** permanent picks (Pact Boon, Totem spirits, Dragon Ancestor, Land terrain, Hunter's Prey and the other Hunter choices, ...).
- **Write-in lines, scaled by level:** Eldritch Invocations, Infusions, Metamagic, Maneuvers, Runes, Elemental Disciplines, Arcane Shot options, Expertise, Favored Enemy / Natural Explorer, Mystic Arcanum, ...
- **Automatic values (only numbers Page 1 does not already print):** Divine Strike dice, Moon Druid Circle Forms CR from level 6, Swarmkeeper Gathered Swarm damage.
- **Resource trackers:** capacity plus empty circles (Ki, Sorcery Points, Rage, Superiority Dice, Psionic Energy Dice, Channel Divinity, Wild Shape, Bardic Inspiration, ...) or a "___ / N" field for big pools (Lay on Hands, Arcane Ward). Uses that depend on an ability modifier or proficiency bonus show 5 / 6 circles labelled "CHA mod" / "PB".
- Not shown: ordinary features and their trackers (Second Wind, Action Surge, ...), rules text, spell slots (all on Page 1 or out of scope).

## Layout
Fixed outer rectangle (x 24..588, y 610..754 pt). Inside, a flexible 3-column grid: groups take 1, 2 or 3 columns by content need (many orderings are tried and the most compact wins); write-in lines, options and trackers flow into sub-columns; short checklists and write-in lists switch to an "inline" form (title in a left gutter, no header row) when that saves height. Nothing is removed or truncated.

**Legibility policy (printed at actual size).** Six comfort levels are tried in order, most generous first: write-in rows 12 pt tall and 70 pt wide with 6.4 pt text, down to a hard floor of 9 pt rows, 54 pt wide, body text 5.6 pt and tags 5.1 pt. Nothing is ever drawn below that floor. In the tests, 98.5% of ~3,150 builds (every class/subclass/level, all 286 level-20 class triples, 600 random three-class builds) fit at the most generous level, and every one fits at or above the floor with no overflow, overlap or missing mark.

## Shared categories keep their distinctions
- A merged Fighting Style group labels every option with the classes that may take it (`Ftr`, `Pal`, `Rgr`, `Brd`...) and the header shows picks per class (`choose 2 (Ftr 1, Pal 1)`). Archery is Fighter/Ranger, Blessed Warrior is Paladin-only, College of Swords offers only Dueling and Two-Weapon Fighting. Eligibility is shown, not enforced.
- Write-in lines are stored per granting class (`lines:maneuvers-known:battle-master:0`, `lines:tool-expertise:rogue:0`), so removing, swapping or levelling one class never moves or deletes another class's typed entries.
- Skill Expertise is no longer a Page 2 list: Page 1 shows "Expertise" as a class feature and the skills are marked with the concentric proficiency circles on Page 1. The Rogue keeps one manual "Tool Expertise" write-in line on Page 2.
- (previous note) Page 1 lists "Expertise" by name only; Page 2 holds the chosen skills. Page 1 also no longer lists a feature twice when the same printed name recurs at higher levels (Rogue Expertise at 1 and 6, Monk Extra Elemental Discipline at 6/11/17).

## Data notes and judgement calls
- Authored per class from complete 5e.tools data (class tables, optional-feature lists) and checked by lint (`tools/lint_specs.py`); official 2014 sources only.
- Channel Divinity for Paladins is omitted (one use per rest at every level, so a single-use feature); Bard Bardic Inspiration shows "SR/LR" (long rest before level 5, short rest after).
- Armorer trackers (Defensive Field, Guardian Pull) are listed regardless of the current armor model; Wizard War Magic Power Surge fits loosely; Rogue Phantom's "Soul Trinkets" is the Tokens of the Departed pool.
- Sorcerer dragon ancestry damage types come from the PHB table as known to the author, not parsed from the data files.
- Tasha's optional Ranger/Monk features are not offered as specializations (they replace features and add no permanent picks).
- Worst crowded builds use the tightest comfort level (5.6 pt text, 9 pt handwriting rows); see the legibility policy above.

- Removed by owner decision: spell and cantrip selections (Page 3), language and tool proficiency pickers (Page 2 boxes), skill pickers (Page 1 marks), and Class Values rows that repeated Page 1 numbers (Sneak Attack, Martial Arts, Rage Damage, Brutal Critical, Song of Rest, Unarmored Movement, Destroy Undead, Wild Shape CR, Spirit Shield, Halo of Spores). Their Page 1 class features are unchanged.
- Kept for review at Page 3: Divine Soul Divine Magic Affinity (an alignment choice that also adds a spell) and Metamagic (spell modifications, not spell selection).
