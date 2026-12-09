# Ranger: Page 2 specialization audit

Source: 5e.tools `class-ranger.json` + `optionalfeatures.json` (PHB, XGtE, TCoE, FToD only), cross-checked against `data/classes/ranger.js`. Data, code and the 5e.tools-sourced text were not edited.

**Summary.** 56 feature rows. By Status: EXISTS-RETAIN 7, EXISTS-MODIFY 1, ADD 24, NONE 24. By Rep (a row may carry several codes): Rep 1 = 15 rows, Rep 4 = 9, Rep 5 = 1, Rep 6 = 3, Rep 7 = 13, Rep 8 = 24 (Rep 2, 3 do not occur; Ranger has no pools or dice pools). Main gaps: (1) every limited-use subclass feature is untracked today (Detect Portal, Ethereal Step, Hunter's Sense WIS-mod, Magic-User's Nemesis, Fey Reinforcements, Misty Wanderer WIS-mod, Writhing Tide PB, Swarming Dispersal PB, Drake Companion summon, Drake's Breath, Perfected Bond PB); (2) Tasha's optional features Favored Foe (PB uses, 1d4/1d6/1d8), Tireless (PB uses, 1d8 + WIS), Nature's Veil (PB uses), Primal Awareness (5 free casts); (3) Beast Master Primal Companion Land/Sea/Sky choice and companion / drake HP fields; (4) Drakewarden Draconic Essence damage type choice; (5) die labels (Foe Slayer, Dread Ambusher, Planar Warrior, Slayer's Prey, Dreadful Strikes, Drake bite dice). Natural Explorer is proposed to change from write-in lines to a terrain checklist.

Notation: PB = proficiency bonus (2 L1-4, 3 L5-8, 4 L9-12, 5 L13-16, 6 L17-20). "WIS mod" counts have a minimum of 1 where the book says so.

## Base class

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Favored Enemy | 1, 6, 14 | yes | 5 | Write-in lines for enemy types (one line per pick) | 1 (L1), 2 (L6), 3 (L14) | None | EXISTS-RETAIN | Type list (13 creature types, or two humanoid races) kept as write-in because humanoid race pairs are free text. Associated language is a language: excluded. Replaced by Favored Foe if Tasha's option is used |
| Natural Explorer | 1, 6, 10 | yes | 4 | Selection checklist of 8 terrains: arctic, coast, desert, forest, grassland, mountain, swamp, the Underdark (PHB) | picks 1 (L1), 2 (L6), 3 (L10) | None | EXISTS-MODIFY | Currently write-in lines; the list is fixed so a checklist fits the Rep 4 definition. Owner may prefer to retain lines (see Questions). Replaced by Deft Explorer if Tasha's option is used |
| Fighting Style | 2 | yes | 4 | Selection checklist, 1 pick: Archery, Defense, Dueling, Two-Weapon Fighting (PHB); Blind Fighting, Druidic Warrior, Thrown Weapon Fighting (TCoE) | 1 pick | None | EXISTS-RETAIN | Option list matches 5e.tools ranger list (7). Druidic Warrior's two druid cantrips go to Page 3. Martial Versatility allows swapping at each ASI level (re-pick by hand) |
| Primeval Awareness | 3 | yes | 8 | none | n/a | None | NONE | Costs a ranger spell slot (slots on Page 3); duration 1 min per slot level; no own resource |
| Extra Attack | 5 | yes | 8 | none | 2 attacks | None | NONE | Passive, Page 1 |
| Land's Stride | 8 | yes | 8 | none | n/a | None | NONE | Passive, no choice or resource |
| Hide in Plain Sight | 10 | yes | 8 | none | +10 Stealth while camouflaged | None | NONE | Situational passive; no resource. Replaced by Nature's Veil if Tasha's option is used |
| Vanish | 14 | yes | 8 | none | n/a | None | NONE | Passive/at-will bonus action Hide |
| Feral Senses | 18 | yes | 8 | none | 30 ft awareness | None | NONE | Passive, no resource |
| Foe Slayer | 20 | yes | 7 | Compact label "+WIS mod, 1/turn" | add WIS mod to attack or damage roll once per turn vs favored enemy | Turn | ADD | No tracker (once per turn, not per rest). Label only; value is ability-derived and not calculated |
| Deft Explorer (Canny) | 1 | yes | 8 | none | n/a | None | NONE | TCoE; replaces Natural Explorer. Expertise in one chosen skill and two languages: excluded (skill / language) |
| Roving | 6 | yes | 8 | none | +5 walking speed; climb and swim = walking | None | NONE | TCoE (Deft Explorer 6th); speeds are Page 1 |
| Tireless | 10 | yes | 1 + 7 | 1 = PB tick circles; 7 = label "1d8 + WIS temp HP" | PB uses (4 L10-12, 5 L13-16, 6 L17-20); THP 1d8 + WIS mod (min 1) | LR | ADD | TCoE (Deft Explorer 10th). Also removes one exhaustion level per short rest (no tracker) |
| Favored Foe | 1, 6, 14 | yes | 1 + 7 | 1 = PB tick circles; 7 = die label "+1d4 / 1d6 / 1d8" | PB uses (2 at L1-4, 3 at L5-8, 4 at L9-12, 5 at L13-16, 6 at L17-20); extra damage 1d4 (L1), 1d6 (L6), 1d8 (L14) | LR | ADD | TCoE; replaces Favored Enemy. 1 min, concentration-like. Foe Slayer still applies. If chosen, Favored Enemy lines are not used |
| Spellcasting Focus | 2 | yes | 8 | none | n/a | None | NONE | TCoE; druidic focus as spell focus, Page 3 / equipment |
| Primal Awareness | 3 | yes | 1 | 5 tick circles, one per free cast (speak with animals L3, beast sense L5, speak with plants L9, locate creature L13, commune with nature L17), labels only if Page 3 does not already hold them | 1 cast each: 1 (L3), 2 (L5), 3 (L9), 4 (L13), 5 (L17) | LR | ADD | TCoE; replaces Primeval Awareness. The spells themselves are Page 3; the free-cast usage is the limited resource. See Questions |
| Martial Versatility | 4, 8, 12, 16, 19 | yes | 8 | none | n/a | None | NONE | TCoE; swap a fighting style at ASI levels, handled by re-marking the Fighting Style checklist |
| Nature's Veil | 10 | yes | 1 | PB tick circles | PB uses (4 L10-12, 5 L13-16, 6 L17-20) | LR | ADD | TCoE; replaces Hide in Plain Sight. Bonus action invisible until start of next turn |

