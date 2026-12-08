# Design principles

**Dreamsphere is a character sheet generator, not a character builder.**
Only class and subclass features, and the specializations those features create, populate automatically. Everything about the character as a person (race, background, ability scores, proficiencies, skills, equipment, spells known, hit points) is filled in by hand.

Consequences already in the product:
- **Skill proficiency marks are manual.** Each skill has two concentric shapes: inner circle filled = proficient, whole circle filled = expertise, both empty = not proficient (legend on Page 1). The sheet never selects proficiencies, computes modifiers, checks Expertise eligibility or limits choices. Saving-throw bubbles are plain single circles, also manual.
- **Skill Expertise is not a Page 2 list.** "Expertise" stays on Page 1 as an acquired class feature; the skills are marked with the concentric circles. Page 2 keeps one manual write-in line (Rogue) so tool Expertise, e.g. thieves' tools, can be recorded; the Tool Proficiencies box on Page 2 can also be annotated.
- Page 2 only lists what a class/subclass choice unlocks (fighting styles, invocations, maneuvers, resource trackers, level-scaling values); the player fills the choices in.
