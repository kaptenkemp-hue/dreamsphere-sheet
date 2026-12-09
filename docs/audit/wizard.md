# Wizard: Page 2 specialization audit matrix

Summary. 80 rows (base class + 13 traditions: Abjuration, Bladesinging, Chronurgy, Conjuration, Divination, Enchantment, Evocation, Graviturgy, Illusion, Necromancy, Order of Scribes, Transmutation, War Magic). Counts by Rep (a row can carry two codes): Rep 1 limited-use tracker 19; Rep 3 dice pool 1; Rep 4 selection checklist 2; Rep 5 write-in lines 2; Rep 6 variable-value field 2; Rep 7 compact clarification 17; Rep 8 no addition 38. Counts by Status: EXISTS-RETAIN 3 (Bladesong uses, Chronal Shift, Momentary Stasis), EXISTS-MODIFY 4 (Arcane Ward HP and max, Portent dice, Power Surge), ADD 35, NONE 38. Main gaps: (1) 8 of 13 traditions render nothing today (Conjuration, Enchantment, Evocation, Graviturgy, Illusion, Necromancy, Order of Scribes, Transmutation): add their 1-use / PB / INT trackers (Benign Transposition with Special recharge, Overchannel use counter, Event Horizon Special recharge, Master Scrivener, One with the Word, Manifest Mind PB, Shapechanger, Illusory Self, Violent Attraction). (2) Portent needs per-die value fields (2, 3 at L14) beyond the dice tracker; Arcane Ward needs a current-HP variable field and a corrected max (2 x level + INT mod, not 2 x level). (3) Base class lacks Arcane Recovery (1 use LR + amount label) and Signature Spells (two free casts, SR/LR). (4) Selection checklists: Transmuter's Stone (4 benefits + resistance type) and The Third Eye (4 benefits). (5) Power Surge needs its Special recharge (resets to 1 on long rest) and a damage label. Data note: the 5e.tools text shows no use limit for War Magic's Arcane Deflection (owner expected 1/SR; see questions).

