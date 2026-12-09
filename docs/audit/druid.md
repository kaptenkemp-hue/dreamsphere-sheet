# Druid: Page 2 specialization audit

Source: 5e.tools class-druid.json (PHB, XGtE, TCoE only; XPHB/WoW rows ignored) cross-checked with `data/classes/druid.js`. Counts are by primary Rep (first code of a row); several rows combine codes (e.g. "1 + 7"). 55 rows: **Rep 1: 11, Rep 3: 1, Rep 4: 4, Rep 6: 3, Rep 7: 11, Rep 8: 25** (Rep 2 and 5: none). **Status: EXISTS-RETAIN 5, EXISTS-MODIFY 4, ADD 21, NONE 25.** Most important gaps: (1) Wild Shape has only the 2-use tracker, with no max-CR/fly/swim label, no duration value (half level in hours), no current-beast-HP field and no "unlimited at 20" state; (2) Wild Shape-spending features (Symbiotic Entity, Starry Form, Summon Wildfire Spirit, Elemental Wild Shape) carry no cost or value labels; (3) Starry Form constellation checklist and die (1d8, 2d8 at 10), Weal/Woe, Spirit Totem (1/SR + Bear/Hawk/Unicorn), Natural Recovery (1/LR + slot-level value), Walker in Dreams, Faithful Summons and Blazing Revival are all missing; (4) Halo of Spores die and Symbiotic Entity temp HP pool (4 x level) are missing; (5) Circle Forms Max CR starts at level 6, but CR 1 applies from level 2.

Notes common to all: Symbiotic Entity, Starry Form, Summon Wildfire Spirit and Wild Companion each spend one use of the Wild Shape tracker (Elemental Wild Shape spends two). Wild Shape recharges on a short or long rest (all uses either way), so tag `SR` as now.

## Base class

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Druidic | 1 | yes | 8 | none | n/a | None | NONE | Language (excluded). |
| Spellcasting | 1 | no | 8 | none | n/a | None | NONE | Page 3. |
| Wild Shape (uses) | 2 | yes | 1 | "Wild Shape Uses" tick circles | 2 uses (L2-L19); unlimited at L20 | SR (regain all on short or long rest) | EXISTS-MODIFY | Tracker exists (capacity 2, SR). Modify only to show "Unlimited" from L20 (see Archdruid). |
| Wild Shape max CR / form limits | 2, 4, 8 (Wild Shape Improvement) | yes (scale CR) | 7 | Short label "Max CR x, no fly/swim" | CR 1/4 no fly/swim (L2); CR 1/2 no fly (L4); CR 1, fly+swim allowed (L8). Circle of the Moon overrides (see Moon) | None | ADD | Value changes at 2/4/8, shown as level-dependent text. Removed under old rule; reinstate. |
| Wild Shape duration | 2-20 | no | 7 | Value label "Duration: N hr" | half druid level, rounded down: 1h (L2-3), 2h (L4-5), 3h (L6-7), 4h (L8-9), 5h (L10-11), 6h (L12-13), 7h (L14-15), 8h (L16-17), 9h (L18-19), 10h (L20) | None | ADD | Wild Companion familiar uses the same duration. |
| Wild Shape: current beast HP | 2-20 | no | 6 | Variable-value field "Beast HP ___" | Free number (beast stat block HP, changes in play) | None | ADD | Low-priority candidate (see Questions). Normal-form HP is the Page 1 value; excess damage carry-over is by hand. |
| Druid Circle | 2 | no | 8 | none | n/a | None | NONE | Subclass acquisition (administrative). |
| Ability Score Improvement | 4, 8, 12, 16, 19 | no | 8 | none | n/a | None | NONE | Administrative. |
| Wild Shape Improvement | 4, 8 | no | 8 | none (folded into the max-CR row) | n/a | None | NONE | Covered by "Wild Shape max CR / form limits". |
| Beast Spells | 18 | yes | 8 | none | n/a | None | NONE | Passive (verbal/somatic components in beast shape). |
| Timeless Body | 18 | yes | 8 | none | n/a | None | NONE | Passive. |
| Archdruid | 20 | yes | 7 | "Unlimited" label on the Wild Shape tracker at L20 | unlimited Wild Shape uses | None | ADD | Spell-component half is passive (no tracker). |
| Wild Companion (TCoE optional) | 2 | yes | 8 | none | spends 1 Wild Shape use; duration = half level (see Wild Shape duration) | None (uses Wild Shape) | NONE | Casts find familiar (spell, Page 3). No own resource; uses the Wild Shape tracker. |
| Cantrip Versatility (TCoE optional) | 4 | yes | 8 | none | n/a | None | NONE | Spell choice (Page 3). |

