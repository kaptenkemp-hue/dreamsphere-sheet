# Paladin: Page 2 specialization audit matrix

Summary. Rep counts (a row with several Reps counts under each): Rep 1: 14, Rep 2: 1, Rep 4: 1, Rep 6: 5, Rep 7: 32, Rep 8: 24. Status counts (59 rows): ADD: 32, EXISTS-MODIFY: 1, EXISTS-RETAIN: 2, NONE: 24. Data checked against 5e.tools class-paladin.json (PHB, XGE, TCE, SCAG, DMG only; Oath of the Noble Genies excluded) and data/classes/paladin.js. Main gaps: (1) no Divine Sense tracker (1 + CHA mod, LR); (2) no Channel Divinity tracker (1 use, SR) although every oath option depends on it; (3) no 1/LR trackers for the capstones and Undying Sentinel (Holy Nimbus, Elder Champion, Avenging Angel, Dread Lord, Invincible Conqueror, Exalted Champion, Living Legend, Mortal Bulwark); (4) no Glorious Defense CHA mod tracker; (5) no Harness Divine Power tracker (optional TCoE) and no value labels (Divine Smite dice, aura bonuses, Turn the Tide, Inspiring Smite). Existing data (Fighting Style checklist, Lay on Hands, Cleansing Touch) is correct; Lay on Hands needs a current-pool field.

## Base class

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Divine Sense | 1 | Yes | 1 | Tracker circles | 1 + CHA mod (min 1) | LR | ADD | Ability-based count (1 + CHA mod); a negative CHA mod still leaves at least 1 use under the formula; unverified edge case. |
| Lay on Hands | 1 | Yes | 2 + 6 + 7 | Pool field '___ / 5 x level' (current pool write-in) + label '5 HP: cure poison/disease' | 5 x paladin level (L1 5 ... L20 100) | LR | EXISTS-MODIFY | Existing tracker has the pool; add current-pool recording field (Rep 6) and the 5-HP disease/poison spend reminder (Rep 7). Large pool: use '___ / N', not circles. |
| Fighting Style | 2 | Yes | 4 | Selection checklist, 1 pick: Blessed Warrior (TCoE), Blind Fighting (TCoE), Defense, Dueling, Great Weapon Fighting, Protection (PHB), Interception (TCoE) | 1 pick (L2) | None | EXISTS-RETAIN | Matches 5e.tools paladin list. Paladin has no Archery/Two-Weapon/Superior Technique etc. Blessed Warrior grants 2 cleric cantrips (spells on Page 3). |
| Martial Versatility (optional, TCoE) | 4 | Yes | 8 | No new field; player re-marks the Fighting Style checklist at ASI levels | Swap style at each ASI (4, 8, 12, 16, 19) | None | NONE | Optional rule; replaces a pick, no resource. Optionally mention in checklist note. |
| Divine Smite | 2 | Yes | 7 | Compact label '2d8 +1d8/slot lvl' | 2d8 (L1 slot), +1d8 per slot level above 1st, max 5d8; +1d8 vs undead/fiend (max 6d8) | None (spends spell slots) | ADD | Spends spell slots (tracked on Page 3), not a Page 2 resource. Only a damage-dice reminder is proposed. |
| Channel Divinity | 3 | Yes | 1 + 7 | Tracker, 1 circle + label 'DC = spell save DC' | 1 use (L3 through L20); does NOT increase with level | SR (also LR) | ADD | Shared by all oath options and Harness Divine Power. One circle is the standard Paladin pool; options chosen at time of use. |
| Channel Divinity: Harness Divine Power (optional, TCoE) | 3 | Yes | 1 + 7 | Tracker circles + label 'regain slot <= PB/2 rounded up' | 1 (L3), 2 (L7), 3 (L15) | LR | ADD | Also spends a Channel Divinity use. Recovered slot level = half PB rounded up (max 3rd). Optional feature: include only if Tasha's optional features are shown. |
| Divine Health | 3 | Yes | 8 | None | Passive | None | NONE | Immunity to disease, always-on. |
| Extra Attack | 5 | Yes | 8 | None | Passive (2 attacks) | None | NONE | Always-on; no resource or choice. |
| Aura of Protection | 6 | Yes | 6 + 7 | Label '+CHA mod to saves, 10 ft'; aura range change at L18 shown as '30 ft L18' | Bonus = CHA mod (min +1); 10 ft (L6), 30 ft (L18) | None | ADD | Ability-dependent value; optional write-in box for the bonus. Low-medium priority. |
| Aura of Courage | 10 | Yes | 7 | Label '10 ft / 30 ft L18' | Range 10 ft (L10), 30 ft (L18) | None | ADD | Range reminder only; very low priority (could be NONE). |
| Improved Divine Smite | 11 | Yes | 7 | Label '+1d8 radiant, melee' | +1d8 radiant on every melee weapon hit | None | ADD | No resource; damage die reminder only. |
| Cleansing Touch | 14 | Yes | 1 + 7 | Tracker circles | CHA mod (min 1) | LR | EXISTS-RETAIN | Existing tracker is correct. |
| Aura Improvements | 18 | No | 8 | None | Passive (Aura ranges 30 ft) | None | NONE | Administrative; ranges folded into the aura labels. |

