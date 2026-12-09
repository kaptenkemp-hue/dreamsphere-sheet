# Barbarian: Page 2 specialization audit

Source: 5e.tools class-barbarian.json (PHB, XGtE, TCoE, SCAG, BGG only; 2014 rules), cross-checked against `data/classes/barbarian.js`.

**Summary.** 56 feature rows (15 base, 41 subclass). By primary Rep: Rep 1 = 8, Rep 4 = 8, Rep 6 = 2, Rep 7 only = 11, Rep 8 = 27 (Rep 2, 3 and 5 = 0; Rep 7 labels also accompany several Rep 1/4/6 rows). By Status: EXISTS-RETAIN 6, EXISTS-MODIFY 2, ADD 21, NONE 27. Main gaps: (1) Rage damage bonus (+2/+3/+4) and Brutal Critical dice are not shown (Rep 7); (2) Relentless Rage rising DC has no recording field; (3) every subclass limited-use feature except Magic Awareness/Bolstering Magic is missing (Consult the Spirits, Infectious Fury, Call the Hunt, Fanatical Focus, Zealous Presence); (4) per-rage / per-rest choices (Form of the Beast, Bestial Soul, Elemental Cleaver damage type) and the Wild Surge result record are missing; (5) damage-dice/DC labels (Spirit Shield, Storm Aura, Divine Fury, Spiked armor, save-DC formulas) are missing. Note: the 2014 Zealot "Warrior of the Gods" (XGtE) has no dice pool; the d12 pool belongs to the 2024 rules (XPHB) and is out of scope.

## Base class

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Rage (uses) | 1 | yes (scale text) | 1 | Tick circles "Rage uses" | 2 (L1), 3 (L3), 4 (L6), 5 (L12), 6 (L17), unlimited (L20) | LR | EXISTS-RETAIN | Current tracker matches 5e.tools. At L20 show "unlimited" (no circles). |
| Rage Damage | 1 | yes (in Rage scale) | 7 | Label "Rage dmg +2" | +2 (L1), +3 (L9), +4 (L16) | None | ADD | Bonus to melee STR weapon damage; label only, nothing computed. Also +4 is the 5e.tools table value at L20. |
| Unarmored Defense | 1 | yes | 8 | none | n/a | None | NONE | Passive AC formula, shown on Page 1. |
| Reckless Attack | 2 | yes | 8 | none | n/a | None | NONE | No resource, no choice stored. |
| Danger Sense | 2 | yes | 8 | none | n/a | None | NONE | Passive advantage on DEX saves. |
| Extra Attack | 5 | yes | 8 | none | n/a | None | NONE | Passive. |
| Fast Movement | 5 | yes | 8 | none | +10 ft speed | None | NONE | Passive speed bonus (Page 1). |
| Feral Instinct | 7 | yes | 8 | none | n/a | None | NONE | Passive. |
| Brutal Critical | 9, 13, 17 | yes (scale text) | 7 | Label "Crit: +1 die" | +1 die (L9), +2 dice (L13), +3 dice (L17) | None | ADD | Melee weapon crit only; label, no resource. |
| Relentless Rage | 11 | yes | 6 + 7 | Recording field "Next DC: ___" with label "DC 10, +5 each use" | Starts at DC 10; +5 per use; resets to 10 on SR or LR | SR/LR (DC resets on either rest) | ADD | Per rules: CON save DC 10 first use, then 15, 20, 25...; DC resets on short or long rest. Player writes current DC. |
| Persistent Rage | 15 | yes | 8 | none | n/a | None | NONE | Passive rule change to when rage ends. |
| Indomitable Might | 18 | yes | 8 | none | n/a | None | NONE | Passive STR check floor. |
| Primal Champion | 20 | yes | 8 | none | STR and CON +4, max 24 | None | NONE | Ability score change (Page 1 / scores). |
| Primal Knowledge (TCoE optional) | 3, 10 | yes | 8 | none | n/a | None | NONE | Skill proficiency (Page 1 marks). Listed in Excluded. |
| Instinctive Pounce (TCoE optional) | 7 | yes | 8 | none | Move half speed on entering rage | None | NONE | No resource, no choice. |