## Circle of the Land (PHB, chosen at level 2)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Bonus Cantrip | 2 | yes | 8 | none | n/a | None | NONE | Spell (Page 3). |
| Natural Recovery | 2 | yes | 1 + 7 | 1 tick circle plus value "Recover slot levels: N" | 1 use; combined slot level = half druid level rounded up (none 6th+): 1 (L2), 2 (L3-4), 3 (L5-6), 4 (L7-8), 5 (L9-10), 6 (L11-12), 7 (L13-14), 8 (L15-16), 9 (L17-18), 10 (L19-20) | LR (use on a short rest) | ADD | Slot tracking itself is Page 3; only the use and the level budget go on Page 2. |
| Land terrain | 2 (3 in current data) | yes (Circle Spells) | 4 | Selection checklist: Arctic, Coast, Desert, Forest, Grassland, Mountain, Swamp, Underdark (PHB) | 1 pick | None | EXISTS-MODIFY | Exists (level 3). 5e.tools lists the Circle Spells feature (where the land is chosen) at L2 and spell access starts at 3rd; confirm level (see Questions). Circle Spells themselves excluded. |
| Circle Spells | 2 (access L3, 5, 7, 9) | yes | 8 | none | spells to 2nd/3rd/4th/5th level | None | NONE | Spells (Page 3). The terrain pick is the row above. |
| Land's Stride | 6 | yes | 8 | none | n/a | None | NONE | Passive. |
| Nature's Ward | 10 | yes | 8 | none | n/a | None | NONE | Passive immunities. |
| Nature's Sanctuary | 14 | yes | 8 | none | n/a | None | NONE | Passive/reactive defence; DC is the spell save DC (Page 3). |

## Circle of the Moon (PHB, chosen at level 2)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Combat Wild Shape | 2 | yes | 7 | Short label "Bonus action; heal 1d8/slot lvl" | Wild Shape as bonus action; spend a slot in beast form for 1d8 HP per slot level | None | ADD | Slot spending is by hand (Page 3). Optional label only. |
| Circle Forms | 2, 6 | yes (scale) | 7 | Value "Max CR" | CR 1 (L2-5), 2 (L6-8), 3 (L9-11), 4 (L12-14), 5 (L15-17), 6 (L18-20); no fly/swim until L4 (CR 1 at L2-3), no flying until L8 | None | EXISTS-MODIFY | Existing value field starts at L6; add L2 value "1" (covers L2-5). Supersedes the base Wild Shape CR label for Moon druids. |
| Primal Strike | 6 | yes | 8 | none | n/a | None | NONE | Passive (beast attacks magical). |
| Elemental Wild Shape | 10 | yes | 7 | Short label "Costs 2 Wild Shape uses" | Air, earth, fire or water elemental form | None | ADD | Spends two circles on the Wild Shape tracker; no own tracker. |
| Thousand Forms | 14 | yes | 8 | none | n/a | None | NONE | Alter self at will (spell, no resource). |

## Circle of Dreams (XGtE, chosen at level 2)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Balm of the Summer Court | 2 | yes | 3 (+7) | Dice pool circles, die label d6, label "Spend up to half level" | d6 pool = druid level (2 at L2 ... 20 at L20); spend at most half druid level per use; target also gains 1 temp HP per die | LR | EXISTS-MODIFY | Tracker (capacity = level, d6, LR) exists. Add optional clarification label "max dice per use = level/2". Confirmed: pool is exactly druid level d6s. |
| Hearth of Moonlight and Shadow | 6 | yes | 8 | none | n/a | None | NONE | Rest-time aura (+5 Stealth/Perception); no resource. |
| Hidden Paths | 10 | yes | 1 | tick circles | WIS mod (min 1), ability-based | LR | EXISTS-RETAIN | Exists. Bonus action self 60 ft or action touch 30 ft. |
| Walker in Dreams | 14 | yes | 1 | 1 tick circle | 1 use | LR (cast after a short rest, then locked until LR) | ADD | Choose dream, scrying or teleportation circle at use; choice is at time of use. |