## Oath of Devotion (PHB p.85, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Channel Divinity: Sacred Weapon | 3 | Yes | 7 | Label '+CHA mod attack, 1 min' | Bonus = CHA mod (min +1); 1 min | SR (uses Channel Divinity) | ADD | Uses shared Channel Divinity circle. |
| Channel Divinity: Turn the Unholy | 3 | Yes | 8 | None | Uses Channel Divinity; DC = spell save DC | SR | NONE | Option chosen at time of use. |
| Aura of Devotion | 7 | Yes | 7 | Label '10 ft / 30 ft L18' | 10 ft (L7), 30 ft (L18) | None | ADD | Range reminder only; very low priority. |
| Purity of Spirit | 15 | Yes | 8 | None | Passive | None | NONE | Permanent protection from evil and good. |
| Holy Nimbus | 20 | Yes | 1 + 7 | Tracker (1) + label '10 radiant, 1 min' | 1 use | LR | ADD | 10 radiant to enemies starting turn in bright light; 30 ft bright + 30 ft dim. |

## Oath of the Ancients (PHB p.86, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Channel Divinity: Nature's Wrath | 3 | Yes | 8 | None | Uses Channel Divinity; 10 ft; STR or DEX save vs spell save DC | SR | NONE | Option chosen at time of use. |
| Channel Divinity: Turn the Faithless | 3 | Yes | 8 | None | Uses Channel Divinity; fey and fiends; DC = spell save DC | SR | NONE | Option chosen at time of use. |
| Aura of Warding | 7 | Yes | 7 | Label 'spell resist, 10/30 ft L18' | 10 ft (L7), 30 ft (L18) | None | ADD | Range reminder; low priority. |
| Undying Sentinel | 15 | Yes | 1 | Tracker (1) | 1 use | LR | ADD | Drop to 1 HP instead of 0; age clause is passive. |
| Elder Champion | 20 | Yes | 1 + 7 | Tracker (1) + label 'regain 10 HP/turn, 1 min' | 1 use | LR | ADD | Spell casting-time change and save disadvantage are rules text. |

## Oath of Vengeance (PHB p.87, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Channel Divinity: Abjure Enemy | 3 | Yes | 8 | None | Uses Channel Divinity; 60 ft; WIS save vs spell save DC | SR | NONE | Option chosen at time of use. |
| Channel Divinity: Vow of Enmity | 3 | Yes | 8 | None | Uses Channel Divinity; advantage 1 min | SR | NONE | Option chosen at time of use. Optional write-in 'vowed target' not proposed. |
| Relentless Avenger | 7 | Yes | 8 | None | Passive/reaction rider | None | NONE | No resource. |
| Soul of Vengeance | 15 | Yes | 8 | None | Reaction on Vow target; no limit | None | NONE | No resource. |
| Avenging Angel | 20 | Yes | 1 + 7 | Tracker (1) + label 'fly 60 ft, 1 hr' | 1 use | LR | ADD | 30 ft aura of menace; WIS save vs frightened. |

