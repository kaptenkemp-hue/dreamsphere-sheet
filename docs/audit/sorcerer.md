# Sorcerer: Page 2 specialization audit

**Summary.** 50 feature rows (primary Rep): Rep 1 = 12, Rep 2 = 1, Rep 3 = 1, Rep 4 = 2, Rep 5 = 1, Rep 6 = 1, Rep 7 = 14, Rep 8 = 18. Status: EXISTS-RETAIN 5 (Sorcery Points, Metamagic lines, Dragon Ancestor, Divine Magic Affinity, Restore Balance), EXISTS-MODIFY 0, ADD 27, NONE 18. Main gaps: (1) every limited-use origin feature is missing (Tides of Chaos, Favored by the Gods, Unearthly Recovery, Strength of the Grave, Wind Soul, Warping Implosion, Trance of Order, Clockwork Cavalcade, Lunar Embodiment / Boons / Phenomenon); (2) Bastion of Law dice pool (1-5 d8) and Lunar phase selection; (3) Wild Magic Surge d100 recording field; (4) sorcery-point cost labels (Bend Luck 2, Hound 3, Umbral Form 6, Draconic Presence 5, Elemental Affinity 1, recharge-by-SP options); (5) Sorcerous Restoration (4 SP on SR) and a Flexible Casting cost reference. Data source: 5e.tools class-sorcerer.json and optionalfeatures.json (PHB, XGtE, TCoE, DSotDQ only; XPHB rows ignored).

**Owner-expectation corrections from the 5e.tools text (2014):** Dragon Wings and Draconic Presence have NO once-per-long-rest limit (Wings: unlimited bonus action; Presence: costs 5 SP each use, concentration-like). Tempestuous Magic has NO use limit (bonus action, any time with a 1st+ level spell). Hound of Ill Omen has no use limit, only the 3 SP cost. Tides of Chaos is 1/LR but recharges early on a DM-triggered surge. Strength of the Grave resets on LR (only consumed on a successful save). Wind Soul speed-sharing is 1 use per SR or LR.

**Metamagic decision (checklist vs write-in):** keep the write-in list (Rep 5). There are exactly 10 options (8 PHB: Careful, Distant, Empowered, Extended, Heightened, Quickened, Subtle, Twinned; 2 TCoE: Seeking, Transmuted), so a 10-circle checklist is feasible, but the count is only 2/3/4 and Sorcerous Versatility (TCoE, at each ASI level 4/8/12/16/19) swaps one option; write-in lines are easier to erase and re-write, and are already in the data. Option: add a small printed hint under the lines listing the 10 names (see row "Metamagic Options").

## Base class

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Flexible Casting | 2 | no (not listed) | 7 | Optional one-line cost reference: "Slot cost 2/3/5/6/7" (1st-5th level slots, bonus action; slot to SP = slot level) | Create slot: 1st 2, 2nd 3, 3rd 5, 4th 6, 5th 7 SP; max 5th level | None (created slots vanish on LR) | ADD | Compact clarification IS warranted: it is the one table a sorcerer consults every session and it is not on Page 1. Keep to the single label; no rules text. Created-slot tracking belongs to Page 3 slots. |
| Font of Magic / Sorcery Points | 2 | yes | 2 | Point pool: "Sorcery Points ___ / level" as circles to 20 | 2 at L2, +1 per level to 20 at L20 (= sorcerer level) | LR (all) | EXISTS-RETAIN | Existing tracker `capacity: "level"`, level 2, rest LR. Level-dependent maximum is a fixed formula (level), no ability score. |
| Metamagic | 3, 10, 17 | yes | 5 | Write-in lines "Metamagic" | 2 (L3), 3 (L10), 4 (L17) | None | EXISTS-RETAIN | Matches existing `count {3:2,10:3,17:4}`. One option per spell unless noted. |
| Metamagic Options (TCoE option list) | 3 | yes (optional) | 7 | Hint under the Metamagic lines: "8 PHB + Seeking, Transmuted" | 10 options total (Careful, Distant, Empowered, Extended, Heightened, Quickened, Subtle, Twinned, Seeking Spell, Transmuted Spell) | None | ADD | Low priority and optional. Option SP costs are mostly 1 (Careful 1, Distant 1, Empowered 1, Extended 1, Heightened 3, Quickened 2, Subtle 1, Twinned = spell level (min 1), Seeking 2, Transmuted 1); costs are unverified against exact book text here (read from 5e.tools entries; Heightened 3 and Quickened 2 are well known). Do not print rules text. |
| Sorcerous Versatility | 4, 8, 12, 16, 19 | yes (optional) | 8 | None | Swap one Metamagic option (or one cantrip) at each ASI level | None | NONE | Handled by erasing and rewriting a Metamagic write-in line. |
| Magical Guidance | 5 | yes (optional) | 8 | None | Spend 1 SP to reroll a failed ability check | None | NONE | Spends from the existing Sorcery Point pool; no separate resource or choice. |
| Sorcerous Restoration | 20 | yes | 7 | Label next to the SP pool: "SR: regain 4 SP" | 4 SP per short rest (from L20) | SR | ADD | A tag, not a use-tracker (no limit on count per day, one benefit per SR). Tied to the SP pool row. Could be a footnote shown only at L20. |