## Circle of the Shepherd (XGtE, chosen at level 2)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Speech of the Woods | 2 | yes | 8 | none | n/a | None | NONE | Language/communication (excluded). |
| Spirit Totem (uses) | 2 | yes | 1 | 1 tick circle | 1 use | SR (regained on short or long rest) | ADD | Lasts 1 minute; moving the spirit is a bonus action (no tracker). |
| Spirit Totem (spirit chosen) | 2 | yes | 4 | Selection checklist: Bear, Hawk, Unicorn (XGtE), "active spirit" | Pick one per summon (chosen at time of use) | None | ADD | Option list is the selection; player marks the current spirit. |
| Spirit Totem values | 2 | yes | 7 | Labels "Bear: temp HP 5 + level", "Unicorn: heal = level" | Bear temp HP = 5 + druid level (7 at L2 ... 25 at L20); Unicorn heal = druid level | None | ADD | Optional compact values; Hawk has no number. |
| Mighty Summoner | 6 | yes | 8 | none | +2 HP per Hit Die for summoned beasts/fey | None | NONE | Passive on summoned creatures (spells). |
| Guardian Spirit | 10 | yes | 7 | Value label "Heal: half level" | half druid level HP per turn: 5 (L10-11), 6 (L12-13), 7 (L14-15), 8 (L16-17), 9 (L18-19), 10 (L20) | None | ADD | Optional; passive per-turn heal for summoned beasts/fey in the totem aura. |
| Faithful Summons | 14 | yes | 1 | 1 tick circle | 1 use | LR | ADD | Casts conjure animals as 9th-level (4 beasts CR 2 or lower), no concentration. |

## Circle of Spores (TCoE, chosen at level 2)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Circle Spells (incl. chill touch cantrip) | 2 (access L3, 5, 7, 9) | yes | 8 | none | n/a | None | NONE | Spells (Page 3). |
| Halo of Spores | 2, 6, 10, 14 | yes (scale) | 7 | Damage die label "Halo: 1d4 necrotic" | 1d4 (L2), 1d6 (L6), 1d8 (L10), 1d10 (L14); CON save vs spell DC; reaction, no use limit | None | ADD | Removed under old rule; reinstate. Symbiotic Entity doubles the roll. |
| Symbiotic Entity | 2 | yes | 6 + 7 | Variable field "Entity temp HP ___ / N" plus labels "+1d6 necrotic melee", "Halo die x2" | Temp HP = 4 x druid level (8 at L2, 12 at L3 ... 80 at L20); lasts 10 minutes or until temp HP gone | Special (spends 1 Wild Shape use) | ADD | Current temp HP is a variable value; max is fixed per level. No separate use tracker. |
| Fungal Infestation | 6 | yes | 1 | tick circles | WIS mod (min 1), ability-based | LR | EXISTS-RETAIN | Exists. |
| Spreading Spores | 10 | yes | 8 | none | n/a | None | NONE | Uses Symbiotic Entity and Halo damage; no own resource. |
| Fungal Body | 14 | yes | 8 | none | n/a | None | NONE | Passive. |

## Circle of Stars (TCoE, chosen at level 2)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Star Map (free Guiding Bolt) | 2 | yes | 1 | tick circles "Free Guiding Bolt" | PB: 2 (L1-4), 3 (L5-8), 4 (L9-12), 5 (L13-16), 6 (L17-20) | LR | EXISTS-RETAIN | Exists. Star Map form (d6 table), guidance cantrip and prepared guiding bolt are spells/flavour (excluded). |
| Starry Form (constellation) | 2 | yes | 4 | Selection checklist: Archer, Chalice, Dragon (TCoE), "active constellation" | Pick on activation; from L10 may change each turn | None | ADD | Spends 1 Wild Shape use; lasts 10 minutes. Choice is at time of use. |
| Starry Form (die) | 2, 10 | yes | 7 | Damage die label "Archer/Chalice 1d8 + WIS" | 1d8 (L2-9), 2d8 (L10+) for Archer attack and Chalice heal; Dragon: no die | None | ADD | Value changes at L10 (Twinkling Constellations). |
| Cosmic Omen | 6 | yes | 1 | tick circles | PB: 3 (L5-8), 4 (L9-12), 5 (L13-16), 6 (L17-20) (first available at L6, so 3 at L6-8) | LR | EXISTS-RETAIN | Exists. Reaction adds or subtracts d6 (label optional). |
| Cosmic Omen (Weal/Woe) | 6 | yes | 4 | Two selection circles: Weal (even), Woe (odd) | Rolled after each long rest; one is active until next long rest | LR | ADD | Player marks the day's result. |
| Twinkling Constellations | 10 | yes | 8 | none (die change in Starry Form row) | flying speed 20 ft (Dragon); change constellation each turn | None | NONE | Passive improvement. |
| Full of Stars | 14 | yes | 8 | none | n/a | None | NONE | Passive resistance in Starry Form. |

