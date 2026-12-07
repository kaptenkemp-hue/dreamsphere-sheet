# Class-specialization data (Page 2 "CLASS SPECIALIZATIONS" box)

Specialization items live **inside the class and subclass definitions** of `data/classes/<slug>.js`, next to the Page 1 `features`, and are governed by the same `level` rule. There is no separate registry. A class carries `specializations: [...]`; each subclass carries its own `specializations: [...]`. The block below is the former per-file layout, kept for the field reference:

```js
(window.DS_SPECS = window.DS_SPECS || {})["Warlock"] = {
  class: [ /* items for the base class */ ],
  subclasses: {
    "The Hexblade": [ /* items unlocked by this subclass; exact subclass name as in data/classes/<slug>.js */ ],
  },
};
```
Only subclasses that actually add specialization items need an entry. Every subclass key MUST match a subclass `name` in `data/classes/<slug>.js`.
Every item has `level` = the class level at which it is unlocked (it is shown only when the character's class level >= `level`, and for `subclasses` items only when that subclass is chosen).

## Principle
Page 2 shows only what Page 1 does NOT: things the player must write in or tick. Page 1 already lists every feature by name (with its scaling number in brackets), so do **not** restate ordinary features, do **not** add rules text, and do **not** list single-use-per-rest features (Second Wind, Action Surge, Indomitable, Arcane Recovery, Relentless Rage, Cunning Action, Stunning Strike, etc.) or their trackers. Nothing about spell slots or spell lists. No descriptions at all, just labels, option names and numbers.

## Item kinds

1. **Fighting style checklist** (merged across all columns on the sheet into ONE "FIGHTING STYLE" group with empty selection circles and no duplicate options; the number of picks is the sum over all items):
   `{ kind: "style", level: 2, picks: 1, options: [ { n: "Archery", s: "PHB" }, { n: "Defense", s: "PHB" }, ... ] }`
   `picks` may be a number or a scale map `{ 1: 1, 10: 2 }` (Champion's Additional Fighting Style at 10). `options` = every fighting style option that class/subclass may choose, from official 2014-rules sources, each with its book code in `s` (PHB, TCoE, ...). The engine filters by the configured sourcebooks. Use the class's actual eligible list (Fighter, Paladin, Ranger have different lists; College of Swords grants a limited list; Champion's extra style uses the Fighter list; Blessed Warrior / Druidic Warrior are Paladin / Ranger options). Include TCoE options with `s: "TCoE"`.

2. **Option checklist** (empty selection circles, NOT merged): permanent choices made at character build/level-up from a short fixed list.
   `{ kind: "checklist", label: "Pact Boon", level: 3, picks: 1, options: [ { n: "Chain", s: "PHB" }, { n: "Blade", s: "PHB" }, { n: "Tome", s: "PHB" }, { n: "Talisman", s: "TCoE" } ] }`
   Use for: Pact Boon, Totem Spirit, Draconic Ancestry, Hunter's Prey / Defensive Tactics / Multiattack / Superior Hunter's Defense, Circle of the Land terrain, Divine Soul affinity, Armor Model, Eldritch Cannon (only if a permanent choice), Battle Master/other subclass permanent picks, etc. Not for per-use choices made in play. `picks` number or scale map.

3. **Write-in lines** (manually fillable lines; quantity scales with class level):
   `{ kind: "lines", label: "Eldritch Invocations", level: 2, count: { 2: 2, 5: 3, 7: 4, 9: 5, 12: 6, 15: 7, 18: 8 } }`
   `count` is a number or a scale map (value = entry with the greatest key <= level). Use for Eldritch Invocations, Infusions Known, Metamagic, Maneuvers, Runes, Elemental Disciplines, Arcane Shot options, Expertise skills, Favored Enemy types, Natural Explorer terrains, Mystic Arcanum spells, Psionic Disciplines, etc. Use the true counts from the class/subclass tables ("Maneuvers Known", "Runes Known", ...).

4. **Auto-calculated value** (one "label: value" row; value changes with level):
   `{ kind: "value", label: "Sneak Attack", level: 1, values: { 1: "1d6", 3: "2d6", 5: "3d6", 7: "4d6", 9: "5d6", 11: "6d6", 13: "7d6", 15: "8d6", 17: "9d6", 19: "10d6" } }`
   Use for dice and numbers that depend only on level: Sneak Attack, Martial Arts die, Rage damage bonus, Brutal Critical dice, Bardic Inspiration die, Song of Rest die, Unarmored Movement bonus, Divine Strike / Potent... dice, Wild Shape max CR, Sorcerous/Wild values, Eldritch Smite? (no), Superiority die size, Psionic die size, etc. Keep the value string short (<= 14 chars). Never a value that needs an ability score or proficiency bonus (those are trackers with `pb`/`mod` capacity).

5. **Resource tracker** (capacity + empty tracking circles, or a numeric field for large pools):
   `{ kind: "tracker", label: "Ki Points", level: 2, capacity: "level", rest: "SR" }`
   `capacity` forms:
   - a number, e.g. `3`
   - a scale map `{ 1: 2, 3: 3, 6: 4, 12: 5, 17: 6, 20: "unlimited" }` (a string value means "no cap": rendered as "Unlimited")
   - `"level"` (equals the class level; e.g. Ki Points, Sorcery Points from level 2: also give `level: 2` as the unlock level and the engine uses the class level, capped at 20)
   - `{ mod: "CHA", min: 1 }` (uses = ability modifier: rendered as 5 empty circles labelled "CHA mod", plus nothing else; use for Bardic Inspiration, Flash of Genius (INT), Unwavering Mark (STR), Unleash Incarnation (CON) and similar)
   - `{ pb: true }` (uses = proficiency bonus: rendered as 6 empty circles labelled "PB")
   - `{ per: 5, of: "level", plus: 0 }` (pool = per x class level + plus, e.g. Lay on Hands = 5 x Paladin level; Celestial Healing Light = 1 x level + 1; Arcane Ward = 2 x level; rendered as a write-in "___ / N" field with N computed automatically; `plus` optional)
   `rest`: `"SR"`, `"LR"`, `"SR/LR"` or omitted (shown as a small tag).
   `die` (optional): die size scale for pools of dice (Superiority Dice `{ 3: "d8", 10: "d10", 18: "d12" }`, Psionic Energy Dice, Bardic Inspiration), shown next to the label.
   Only for **multi-use pools and numeric pools** that are class-specific: Ki, Sorcery Points, Lay on Hands, Bardic Inspiration uses, Rage uses, Wild Shape uses, Channel Divinity uses, Superiority Dice, Psionic Energy Dice, Infused Items, Flash of Genius, Fighting Spirit, Unleash Incarnation, Arcane Shots, Bladesong, Hexblade's Curse (only if multi-use) etc. NOT single-use-per-rest abilities.

## Rules for the author
- Counts, dice and levels must come from the class / subclass tables (verify against complete 5e.tools data, see below) and must not contradict `data/classes/<slug>.js`.
- Official 2014-rules WotC sources only (PHB, XGtE, TCoE, SCAG, EGtW, VRGtR, MToF, GGtR, FToD, SCC, BGG, DSotDQ, DMG). Never include UA, 2024 (XPHB), FRHoF, WoW, Plane Shift or third-party content.
- Do not duplicate: Page 1 shows feature names and their scaling. A `value` is allowed (the owner explicitly wants Sneak Attack / Martial Arts / Rage damage style values), but keep to genuine level-scaling numbers/dice, at most about 4 per class and 2 per subclass. Do not add a `lines`/`tracker` for something already fully covered by a Page 1 scale such as "Eldritch Invocations (2)" -- that line DOES need write-in lines, so keep it.
- Labels are short Title Case (<= 26 characters).
- Use the exact subclass `name` strings of `data/classes/<slug>.js` as keys.
