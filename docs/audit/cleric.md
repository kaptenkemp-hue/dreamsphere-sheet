# Cleric: Page 2 specialization audit

Source: 5e.tools class-cleric.json (PHB, DMG, SCAG, XGtE, TCoE only; PSA/UA/XPHB ignored), cross-checked against `data/classes/cleric.js`. All numbers verified against that data.

**Summary.** 76 feature rows (base class 8, 14 domains 68). By Rep (a row can carry two): Rep 1 tracker 14, Rep 6 variable-value 1, Rep 7 clarification label 27, Rep 8 no addition 39; Reps 2, 3, 4, 5 none (the Cleric has no pool, dice pool, selection or write-in list). By Status: EXISTS-RETAIN 13, EXISTS-MODIFY 2, ADD 22, NONE 39. Main gaps: (1) Harness Divine Power (TCoE) has its own 1/2/3 per LR tracker, absent; (2) Divine Intervention (once per 7 days on success) and Destroy Undead CR threshold have no representation; (3) Domain trackers missing: Sentinel at Death's Door, Embodiment of the Law, Blessing of the Forge, Eyes of Night, Steps of Night, Visions of the Past; (4) Preserve Life HP pool (5 x level) is a variable-value field; (5) Label-type clarifications (Blessed Strikes / Potent Spellcasting, Touch of Death, Radiance of the Dawn, Twilight Sanctuary, Balm of Peace, Order's Wrath, Arcane Abjuration CR). Channel Divinity options are chosen at use; no domain option creates a second persistent resource (Preserve Life's HP pool exists only per use, see its row).

## Base class

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Channel Divinity | 2, 6, 18 | Yes | 1 | Tracker circles, uses shared by Turn Undead and every domain option | 1 (L2), 2 (L6), 3 (L18) | SR (regain all expended uses on SR or LR) | EXISTS-RETAIN | Existing tracker `{2:1, 6:2, 18:3}` rest SR is correct. Option is chosen at use; options are not listed. Save DC = cleric spell save DC (no label needed). |
| Channel Divinity: Turn Undead | 2 | Yes | 8 | None | n/a (spends a Channel Divinity use) | None | NONE | Uses the CD pool. Wis save, 30 ft, 1 minute: rules text. |
| Channel Divinity: Harness Divine Power (TCoE optional) | 2, 6, 18 | Yes | 1 | Separate tracker circles + label "slot <= half PB (rounded up)" | 1 (L2), 2 (L6), 3 (L18); recovered slot level = up to ceil(PB/2) | LR | ADD | Costs one CD use but has its own LR-recharged limit. Tasha's optional; show only if the option is taken. |
| Destroy Undead | 5, 8, 11, 14, 17 | Yes | 7 | Label "Destroys CR <= X" | CR 1/2 (L5), 1 (L8), 2 (L11), 3 (L14), 4 (L17) | None | ADD | Current data has the scale on the Page 1 feature but no Page 2 label. Value is a threshold on a failed Turn Undead save. |
| Divine Intervention | 10 | Yes | 1, 7 | One use circle ("used / success") + label "d% <= level" | 1 use; success chance = cleric level percent (L10-19); automatic at L20 | Special (after a failed roll: LR; after success: 7 days) | ADD | A success blocks the feature 7 days, a failure only until LR. Circle plus note "7 days if success". Strict date tracking not proposed (see Questions). |
| Divine Intervention Improvement | 20 | Yes | 8 | None (the L10 label can read "auto" at L20) | n/a | None | NONE | Success becomes automatic; folded into the Divine Intervention label. |
| Blessed Strikes (TCoE optional) | 8 | Yes | 7 | Label "+1d8 radiant, 1/turn" | 1d8 radiant (flat, no later increase) | Turn (once per turn) | ADD | Replaces Divine Strike or Potent Spellcasting (both exist in domains; see below). Damage applies to cantrips and weapon attacks. Optional feature. |
| Cantrip Versatility (TCoE optional) | 4 | Yes | 8 | None | n/a | None | NONE | Swap a cantrip at ASI levels: spell administration (Page 3). |

## Arcana Domain (SCAG, chosen at level 1)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Channel Divinity: Arcane Abjuration | 2 (banishment from 5) | Yes | 7 | Label "Banish CR <= X" | CR 1/2 (L5), 1 (L8), 2 (L11), 3 (L14), 4 (L17) | Uses the CD pool | ADD | Applies to celestial, elemental, fey, fiend. Chosen at use; CR threshold is a per-level number. |
| Spell Breaker | 6 | Yes | 8 | None | n/a | None | NONE | Always-on rider on healing spells. |
| Potent Spellcasting | 8 | Yes | 7 | Label "+WIS to cantrip damage" | Wis modifier | None | ADD | Not on Page 2 now. Replaced by Blessed Strikes if that option is taken. |

## Death Domain (DMG, chosen at level 1)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Reaper | 1 | Yes | 8 | None | n/a | None | NONE | Necromancy cantrip targeting rule (Page 3). |
| Channel Divinity: Touch of Death | 2 | Yes | 7 | Label "+5 + 2 x level necrotic" | 5 + 2 x cleric level necrotic | Uses the CD pool | ADD | Level-dependent number to show: 9 (L2), 21 (L8), 45 (L20). Chosen at use. |
| Inescapable Destruction | 6 | Yes | 8 | None | n/a | None | NONE | Passive: necrotic ignores resistance. |
| Divine Strike | 8, 14 | Yes | 7 | Label "1d8 / 2d8 necrotic" | 1d8 (L8), 2d8 (L14) | Turn (once per turn) | EXISTS-RETAIN | Existing value `{8:"1d8", 14:"2d8"}` correct; adding damage type to the label is optional. Replaced by Blessed Strikes if taken. |
| Improved Reaper | 17 | Yes | 8 | None | n/a | None | NONE | Spell targeting rule (Page 3). |

## Forge Domain (XGtE, chosen at level 1)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Blessing of the Forge | 1 | Yes | 1 | 1 tracker circle (optionally a short write-in "item blessed") | 1 | LR | ADD | Once per LR; +1 AC armor or +1 attack/damage weapon until end of next LR. |
| Channel Divinity: Artisan's Blessing | 2 | Yes | 8 | None | n/a | Uses the CD pool | NONE | One-hour ritual, <= 100 gp item; no second resource. |
| Soul of the Forge | 6 | Yes | 8 | None | n/a | None | NONE | Passive: fire resistance, +1 AC in heavy armor. |
| Divine Strike | 8, 14 | Yes | 7 | Label "1d8 / 2d8 fire" | 1d8 (L8), 2d8 (L14) | Turn | EXISTS-RETAIN | Existing value correct. |
| Saint of Forge and Fire | 17 | Yes | 8 | None | n/a | None | NONE | Passive: fire immunity, nonmagical B/P/S resistance in heavy armor. |

## Grave Domain (XGtE, chosen at level 1)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Circle of Mortality | 1 | Yes | 8 | None | n/a | None | NONE | Passive spell rider plus spare the dying (Page 3). |
| Eyes of the Grave | 1 | Yes | 1 | Tracker circles = WIS mod | WIS mod (min 1) | LR | EXISTS-RETAIN | Existing tracker `{mod:"WIS", min:1}` LR correct. |
| Channel Divinity: Path to the Grave | 2 | Yes | 8 | None | n/a | Uses the CD pool | NONE | Curse until end of next turn; no resource. |
| Sentinel at Death's Door | 6 | Yes | 1 | Tracker circles = WIS mod | WIS mod (min 1) | LR | ADD | Reaction: turns a crit into a normal hit. Not tracked today. |
| Potent Spellcasting | 8 | Yes | 7 | Label "+WIS to cantrip damage" | Wis modifier | None | ADD | Replaced by Blessed Strikes if taken. |
| Keeper of Souls | 17 | Yes | 8 | None | n/a | Turn (once per turn, until start of next turn) | NONE | Once-per-turn limit only; not a tracked resource. |

## Knowledge Domain (PHB, chosen at level 1)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Blessings of Knowledge | 1 | Yes | 8 | None | n/a | None | NONE | Excluded: languages and skill proficiency/expertise. |
| Channel Divinity: Knowledge of the Ages | 2 | Yes | 8 | None | n/a | Uses the CD pool | NONE | Chosen skill/tool at use, 10 minutes; no second resource. |
| Channel Divinity: Read Thoughts | 6 | Yes | 8 | None | n/a | Uses the CD pool | NONE | Per-creature "no repeat until LR" is situational, not a tracker. |
| Potent Spellcasting | 8 | Yes | 7 | Label "+WIS to cantrip damage" | Wis modifier | None | ADD | Replaced by Blessed Strikes if taken. |
| Visions of the Past | 17 | Yes | 1, 7 | 1 tracker circle + label "WIS minutes / days" | 1 use; duration = WIS score minutes, look-back WIS score days | SR/LR (one use regained on SR or LR) | ADD | Once per SR or LR; needs concentration. |

## Life Domain (PHB, chosen at level 1)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Disciple of Life | 1 | Yes | 8 | None | n/a | None | NONE | Passive healing bonus 2 + spell level (Page 3 spell effect). |
| Channel Divinity: Preserve Life | 2 | Yes | 6, 7 | Variable-value field "HP pool remaining ___ / 5 x level" | Pool = 5 x cleric level HP (e.g. 10 at L2, 100 at L20) | Per use (spends a CD use) | ADD | Not a persistent resource: the pool is generated by each use. Cannot raise a creature above half its HP max. The only CD option with a pool. |
| Blessed Healer | 6 | Yes | 8 | None | n/a | None | NONE | Passive self-heal 2 + spell level. |
| Divine Strike | 8, 14 | Yes | 7 | Label "1d8 / 2d8 radiant" | 1d8 (L8), 2d8 (L14) | Turn | EXISTS-RETAIN | Existing value correct. |
| Supreme Healing | 17 | Yes | 8 | None | n/a | None | NONE | Passive: max dice on healing spells. |

## Light Domain (PHB, chosen at level 1)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Warding Flare | 1 | Yes | 1 | Tracker circles = WIS mod | WIS mod (min 1) | LR | EXISTS-RETAIN | Existing tracker correct. Also used by Improved Flare. |
| Channel Divinity: Radiance of the Dawn | 2 | Yes | 7 | Label "2d10 + level radiant" | 2d10 + cleric level radiant, Con save for half | Uses the CD pool | ADD | Level-dependent damage; chosen at use. |
| Improved Flare | 6 | Yes | 8 | None | n/a | Shares Warding Flare pool | NONE | Extends the same pool; no new resource. |
| Potent Spellcasting | 8 | Yes | 7 | Label "+WIS to cantrip damage" | Wis modifier | None | ADD | Replaced by Blessed Strikes if taken. Bonus Cantrip is Page 3. |
| Corona of Light | 17 | Yes | 8 | None | n/a | None | NONE | One minute, action to activate, no use limit. |

## Nature Domain (PHB, chosen at level 1)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Channel Divinity: Charm Animals and Plants | 2 | Yes | 8 | None | n/a | Uses the CD pool | NONE | No second resource. |
| Dampen Elements | 6 | Yes | 8 | None | n/a | None | NONE | Reaction with no use limit. |
| Divine Strike | 8, 14 | Yes | 7 | Label "1d8 / 2d8 cold, fire or lightning" | 1d8 (L8), 2d8 (L14) | Turn | EXISTS-RETAIN | Existing value correct; damage type chosen per hit. |
| Master of Nature | 17 | Yes | 8 | None | n/a | None | NONE | Bonus-action command of charmed creatures; no resource. |

## Order Domain (TCoE, chosen at level 1)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Voice of Authority | 1 | Yes | 8 | None | n/a | None | NONE | Triggered by casting a slot spell; no limit. |
| Channel Divinity: Order's Demand | 2 | Yes | 8 | None | n/a | Uses the CD pool | NONE | No second resource. |
| Embodiment of the Law | 6 | Yes | 1 | Tracker circles = WIS mod | WIS mod (min 1) | LR | ADD | Enchantment spell cast as a bonus action. |
| Divine Strike | 8, 14 | Yes | 7 | Label "1d8 / 2d8 psychic" | 1d8 (L8), 2d8 (L14) | Turn | EXISTS-RETAIN | Existing value correct. |
| Order's Wrath | 17 | Yes | 7 | Label "curse: +2d8 psychic" | 2d8 psychic, once per turn | Turn | ADD | Optional label only. |

## Peace Domain (TCoE, chosen at level 1)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Emboldening Bond | 1 | Yes | 1, 7 | Tracker circles = PB + label "d4, PB creatures" | PB uses; bond targets = PB; d4 bonus | LR | EXISTS-MODIFY | Existing tracker `{pb:true}` LR correct; add the d4 and target-count label. |
| Implement of Peace | 1 | Yes | 8 | None | n/a | None | NONE | Excluded: skill proficiency. |
| Channel Divinity: Balm of Peace | 2 | Yes | 7 | Label "2d6 + WIS healing" | 2d6 + Wis modifier (min 1) per creature | Uses the CD pool | ADD | Chosen at use. |
| Protective Bond | 6 | Yes | 8 | None | n/a | None | NONE | Reaction teleport; bonded creatures, no limit. |
| Potent Spellcasting | 8 | Yes | 7 | Label "+WIS to cantrip damage" | Wis modifier | None | ADD | Replaced by Blessed Strikes if taken. |
| Expansive Bond | 17 | Yes | 8 | None | n/a | None | NONE | Range 60 ft and resistance: passive. |

## Tempest Domain (PHB, chosen at level 1)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Wrath of the Storm | 1 | Yes | 1, 7 | Tracker circles = WIS mod + label "2d8 lightning/thunder" | WIS mod (min 1); damage 2d8 | LR | EXISTS-MODIFY | Existing tracker correct; add the 2d8 label. |
| Channel Divinity: Destructive Wrath | 2 | Yes | 8 | None | n/a | Uses the CD pool | NONE | Maximizes lightning or thunder dice; no second resource. |
| Thunderbolt Strike | 6 | Yes | 8 | None | n/a | None | NONE | Passive push 10 ft. |
| Divine Strike | 8, 14 | Yes | 7 | Label "1d8 / 2d8 thunder" | 1d8 (L8), 2d8 (L14) | Turn | EXISTS-RETAIN | Existing value correct. |
| Stormborn | 17 | Yes | 8 | None | n/a | None | NONE | Passive flying speed outdoors. |

## Trickery Domain (PHB, chosen at level 1)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Blessing of the Trickster | 1 | Yes | 8 | None | n/a | None | NONE | Action, no use limit. |
| Channel Divinity: Invoke Duplicity | 2 | Yes | 8 | None | n/a | Uses the CD pool | NONE | One use, one minute; no second resource. |
| Channel Divinity: Cloak of Shadows | 6 | Yes | 8 | None | n/a | Uses the CD pool | NONE | Invisible until end of next turn. |
| Divine Strike | 8, 14 | Yes | 7 | Label "1d8 / 2d8 poison" | 1d8 (L8), 2d8 (L14) | Turn | EXISTS-RETAIN | Existing value correct. |
| Improved Duplicity | 17 | Yes | 8 | None | n/a | Uses the CD pool | NONE | Up to four duplicates per Invoke Duplicity use. |

## Twilight Domain (TCoE, chosen at level 1)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Eyes of Night | 1 | Yes | 1 | 1 tracker circle (sharing darkvision) + label "WIS mod creatures" | 1 use per LR (a spell slot of any level restores it); shares with up to WIS mod creatures (min 1) | LR | ADD | Darkvision 300 ft is passive, not tracked. |
| Vigilant Blessing | 1 | Yes | 8 | None | n/a | None | NONE | Action, no limit; benefit ends on use or reuse. |
| Channel Divinity: Twilight Sanctuary | 2 | Yes | 7 | Label "temp HP 1d6 + level" | 1d6 + cleric level temp HP | Uses the CD pool | ADD | Chosen at use. |
| Steps of Night | 6 | Yes | 1 | Tracker circles = PB | PB | LR | ADD | Bonus action flight for 1 minute in dim light or darkness. |
| Divine Strike | 8, 14 | Yes | 7 | Label "1d8 / 2d8 radiant" | 1d8 (L8), 2d8 (L14) | Turn | EXISTS-RETAIN | Existing value correct. |
| Twilight Shroud | 17 | Yes | 8 | None | n/a | None | NONE | Passive half cover inside the sanctuary. |

## War Domain (PHB, chosen at level 1)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| War Priest | 1 | Yes | 1 | Tracker circles = WIS mod | WIS mod (min 1) | LR | EXISTS-RETAIN | Existing tracker correct (PHB text: LR only, no short-rest recovery). |
| Channel Divinity: Guided Strike | 2 | Yes | 8 | None | n/a | Uses the CD pool | NONE | +10 to an attack roll; no second resource. |
| Channel Divinity: War God's Blessing | 6 | Yes | 8 | None | n/a | Uses the CD pool | NONE | Reaction +10 to a creature within 30 ft. |
| Divine Strike | 8, 14 | Yes | 7 | Label "1d8 / 2d8 weapon type" | 1d8 (L8), 2d8 (L14) | Turn | EXISTS-RETAIN | Existing value correct; damage type matches the weapon. |
| Avatar of Battle | 17 | Yes | 8 | None | n/a | None | NONE | Passive resistance to nonmagical B/P/S. |

## Excluded features

- Spellcasting (L1): administrative / Page 3.
- Divine Domain (L1) and each domain's "Domain Spells" feature: spell lists (Page 3).
- Ability Score Improvement (L4, 8, 12, 16, 19): administrative.
- Cantrip Versatility (L4, TCoE): spell administration (Page 3), shown as Rep 8 above.
- Arcane Initiate (Arcana L1): Arcana skill proficiency plus two wizard cantrips (Page 1 skill / Page 3).
- Arcane Mastery (Arcana L17): four wizard spells added to domain spells (Page 3).
- Bonus Proficiency, Bonus Proficiencies (Death, Forge, Life, Nature, Order, Tempest, Twilight, War, L1): armor, weapon, tool and skill proficiencies.
- Blessings of Knowledge (Knowledge L1): languages and skill proficiency/expertise.
- Acolyte of Nature (Nature L1): druid cantrip and skill proficiency.
- Bonus Cantrip (Light L1): Light cantrip (Page 3).
- Implement of Peace (Peace L1): skill proficiency.
- Reaper / Improved Reaper (Death), Circle of Mortality's spare the dying, Disciple of Life, Blessed Healer, Supreme Healing, Spell Breaker, Voice of Authority: passive spell riders (Page 3 spell effects).
- PSA domains (Ambition, Solidarity, Strength, Zeal) and all Unearthed Arcana: not in scope.

## Questions for the owner

1. Divine Intervention: a single use circle with "7 days if success" tag, or also a small "last success (date)" write-in field? Page 2 has no calendar tracking elsewhere, so the circle is proposed.
2. Blessed Strikes versus Divine Strike / Potent Spellcasting: show a "Blessed Strikes replaces this" selection circle, or treat Tasha's option as a replacement the player writes in? The data lists it as an optional class feature, so no checkbox exists today.
3. Preserve Life pool: confirm the pool belongs on Page 2 as a variable-value field, since it is generated per use rather than persistent (the only domain CD option with a pool).
4. Potent Spellcasting and Blessed Strikes labels are low priority; confirm whether Rep 7 labels should be shown for cantrip damage riders at all.


---
**Revision 2026-12-08:** owner decisions changed some dispositions in this matrix (Page 3 / Page 5 deferrals, optional-feature gating, removed standalone values, unlimited and per-use choices). See `DISPOSITION.md`; the as-built result for this class is in `AS-BUILT.md`.
