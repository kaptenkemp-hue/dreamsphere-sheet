# Design principles

**Dreamsphere is a character sheet generator, not a character builder.**
Only class and subclass features, and the specializations those features create, populate automatically. Everything about the character as a person (race, background, ability scores, proficiencies, skills, equipment, spells known, hit points) is filled in by hand.

Consequences already in the product:
- **Skill proficiency marks are manual.** Each skill has two concentric shapes: inner circle filled = proficient, whole circle filled = expertise, both empty = not proficient (legend on Page 1). The sheet never selects proficiencies, computes modifiers, checks Expertise eligibility or limits choices. Saving-throw bubbles are plain single circles, also manual.
- **Skill Expertise is not a Page 2 list.** "Expertise" stays on Page 1 as an acquired class feature; the skills are marked with the concentric circles. Page 2 keeps one manual write-in line (Rogue) so tool Expertise, e.g. thieves' tools, can be recorded; the Tool Proficiencies box on Page 2 can also be annotated.
- Page 2 only lists what a class/subclass choice unlocks (fighting styles, invocations, maneuvers, resource trackers, level-scaling values); the player fills the choices in.

## Page responsibilities
- **Page 1:** character statistics, skills (manual concentric marks), acquired class features (including those that grant spells, languages, tools or proficiencies), feats, attacks and boons.
- **Page 2:** character capabilities, proficiencies (weapon, armor, tool, languages: manual boxes), class-specific selections and resource trackers.
- **Page 3 (implemented, awaiting approval):** all spells and spellcasting information. Every spell and cantrip selection belongs there, whatever grants it.
- No unnecessary duplication between pages. Manual fill-ins stay manual. Only class and subclass features and their associated specializations populate automatically.

Applied to Page 2 Class Specializations:
- No skill or Expertise pickers (Page 1 marks), no weapon/armor/tool/language proficiency pickers (Page 2 boxes), no spell or cantrip selection fields (Page 3). Kept on purpose: Kensei Weapons (the choice decides which weapons qualify for subclass abilities, not just proficiency) and the Rogue's manual Tool Expertise line.
- Class Values never repeats a number Page 1 already prints for the same feature (checked by a test for every class, subclass and level). What remains: Cleric Divine Strike dice, the Moon Druid's resolved Circle Forms CR (from level 6), Swarmkeeper Gathered Swarm damage. Resource trackers and their capacities are all kept.
- Audit helper: `tools/audit_values.py`.

## Spell-adjacent specializations: what stays on Page 2
Decision (owner): spell *selections* belong only on Page 3; class-specific *capabilities and choices* stay on Page 2, even when spellcasting is involved.
- **Divine Magic Affinity** (Divine Soul Sorcerer) stays on Page 2 as a subclass specialization choice (Good, Evil, Law, Chaos, Neutrality). The spell that the affinity grants is a spell selection and belongs on Page 3.
- **Metamagic** (Sorcerer) stays on Page 2. It is a class-specific capability (which Metamagic options the Sorcerer knows), not a spell selection.
- Rule of thumb: if the field records *which spell or cantrip a character has*, it is Page 3. If it records *which class option, style, resource or capability* the character has, it is Page 2.

## Printing
**One Print / Save PDF button prints every page that has content; there is no page chooser and no "All pages" button.** A page prints when its "filled" predicate says so (`PAGES` in `js/app.js`; today Pages 1, 2 and 3 all print whenever a class is selected, and the blank sheet prints Page 1 only). Individual pages stay available through the browser's own print dialog (choose a page range), and the `?sheet=1|2|3` preview URLs render one page. The selection is kept in `html[data-print-pages]` and re-synced on every change and on `beforeprint`, so Ctrl+P / the browser menu behaves the same as the button, whichever tab is showing. Adding a page later means adding one entry and one predicate (for example a page that only applies to some characters).

Printing uses plain show/hide rules only (every sheet is exactly one US Letter page; no off-screen positioning and no clipping of html/body). Text is measured in one shared always-rendered off-screen element so layout does not depend on which tab is showing. `tools/print-flow-check.py` drives the real tab and button flows in headless Edge and checks every printed sheet is present and not blank.

