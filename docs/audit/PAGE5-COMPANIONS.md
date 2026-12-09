# Companion-related requirements recorded for Page 5 (historical planning record)

**Status: implemented and verified.** Page 5 is built (`docs/COMPANIONS.md`) and every formula below was re-checked against the published text in the closeout audit (`docs/audit/COMPANION-AUDIT.md`). The table is kept as the original requirements list with the resolution of each row.

| Class / subclass | Feature | Companion data to track | Formula / scaling | Resolution |
|---|---|---|---|---|
| Artificer (Artillerist) | Eldritch Cannon | HP, type (Flamethrower, Force Ballista, Protector), second cannon at 15 | HP = 5 x artificer level, AC 18; mending heals 2d6 | implemented, verified (feature text) |
| Artificer (Battle Smith) | Steel Defender | HP, AC 15 (17 from 15), PB-scaled stats | HP = 2 + INT mod + 5 x level | implemented, **verified** against the stat block |
| Ranger (Beast Master, PHB) | Ranger's Companion | HP; PB added to AC, attacks, damage, saves, skills | max HP = higher of normal or 4 x ranger level | implemented, verified (feature text) |
| Ranger (Beast Master, TCoE) | Primal Companion | form (Land / Sea / Sky), HP | Land and Sea 5 + 5 x level, Sky 4 + 4 x level | implemented, **verified** against the three stat blocks; Dodge in Exceptional Training not confirmed (documented) |
| Ranger (Drakewarden) | Drake Companion | HP, Draconic Essence | 5 + 5 x level | implemented, **verified** against the stat block |
| Druid (Wildfire) | Summon Wildfire Spirit | spirit HP | 5 + 5 x level | implemented, **verified** against the stat block |
| Druid | Wild Shape | current beast HP | free number from the stat block | not a companion: Page 2 tracker |
| Sorcerer (Shadow) | Hound of Ill Omen | hound HP | temporary HP = half sorcerer level | implemented, **verified** (dire wolf statistics with the feature's changes) |
| Fighter (Echo Knight) | Manifest Echo | echo HP 1, AC 14 + PB | feature text | implemented, verified |
| Wizard (Necromancy) | Undead Thralls | HP bonus, damage bonus | + wizard level max HP, + PB damage | implemented (Undead Servant entry), verified |
| Wizard (Conjuration) | Durable Summons | temporary HP | 30 per summoned creature | not generated: spell-summoned creatures are temporary effects (Custom companion available) |
| Bard (Creation) | Animating Performance | Dancing Item HP | 10 + 5 x bard level | implemented, **verified** against the stat block |
| Warlock | Pact of the Chain; Genie's Vessel; Accursed Specter; Undead thralls | familiar, vessel, specter stats | Specter temporary HP = half level | Chain familiar and Accursed Specter implemented and verified; Genie's Vessel is not a creature (not generated) |