## Draconic Bloodline (PHB, chosen at level 1)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Dragon Ancestor | 1 | yes | 4 | Selection checklist of the ten dragon types with damage type | 10 options: Black (acid), Blue (lightning), Brass (fire), Bronze (lightning), Copper (acid), Gold (fire), Green (poison), Red (fire), Silver (cold), White (cold); pick 1 | None | EXISTS-RETAIN | Existing checklist matches the 5e.tools table exactly (PHB). Draconic language and doubled-proficiency Charisma checks are excluded (language / passive). |
| Draconic Resilience | 1 | yes | 8 | None | HP max +1 per level; unarmored AC 13 + DEX mod | None | NONE | Passive; hit-point and AC rules are on Page 1. |
| Elemental Affinity | 6 | yes | 7 | Label: "+CHA dmg; 1 SP resist 1 hr" | Add CHA mod to one damage roll of ancestry type; 1 SP = resistance 1 hour | None | ADD | No usage cap, SP cost only. The ancestry damage type comes from the Dragon Ancestor pick. |
| Dragon Wings | 14 | yes | 8 | None | Bonus action to sprout/dismiss; fly speed = walking speed | None | NONE | No use limit in PHB (the owner's "1/LR" is not in the 2014 text). Passive/toggle. |
| Draconic Presence | 18 | yes | 7 | Label: "5 SP; 60 ft aura; 1 min" | Action, 5 SP; awe (charmed) or fear (frightened); WIS save; immune 24 hr on success | None | ADD | No LR limit; cost is SP only (not "1/LR"). A tag next to the SP pool is enough. |

## Wild Magic (PHB, chosen at level 1)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Wild Magic Surge | 1 | yes | 6 | Recording field: "Surge d100 roll ___" (plus optional "d20 = 1") | Variable (d100 result, 01-00, 50 two-number rows) | None | ADD | The 50-row table is a rules reference and should NOT be printed on the sheet (too large; players use the book). A one-line field records the latest roll / ongoing effect. The DM triggers the d20 after a 1st+ level spell; surge once per turn. |
| Tides of Chaos | 1 | yes | 1 | 1 tick circle | 1 use | Special: LR, or regained when the DM calls a Wild Magic Surge roll after a 1st+ level sorcerer spell | ADD | Advantage on one attack, check, or save. Early recharge is a surge (not a rest), so use the Special tag. |
| Bend Luck | 6 | yes | 7 | Label: "2 SP, 1d4, reaction" | Reaction, 2 SP, +/- 1d4 to another creature's roll | None | ADD | No use cap; SP-cost label only. |
| Controlled Chaos | 14 | yes | 8 | None | Roll twice on the surge table, use either | None | NONE | Passive improvement of the surge roll. |
| Spell Bombardment | 18 | yes | 8 | None | Once per turn: reroll one max-rolled damage die and add | None | NONE | Per-turn trigger, no tracker. |

## Divine Soul (XGtE, chosen at level 1)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Divine Magic (affinity) | 1 | yes | 4 | Selection checklist "Divine Magic Affinity" | 5 options, pick 1: Good, Evil, Law, Chaos, Neutrality | None | EXISTS-RETAIN | The granted spell (cure wounds / inflict wounds / bless / bane / protection from evil and good) and cleric spell choices are Page 3. The affinity also decides the L14 wing appearance (cosmetic). |
| Favored by the Gods | 1 | yes | 1 | 1 tick circle plus label "+2d4" | 1 use | SR (also LR) | ADD | Add 2d4 to a failed save or missed attack. |
| Empowered Healing | 6 | yes | 8 | None | Spend 1 SP to reroll healing dice, once per turn | None | NONE | No per-day cap; once per turn only. |
| Otherworldly Wings | 14 | yes | 8 | None | Bonus action; fly 30 ft; appearance by affinity | None | NONE | No use limit, cosmetic choice follows the affinity pick. |
| Unearthly Recovery | 18 | yes | 1 | 1 tick circle plus label "heal half HP max" | 1 use (bonus action, below half HP) | LR | ADD | The amount is half HP maximum; value not recorded (computed in play). |

## Shadow Magic (XGtE, chosen at level 1)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Eyes of the Dark | 1 (darkness at 3) | yes | 8 | None | Darkvision 120 ft (Page 1); Darkness spell castable for 2 SP or a slot | None | NONE | Darkvision is Page 1; Darkness is a Page 3 spell (cost 2 SP is a spell note). |
| Strength of the Grave | 1 | yes | 1 | 1 tick circle plus label "CHA save DC 5 + damage" | 1 use | LR (only spent after the save succeeds) | ADD | Not usable against radiant damage or critical hits. Reset applies after a successful save only; a failed save does not use it. |
| Hound of Ill Omen | 6 | yes | 7 | Label: "3 SP; temp HP = half level" | Bonus action, 3 SP; hound lasts 5 min; temp HP = half sorcerer level | None | ADD | No use limit; an optional Rep 6 field for the hound's current HP is a low-priority question below. |
| Shadow Walk | 14 | yes | 8 | None | Bonus action teleport 120 ft between dim/dark spaces | None | NONE | No use limit. |
| Umbral Form | 18 | yes | 7 | Label: "6 SP; 1 min" | Bonus action, 6 SP; resistance to all but force and radiant | None | ADD | No use limit; SP cost label only. |

## Storm Sorcery (XGtE, chosen at level 1)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Tempestuous Magic | 1 | yes | 8 | None | Bonus action: fly 10 ft, no opportunity attacks, around a 1st+ level spell | None | NONE | Unlimited (no uses; the owner's "uses" does not apply). |
| Heart of the Storm | 6 | yes | 7 | Label: "Dmg = half level" | Half sorcerer level damage (lightning/thunder), 10 ft; resistance to lightning and thunder | None | ADD | Value changes with level; stated as a formula, not recorded. |
| Storm Guide | 6 | yes | 8 | None | Weather control | None | NONE | Narrative. |
| Storm's Fury | 14 | yes | 7 | Label: "Reaction; dmg = level; STR save" | Lightning damage = sorcerer level; STR save vs spell DC; push 20 ft | None | ADD | No use limit (reaction each time). |
| Wind Soul | 18 | yes | 1 | 1 tick circle plus label "3 + CHA mod allies" | 1 use of the speed-sharing action (3 + CHA mod creatures, fly 30 ft, 1 hr) | SR (also LR) | ADD | Passive part: immunity to lightning/thunder, fly 60 ft. Capacity of targets depends on CHA mod. |

## Aberrant Mind (TCoE, chosen at level 1)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Psionic Spells | 1 | yes | 8 | None | Bonus spells (arms of Hadar, dissonant whispers, mind sliver, ...) | None | NONE | Page 3 spell list. |
| Telepathic Speech | 1 | yes | 7 | Label: "Range CHA mod mi; dur level min" | Bonus action; range = CHA mod miles (min 1); duration = sorcerer level minutes | None | ADD | No use limit. Low priority; a tag only. |
| Psionic Sorcery | 6 | yes | 7 | Label: "Psionic spell: SP = spell level" | Cast a Psionic Spells spell for SP equal to its level, no V/S/M | None | ADD | No use limit; ties to the SP pool. |
| Psychic Defenses | 6 | yes | 8 | None | Psychic resistance; advantage vs charmed / frightened | None | NONE | Passive. |
| Revelation in Flesh | 14 | yes | 7 | Label: "1 SP per benefit; 10 min" | Bonus action; 1+ SP, one benefit per SP (see invisible, fly, swim, squeeze) for 10 minutes | None | ADD | No use limit. |
| Warping Implosion | 18 | yes | 1 | 1 tick circle plus label "or 5 SP" | 1 use | LR (or 5 SP to use again) | ADD | Strength save vs spell DC, 3d10 force. |

## Clockwork Soul (TCoE, chosen at level 1)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Clockwork Magic | 1 | yes | 8 | None | Bonus spells; Manifestations of Order flavor table | None | NONE | Spells are Page 3; the d6 flavor table is cosmetic. |
| Restore Balance | 1 | yes | 1 | PB tick circles | PB (2 at L1-4, 3 L5-8, 4 L9-12, 5 L13-16, 6 L17-20) | LR | EXISTS-RETAIN | Existing tracker `capacity {pb:true}, rest LR`. Reaction, 60 ft. |
| Bastion of Law | 6 | yes | 3 | Dice pool: up to 5 circles, die label "d8" | 1-5 d8 (player chooses the number spent, 1 SP per die); ward persists until LR or reused | LR (ward lasts until a long rest or until used again) | ADD | Dice pool of d8s equal to SP spent; the player ticks the dice used up to the number spent. Owner expectation (1-5 d8) confirmed. |
| Trance of Order | 14 | yes | 1 | 1 tick circle plus label "or 5 SP" | 1 use (1 minute) | LR (or spend 5 SP to use again) | ADD | Treat d20 rolls of 9 or lower as 10. |
| Clockwork Cavalcade | 18 | yes | 1 | 1 tick circle plus label "or 7 SP; 100 HP" | 1 use | LR (or spend 7 SP to use again) | ADD | Heal up to 100 HP, repair, end spells of 6th level or lower. |

## Lunar Sorcery (DSotDQ, chosen at level 1)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Lunar Embodiment | 1 (phase benefits at 6) | yes | 1 | Tick circles plus "Current phase" selection (Full Moon / New Moon / Crescent Moon) | L1-5: 1 use (one 1st-level spell of the chosen phase). L6+: one 1st-level spell per phase, so 3 circles labeled Full / New / Crescent (only the current phase is castable) | LR (phase is chosen after each long rest) | ADD | Rep 1 + Rep 4: a three-option phase line. The spells themselves (shield / ray of sickness / color spray etc.) are Page 3. |
| Moon Fire | 1 | yes | 8 | None | Sacred flame cantrip, can target two creatures within 5 ft | None | NONE | Bonus cantrip (Page 3). |
| Lunar Boons | 6 | yes | 1 | PB tick circles | PB uses (reduce Metamagic SP by 1, min 0) | LR | ADD | Applies when the spell's school matches the current phase (Full: abj/div; New: ench/nec; Crescent: ill/trans). |
| Waxing and Waning | 6 | yes | 7 | Label: "Phase change: 1 SP, bonus" | Bonus action, 1 SP to change the current phase | None | ADD | No use limit. |
| Lunar Empowerment | 14 | yes | 8 | None | Benefit depends on the current phase (light/advantage; stealth/attack disadvantage; necrotic+radiant resistance) | None | NONE | Always on while in the phase; covered by the "Current phase" selection above. |
| Lunar Phenomenon | 18 | yes | 1 | 3 tick circles labeled Full / New / Crescent, each "or 5 SP" | 1 use per phase benefit (3 total); Full: 3d8 heal and blind; New: 3d10 necrotic; Crescent: teleport 60 ft | LR (each benefit separately, or spend 5 SP to use that benefit again) | ADD | The 5 SP restore is per benefit. Verify exact wording at the table; 5e.tools text read directly. |

## Excluded features

- Spellcasting (L1): Page 3.
- Sorcerous Origin (L1) and Sorcerous Origin feature placeholders (L6, 14, 18): subclass-acquisition.
- Ability Score Improvement (L4, 8, 12, 16, 19): administrative.
- Dragon Ancestor language (Draconic) and the doubled proficiency on Charisma checks vs dragons: language / passive.
- Wind Speaker (Storm Sorcery, L1): Primordial and dialects, language.
- Psionic Spells, Clockwork Magic, Divine Magic spell grants, Lunar Embodiment spell tables, Moon Fire, Eyes of the Dark Darkness spell, Moon Fire cantrip: spells (Page 3).
- Draconic Resilience, Psychic Defenses, Heart of the Storm resistances, Wind Soul immunities: passive (hit points, AC, resistances on Page 1).

## Questions for the owner

1. Dragon Wings and Draconic Presence: the 2014 PHB text has no once-per-LR limit (Presence costs 5 SP per use). Confirm they should be labels only, not use trackers.
2. Tides of Chaos: single circle with the Special tag (LR or after a DM-called surge); confirm this wording.
3. Hound of Ill Omen: add an optional Rep 6 "Hound HP ___" field (dire wolf stats, temp HP = half level)? Low priority.
4. Lunar Embodiment from L6: one circle per phase (3 labeled circles) with a phase selection, or keep one circle per phase benefit only? Proposed above as 3 labeled circles plus a phase line.
5. Flexible Casting reference label "Slot cost 2/3/5/6/7": confirm it fits the existing Sorcery Points row.
6. Metamagic hint listing the 10 option names: wanted, or keep the write-in lines blank?


---
**Revision 2026-12-08:** owner decisions changed some dispositions in this matrix (Page 3 / Page 5 deferrals, optional-feature gating, removed standalone values, unlimited and per-use choices). See `DISPOSITION.md`; the as-built result for this class is in `AS-BUILT.md`.