## Page 3 (Spellcasting) decisions
Reference: the approved `Dreamsphere_Page_3_Character_Name.pdf`, converted to vector art exactly like Pages 1 and 2 (`tools/extract_page3.py`, `tools/build_art3.py` -> `js/sheet3-art.js`). The art is never modified at run time.
- **Layout:** one US Letter portrait page. Character Name field at the top (the old Dreamsphere heading is gone), three equal spellcasting boxes, Materials and Concentration trackers side by side, then ten individually bordered spell-level boxes in two columns: Cantrips 10, 1st 10, 2nd 8, 3rd 8 | 4th 6, 5th 6, 6th 4, 7th 3, 8th 3, 9th 2 = **60 entries**. Columns: Class | Spell Name | Cast | Range | Dur | C V S M R (small unfilled bubbles). The spell-name column is 130 pt of the 279 pt row (46.6%); entry rows are 11.4 pt tall in the left column and 19 pt in the right. Each levelled box has a small MAX field (20 pt) and a USED field (88 pt, room for several groups of five tally marks); Cantrips have neither. No pre-drawn slot bubbles, no hardcoded slot numbers (Dreamsphere's custom progression is hand-written).
- **What populates automatically:** only the spellcasting class / ability line of each box, from the class and subclass selections (`spellcasting` in the class and subclass definitions, gated by the same level as the "Spellcasting" / "Pact Magic" feature; ability: Artificer INT, Bard CHA, Cleric WIS, Druid WIS, Paladin CHA (level 2), Ranger WIS (level 2), Sorcerer CHA, Warlock CHA, Wizard INT; subclass-granted: Eldritch Knight and Arcane Trickster, INT, level 3, shown as "Eldritch Knight (Fighter) / INT"). Boxes fill in column order; unused boxes stay blank for manual entry. **Everything else is manual:** save DC, attack modifier, materials, concentration, every spell entry, slot maximums and tallies. Known, prepared, racial, feat-granted or subclass-granted spells are never filled in.
- **Print rule (owner correction):** Page 3 is part of every character's sheet, whether or not a selected class or subclass casts. Spells also come from racial traits, feats, magical items, boons and other Dreamsphere mechanics, so Page 3 is never excluded by class: with any class selected, Pages 1, 2 and 3 all print. The automatic part is only the class / ability line of each box; a non-caster's three boxes stay blank for manual entry.
- **Pact Magic** stays with the Warlock's existing class features (Pages 1 and 2); Page 3 has no Pact Magic tracking. Metamagic, Divine Magic Affinity, Eldritch Invocations and other class mechanics stay on Page 2.
- **Character name:** the name is typed on the Page 1 Character Name box (click it) and mirrored on Pages 2 and 3; any of the three fields can be typed in. It is kept in this browser only, drawn as SVG text so it prints, and left as the blank handwriting field when empty. "Clear" empties it.
- **Typeface:** Pages 1, 2 and 3 all use Helvetica, as in the supplied references. (Page 2 previously inherited the page font; it now matches.)
- Four pages are the maximum; Page 4 is not started.


## Five-page responsibilities and Page 2 re-audit (owner, 2026-12-08)
Page 1 character sheet; Page 2 character capabilities (functional trackers, class-specific selections, resource pools, clarifications); Page 3 spellcasting (spells, cantrips, slots, spell-specific tracking, Pact Slots, Mystic Arcanum); Page 4 equipment (inventory, ammunition, attunement, items); Page 5 background and companions (companion, beast, familiar, summon, cannon and construct statistics and HP). A feature on Page 1 keeps its functional tracker on Page 2. Selections stay manual; capacities determined by class level populate automatically; ability-dependent counts show as "CHA mod" circles; nothing is enforced. Tasha's optional features appear only while their existing optional group is on. See `docs/audit/DISPOSITION.md`, `AS-BUILT.md`, `REPORT.md`.


## Page 4: Equipment & Inventory (owner reference, 2026-12-08)
Static art from the approved reference (currency, gems, carrying capacity, attunement, ammunition, charged items, containers A-H, 28 inventory rows of about a quarter inch with equipped checkboxes). Everything is written by hand after printing: no databases, dropdowns, calculated weights or currency, charge or ammunition trackers, descriptions or roleplay content (Page 5). The only automatic content is the shared character name and the number of **attunement slots**: 3 for every character, 4 / 5 / 6 for an Artificer of class level 10 / 14 / 18 (`attunement` in the Artificer class data, read by `DS.rules.attunementSlots`; the Artificer's own level, never a combined or total level, so standard multiclass and gestalt characters behave the same). With more than three slots the box keeps its size and nothing below it moves: 3 slots are the reference's full-width rows; 4 slots are two columns by two evenly spaced rows; 5 slots are two columns by three rows with the fifth slot full width; 6 slots are two columns by three rows. **All four pages always print**, with or without a class selected, so a player can complete the whole sheet by hand.
