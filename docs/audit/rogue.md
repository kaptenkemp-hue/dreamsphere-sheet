# Rogue: Page 2 specialization audit

Source: 5e.tools class-rogue.json (PHB, XGtE, TCoE only), cross-checked against `data/classes/rogue.js`. 58 feature rows (9 subclasses + base).

**Counts by Rep** (a row with two Reps counts in both): Rep 1 = 10, Rep 3 = 1, Rep 5 = 2, Rep 7 = 8, Rep 8 = 40 (Rep 2, 4, 6 = 0). **By Status**: EXISTS-RETAIN 1, EXISTS-MODIFY 3, ADD 14, NONE 40.
**Main gaps**: (1) Sneak Attack dice by level (compact value, removed by old rule); (2) Stroke of Luck, Spell Thief, Master Duelist, Psychic Veil, Rend Mind, Ghost Walk and Psychic Whispers once-per-rest ticks are missing; (3) Unerring Eye WIS-mod uses (LR) missing; (4) Phantom Whispers of the Dead write-in, and Soulknife regain-one-die and Psychic Blades die values; (5) Death Strike and Rend Mind DC reminders, Eye for Weakness +3d6, Rakish Audacity initiative bonus.
Existing data checked: Soulknife dice count (4/6/8/10/12 = 2 x PB at L3/5/9/13/17) and die size (d6, d8 L5, d10 L11, d12 L17) are correct; Phantom trackers are correct in capacity.

## Base class

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Expertise (thieves' tools only) | 1, 6 | yes (skills) | 5 | One write-in line "Tool Expertise" (thieves' tools, if chosen) | 1 line (L1); L6 may add a second pick but only tools can use it | None | EXISTS-RETAIN | Skill expertise stays Page 1 concentric marks. Keep existing line; see Q1. |
| Sneak Attack | 1 | yes (dice scale) | 7 | Compact value "Sneak Attack: Nd6" at current level | 1d6 (L1), 2d6 (L3), 3d6 (L5), 4d6 (L7), 5d6 (L9), 6d6 (L11), 7d6 (L13), 8d6 (L15), 9d6 (L17), 10d6 (L19) | None (once per turn) | ADD | Reconsidered: a damage-dice value used at the table; many subclass features reference it. Existing `scale` in the feature data supplies the numbers. |
| Thieves' Cant | 1 | yes | 8 | none | n/a | None | NONE | Language: excluded. |
| Cunning Action | 2 | yes | 8 | none | n/a | None | NONE | Always-on bonus action, no resource. |
| Steady Aim (TCoE optional) | 3 | yes | 8 | none | n/a | None | NONE | Unlimited bonus action, no resource or choice. |
| Uncanny Dodge | 5 | yes | 8 | none | n/a | None | NONE | Reaction, no limit. |
| Evasion | 7 | yes | 8 | none | n/a | None | NONE | Passive. |
| Reliable Talent | 11 | yes | 8 | none | n/a | None | NONE | Passive (skill check rule). |
| Blindsense | 14 | yes | 8 | none | 10 ft | None | NONE | Passive; sense listed on Page 1. |
| Slippery Mind | 15 | yes | 8 | none | n/a | None | NONE | WIS save proficiency: shown in saving throw marks on Page 1. |
| Elusive | 18 | yes | 8 | none | n/a | None | NONE | Passive. |
| Stroke of Luck | 20 | yes | 1 | 1 tick circle | 1 | SR (short or long rest) | ADD | Turn a miss into a hit or a failed check into a 20. |

## Arcane Trickster (PHB, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Mage Hand Legerdemain | 3 | yes | 8 | none | n/a | None | NONE | Spell-tied, no resource. |
| Magical Ambush | 9 | yes | 8 | none | n/a | None | NONE | Passive condition. |
| Versatile Trickster | 13 | yes | 8 | none | n/a | None | NONE | Bonus action, unlimited. |
| Spell Thief | 17 | yes | 1 | 1 tick circle | 1 | LR | ADD | Stolen spell (8 hours) is recorded on Page 3; see Q2. DC = your spell save DC (Page 3). |

## Assassin (PHB, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Assassinate | 3 | yes | 8 | none | n/a | None | NONE | Passive combat rule. |
| Infiltration Expertise | 9 | yes | 8 | none | n/a | None | NONE | Downtime (7 days, 25 gp), no resource. |
| Impostor | 13 | yes | 8 | none | n/a | None | NONE | Study (3 hours), no resource. |
| Death Strike | 17 | yes | 7 | Compact label "Death Strike DC 8+DEX+PB" | DC = 8 + DEX mod + PB (calculated by player) | None | ADD | CON save, double damage vs surprised creature. Label only, not computed. |

