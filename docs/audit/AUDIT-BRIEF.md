# Page 2 Class Specializations: audit brief (read this first)

## Why this audit exists
The first Page 2 specialization pass was too restrictive: it skipped anything Page 1 already names. The corrected principle:

- **Page 1** tells the player what abilities and features the character has.
- **Page 2** is the functional space to **manage, track, customize and use** those abilities.
- **Page 3** records spells and spellcasting information.

A feature that appears on Page 1 does **not** lose its tracker, selection field or functional clarification on Page 2. Examples the owner wants: Bardic Inspiration die + usage tracker; Warlock Eldritch Invocation write-in lines + Pact Boon selection; Fighter Second Wind / Action Surge / Indomitable usage trackers + Fighting Style; Battle Master maneuver selections + Superiority Dice size and usage tracker (plus every applicable base Fighter item); Divination Wizard Portent dice recording fields; Abjuration Wizard Arcane Ward HP tracker; Monk Ki point tracker; Sorcerer Sorcery Point tracker + Metamagic selections.

It remains a printable character sheet **generator**, not a character **builder**: the sheet draws the structure, shows the options and the level-dependent numbers; the player makes every selection and tracks every use by hand. Nothing is chosen, calculated from ability scores, or enforced.

## Scope
Every supported class (13), every base-class feature, every subclass (118) and every subclass feature at every level 1-20, 2014 rules, official WotC sources only (PHB, XGtE, TCoE, SCAG, EGtW, VRGtR, MToF, GGtR, FToD, SCC, BGG, DSotDQ, DMG). **No Unearthed Arcana, no 2024 (XPHB) content, no FRHoF/WoW/Plane Shift/third party.** Include Tasha's optional class features where they add a tracker or selection.

## Do NOT represent on Page 2 (they have designated places elsewhere)
- Skill proficiency / Expertise (Page 1 concentric marks).
- Weapon, armor, tool and language proficiencies (Page 2 proficiency boxes), and equipment.
- Spells, cantrips, spell lists, domain/oath/circle/expanded spells, Magical Secrets, Mystic Arcanum, bonus cantrips, spell slots (Page 3).
- Pure hit-point / ASI / subclass-acquisition / "Spellcasting" administrative features.
(Record these in the class's "Excluded" list with the reason.)

## The eight possible outcomes for every feature (the `Rep` column)
1. **Limited-use resource tracker**: N tick circles (N a fixed number, scale by level, a proficiency-bonus count "PB", or an ability-modifier count "WIS mod", etc.).
2. **Point pool tracker**: a pool of points (Ki, Sorcery Points, Lay on Hands HP, Infusion/other pools) shown as circles up to ~20 or a "___ / N" field for large pools.
3. **Dice pool tracker**: a pool of dice with a die size that scales (Superiority Dice, Psionic Energy Dice, Bardic Inspiration, Portent, Healing Light) shown as circles + die label.
4. **Selection checklist**: empty selection circles over a fixed option list the player picks from (Pact Boon, Totem Spirit, Fighting Style, Dragon Ancestor, ...). State picks, options and source book.
5. **Write-in selection list**: N manual write-in lines scaled by level (Eldritch Invocations, Maneuvers, Metamagic, Infusions, Runes, ...).
6. **Variable-value recording field**: a field for a number that changes in play and is not a fixed count: Arcane Ward HP, current Wild Shape beast HP, rolled Portent values, Lay on Hands current pool, temporary HP pools.
7. **Compact functional clarification**: a short (<= 6 words) label or value that makes the tracker/feature usable at the table: die size, dice count, damage dice, damage bonus, save-DC reminder formula, "rest" tag. NOT rules text.
8. **No additional Page 2 representation**: with a reason (passive, always-on, no choice and no resource, belongs to Page 1/3, etc.).
Several outcomes can apply to one feature (for example "1 + 7": tracker plus die-size label).

## Recharge vocabulary (the `Recharge` column)
`SR` short rest, `LR` long rest, `SR/LR` regains some on SR and all on LR (state which), `Dawn`, `Turn`, `Special` (describe: e.g. "when you roll initiative", "after a creature dies"), `None` (no resource).

## Capacity vocabulary (the `Capacity / scaling` column)
Give exact numbers by level from the book/5e.tools data, e.g. `2 (L1), 3 (L3), 4 (L6), 5 (L12), 6 (L17), unlimited (L20)`; or `PB`; or `WIS mod (min 1)`; or `5 x level`; or `1 + level`. Mark ability-based or proficiency-based capacities explicitly. Give die sizes and when they change.

## Status vocabulary (the `Status` column)
- `EXISTS-RETAIN`: the current data already has this and it stays as is.
- `EXISTS-MODIFY`: exists but must change (capacity, recharge tag, label, level, option list, category).
- `ADD`: not in the data today.
- `NONE`: no Page 2 change (Rep 8).
(Current items are in the `specializations` arrays of `data/classes/<class>.js`; note that values like Sneak Attack, Martial Arts die, Rage damage, Brutal Critical, Song of Rest, Unarmored Movement, Destroy Undead, Wild Shape CR, Spirit Shield and Halo of Spores were REMOVED under the old rule and should be reconsidered as Rep 6/7 additions.)

## Required output (one file per class, in `docs/audit/<slug>.md`)
1. A one-paragraph summary: counts by Rep code and by Status, and the 3-5 most important gaps.
2. `## Base class` table, then one `## <Subclass name> (<book>, chosen at level N)` table per subclass (ALL subclasses in `data/classes/<slug>.js`, even those with Rep 8 only).
3. Table header exactly:
`| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |`
4. One row per class or subclass **feature** (include features that are not `page1: true` when they carry a resource or choice). Group repeated-level features in one row with all levels in `Lvl`. For options chosen at the time of use (e.g. a single Channel Divinity option) say so rather than listing every option unless the option list IS the selection (Maneuvers, Metamagic, Invocations, Totems, ...).
5. `## Excluded features` list: feature name, level, reason (skill, proficiency, language, equipment, spell, administrative, passive, etc.).
6. `## Questions for the owner`: any genuine design question (candidates of low priority such as companion/beast hit points, anything ambiguous).
Keep notes terse. Be exhaustive and accurate rather than clever; if a number cannot be verified say `unverified`.

## Method
Download the COMPLETE 5e.tools files with `curl -sL` into a scratch folder in the system temporary directory (never inside the project): `https://raw.githubusercontent.com/5etools-mirror-3/5etools-src/main/data/class/class-<name>.json` (mirror-1/-2 fallback) and `.../data/optionalfeatures.json`. Parse with `python -I <script>` (script in a different folder from the data; stdlib only). Read the feature TEXT for "once per", "uses", "short or long rest", "proficiency bonus", "equal to your ... modifier (minimum of 1)", "dice", "pool". Cross-check against the existing `data/classes/<slug>.js` (feature names/levels) and its current `specializations`. Ignore XPHB / FRHoF / WoW / RHW / PSA / PSK / UA / AU and non-WotC sources. Do NOT edit any file except your own audit file. Do not run the app.