## Base class

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Arcane Recovery (use) | 1 | Yes | 1 | One tick circle "Arcane Recovery" | 1 use | LR | ADD | Book text: "once per day when you finish a short rest"; treat as 1/day, reset on long rest. Slots themselves are Page 3. |
| Arcane Recovery (amount) | 1 | Yes | 7 | Compact value "Recover <= half lvl (up, max 5th)" next to the circle | Combined slot levels = ceil(wizard level / 2) (L1:1, L2:1, L3:2, L4:2, L5:3 ... L19-20:10); no slot of 6th level or higher | n/a | ADD | Optionally print the by-level number in the sheet's level-dependent style; no calculation of level in play. |
| Spell Mastery | 18 | Yes | 8 | none | 1st-level and 2nd-level spell chosen (at will, lowest level) | None | NONE | The two spell choices belong to Page 3 (spell marks "mastered"). No resource: cast at will. Optional Page 3 flag only. |
| Signature Spells (free casts) | 20 | Yes | 1 | Two tick circles "Signature spell 1 / 2 free cast" (unlabelled by spell; the spells are named on Page 3) | 2 (one per signature spell), each a free 3rd-level cast | SR/LR (regain on short or long rest) | ADD | Spell choices (two 3rd-level spells in spellbook) are Page 3. Always prepared, not counted against prepared spells. |
| Spellcasting | 1 | No | 8 | none | n/a | None | NONE | Administrative; Page 3. |
| Arcane Tradition (subclass) | 2 | No | 8 | none | n/a | None | NONE | Subclass acquisition; tradition features follow below. |
| Ability Score Improvement | 4, 8, 12, 16, 19 | No | 8 | none | n/a | None | NONE | Administrative. |
| Arcane Tradition feature (placeholder rows) | 6, 10, 14 | No | 8 | none | n/a | None | NONE | Administrative placeholders in the data; actual features are per tradition. |
| Cantrip Formulas (Tasha's optional) | 3 | Yes | 8 | none | n/a | None | NONE | Spells (swap a cantrip on long rest): Page 3. |

## School of Abjuration (PHB p.115, chosen at level 2)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Abjuration Savant | 2 | Yes | 8 | none | n/a | None | NONE | Spellbook copying cost; Page 3 / passive. |
| Arcane Ward: current HP | 2 | Yes | 6 | Variable-value field "Ward HP ___ / max" (current changes in play; damage taken, regained 2 x slot level on abjuration casts) | Current HP 0 to max | LR (ward is created once per long rest; can only be recreated after LR) | EXISTS-MODIFY | Today a "tracker" with capacity 2 x level (INT mod missing). Owner expectation: current-HP variable field. |
| Arcane Ward: maximum | 2 | Yes | 7 | Compact label "Max = 2 x lvl + INT" with a blank max write-in box (by level: 2 x level + INT mod) | 2 x wizard level + INT mod (L2: 4+INT, L5: 10+INT, L10: 20+INT, L14: 28+INT, L20: 40+INT) | LR | EXISTS-MODIFY | Fix capacity: current data omits INT mod, so it is not a fixed count. Do not auto-calculate (INT mod is player-entered). |
| Projected Ward | 6 | Yes | 8 | none | n/a | None | NONE | Reaction using the same Arcane Ward (30 ft); the ward HP field covers it. No separate resource. |
| Improved Abjuration | 10 | Yes | 7 | Compact "+PB to abjuration checks" | PB | None | ADD | Counterspell / dispel magic ability checks. Low priority. |
| Spell Resistance | 14 | Yes | 8 | none | n/a | None | NONE | Passive (advantage on saves vs spells, resistance to spell damage). |

## Bladesinging (SCAG-style entry in TCoE, source tag in data: SCAG, chosen at level 2)

Note: 5e.tools lists Bladesinging as TCoE 2020 (reprint of the SCAG subclass with the PB-based uses); the data file keeps source "SCAG". Bladesong uses scale with PB (the SCAG original used 1/SR).

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Training in War and Song | 2 | Yes | 8 | none | n/a | None | NONE | Proficiencies (light armor, one one-handed melee weapon, Performance): proficiency boxes / Page 1. |
| Bladesong (uses) | 2 | Yes | 1 | Tick circles "Bladesong uses" (PB circles) | PB (2 at L1-4, 3 at L5-8, 4 at L9-12, 5 at L13-16, 6 at L17-20) | LR | EXISTS-RETAIN | Bonus action; 1 minute duration. |
| Bladesong (effect) | 2 | Yes | 7 | Compact "1 min; AC +INT; spd +10" | AC bonus and concentration-save bonus = INT mod (min +1); speed +10 ft | None | ADD | Label only; INT mod entered by player. |
| Extra Attack | 6 | Yes | 8 | none | n/a | None | NONE | Passive (one cantrip may replace one attack). |
| Song of Defense | 10 | Yes | 7 | Compact "Reaction: reduce dmg 5 x slot lvl" | 5 x spell slot level expended | None | ADD | No separate resource (spends spell slots: Page 3). |
| Song of Victory | 14 | Yes | 7 | Compact "+INT dmg melee (Bladesong)" | INT mod (min +1) | None | ADD | Low priority. |

## Chronurgy Magic (EGtW p.184, chosen at level 2)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Chronal Shift | 2 | Yes | 1 | Two tick circles | 2 | LR | EXISTS-RETAIN | Reaction; force a reroll within 30 ft. |
| Temporal Awareness | 2 | Yes | 8 | none | INT mod to initiative | None | NONE | Passive bonus to initiative; belongs with the initiative field (Page 1). Optional compact "+INT initiative". |
| Momentary Stasis | 6 | Yes | 1 | INT-mod tick circles (min 1) | INT mod (min 1) | LR | EXISTS-RETAIN | Action; CON save vs spell save DC. Circles to 5 (INT 20). |
| Arcane Abeyance | 10 | Yes | 1 | One tick circle | 1 | SR/LR (regain on short or long rest) | ADD | Bead of a spell of 4th level or lower; recharge short or long rest ("finish a short or long rest"). |
| Convergent Future | 14 | Yes | 8 | none (optional: exhaustion note) | n/a | None | NONE | No use limit; costs one level of exhaustion per use (removed only by long rest). Exhaustion belongs to the conditions area. |

## School of Conjuration (PHB p.116, chosen at level 2)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Conjuration Savant | 2 | Yes | 8 | none | n/a | None | NONE | Spellbook copying cost. |
| Minor Conjuration | 2 | Yes | 8 | none | n/a | None | NONE | At-will; no resource. |
| Benign Transposition | 6 | Yes | 1 | One tick circle | 1 | Special: long rest OR when you cast a conjuration spell of 1st level or higher | ADD | Action; teleport 30 ft. Special recharge to be stated on the sheet. |
| Focused Conjuration | 10 | Yes | 8 | none | n/a | None | NONE | Passive (concentration on conjuration spells cannot be broken by damage). |
| Durable Summons | 14 | Yes | 7 | Compact "Summons: 30 temp HP" | 30 temporary hit points per summoned/created creature | None | ADD | Label only; per-creature HP tracking not proposed (see questions). |

## School of Divination (PHB p.116, chosen at level 2)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Divination Savant | 2 | Yes | 8 | none | n/a | None | NONE | Spellbook copying cost. |
| Portent (dice) | 2 | Yes | 3 | d20 portent dice pool with usage circles, die label "d20" | 2 dice (L2-13), 3 dice (L14+, Greater Portent) | LR (roll new dice after a long rest; unused lost) | EXISTS-MODIFY | Today a plain tracker "Portent Dice" 2 / 3. Add the die label and pair each circle with the value field below. |
| Portent (rolled values) | 2 | Yes | 6 | One variable-value field per die ("Portent 1 ___", "2 ___", "3 ___ (L14)"), written by hand after the long-rest roll; cross out when used | 2 fields (L2-13), 3 fields (L14+) | LR | ADD | Owner expectation: dice recording fields. Replace attack roll, save or ability check (any creature you see), once per turn. |
| Expert Divination | 6 | Yes | 8 | none | n/a | None | NONE | Regains a spell slot (Page 3 slots). |
| The Third Eye | 10 | Yes | 1 + 4 | One tick circle (1 use) plus a selection checklist of the four benefits: Darkvision (60 ft), Ethereal Sight (60 ft), Greater Comprehension (read any language), See Invisibility (10 ft) | 1 use, one benefit per use | SR/LR (usable again after finishing a short or long rest) | ADD | Option chosen at time of use; the checklist lets the player mark which is active. Source PHB. |
| Greater Portent | 14 | Yes | 8 | none (changes Portent dice count to 3) | 3 dice | LR | NONE | Scaling is carried by the Portent rows above. |

## School of Enchantment (PHB p.117, chosen at level 2)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Enchantment Savant | 2 | Yes | 8 | none | n/a | None | NONE | Spellbook copying cost. |
| Hypnotic Gaze | 2 | Yes | 5 | (optional) write-in lines "Creatures immune until long rest" | 3 lines (practical; no fixed number in the rules) | LR (per creature) | ADD | No per-day count: after it ends or the save succeeds you cannot use it on that creature again until LR. A recording of creature names, low priority; see questions. Save DC = wizard spell save DC (Page 3). |
| Instinctive Charm | 6 | Yes | 5 | (optional) write-in lines "Attackers immune until long rest" | 3 lines (practical) | LR (per creature, after a successful save) | ADD | Reaction; 30 ft. Same recording problem as Hypnotic Gaze; see questions. |
| Split Enchantment | 10 | Yes | 8 | none | n/a | None | NONE | Spellcasting modifier (second target), passive. |
| Alter Memories | 14 | Yes | 7 | Compact "Forget <= 1 + CHA hrs" | 1 + CHA mod hours (min 1) | None | ADD | Action; Intelligence save vs spell save DC. Rules text uses Charisma. |

## School of Evocation (PHB p.117, chosen at level 2)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Evocation Savant | 2 | Yes | 8 | none | n/a | None | NONE | Spellbook copying cost. |
| Sculpt Spells | 2 | Yes | 8 | none | 1 + spell level creatures protected | None | NONE | Passive per cast; the number depends on the spell level cast, not a resource. |
| Potent Cantrip | 6 | Yes | 8 | none | n/a | None | NONE | Passive (half damage on a successful save vs cantrips). |
| Empowered Evocation | 10 | Yes | 7 | Compact "+INT to one evocation dmg roll" | INT mod | None | ADD | Low priority. |
| Overchannel (use counter) | 14 | Yes | 1 | Tick circles "Overchannel uses since long rest" (1st use free) | 1st use free; 2nd use 2d12 necrotic per spell level, each further use +1d12 per level (3d12, 4d12, ...); no upper limit in the rules; 5 circles suggested | LR | ADD | Spell level 1-5 only; damage ignores resistance and immunity; maximum damage on the spell. Circle count unverified as a limit. |
| Overchannel (damage reminder) | 14 | Yes | 7 | Compact "Next use: 2d12 / spell lvl (+1d12 each)" | 2d12 per level, +1d12 per extra use | LR | ADD | Printed beside the counter. |

## Graviturgy Magic (EGtW p.185, chosen at level 2)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Adjust Density | 2 | Yes | 8 | none | n/a | None | NONE | No use limit (action; up to 1 minute, concentration). Size limit Large (Huge from L10) is rules text. |
| Gravity Well | 6 | Yes | 8 | none | 5 ft move | None | NONE | Passive rider on spells. |
| Violent Attraction | 10 | Yes | 1 | INT-mod tick circles (min 1) | INT mod (min 1); circles to 5 | LR | ADD | Reaction: +1d10 weapon attack damage, or +2d10 fall damage. Brief says PB uses; the 5e.tools text says INT mod (min 1), used here. |
| Violent Attraction (damage) | 10 | Yes | 7 | Compact "+1d10 attack / +2d10 fall" | 1d10 / 2d10 | LR | ADD | Label only. |
| Event Horizon | 14 | Yes | 1 | One tick circle | 1 | Special: long rest OR when you expend a spell slot of 3rd level or higher on it | ADD | Action; concentration up to 1 minute. |
| Event Horizon (damage) | 14 | Yes | 7 | Compact "2d10 force; STR save" | 2d10 force (half on save) | n/a | ADD | Save vs spell save DC. |

## School of Illusion (PHB p.118, chosen at level 2)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Illusion Savant | 2 | Yes | 8 | none | n/a | None | NONE | Spellbook copying cost. |
| Improved Minor Illusion | 2 | Yes | 8 | none | n/a | None | NONE | Spell (minor illusion cantrip): Page 3. |
| Malleable Illusions | 6 | Yes | 8 | none | n/a | None | NONE | Passive, at will. |
| Illusory Self | 10 | Yes | 1 | One tick circle | 1 | SR/LR (short or long rest) | ADD | Reaction; the attack automatically misses. |
| Illusory Reality | 14 | Yes | 8 | none | n/a | None | NONE | No use limit (bonus action; object real for 1 minute). |

## School of Necromancy (PHB p.118, chosen at level 2)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Necromancy Savant | 2 | Yes | 8 | none | n/a | None | NONE | Spellbook copying cost. |
| Grim Harvest | 2 | Yes | 7 | Compact "Kill: heal 2 x spell lvl (3x necromancy)" | 2 x slot level, 3 x if necromancy; once per turn; not constructs or undead | Turn | ADD | No recorded resource. |
| Undead Thralls | 6 | Yes | 7 | Compact "Undead: +lvl max HP, +PB dmg" | +wizard level HP max; +PB weapon damage to undead created via necromancy spell | None | ADD | animate dead spell is Page 3. Per-undead HP tracking: see questions. |
| Inured to Undeath | 10 | Yes | 8 | none | n/a | None | NONE | Passive (necrotic resistance; hit point maximum cannot be reduced). |
| Command Undead | 14 | Yes | 8 | none | n/a | None | NONE | No use limit (per-creature immunity after a success; "friendly until you use it again"). Optional write-in for the controlled undead is a low-priority question. |

## Order of Scribes (TCoE p.77, chosen at level 2)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Wizardly Quill | 2 | Yes | 8 | none | n/a | None | NONE | Equipment-like, no uses (bonus action to create). |
| Awakened Spellbook | 2 | Yes | 1 | One tick circle "Replace spell damage type / ritual at normal time" | 1 use | LR | ADD | Damage-type swap with a spell of the same slot level (Page 3 spell data); ritual at normal casting time. Both are the same "once per LR" benefit. |
| Manifest Mind | 6 | Yes | 1 | PB tick circles | PB (3 at L5-8, 4 at L9-12, 5 at L13-16, 6 at L17-20); PB per day | LR | ADD | Casting from the spectral mind's space. Task listed "PB?": verified, PB per day, regained on long rest. |
| Master Scrivener | 10 | Yes | 1 | One tick circle "Scroll created" | 1 scroll per long rest (1st or 2nd-level spell, 1-action casting; counts as one level higher) | LR (scroll vanishes after next long rest) | ADD | Spell name is Page 3 / write-in not needed. |
| One with the Word | 14 | Yes | 1 | One tick circle | 1 use | LR | ADD | Reaction: negate all damage while the mind is manifested, then roll 3d6 and spells vanish for 1d6 long rests. Optional write-in "lost spells / rests" is a low-priority question. |

## School of Transmutation (PHB p.119, chosen at level 2)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Transmutation Savant | 2 | Yes | 8 | none | n/a | None | NONE | Spellbook copying cost. |
| Minor Alchemy | 2 | Yes | 8 | none | n/a | None | NONE | No resource (10 minutes per cubic foot, 1 hour). |
| Transmuter's Stone | 6 | Yes | 4 | Selection checklist of the four benefits: Darkvision (60 ft); Speed +10 ft; Proficiency in CON saves; Resistance (acid / cold / fire / lightning / thunder; sub-choice of one type) | 1 benefit at a time; changed whenever you cast a transmutation spell (1st+) with the stone on your person | Special (created in 8 hours; destroyed by Master Transmuter until LR) | ADD | Owner request. Also show a resistance sub-checklist (5 types). |
| Shapechanger | 10 | Yes | 1 | One tick circle | 1 | SR/LR (short or long rest) | ADD | polymorph at no slot; beast CR 1 or lower (CR 1 can be a compact "CR <= 1" label). |
| Master Transmuter | 14 | Yes | 1 | One tick circle "Stone used" (effect picked at use; Major Transformation / Panacea / Restore Life / Restore Youth) | 1 use | Special: stone destroyed; cannot be remade until a long rest (LR) | ADD | Effect choice made at the time of use. |

## War Magic (XGtE p.59, chosen at level 2)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Arcane Deflection | 2 | Yes | 7 | Compact "Reaction: +2 AC / +4 save; cantrips only" | +2 AC against one attack or +4 to one save | None (no per-rest limit in the text) | ADD | Task description gives 1/SR; the 5e.tools text shows no use limit, only the cantrips-only restriction until the end of your next turn. Open question. |
| Tactical Wit | 2 | Yes | 8 | none | INT mod to initiative | None | NONE | Passive; initiative field (Page 1). |
| Power Surge (stored count) | 6 | Yes | 1 | INT-mod tick circles of stored surges, filled by hand (max INT mod, min 1) | INT mod (min 1; circles to 5) | Special: resets to 1 on a long rest (not full); +1 on a successful dispel magic / counterspell; +1 if a short rest ends with 0 | EXISTS-MODIFY | Today a tracker with no rest tag. Add the Special recharge text. |
| Power Surge (damage) | 6 | Yes | 7 | Compact "Surge dmg = half wizard level force" | Half wizard level (L6: 3, L8: 4, L10: 5, L12: 6, L14: 7, L16: 8, L18: 9, L20: 10); once per turn | n/a | ADD | Rounded down. |
| Durable Magic | 10 | Yes | 8 | none | +2 AC and saves while concentrating | None | NONE | Passive; optional compact "+2 AC/saves (concentrating)". |
| Deflecting Shroud | 14 | Yes | 7 | Compact "Shroud: 3 creatures, half lvl force" | Half wizard level force damage to up to 3 creatures within 60 ft | None | ADD | Triggered by Arcane Deflection. |

## Excluded features

- Spellcasting (L1): administrative; Page 3.
- Arcane Tradition (L2) and the three Arcane Tradition placeholder features (L6, L10, L14): subclass acquisition.
- Ability Score Improvement (L4, 8, 12, 16, 19): administrative.
- Spell Mastery (L18): the two spell choices are Page 3; no resource.
- Cantrip Formulas (Tasha's, L3): spells.
- Training in War and Song (Bladesinging, L2): armor/weapon/skill proficiency.
- Abjuration, Conjuration, Divination, Enchantment, Evocation, Illusion, Necromancy and Transmutation Savant (L2): spellbook copying cost, passive.
- Improved Minor Illusion (L2): cantrip spell.
- Expert Divination (L6): regained spell slot (Page 3).
- Bladesinger Styles (TCoE flavor text, not a feature in the data): no mechanics.
- Unearthed Arcana, XPHB, FRHoF and AU subclasses (Abjurer, Diviner, Evoker, Illusionist, Bladesinger, Conjurer, Enchanter, Necromancer, Transmuter): out of scope.

## Questions for the owner

1. Arcane Deflection: the brief says 1/SR but the 5e.tools text (XGtE) has no per-rest limit, only "cannot cast spells other than cantrips until the end of your next turn". Proposed as a compact label with no tracker; confirm.
2. Violent Attraction: the brief says PB uses, but the 5e.tools text is INT mod (min 1) per long rest. Proposed INT mod; confirm.
3. Hypnotic Gaze and Instinctive Charm: record the creatures that are immune until your next long rest? (write-in lines, low priority) Same for Command Undead (controlled undead) and One with the Word (lost spells).
4. Overchannel: no upper limit on uses; suggest 5 circles with a note, or a write-in count?
5. Durable Summons and Undead Thralls: summons/undead HP tracking is not proposed (companion HP, low priority). Add?
6. Arcane Recovery recharge: the book says "once per day"; tagged LR. Acceptable?
7. Portent value fields: one field per die with a used cross-out, or also a "used" circle per die (circle + value)? Proposed: circle + value on the same line.
8. Bladesong source: the data lists SCAG; 5e.tools carries the PB-uses version as TCoE. Keep source SCAG label?


---
**Revision 2026-12-08:** owner decisions changed some dispositions in this matrix (Page 3 / Page 5 deferrals, optional-feature gating, removed standalone values, unlimited and per-use choices). See `DISPOSITION.md`; the as-built result for this class is in `AS-BUILT.md`.