## Inquisitive (XGtE, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Ear for Deceit | 3 | yes | 8 | none | n/a | None | NONE | Passive check rule. |
| Eye for Detail | 3 | yes | 8 | none | n/a | None | NONE | Bonus action, unlimited. |
| Insightful Fighting | 3 | yes | 8 | none | n/a | None | NONE | Bonus action, unlimited; 1-minute effect not tracked. |
| Steady Eye | 9 | yes | 8 | none | n/a | None | NONE | Passive. |
| Unerring Eye | 13 | yes | 1 | Tick circles (count = WIS mod, min 1) | WIS mod (min 1); player ticks as many as it allows | LR | ADD | Ability-based capacity: player draws the count by hand; sheet shows up to 5 circles. |
| Eye for Weakness | 17 | yes | 7 | Compact label "Eye for Weakness +3d6" | +3d6 Sneak Attack vs Insightful Fighting target | None | ADD | Pairs with Sneak Attack value row. |

## Mastermind (XGtE, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Master of Intrigue | 3 | yes | 8 | none | n/a | None | NONE | Proficiencies (disguise kit, forgery kit, gaming set) and 2 languages: excluded (proficiency boxes). |
| Master of Tactics | 3 | yes | 8 | none | n/a | None | NONE | Bonus action Help, unlimited. |
| Insightful Manipulator | 9 | yes | 8 | none | n/a | None | NONE | Out-of-combat, no resource. |
| Misdirection | 13 | yes | 8 | none | n/a | None | NONE | Reaction with no use limit. |
| Soul of Deceit | 17 | yes | 8 | none | n/a | None | NONE | Passive. |

## Phantom (TCoE, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Whispers of the Dead | 3 | yes | 5 | One write-in line "Whispers proficiency (skill/tool)" | 1 line, changed after each rest | Special (chosen on SR or LR) | ADD | Skill/tool picked here is not marked on Page 1 permanent lists; write-in records it. |
| Wails from the Grave | 3 | yes | 1 + 7 | PB tick circles + label "Dice: half Sneak Attack (round up), necrotic" | PB: 2 (L3), 3 (L5), 4 (L9), 5 (L13), 6 (L17) | LR | EXISTS-MODIFY | Tracker exists (PB, LR); add the dice-count label. At L17 Death's Friend damages both creatures. |
| Tokens of the Departed (soul trinkets) | 9 | yes | 1 | Tick circles = soul trinkets currently held (max PB) | PB: 4 (L9), 5 (L13), 6 (L17) | Special (gained on a death within 30 ft; at L17 one appears after LR if none) | EXISTS-MODIFY | Existing tracker has no recharge; add Special tag. Also lets Ghost Walk recharge and free Wails. Player ticks and unticks as trinkets are gained or spent. |
| Ghost Walk | 13 | yes | 1 | 1 tick circle | 1 | LR (or destroy a soul trinket) | ADD | 10 minutes, fly 10 ft; trinket alternative noted. |
| Death's Friend | 17 | yes | 8 | none | n/a | None | NONE | Modifies Wails and trinkets; handled in those rows. |

## Scout (XGtE, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Skirmisher | 3 | yes | 8 | none | n/a | None | NONE | Reaction, no use limit. |
| Survivalist | 3 | yes | 8 | none | n/a | None | NONE | Skill proficiency + Expertise: Page 1. |
| Superior Mobility | 9 | yes | 8 | none | +10 ft speed | None | NONE | Speed is Page 1. |
| Ambush Master | 13 | yes | 8 | none | n/a | None | NONE | Passive initiative advantage. |
| Sudden Strike | 17 | yes | 8 | none | n/a | None | NONE | Unlimited bonus-action attack. |