## Circle of Wildfire (TCoE, chosen at level 2)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Circle Spells | 2 (access L2, 3, 5, 7, 9) | yes | 8 | none | n/a | None | NONE | Spells (Page 3). |
| Summon Wildfire Spirit | 2 | yes | 6 + 7 | Variable field "Spirit HP ___"; labels "Costs 1 Wild Shape use", "Burst 2d6 fire" | Spirit HP per stat block = 5 + 5 x druid level (unverified here; read from the stat block, not the class text); burst 2d6 fire, DEX save vs spell DC; lasts 1 hour | Special (spends 1 Wild Shape use) | ADD | Spirit HP is low priority (see Questions). |
| Enhanced Bond | 6 | yes | 7 | Short label "+d8 fire/heal while spirit" | d8 bonus to one damage or healing roll while spirit is summoned | None | ADD | Optional label; no resource. |
| Cauterizing Flames | 10 | yes | 1 (+7) | tick circles; optional label "2d10 + WIS" | PB: 4 (L9-12), 5 (L13-16), 6 (L17-20) (4 at L10) | LR | EXISTS-RETAIN | Exists. |
| Blazing Revival | 14 | yes | 1 | 1 tick circle | 1 use | LR | ADD | Spirit within 120 ft drops to 0 HP; you regain half HP. |

## Excluded features

- Druidic (L1): language.
- Spellcasting (L1): Page 3.
- Druid Circle (L2): subclass acquisition.
- Ability Score Improvement (L4, 8, 12, 16, 19): administrative.
- Wild Shape Improvement (L4, 8): administrative; folded into the max-CR label.
- Timeless Body, Beast Spells (L18): passive.
- Cantrip Versatility (L4, TCoE optional): spell choice.
- Wild Companion (L2, TCoE optional): casts find familiar (spell); spends a Wild Shape use, no own tracker.
- Land Bonus Cantrip, Circle Spells (all circles): spells/cantrips.
- Land's Stride, Nature's Ward, Nature's Sanctuary: passive.
- Moon Primal Strike, Thousand Forms: passive / spell at will.
- Dreams Hearth of Moonlight and Shadow: no resource.
- Shepherd Speech of the Woods (language), Mighty Summoner (passive).
- Spores Spreading Spores, Fungal Body: no own resource / passive.
- Stars Twinkling Constellations, Full of Stars: passive; Star Map table roll and guidance: flavour/spell.
- Wildfire: nothing else.

## Questions for the owner

1. Wild Shape current beast HP and Wildfire spirit HP: add variable-value fields or skip as low priority?
2. Land terrain level: current data places the choice at 3; 5e.tools lists Circle Spells at L2 (access from L3). Keep 3 or move to 2?
3. Wild Shape-spending features (Symbiotic Entity, Starry Form, Summon Wildfire Spirit, Elemental Wild Shape, Wild Companion): label-only note "Costs N Wild Shape use(s)", or nothing since they draw from the existing tracker?
4. Spirit Totem option labels (Bear temp HP, Unicorn heal) and Guardian Spirit heal value: include or only the 1/SR tracker plus choice list?
5. Wildfire Spirit HP formula (5 + 5 x level) is from the stat block and is unverified in the class data fetched.


---
**Revision 2026-12-08:** owner decisions changed some dispositions in this matrix (Page 3 / Page 5 deferrals, optional-feature gating, removed standalone values, unlimited and per-use choices). See `DISPOSITION.md`; the as-built result for this class is in `AS-BUILT.md`.