## Path of the Ancestral Guardian (XGtE, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Ancestral Protectors | 3 | yes | 8 | none | n/a | None | NONE | Per-hit effect while raging; no resource. |
| Spirit Shield | 6, 10, 14 | yes (scale text) | 7 | Label "Spirit Shield 2d6" | 2d6 (L6), 3d6 (L10), 4d6 (L14) | None | ADD | Reaction, no use limit (requires rage). Removed under old rule; restore as label. |
| Consult the Spirits | 10 | yes | 1 | 1 tick circle | 1 | SR (short or long rest) | ADD | Casts augury or clairvoyance; the spells themselves are not recorded on Page 2 (Page 3 handles spells if the sheet lists them); only the feature use is tracked. |
| Vengeful Ancestors | 14 | yes | 8 | none | Force damage equal to damage prevented | None | NONE | Rides on Spirit Shield; no extra field. |

## Path of the Battlerager (SCAG, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Battlerager Armor | 3 | yes | 7 | Label "Spikes 1d4, grapple 3" | 1d4 piercing (bonus action attack); 3 piercing on successful grapple | None | ADD | Dwarf-only restriction (DM may lift); not shown as a field. |
| Reckless Abandon | 6 | yes | 7 | Label "Temp HP = CON (min 1)" | CON mod temp HP (min 1), lost when rage ends | None | ADD | Optional Rep 6 field "Temp HP: ___" (see questions). Triggered when using Reckless Attack while raging. |
| Battlerager Charge | 10 | yes | 8 | none | Dash as bonus action while raging | None | NONE | No resource. |
| Spiked Retribution | 14 | yes | 7 | Label "Spiked Retribution 3" | 3 piercing damage | None | ADD | Requires raging in spiked armor. |

## Path of the Beast (TCoE, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Form of the Beast | 3 | yes | 4 + 7 | Selection checklist "Natural weapon (chosen each rage)": Bite, Claws, Tail (TCoE); damage label per option | Pick 1 per rage. Bite 1d8 piercing; Claws 1d6 slashing; Tail 1d8 piercing reach | None (choice each time you rage) | ADD | Option list is the selection but it changes each rage; sheet shows the three options with dice, the player marks the current one. Origin of the Beast table (d4, flavor) not represented. |
| Bestial Soul | 6 | yes | 4 | Selection checklist "Adaptation (since last rest)": Swim, Climb, Jump (TCoE) | Pick 1 after each SR/LR | SR/LR (re-chosen every short or long rest) | ADD | Natural weapons count as magical: passive, no field. |
| Infectious Fury | 10 | yes | 1 + 7 | PB tick circles + label "2d12 psychic" | PB uses; DC 8 + CON mod + PB (label) | LR | ADD | Mark "PB" capacity with the save-DC reminder. |
| Call the Hunt | 14 | yes | 1 + 7 | PB tick circles + label "5 temp HP each; +d6" | PB uses; targets up to CON mod (min 1); 5 temp HP per creature; d6 damage bonus | LR | ADD | Possible Rep 6 field for temp HP pool (see questions). |

## Path of the Berserker (PHB, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Frenzy | 3 | yes | 8 | none | n/a | None | NONE | Optional per-rage choice; exhaustion is a condition tracked elsewhere. |
| Mindless Rage | 6 | yes | 8 | none | n/a | None | NONE | Passive immunity while raging. |
| Intimidating Presence | 10 | yes | 7 | Label "DC 8 + PB + CHA" | No limit; per creature re-use blocked 24 hours after a successful save | None | ADD | Save-DC reminder only. |
| Retaliation | 14 | yes | 8 | none | n/a | None | NONE | Reaction, no use limit. |