## Hunter (PHB, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Hunter's Prey | 3 | yes | 4 | Selection checklist, 1 pick: Colossus Slayer, Giant Killer, Horde Breaker | 1 pick | None | EXISTS-RETAIN | Matches 5e.tools. Colossus Slayer is 1d8 once per turn, no tracker |
| Defensive Tactics | 7 | yes | 4 | Selection checklist, 1 pick: Escape the Horde, Multiattack Defense, Steel Will | 1 pick | None | EXISTS-RETAIN | Matches 5e.tools |
| Multiattack | 11 | yes | 4 | Selection checklist, 1 pick: Volley, Whirlwind Attack | 1 pick | None | EXISTS-RETAIN | Matches 5e.tools |
| Superior Hunter's Defense | 15 | yes | 4 | Selection checklist, 1 pick: Evasion, Stand Against the Tide, Uncanny Dodge | 1 pick | None | EXISTS-RETAIN | Matches 5e.tools |

## Beast Master (PHB, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Ranger's Companion | 3 | yes | 6 + 7 | 6 = companion current HP field; 7 = label "Max HP: 4 x level or normal" | companion max HP = higher of its normal max or 4 x ranger level; PB added to AC, attacks, damage, proficient saves/skills | None | ADD | Low priority (see Questions). Beast choice is free-form (CR 1/4 or lower, Medium or smaller): no checklist. Replaced by Primal Companion if Tasha's option is used |
| Exceptional Training | 7 | yes | 8 | none | n/a | None | NONE | Passive/bonus-action command, no limit |
| Bestial Fury | 11 | yes | 8 | none | n/a | None | NONE | Passive |
| Share Spells | 15 | yes | 8 | none | n/a | None | NONE | Passive, spell-related |
| Primal Companion | 3 | yes | 4 + 6 | 4 = selection checklist, 1 pick: Beast of the Land, Beast of the Sea, Beast of the Sky (TCoE); 6 = beast current HP field | HP per stat block: Land and Sea 5 + 5 x ranger level, Sky 4 + 4 x ranger level (unverified here; stat blocks are not in the class file); PB used in AC, attacks, damage | LR (may re-pick on a long rest) | ADD | TCoE; replaces Ranger's Companion. Kind of animal is free-form flavor. Revive costs a 1st-level+ slot (Page 3). The pick changes at each long rest, so the checklist is re-markable |

## Gloom Stalker (XGtE, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Gloom Stalker Magic | 3 | yes | 8 | none | n/a | None | NONE | Spells: Page 3 |
| Dread Ambusher | 3 | yes | 7 | Compact label "Init +WIS; +10 ft; +1d8, 1st turn" | initiative bonus WIS mod; first turn of each combat: +10 ft speed, one extra weapon attack, extra 1d8 on hit | Special (first turn of each combat) | ADD | Fixed numbers (1d8, 10 ft). Optional Rep 1 single circle "this combat" is not needed because the player resets per combat; see Questions |
| Umbral Sight | 3 | yes | 8 | none | darkvision 60 ft (+30 if already has) | None | NONE | Passive; senses on Page 1 |
| Iron Mind | 7 | yes | 8 | none | n/a | None | NONE | Saving throw proficiency (Wis, or Int/Cha if already proficient): Page 1 saving-throw marks |
| Stalker's Flurry | 11 | yes | 8 | none | once per turn on a miss | Turn | NONE | Per-turn, not tracked |
| Shadowy Dodge | 15 | yes | 8 | none | reaction, no limit | None | NONE | No resource |

