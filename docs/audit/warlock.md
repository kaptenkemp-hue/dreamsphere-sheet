# Warlock: Page 2 specialization audit

Summary. 52 feature rows (10 base, 42 across the 9 patrons). By Status: EXISTS-RETAIN 2 (Eldritch Invocations lines, Pact Boon checklist), EXISTS-MODIFY 3 (Healing Light, Tentacle of the Deeps, Form of Dread: add die/damage labels), ADD 31, NONE 16. By Rep (a row can carry several codes): Rep 1 = 25, Rep 3 = 1, Rep 4 = 2 (Pact Boon, Genie Kind), Rep 5 = 1, Rep 6 = 2, Rep 7 = 15, Rep 8 = 16. Main gaps: (1) almost every patron once-per-rest feature has no tracker (Archfey 3, Fiend 3, GOO 1, Hexblade 2, Undying 2, Undead 2, Genie 4, Fathomless 3, Celestial 1); (2) base class has no Pact Slots tracker, Mystic Arcanum use circles, Eldritch Master circle or Pact of the Talisman uses; (3) Genie needs a Genie Kind selection (dao/djinni/efreeti/marid) that fixes Genie's Wrath and Elemental Gift damage type; (4) Fiend needs a Fiendish Resilience damage-type write-in and Hexblade a Hex Warrior weapon write-in; (5) die/value labels (Healing Light d6, Tentacle 1d8/2d8, Dark One's Blessing temp HP, Form of Dread temp HP) are missing. Data checked against 5e.tools class-warlock.json and optionalfeatures.json (PHB, XGtE, TCoE, SCAG, VRGtR only).

Key tables used. Pact Magic slots: 1 (L1), 2 (L2-10), 3 (L11-16), 4 (L17-20). Slot level: 1st (L1-2), 2nd (L3-4), 3rd (L5-6), 4th (L7-8), 5th (L9-20). Regained on SR and LR. Invocations known: 2 (L2), 3 (L5), 4 (L7), 5 (L9), 6 (L12), 7 (L15), 8 (L18). Proficiency bonus (PB) 2 (L1-4), 3 (L5-8), 4 (L9-12), 5 (L13-16), 6 (L17-20).