## Path of the Giant (BGG, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Giant Power | 3 | yes | 8 | none | n/a | None | NONE | Giant language plus Druidcraft/Thaumaturgy cantrip: language and spell, both excluded (Page 3 for the cantrip). |
| Giant's Havoc | 3 | yes | 8 | none | Reach +5 ft, Large size while raging | None | NONE | Passive while raging; Crushing Throw reuses the rage damage label. |
| Elemental Cleaver | 6 | yes | 4 + 7 | Selection checklist "Cleaver damage type": Acid, Cold, Fire, Thunder, Lightning; label "+1d6 (2d6 at 14)" | Chosen on entering rage, changeable as bonus action; no use limit. +1d6 (L6), +2d6 (L14) | None (set each rage) | ADD | Selection is for the current rage, re-marked as it changes. |
| Mighty Impel | 10 | yes | 7 | Label "DC 8 + PB + STR" | No limit; bonus action while raging; 30 ft move; Medium or smaller (Large or smaller at L14) | None | ADD | Save-DC reminder only. |
| Demiurgic Colossus | 14 | yes | 7 | Folds into Elemental Cleaver label | Reach +10 ft; Large or Huge; Cleaver 2d6 | None | ADD | Same label as the Cleaver row (2d6 from L14); no separate field. |

## Path of the Storm Herald (XGtE, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Storm Aura: environment | 3 | yes | 4 | Selection checklist: Desert, Sea, Tundra (XGtE) | Pick 1; may change each time you gain a barbarian level | None | EXISTS-RETAIN | Existing checklist is correct. |
| Storm Aura: effect values | 3, 5, 10, 15, 20 | yes | 7 | Label per environment with DC reminder "DC 8 + PB + CON" | Desert: 2 fire (L3), 3 (L5), 4 (L10), 5 (L15), 6 (L20). Sea: 1d6 lightning (L3), 2d6 (L10), 3d6 (L15), 4d6 (L20). Tundra: 2 temp HP (L3), 3 (L5), 4 (L10), 5 (L15), 6 (L20) | None (on rage entry and each turn, bonus action) | ADD | Sea save is DEX (half on success); Desert no save. Label shows the value for the chosen environment. |
| Storm Soul | 6 | yes | 8 | none | n/a | None | NONE | Passive resistance and utility; depends on environment. |
| Shielding Storm | 10 | yes | 8 | none | n/a | None | NONE | Passive. |
| Raging Storm | 14 | yes | 7 | Label per environment: Desert "Fire = half level"; Sea "Prone, STR save"; Tundra "Speed 0, STR save" | Desert damage = half barbarian level; save DC 8 + PB + CON | None | ADD | Reaction (Desert, Sea) or on Storm Aura activation (Tundra). Label only. |

## Path of the Totem Warrior (PHB, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Spirit Seeker | 3 | yes | 8 | none | n/a | None | NONE | Beast Sense and Speak with Animals as rituals: spells, Page 3. |
| Totem Spirit | 3 | yes | 4 | Selection checklist: Bear, Eagle, Wolf (PHB); Elk, Tiger (SCAG) | Pick 1 | None | EXISTS-RETAIN | Option list verified. |
| Aspect of the Beast | 6 | yes | 4 | Selection checklist, same five options | Pick 1 (may repeat the L3 animal) | None | EXISTS-RETAIN | Tiger option grants two skill proficiencies (Athletics, Acrobatics, Stealth, Survival): choices belong to Page 1 marks, not here. |
| Spirit Walker | 10 | yes | 8 | none | n/a | None | NONE | Commune with Nature as ritual: spell, Page 3. |
| Totemic Attunement | 14 | yes | 4 | Selection checklist, same five options | Pick 1 (may repeat) | None | EXISTS-RETAIN | Elk effect has DC 8 + STR + PB (1d12 + STR); no label proposed (see questions). |

