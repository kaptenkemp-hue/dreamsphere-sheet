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
- **Page 3 (not started):** all spells and spellcasting information. Every spell and cantrip selection belongs there, whatever grants it.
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
**One Print / Save PDF button prints every page that has content; there is no page chooser and no "All pages" button.** A page prints when its "filled" predicate says so (`PAGES` in `js/app.js`; today Pages 1 and 2 print whenever a class is selected, and the blank sheet prints Page 1 only). The browser's own print dialog can still pick a subset of the pages. The selection is kept in `html[data-print-pages]` and re-synced on every change and on `beforeprint`, so Ctrl+P / the browser menu behaves the same as the button, whichever tab is showing. Adding a page later means adding one entry and one predicate (for example Page 3 only for spellcasters).

Printing uses plain show/hide rules only (every sheet is exactly one US Letter page; no off-screen positioning and no clipping of html/body). Text is measured in one shared always-rendered off-screen element so layout does not depend on which tab is showing. `tools/print-flow-check.py` drives the real tab and button flows in headless Edge and checks every printed sheet is present and not blank.