## Base class
| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Otherworldly Patron | 1 | No | 8 | None | n/a | None | NONE | Subclass acquisition (administrative). |
| Pact Magic: slot tracker | 1 | No | 1 + 7 | "Pact Slots" row: N circles plus label "slots are Nth level" | Slots 1 (L1), 2 (L2), 3 (L11), 4 (L17); slot level 1st (L1), 2nd (L3), 3rd (L5), 4th (L7), 5th (L9) | SR/LR (all slots back on either) | ADD | Question Q1: slot count and level are class-feature numbers not on Page 3; recommended yes. Spells themselves are Page 3 (excluded). |
| Eldritch Invocations | 2 | Yes | 5 | Write-in lines, count by level | 2 (L2), 3 (L5), 4 (L7), 5 (L9), 6 (L12), 7 (L15), 8 (L18) | None | EXISTS-RETAIN | Counts verified against the Warlock table. Prerequisites (patron-independent): level 5/7/9/12/15, Pact of Blade/Chain/Tome/Talisman, eldritch blast, hex. Write-in, not checklist: about 40 options, strongly level and pact gated, and swaps are free on level-up. |
| Eldritch Invocations: option list | 2 | Yes | 8 | No checklist | n/a | None | NONE | Decision: do not print the ~40 options (Q2). Spell-granting invocations belong with Page 3 (see Notes: Armor of Shadows, Beast Speech, Eldritch Sight, Fiendish Vigor, Mask of Many Faces, Misty Visions, Thief of Five Fates, Bewitching Whispers, Dreadful Word, Mire the Mind, Sign of Ill Omen, Minions of Chaos, Sculptor of Flesh, Master of Myriad Forms, Ghostly Gaze, Gift of the Depths, Trickster's Escape, Undying Servitude, Visions of Distant Realms, Whispers of the Grave, Shroud of Shadow, Chains of Carceri, Far Scribe, Ascendant Step, Otherworldly Leap, Eldritch Mind is not a spell). |
| Eldritch Invocations: limited-use invocations | 2 | Yes | 1 | Optional small "Invocation uses" strip with circles the player labels | Cloak of Flies 1 (SR/LR); Tomb of Levistus 1 (SR/LR); Gift of the Protectors 1 (LR) plus PB names; Protection of the Talisman PB (LR); Bond of the Talisman PB (LR); free-cast-once-per-LR invocations (Bewitching Whispers, Dreadful Word, Mire the Mind, Sign of Ill Omen, Sculptor of Flesh, Minions of Chaos, Trickster's Escape, Undying Servitude, Gift of the Depths): 1 each | per feature (SR/LR or LR) | ADD | Question Q3: a generic strip of about 4 write-in-labelled circles vs only the Talisman set. Recharge varies, so the label must include it. |
| Pact Boon | 3 | Yes | 4 | Checklist, pick 1: Pact of the Chain (PHB), Pact of the Blade (PHB), Pact of the Tome (PHB), Pact of the Talisman (TCoE) | 1 pick | None | EXISTS-RETAIN | Existing data matches. Tome cantrips/rituals (Page 3), Chain familiar, Blade weapon (equipment): no extra Page 2 field. |
| Pact of the Talisman uses | 3 | Yes | 1 | PB circles (only if Talisman chosen) | PB (2 / 3 / 4 / 5 / 6) | LR | ADD | d4 on a failed ability check by the wearer. Print as "Talisman (PB)". Invocations Protection/Bond of the Talisman share the same PB, see row above. |
| Eldritch Versatility (optional, Tasha's) | 4 | Yes | 8 | None | n/a | None | NONE | Swapping a cantrip, the Pact Boon, a Mystic Arcanum or invocations is done by erasing and rewriting the existing lines/checklist; it is not a resource. Q4 asks whether to add a reminder. |
| Mystic Arcanum | 11 | Yes | 1 | Four circles labelled 6th / 7th / 8th / 9th (use tracker only; the spell names stay on Page 3) | One circle per arcanum level: 6th (L11), 7th (L13), 8th (L15), 9th (L17) | LR | ADD | Each arcanum spell is cast once per LR. Spells excluded (Page 3). Q5: whether the use circles duplicate Page 3. |
| Eldritch Master | 20 | Yes | 1 | 1 circle | 1 | LR | ADD | Regain all Pact Magic slots, 1 minute action. |

## The Archfey (PHB, chosen at level 1)
| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Fey Presence | 1 | Yes | 1 | 1 circle | 1 | SR/LR | ADD | Save DC = warlock spell save DC. |
| Misty Escape | 6 | Yes | 1 | 1 circle | 1 | SR/LR | ADD | Reaction, 60 ft teleport. |
| Beguiling Defenses | 10 | Yes | 8 | None | n/a | None | NONE | Charm immunity plus a reaction with no use limit. |
| Dark Delirium | 14 | Yes | 1 | 1 circle | 1 | SR/LR | ADD | Concentration-like, 1 minute. |

## The Celestial (XGtE, chosen at level 1)
| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Healing Light | 1 | Yes | 3 + 7 | Dice pool circles plus label "d6, max CHA mod/use" | 1 + warlock level d6 (L1: 2 ... L20: 21); die stays d6; max dice per use = CHA mod (min 1) | LR | EXISTS-MODIFY | Tracker exists (1 + level, LR); add the die and per-use-cap label. Pool above about 20 means a "__ / N" field may suit high levels. |
| Radiant Soul | 6 | Yes | 8 | None | n/a | None | NONE | Passive resistance plus a CHA bonus on a spell. |
| Celestial Resilience | 10 | Yes | 7 | Label "THP: level + CHA; allies half level + CHA" | warlock level + CHA mod (self); half level + CHA mod (up to 5 creatures) | SR/LR trigger (on rest) | ADD | Value derived from character, label only. Could be Rep 8; low priority. |
| Searing Vengeance | 14 | Yes | 1 + 7 | 1 circle plus label "2d8 + CHA radiant" | 1 | LR | ADD | Half max HP regained; 30 ft burst; blind until end of turn. |
| Expanded Spell List, Bonus Cantrips | 1 | Yes | 8 | None | n/a | None | NONE | Spells (see Excluded). |

## The Fathomless (TCoE, chosen at level 1)
| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Tentacle of the Deeps | 1 | Yes | 1 + 7 | PB circles plus label "1d8 cold; 2d8 at 10" | PB uses; damage 1d8 (L1), 2d8 (L10) | LR | EXISTS-MODIFY | Tracker exists (PB, LR); add damage label. |
| Gift of the Sea | 1 | Yes | 8 | None | n/a | None | NONE | Passive: swim 40 ft, breathe underwater. |
| Oceanic Soul | 6 | Yes | 8 | None | n/a | None | NONE | Passive cold resistance and underwater speech. |
| Guardian Coil | 6 | Yes | 7 | Label "reduce 1d8; 2d8 at 10" | 1d8 (L6), 2d8 (L10); no use limit | None | ADD | Reaction, no resource. Low priority (could be NONE). |
| Grasping Tentacles | 10 | Yes | 1 | 1 circle ("Evard's black tentacles free cast") | 1 | LR | ADD | Spell itself is Page 3; the free cast use is a resource. Grants THP = warlock level on cast. |
| Fathomless Plunge | 14 | Yes | 1 | 1 circle | 1 | SR/LR | ADD | Teleport 1 mile with up to five others. |

## The Fiend (PHB, chosen at level 1)
| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Dark One's Blessing | 1 | Yes | 7 | Label "THP: CHA + level (min 1)" | CHA mod + warlock level (min 1), no use limit | None | ADD | Reduce hostile to 0 HP. Value is derived; label only. |
| Dark One's Own Luck | 6 | Yes | 1 + 7 | 1 circle plus label "+d10" | 1 use; d10 | SR/LR | ADD | Book text is once per SR/LR, not CHA-mod uses. |
| Fiendish Resilience | 10 | Yes | 6 | Single write-in field "Resist: ______" | 1 damage type, changed each SR/LR | Special (choose on each rest) | ADD | Player writes the chosen damage type; magical and silver weapons ignore it. |
| Hurl Through Hell | 14 | Yes | 1 + 7 | 1 circle plus label "10d10 psychic" | 1 | LR | ADD | Non-fiends take 10d10. |

## The Genie (TCoE, chosen at level 1)
| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Genie Kind (Genie table) | 1 | Yes | 4 | Checklist, pick 1: Dao (bludgeoning), Djinni (thunder), Efreeti (fire), Marid (cold), TCoE | 1 pick | None | ADD | Decides Genie's Wrath damage type and Elemental Gift resistance. Expanded spells are Page 3 and also vary by kind. |
| Genie's Wrath | 1 | Yes | 7 | Label "+PB damage, 1/turn" (type per kind) | PB (2 / 3 / 4 / 5 / 6) | None | ADD | Once per turn on a hit. |
| Genie's Vessel | 1 | Yes | 7 | Label "Vessel AC = save DC; HP = level + PB" | HP = warlock level + PB; AC = spell save DC | None | ADD | Value could also be Rep 6 if damage to the vessel is tracked (unlikely). |
| Bottled Respite | 1 | Yes | 1 + 7 | 1 circle plus label "2 x PB hours" | 1 use; stay up to 2 x PB hours | LR | ADD | |
| Elemental Gift | 6 | Yes | 1 + 7 | PB circles plus label "fly 30 ft, 10 min" | PB (3 at L6) | LR | ADD | Resistance by kind (passive). |
| Sanctuary Vessel | 10 | Yes | 8 | None | n/a | None | NONE | Piggybacks on Bottled Respite; no new use limit. |
| Limited Wish | 14 | Yes | 1 | 1 circle labelled "1d4 LR cooldown" | 1 | Special (1d4 long rests; the player rolls and notes it) | ADD | Spell of 6th level or lower, cast spell is not a Page 3 entry. |

## The Great Old One (PHB, chosen at level 1)
| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Awakened Mind | 1 | Yes | 8 | None | n/a | None | NONE | Passive telepathy 30 ft. |
| Entropic Ward | 6 | Yes | 1 | 1 circle | 1 | SR/LR | ADD | Reaction; adv. on next attack after a miss. |
| Thought Shield | 10 | Yes | 8 | None | n/a | None | NONE | Passive. |
| Create Thrall | 14 | Yes | 8 | None | n/a | None | NONE | No use limit or count; the thrall is not tracked (see Q6). |

## The Hexblade (XGtE, chosen at level 1)
| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Hexblade's Curse | 1 | Yes | 1 + 7 | 1 circle plus label "+PB dmg; crit 19-20; heal level + CHA" | 1 use; bonus damage = PB; heal = warlock level + CHA mod (min 1) | SR/LR | ADD | |
| Hex Warrior | 1 | Yes | 6 | Write-in field "Hex weapon: ______" | 1 weapon, chosen after each long rest | LR | ADD | Weapon choice is not a resource; write-in only. Proficiencies (medium armor, shields, martial weapons) excluded. |
| Accursed Specter | 6 | Yes | 1 | 1 circle | 1 | LR | ADD | Specter gets THP = half warlock level and +CHA to attacks (the monster block is not on Page 2). |
| Armor of Hexes | 10 | Yes | 8 | None | n/a | None | NONE | Reaction d6 (4+), no limit. |
| Master of Hexes | 14 | Yes | 8 | None | n/a | None | NONE | Passive transfer of the curse. |

## The Undead (VRGtR, chosen at level 1)
| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Form of Dread | 1 | Yes | 1 + 7 | PB circles plus label "THP 1d10 + level" | PB uses; THP 1d10 + warlock level; 1 minute | LR | EXISTS-MODIFY | Tracker exists (PB, LR); add the THP label. |
| Grave Touched | 6 | Yes | 8 | None | n/a | None | NONE | Passive (no food/air; necrotic swap once per turn). Page 1 names it "Grave Touched". |
| Necrotic Husk | 10 | Yes | 1 | 1 circle labelled "1d4 LR cooldown" | 1 | Special (1d4 long rests) | ADD | Reaction at 0 HP; 2d10 + level necrotic burst; gain 1 exhaustion. |
| Spirit Projection | 14 | Yes | 1 | 1 circle | 1 | LR | ADD | 1 hour, concentration-like. |

## The Undying (SCAG, chosen at level 1)
| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Among the Dead | 1 | Yes | 8 | None | n/a | None | NONE | Passive; spare the dying cantrip is Page 3. |
| Defy Death | 6 | Yes | 1 + 7 | 1 circle plus label "1d8 + CON" | 1 use; heal 1d8 + CON mod (min 1) | LR | ADD | CON mod, not CHA. |
| Undying Nature | 10 | Yes | 8 | None | n/a | None | NONE | Passive. |
| Indestructible Life | 14 | Yes | 1 + 7 | 1 circle plus label "1d8 + level" | 1 use; heal 1d8 + warlock level | SR/LR | ADD | Bonus action. |

## Excluded features
- Pact Magic (L1): spell slot count handled in the Pact Slots row above; cantrips and spells known are Page 3.
- Ability Score Improvement (L4, 8, 12, 16, 19): administrative.
- Expanded Spell List (every patron, L1): spells (Page 3). Bonus Cantrips (Celestial L1), Among the Dead's spare the dying (Undying L1): Page 3.
- Hex Warrior proficiencies (Hexblade L1): weapon/armor proficiencies (Page 2 proficiency boxes).
- Pact Boon rewards (Tome cantrips and rituals, Chain familiar, Blade weapon, Talisman): spells/equipment, Page 3 or Page 1.
- Spell-granting invocations (list in Base class): spells, Page 3.
- Optional: Eldritch Versatility (L4, TCoE) has no tracker (Rep 8, see Base class).

## Questions for the owner
1. Q1: Is a Pact Slots tracker (slot count 1-4, slot level 1st-5th) wanted among the Page 2 class features? Recommended yes, with SR/LR recharge, since Page 3 does not duplicate it.
2. Q2: Confirm invocations stay write-in only (no checklist of the ~40 options).
3. Q3: For invocation limited-use effects (Cloak of Flies, Tomb of Levistus, Protection/Bond of the Talisman, free-cast-once invocations), prefer a generic "Invocation uses" strip, only the Talisman trackers, or nothing?
4. Q4: Should Eldritch Versatility get a visible reminder (for example "swap allowed at ASI levels"), or stay Rep 8?
5. Q5: Mystic Arcanum use circles (one per arcanum level, 1/LR): wanted on Page 2 even though the spells are on Page 3?
6. Q6: Create Thrall (GOO), Accursed Specter and Find-Familiar-type companions: any name or HP field wanted (default: no)?
7. Q7: Celestial Resilience, Guardian Coil and Genie's Vessel only need value labels; keep or leave as Rep 8 to avoid clutter?


---
**Revision 2026-12-08:** owner decisions changed some dispositions in this matrix (Page 3 / Page 5 deferrals, optional-feature gating, removed standalone values, unlimited and per-use choices). See `DISPOSITION.md`; the as-built result for this class is in `AS-BUILT.md`.
