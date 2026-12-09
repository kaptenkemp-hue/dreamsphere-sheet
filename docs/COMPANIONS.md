# Page 5 companions: supported list, rules and logic

Source of truth: `data/companions.js` (2014 rules; PHB, XGtE, TCoE, FToD, EGtW; stat blocks checked against the published text). Logic: `DS.rules.companions` / `chosenCompanions` (`js/rules.js`). Drawing: `js/sheet5.js`. Nothing is generated because a character merely *could* acquire it.

## Supported companions (22 entries: 21 named companions + the Custom option)
| Companion | Qualifies when | Printed automatically | Left to handwriting |
|---|---|---|---|
| Steel Defender | Artificer, Battle Smith, class level 3+ | type, AC 15 (17 from 15), speed 40, six ability scores, senses and defenses, attack, Repair (3/day circles), Deflect Attack (+ Improved Defender at 15), command rule, HP `2+5L` part | HP INT part, PB values (written `PB`), name, current HP |
| Eldritch Cannon | Artificer, Artillerist, 3+ | AC 18, HP `5 x level`, immunities, three type circles, effects, Explosive (9), two cannons (15), create (1/LR circle) | INT temp HP, name, current HP |
| Homunculus Servant | Artificer 2+ **and** the "Homunculus Servant (infusion)" checkbox | type, AC 13, HP `1+L` part, speed, ability scores, senses, Evasion, Force Strike, Channel Magic, command rule | INT, PB values, name |
| Beast Companion (Ranger's Companion) | Ranger, Beast Master, 3+, unless Primal Companion is on | rules for PB, minimum HP `4 x level`, command rules and Beast Master features at 5, 7, 11, 15 | the beast itself (type, AC, speed, abilities, attacks: depends on the beast chosen), name |
| Primal Companion | Ranger, Beast Master, 3+, with the existing Primal Companion option (replaces Ranger's Companion) | AC `13 + PB`, ability scores per form (`Land&Sea / Sky`), HP for Land/Sea and Sky from the Ranger level, speeds, attacks of all three forms, three form circles, command rules, levels 7, 11, 15 | which form (marked), PB values, name |
| Drake Companion | Ranger, Drakewarden, 3+ | size by level (Small, Medium 7, Large 15), AC `14 + PB`, HP `5 x level`, speed (flying from 7), ability scores, senses, saves, Bite scaling, Infused Strikes, resistance (7), Reflexive Resistance (15, PB circles), summon (1/LR circle), five essence circles | PB values, essence (marked), name |
| Wildfire Spirit | Druid, Circle of Wildfire, 2+ | AC 13, HP `5 x level`, speed, ability scores, senses, immunities, Flame Seed, Fiery Teleportation, Enhanced Bond (6) | PB values, name |
| Hound of Ill Omen | Sorcerer, Shadow Magic, 6+ | dire wolf statistics as the feature states them (AC 14, HP 37, speed 50, ability scores, Bite), temp HP rule, targeting rules | name, current HP |
| Echo | Fighter, Echo Knight, 3+ | AC `14 + PB`, HP 1, speed 30, rules, Echo Avatar (7) | PB value, name |
| Dancing Item | Bard, College of Creation, 6+ | AC 16, HP `10 + 5 x level`, speed, ability scores, immunities, Slam, traits, animate (1/LR circle) | PB values, name |
| Accursed Specter | Warlock, Hexblade, 6+ | specter statistics (AC 12, HP 22, ability scores, resistances), rules, bind (1/LR circle) | CHA bonus, name |
| Familiar (Pact of the Chain) | Warlock 3+ **and** the "Pact of the Chain familiar" checkbox | five form circles (imp, pseudodragon, quasit, sprite, normal), rules | every statistic of the chosen form, name |
| Familiar (Find Familiar) | any class with the "Find Familiar" checkbox, or a Druid with the existing Wild Companion option (2+) | fifteen form circles, rules | every statistic, name |
| Steed (Find Steed) | any class with the "Find Steed" checkbox (spell lists, feats and magic items give every class access) | five form circles, rules | every statistic, name |
| Greater Steed (Find Greater Steed) | any class with the "Find Greater Steed" checkbox | six form circles, rules | every statistic, name |
| Companion (custom) | the "Custom companion (pet, mount or creature)" checkbox on any class | heading only | everything (pets, mounts, summoned or story creatures) |

Added in the refinement pass: Fungal Zombie (Druid, Circle of Spores 6; Uses = WIS modifier, handwritten), Thrall (Warlock, Great Old One 14), Controlled Undead (Paladin, Oathbreaker 3), Commanded Undead (Wizard, Necromancy 14), Undead Servant (option; Animate Dead / Create Undead, with the Necromancy 6 Undead Thralls line), Simulacrum (option) and the Custom companion (manual). Find Familiar, Find Steed and Find Greater Steed are offered to every class through the checkboxes in **Optional Features & Selections** (spell lists, feats, multiclassing and magic items all give the same spells), so access is never restricted to one class. See `docs/audit/COMPANION-AUDIT.md` for every candidate, the inclusion rule and the exclusions.

## Layout rules (refinement pass)
- Every companion keeps a permanent blank **NAME** write-in line and nothing is printed on it at any density (tested for all companions at level 20).
- Companion-specific layouts: objects and echoes (Eldritch Cannon, Manifest Echo) have no ability-score boxes and show only what applies.
- Boxes whose value still depends on an ability modifier or the proficiency bonus print a small formula in the top row ("AC 14 + PB", "MAX 27+INT", "min 80") and leave the writing area free. CURRENT HP is always blank.
- Total character level is never computed; each companion uses only its granting class's own level.
- The smallest text used on Page 5 is 5.6 pt (last-resort tier), reached only by the densest high-level text of the Beast Companion, Primal Companion (11+) and Drake Companion (15+); most entries print at 6.2 pt (measured for every class level of every entry; see `docs/audit/COMPANION-AUDIT.md`).

## Which values are printed, which are written
- **Printed:** anything fixed by the companion's own stat block or by the granting class's *own* level (AC, ability scores, speeds, HP numbers like `5 x level`, dice that need no modifier, scaling by level).
- **Written by hand, with the formula printed:** anything that needs an ability modifier, the proficiency bonus or a total level: `PB`, `INT`, `CHA` appear as text (`27+INT`, `13 + PB`, `1d8 + PB`); never a number substituted. Proficiency bonus is never calculated and combined class levels are never added (standard multiclass and gestalt alike): each companion reads only its granting class's level.
- **Forms with several stat blocks** (Primal Companion, Drake essence, Eldritch Cannon type, familiars, steeds): printed form circles for the player to mark; where the statistics differ by form (Primal Companion) all forms are shown, otherwise the stat boxes are left blank.

## Selection and replacement logic
- Qualifying companions are taken in column order (class column 1, 2, 3; within a column in the order above). The first three fill the upper columns from the left; the remaining columns, in order, become Goals & Objectives, Affiliations, Notable Backstory. No empty companion column is ever drawn.
- Companion-granting choices the sheet cannot see (an infusion, a spell, a pact) are **checkboxes in the existing optional-features panel**, off by default, plus the existing Tasha's options (Primal Companion, Wild Companion).
- When more than three qualify, a **Companions panel** appears under the optional features: tick the three to print. Until the player chooses, the first three print; the others are named in a line at the foot of the printed page, so none is silently dropped. The choice is kept in the shareable link.
- Primal Companion replaces Ranger's Companion (the existing replacement rule); switching it off restores it.

## Rules ambiguities
- Find Familiar, Find Steed, Find Greater Steed, Pact of the Chain and Homunculus Servant depend on spells, a pact boon or an infusion that the generator does not track (they are handwritten elsewhere); hence explicit checkboxes. Other sources of familiars (the Ritual Caster feat, Book of Ancient Secrets) use the custom companion.
- Hound of Ill Omen and Accursed Specter use the published dire wolf and specter statistics with the changes the features list; HP shown is the stat block's average.
- Eldritch Cannon at level 15 allows two cannons: one column, with the note and HP per cannon.
- Spell-summoned creatures (conjure animals, animate dead and similar), Spirit Totem, Wild Shape forms and the Genie's Vessel are not generated; use the custom companion.