## Oathbreaker (DMG p.97, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Channel Divinity: Control Undead | 3 | Yes | 8 | None | Uses Channel Divinity; target CR must be < paladin level | SR | NONE | Option chosen at time of use; 30 ft, WIS save, 24 hr. |
| Channel Divinity: Dreadful Aspect | 3 | Yes | 8 | None | Uses Channel Divinity; 30 ft; frighten 1 min | SR | NONE | Option chosen at time of use. |
| Aura of Hate | 7 | Yes | 6 + 7 | Label '+CHA mod melee dmg, 10/30 ft L18' | CHA mod (min +1); 10 ft (L7), 30 ft (L18) | None | ADD | Ability-dependent damage bonus; also applies to fiends and undead nearby. |
| Supernatural Resistance | 15 | Yes | 8 | None | Passive | None | NONE | Resistance to nonmagical B/P/S. |
| Dread Lord | 20 | Yes | 1 + 7 | Tracker (1) + label '4d10 psychic; 3d10 + CHA necrotic' | 1 use; 1 min | LR | ADD | 30 ft aura of gloom. |

## Oath of Conquest (XGtE p.37, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Channel Divinity: Conquering Presence | 3 | Yes | 8 | None | Uses Channel Divinity; 30 ft; WIS save | SR | NONE | Option chosen at time of use. |
| Channel Divinity: Guided Strike | 3 | Yes | 7 | Label '+10 to attack roll' | +10 (uses Channel Divinity) | SR | ADD | Optional; low priority. |
| Aura of Conquest | 7 | Yes | 7 | Label 'frightened: speed 0, psychic = half level' | Damage = paladin level / 2; 10 ft (L7), 30 ft (L18) | None | ADD | Half-level value is level-dependent. |
| Scornful Rebuke | 15 | Yes | 7 | Label 'attackers take CHA mod psychic' | CHA mod (min 1) | None | ADD | Passive reaction damage, no resource; low priority. |
| Invincible Conqueror | 20 | Yes | 1 + 7 | Tracker (1) + label '1 min, crit 19-20' | 1 use | LR | ADD | Resistance to all damage; extra attack. |

## Oath of Redemption (XGtE p.38, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Channel Divinity: Emissary of Peace | 3 | Yes | 7 | Label '+5 Persuasion, 10 min' | +5 Persuasion for 10 min | SR | ADD | Uses Channel Divinity; low priority. |
| Channel Divinity: Rebuke the Violent | 3 | Yes | 8 | None | Uses Channel Divinity; 30 ft; WIS save vs spell save DC | SR | NONE | Option chosen at time of use. |
| Aura of the Guardian | 7 | Yes | 8 | None | Reaction, no limit; 10 ft (L7), 30 ft (L18) | None | NONE | Optional range label as other auras. |
| Protective Spirit | 15 | Yes | 7 | Label 'heal 1d6 + half level' | 1d6 + half paladin level | None | ADD | Passive; end of turn under half HP. |
| Emissary of Redemption | 20 | Yes | 8 | None | Passive (suspends per creature you attack) | Special | NONE | Per-creature suspension until long rest; see Questions. |

## Oath of the Crown (SCAG p.132, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Channel Divinity: Champion Challenge | 3 | Yes | 8 | None | Uses Channel Divinity; 30 ft; WIS save; bonus action | SR | NONE | Option chosen at time of use. |
| Channel Divinity: Turn the Tide | 3 | Yes | 7 | Label 'heal 1d6 + CHA mod' | 1d6 + CHA mod (min 1); 30 ft; <= half HP | SR | ADD | Ability-dependent heal value. |
| Divine Allegiance | 7 | Yes | 8 | None | Reaction, no limit | None | NONE | Damage to you cannot be reduced. |
| Unyielding Spirit | 15 | Yes | 8 | None | Passive | None | NONE | Advantage vs paralyzed/stunned. |
| Exalted Champion | 20 | Yes | 1 + 7 | Tracker (1) + label '1 hr' | 1 use | LR | ADD | Resistance to nonmagical B/P/S; allies 30 ft. |