## Horizon Walker (XGtE, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Horizon Walker Magic | 3 | yes | 8 | none | n/a | None | NONE | Spells: Page 3 |
| Detect Portal | 3 | yes | 1 | 1 tick circle | 1 use | SR (or LR) | ADD | Regained on a short or long rest |
| Planar Warrior | 3 | yes | 7 | Compact label "+1d8 force" (2d8 from L11) | 1d8 (L3), 2d8 (L11) | Turn | ADD | Bonus action, no uses limit; all weapon damage becomes force |
| Ethereal Step | 7 | yes | 1 | 1 tick circle | 1 use | SR (or LR) | ADD | Cast etherealness without a slot; ends at end of turn |
| Distant Strike | 11 | yes | 8 | none | teleport 10 ft before each attack; extra third-target attack | None | NONE | No limit, no choice |
| Spectral Defense | 15 | yes | 8 | none | reaction, no limit | None | NONE | No resource |

## Monster Slayer (XGtE, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Monster Slayer Magic | 3 | yes | 8 | none | n/a | None | NONE | Spells: Page 3 (listed in Excluded) |
| Hunter's Sense | 3 | yes | 1 | WIS-mod tick circles | WIS mod uses (min 1) | LR | ADD | Ability-based count; player draws the circles |
| Slayer's Prey | 3 | yes | 7 | Compact label "+1d6, 1/turn" (optional write-in "Prey: ___" under Rep 6) | extra 1d6 once per turn vs designated target | SR/LR (designation lasts until a rest) | ADD | Designate as bonus action. Prey name field is optional, low priority (see Questions) |
| Supernatural Defense | 7 | yes | 7 | Compact label "+1d6 save/escape grapple vs prey" | 1d6 added to saves forced by prey and ability checks to escape its grapple | None | ADD | Fixed die; no uses limit |
| Magic-User's Nemesis | 11 | yes | 1 | 1 tick circle | 1 use | SR (or LR) | ADD | Reaction, Wisdom save vs spell save DC |
| Slayer's Counter | 15 | yes | 8 | none | reaction, no limit | None | NONE | No resource |

## Fey Wanderer (TCoE, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Dreadful Strikes | 3 | yes | 7 | Compact label "+1d4 psychic" (1d6 from L11) | 1d4 (L3), 1d6 (L11); once per turn | Turn | ADD | No tracker |
| Fey Wanderer Magic | 3 | yes | 8 | none | n/a | None | NONE | Spells: Page 3. Feywild Gift roll is flavor only |
| Otherworldly Glamour | 3 | yes | 8 | none | +WIS mod (min +1) to Charisma checks | None | NONE | Passive; skill proficiency (Deception/Performance/Persuasion) excluded |
| Beguiling Twist | 7 | yes | 8 | none | reaction, no limit | None | NONE | Charmed/frightened advantage passive; save DC = spell save DC |
| Fey Reinforcements | 11 | yes | 1 | 1 tick circle | 1 free cast of summon fey | LR | ADD | Spell is Page 3; free-cast usage is the resource |
| Misty Wanderer | 15 | yes | 1 | WIS-mod tick circles | WIS mod uses (min 1) | LR | ADD | Free misty step casts |

## Swarmkeeper (TCoE, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Gathered Swarm | 3 | yes | 7 | Value label "Gathered Swarm Damage" | 1d6 (L3), 1d8 (L11); once per turn | Turn | EXISTS-RETAIN | Existing `value` item. The effect chosen each use (1d6 piercing, Str save push 15 ft, move self 5 ft) is chosen at time of use: no selection list. Swarm appearance is flavor |
| Swarmkeeper Magic | 3 | yes | 8 | none | n/a | None | NONE | Spells and mage hand: Page 3 (listed in Excluded) |
| Writhing Tide | 7 | yes | 1 | PB tick circles | PB uses (3 L7-8, 4 L9-12, 5 L13-16, 6 L17-20) | LR | ADD | Bonus action, 10 ft fly and hover for 1 min |
| Mighty Swarm | 11 | yes | 8 | none | damage 1d8 (covered by Gathered Swarm label); prone on failed save; cover when moved | None | NONE | Damage change already covered by the existing value row |
| Swarming Dispersal | 15 | yes | 1 | PB tick circles | PB uses (5 L15-16, 6 L17-20) | LR | ADD | Reaction: resistance to damage and teleport 30 ft |