## Path of Wild Magic (TCoE, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Magic Awareness | 3 | yes | 1 | PB tick circles | PB | LR | EXISTS-RETAIN | Matches current data. |
| Wild Surge | 3 | yes | 6 + 7 | Recording field "Current surge (d8): ___" with label "DC 8 + PB + CON" | One d8 roll per rage entry; table of 8 effects | Special (on entering rage) | ADD | Field records the result number; effects of the 8-row table not reprinted (see questions). Unstable Backlash and Controlled Surge reuse this field. |
| Bolstering Magic | 6 | yes | 1 + 7 | PB tick circles + label "d3" | PB uses; d3 bonus to attack or ability check for 10 min, or regain slot of level up to d3 roll | LR | EXISTS-MODIFY | Add the "d3" label; tracker itself stays. Slot recovery is not a Page 3 slot change here. |
| Unstable Backlash | 10 | yes | 8 | none | n/a | None | NONE | Reaction; uses the Wild Surge field (replaces current effect). |
| Controlled Surge | 14 | yes | 8 | none | Roll twice and choose | None | NONE | Uses the Wild Surge field. |

## Path of the Zealot (XGtE, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Divine Fury | 3 | yes | 4 + 7 | Selection checklist: Necrotic, Radiant (XGtE) + label "1d6 + half level" | Pick 1 damage type; extra damage 1d6 + half barbarian level (round down) | None | EXISTS-MODIFY | Selection exists; add damage label. |
| Warrior of the Gods | 3 | yes | 8 | none | n/a | None | NONE | 2014 text: raise-dead casters need no material components. The "pool of d12s" is the 2024 (XPHB) version and is out of scope. |
| Fanatical Focus | 6 | yes | 1 | 1 tick circle | 1 per rage | Special (per rage) | ADD | Reroll a failed save while raging; resets when a new rage starts. |
| Zealous Presence | 10 | yes | 1 | 1 tick circle | 1 | LR | ADD | Up to 10 creatures within 60 ft, until start of next turn. |
| Rage Beyond Death | 14 | yes | 8 | none | n/a | None | NONE | Passive while raging; death-save tracking lives elsewhere. |

## Excluded features

- Primal Path (L3): administrative (subclass acquisition).
- Path Feature (L6, L10, L14 placeholders): administrative.
- Ability Score Improvement (L4, 8, 12, 16, 19): administrative.
- Primal Knowledge (TCoE, L3, L10): skill proficiency.
- Giant Power (BGG, L3): language and spell (Druidcraft or Thaumaturgy cantrip).
- Spirit Seeker (L3) and Spirit Walker (L10), Totem Warrior: spells (rituals).
- Consult the Spirits (L10) spell content (augury, clairvoyance): spell; only the feature use is tracked.
- Battlerager "Restriction, Dwarves Only" (SCAG L3): administrative.
- Tiger Aspect of the Beast skill picks: skill proficiency.
- Not represented (no choice, no resource): Unarmored Defense, Reckless Attack, Danger Sense, Extra Attack, Fast Movement, Feral Instinct, Persistent Rage, Indomitable Might, Primal Champion, Instinctive Pounce, Ancestral Protectors, Vengeful Ancestors, Battlerager Charge, Frenzy, Mindless Rage, Retaliation, Giant's Havoc, Storm Soul, Shielding Storm, Warrior of the Gods, Rage Beyond Death, Unstable Backlash, Controlled Surge.

## Questions for the owner

1. Wild Surge: record only the rolled number (d8), or print a compact one-line-per-result list of the 8 effects so the player can mark the current one (rules-text risk)?
2. Temp HP (Reckless Abandon, Call the Hunt, Tundra Storm Aura): add an optional Rep 6 "Temp HP: ___" field or keep these as labels only? Low priority.
3. Form of the Beast and Elemental Cleaver are re-chosen every rage: confirm a reusable checklist (mark and erase) is acceptable.
4. Totemic Attunement Elk and Storm Herald save DCs: label them too (DC 8 + STR + PB) or stop at the listed labels?
5. Zealot "Warrior of the Gods" dice pool: confirm it is treated as 2024 content (excluded) since the XGtE 2014 version has no dice.


---
**Revision 2026-12-08:** owner decisions changed some dispositions in this matrix (Page 3 / Page 5 deferrals, optional-feature gating, removed standalone values, unlimited and per-use choices). See `DISPOSITION.md`; the as-built result for this class is in `AS-BUILT.md`.