## Oath of Glory (TCoE p.53, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Channel Divinity: Peerless Athlete | 3 | Yes | 8 | None | Uses Channel Divinity; 10 min | SR | NONE | Option chosen at time of use. |
| Channel Divinity: Inspiring Smite | 3 | Yes | 6 + 7 | Label '2d8 + level temp HP' + optional field 'temp HP given' | 2d8 + paladin level temp HP, divided among creatures within 30 ft | SR | ADD | After Divine Smite damage; bonus action. Rolled value is variable. |
| Aura of Alacrity | 7 | Yes | 7 | Label '+10 ft speed; 5 ft aura (10 ft L18)' | Self +10 ft; allies within 5 ft (L7), 10 ft (L18) | None | ADD | Range 5 ft then 10 ft (not 30 ft). |
| Glorious Defense | 15 | Yes | 1 + 7 | Tracker circles + label '+CHA mod AC' | CHA mod (min 1) | LR | ADD | Reaction; 10 ft range. |
| Living Legend | 20 | Yes | 1 + 7 | Tracker (1) + label '1 min' | 1 use; may regain by expending a 5th-level slot | LR | ADD | Slot alternative uses Page 3 slots. |

## Oath of the Watchers (TCoE p.54, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Channel Divinity: Watcher's Will | 3 | Yes | 7 | Label 'targets = CHA mod (min 1)' | Up to CHA mod creatures; 30 ft; 1 min | SR | ADD | Target count, NOT a use limit (the brief assumed CHA mod uses; text says number of creatures). |
| Channel Divinity: Abjure the Extraplanar | 3 | Yes | 8 | None | Uses Channel Divinity; 30 ft; WIS save | SR | NONE | Option chosen at time of use. |
| Aura of the Sentinel | 7 | Yes | 6 + 7 | Label '+PB initiative, 10/30 ft L18' | Bonus = proficiency bonus; 10 ft (L7), 30 ft (L18) | None | ADD | PB-dependent value. |
| Vigilant Rebuke | 15 | Yes | 7 | Label '2d8 + CHA mod force' | 2d8 + CHA mod; reaction; 30 ft | None | ADD | Book text has NO use limit (brief assumed CHA mod uses; not found in 5e.tools). |
| Mortal Bulwark | 20 | Yes | 1 + 7 | Tracker (1) + label '1 min, truesight 120 ft' | 1 use; may regain by expending a 5th-level slot | LR | ADD | Bonus action; slot alternative uses Page 3 slots. |

## Excluded features
- Spellcasting (L2): spells, slots, Page 3.
- Sacred Oath (L3): subclass-acquisition, administrative.
- Ability Score Improvement (L4, 8, 12, 16, 19): administrative.
- Oath Spells / Oathbreaker Spells (L3, every oath; always prepared lists): spells, Page 3.
- Tenets / Oath of the Watchers intro text: flavor, no mechanic.
- Divine Health, Extra Attack, Divine Sense feature text, Aura Improvements: see NONE rows (kept in table for completeness).
- Blessed Warrior cantrips: spells, Page 3.

## Questions for the owner
1. Channel Divinity recharge: Paladin has 1 use (SR) at all levels; confirm one circle only (no increase), with Oath option shown as a note not a selection.
2. Aura range labels (10/30 ft L18): include as Rep 7 labels on every aura, or keep ranges only on Page 1?
3. Brief premise corrections: Watcher's Will (CHA mod is a target count, not uses per rest) and Vigilant Rebuke (no limited uses in 5e.tools text). Confirm the proposed treatment (labels only).
4. Divine Sense: negative CHA mod gives 1 use (1 + mod); confirm display 'CHA mod + 1' with a minimum of 1.
5. Emissary of Redemption: suspension per creature until LR is not a single resource; keep Rep 8?
6. Include Tasha's optional Harness Divine Power and Martial Versatility only when optional features are enabled?


---
**Revision 2026-12-08:** owner decisions changed some dispositions in this matrix (Page 3 / Page 5 deferrals, optional-feature gating, removed standalone values, unlimited and per-use choices). See `DISPOSITION.md`; the as-built result for this class is in `AS-BUILT.md`.