## Drakewarden (FToD, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Draconic Gift | 3 | yes | 8 | none | n/a | None | NONE | Thaumaturgy cantrip (Page 3) and a language (excluded) |
| Drake Companion | 3 | yes | 1 + 4 + 6 | 1 = 1 tick circle "summon"; 4 = selection checklist of Draconic Essence damage type, re-picked each summon: acid, cold, fire, lightning, poison; 6 = drake current HP field | 1 free summon; drake HP 5 + 5 x ranger level (unverified here; stat block not in class file); PB used in stat block | LR (or spend a 1st-level+ slot) | ADD | FToD. Summon again with a slot (Page 3 expenditure). Colour/appearance is flavor. The drake persists until dismissed, so HP is useful but low priority |
| Bond of Fang and Scale | 7 | yes | 7 | Compact label "Bite +1d6 (essence type)" | +1d6 bite; resistance to the chosen type; Medium size, flying speed, mount | None | ADD | Piggybacks on the Drake Companion damage-type pick |
| Drake's Breath | 11 | yes | 1 + 7 | 1 = 1 tick circle; 7 = label "30 ft cone, 8d6, DEX save vs spell DC" (10d6 from L15) | 1 use; 8d6 (L11), 10d6 (L15) | LR (or spell slot 3rd+) | ADD | Damage type chosen on use (acid, cold, fire, lightning, poison): chosen at time of use, no list |
| Perfected Bond | 15 | yes | 1 + 7 | 1 = PB tick circles; 7 = label "Bite +2d6; Large" | PB uses of the resistance reaction (5 L15-16, 6 L17-20); bite extra 2d6 | LR | ADD | Reaction: give self or drake resistance to one instance of damage, within 30 ft |

## Excluded features

- Spellcasting (L2): Page 3 / administrative.
- Ranger Archetype and Ranger Archetype feature (L3, 7, 11, 15): subclass-acquisition administrative.
- Ability Score Improvement (L4, 8, 12, 16, 19): administrative.
- Favored Enemy and Natural Explorer improvements (L6, 10, 14): covered by the scaling of the base rows.
- Favored Enemy associated language: language (excluded).
- Primeval Awareness (L3): spell slot cost, no separate resource.
- Deft Explorer Canny (L1): skill Expertise and two languages (excluded).
- Spellcasting Focus (L2): equipment/Page 3.
- Gloom Stalker Magic, Horizon Walker Magic, Monster Slayer Magic, Fey Wanderer Magic, Swarmkeeper Magic (L3, 5, 9, 13, 17): subclass spells, Page 3. Swarmkeeper mage hand and Draconic Gift thaumaturgy: cantrips, Page 3.
- Iron Mind (L7): saving throw proficiency, Page 1.
- Otherworldly Glamour skill proficiency (Deception, Performance, Persuasion): skill.
- Draconic Gift language: language.
- Beast Master / Drakewarden spell effects (Share Spells, summon with slot, revive with slot): Page 3 slots.

## Questions for the owner

1. Natural Explorer: switch from write-in lines to a checklist of the 8 terrains, or retain lines? Favored Enemy stays as lines because of humanoid race pairs (could instead be a 13-type checklist plus a write-in).
2. Primal Awareness (TCoE): the five free once per long rest casts sit between Page 2 trackers and Page 3 spells. Track on Page 2 or leave to Page 3? The same question applies to Fey Reinforcements (summon fey), Horizon Walker Ethereal Step (etherealness) and Misty Wanderer (misty step).
3. Companion and drake hit points (Ranger's Companion, Primal Companion, Drake Companion): add the current HP field (Rep 6, low priority) and the max HP label? Primal and Drake max HP formulas come from stat blocks outside the class file; verify before use (Land/Sea 5 + 5 x level, Sky 4 + 4 x level, drake 5 + 5 x level are unverified here).
4. Dread Ambusher: label only, or also a "this combat" circle?
5. Slayer's Prey: add a "Prey: ___" write-in line?
6. Tasha's replacement features (Favored Foe vs Favored Enemy, Deft Explorer vs Natural Explorer, Nature's Veil vs Hide in Plain Sight, Primal Companion vs Ranger's Companion, Primal Awareness vs Primeval Awareness): should the sheet show the base or optional version depending on the existing `optional` selection mechanism, and hide the replaced rows?


---
**Revision 2026-12-08:** owner decisions changed some dispositions in this matrix (Page 3 / Page 5 deferrals, optional-feature gating, removed standalone values, unlimited and per-use choices). See `DISPOSITION.md`; the as-built result for this class is in `AS-BUILT.md`.