## Soulknife (TCoE, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Psionic Power (Psionic Energy Dice) | 3, 5, 11, 17 | yes | 3 + 7 | Dice pool tick circles + die size label | Dice count = 2 x PB: 4 (L3), 6 (L5), 8 (L9), 10 (L13), 12 (L17). Die: d6 (L3), d8 (L5), d10 (L11), d12 (L17) | LR (all); SR/LR: bonus action regains one die, usable once per SR or LR | EXISTS-MODIFY | Existing counts and dice correct. Add the once-per-rest "regain 1 die" note in the recharge label (or a small 1-tick circle; see Q3). |
| Psychic Blades | 3 | yes | 7 | Compact label "Blade 1d6 / bonus 1d4 psychic" | 1d6 (Attack action), 1d4 (bonus action), 60 ft thrown | None | ADD | Damage dice plus ability mod. Not computed. |
| Psi-Bolstered Knack | 3 | yes | 8 | none | Uses one die from pool | (pool) | NONE | Spends a pool die only on success. Covered by the dice pool. |
| Psychic Whispers | 3 | yes | 1 | 1 tick circle "free use" | 1 free use; PB creatures; telepathy for hours = die roll | LR | ADD | First use after each LR does not expend a die. Low priority. |
| Soul Blades: Homing Strikes, Psychic Teleportation | 9 | yes | 8 | none | Each uses one pool die; teleport range 10 ft x die roll | (pool) | NONE | Covered by the dice pool. |
| Psychic Veil | 13 | yes | 1 | 1 tick circle | 1 (further uses cost 1 Psionic Energy die) | LR | ADD | Invisible 1 hour. |
| Rend Mind | 17 | yes | 1 + 7 | 1 tick circle + label "DC 8+DEX+PB (WIS save)" | 1 (further uses cost 3 Psionic Energy dice) | LR | ADD | Stun 1 minute. DC not computed. |

## Swashbuckler (XGtE, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Fancy Footwork | 3 | yes | 8 | none | n/a | None | NONE | Passive. |
| Rakish Audacity | 3 | yes | 7 | Compact label "Initiative +CHA mod" | Bonus = CHA mod | None | ADD | Not computed. Extra Sneak Attack condition is rules text. |
| Panache | 9 | yes | 8 | none | n/a | None | NONE | Unlimited action. |
| Elegant Maneuver | 13 | yes | 8 | none | n/a | None | NONE | Unlimited bonus action. |
| Master Duelist | 17 | yes | 1 | 1 tick circle | 1 | SR (short or long rest) | ADD | Reroll a missed attack with advantage. |

## Thief (PHB, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Fast Hands | 3 | yes | 8 | none | n/a | None | NONE | Uses Cunning Action, unlimited. |
| Second-Story Work | 3 | yes | 8 | none | Running jump + DEX mod ft | None | NONE | Passive. |
| Supreme Sneak | 9 | yes | 8 | none | n/a | None | NONE | Passive. |
| Use Magic Device | 13 | yes | 8 | none | n/a | None | NONE | Passive. |
| Thief's Reflexes | 17 | yes | 8 | none | Two turns in first round | None | NONE | Passive; initiative -10 is rules text. |

## Excluded features

- Thieves' Cant (L1): language.
- Expertise (L1, L6): skill proficiency/Expertise on Page 1; only the thieves' tools line is kept on Page 2.
- Roguish Archetype (L3, 9, 13, 17 placeholders): administrative.
- Ability Score Improvement (L4, 8, 10, 12, 16, 19): administrative.
- Arcane Trickster Spellcasting (L3): Page 3 (spells, cantrips, slots).
- Assassin Bonus Proficiencies (L3): tool proficiencies (disguise kit, poisoner's kit).
- Mastermind Master of Intrigue (L3): tool proficiencies and languages (kept as a Rep 8 row above only for completeness).
- Scout Survivalist (L3): skill proficiency and Expertise.
- Slippery Mind (L15): saving throw proficiency (Page 1).

## Questions for the owner

1. Tool Expertise line: keep exactly one line, or two (thieves' tools only fit one proficiency, so one seems enough)? Rename to "Thieves' Tools Expertise"?
2. Spell Thief: add a write-in line for the stolen spell and its 8-hour window, or leave it to Page 3?
3. Soulknife regain-one-die bonus action (once per SR): a separate 1-tick circle, or only a recharge label on the pool?
4. Sneak Attack: show only "Nd6" for the current level, or the whole level table on the sheet?
5. Unerring Eye: how many circles to draw for "WIS mod (min 1)" (suggest 5, the practical maximum)?


---
**Revision 2026-12-08:** owner decisions changed some dispositions in this matrix (Page 3 / Page 5 deferrals, optional-feature gating, removed standalone values, unlimited and per-use choices). See `DISPOSITION.md`; the as-built result for this class is in `AS-BUILT.md`.
