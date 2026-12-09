# Page 2 audit: Bard (base class + 8 colleges)

39 feature rows (combined-Rep rows counted under each code). By Rep: 1 = 11, 3 = 1, 4 = 2, 6 = 1, 7 = 10, 8 = 16 (Reps 2 and 5 unused). By Status: EXISTS-RETAIN 1 (Swords Fighting Style), EXISTS-MODIFY 2 (Bardic Inspiration recharge LR until L5 then SR/LR; Font of Inspiration tag), ADD 20, NONE 16. Main gaps: (1) many college once-per-rest trackers are missing (Enthralling Performance, Mantle of Majesty, Unbreakable Majesty, Words of Terror, Mantle of Whispers, Shadow Lore, Performance of Creation, Animating Performance, Universal Speech, Spirit Session) plus Infectious Inspiration (CHA mod, LR); (2) die and value labels missing (Song of Rest die, Psychic Blades dice, Mantle of Inspiration temp HP, Spiritual Focus d6); (3) Bardic Inspiration recharge is wrong below L5; (4) Spirits Tales from Beyond selection/recording; (5) college features that spend BI (Cutting Words, Peerless Skill, Combat Inspiration, Unsettling Words, Blade Flourish) need no own tracker.

Sources: 5e.tools class-bard.json (PHB, XGE, TCE, VRGR entries only; XPHB Dance/Glamour/Lore/Valor, FRHoF Moon and RHW Spirits ignored). Existing data: `data/classes/bard.js` has one class tracker (Bardic Inspiration, mod CHA min 1, rest `SR/LR`, die scale) and one subclass selection (Swords `style`, Dueling / Two-Weapon Fighting). No other Bard specializations exist.

Key rule: Bardic Inspiration is ONE shared pool (CHA mod, min 1). Cutting Words, Peerless Skill, Combat Inspiration, Mantle of Inspiration, Psychic Blades, Blade Flourish, Unsettling Words, Tales from Beyond all spend from it and need no tracker of their own. Recharge is LR before L5; SR/LR from L5 (Font of Inspiration, all uses on either rest), so the existing `rest: "SR/LR"` is wrong for L1-4.

## Base class

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Bardic Inspiration | 1, 5, 10, 15 | yes | 3 | Dice pool tracker: CHA-mod circles + die label | Uses: CHA mod (min 1). Die d6 (L1), d8 (L5), d10 (L10), d12 (L15) | LR (L1-4); SR/LR from L5 | EXISTS-MODIFY | Current entry has `rest: "SR/LR"` for all levels. Change to LR at L1-4 and SR/LR from L5. The tracker is the shared pool for every college spend. |
| Font of Inspiration | 5 | yes | 7 | Recharge tag on the BI tracker ("SR/LR from L5") | Regain all uses on SR or LR | SR/LR (all on either) | EXISTS-MODIFY | Folded into BI row; no separate tracker. |
| Superior Inspiration | 20 | yes | 7 | Reminder on the BI tracker ("L20: +1 on initiative if 0 left") | Regain 1 use | Special: when you roll initiative with 0 uses left | ADD | Not a separate resource. |
| Jack of All Trades | 2 | yes | 7 | Value label "+1/2 PB, non-prof checks" | Half PB rounded down: +1 (PB 2-3), +2 (PB 4-5), +3 (PB 6) | None | ADD | Low priority; a PB-derived reminder only, nothing enforced. See questions. |
| Song of Rest | 2, 9, 13, 17 | yes | 7 | Die label "Song of Rest: dX" | d6 (L2), d8 (L9), d10 (L13), d12 (L17) | None | ADD | Passive extra healing on short rest. Previously removed by the old rule; reinstate as a die label. |
| Countercharm | 6 | yes | 8 | none | At-will action; 30 ft; to end of next turn | None | NONE | No resource or choice. |
| Magical Inspiration (TCoE optional) | 2 | yes | 8 | none | Uses the BI die on an ally's healing or damage spell | None | NONE | Uses BI pool; no extra tracker. |
| Bardic Versatility (TCoE optional) | 4, 8, 12, 16, 19 | yes | 8 | none | Swap one Expertise skill or one cantrip when you gain an ASI | None | NONE | Edits skills/cantrips only (Page 1 / Page 3). |

## College of Lore (PHB, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Cutting Words | 3 | yes | 8 | none (spends from the BI pool) | Reaction; 60 ft; subtract BI die | Uses BI pool | NONE | Answer to brief: does NOT need its own tracker; draws on shared BI uses. |
| Peerless Skill | 14 | yes | 8 | none (spends from the BI pool) | Add BI die to own ability check | Uses BI pool | NONE | Same pool as BI. |

## College of Valor (PHB, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Combat Inspiration | 3 | yes | 8 | none | Recipient's BI die: +damage or +AC (reaction) | Uses ally's BI die | NONE | No resource of its own; the die belongs to the ally. |
| Extra Attack | 6 | yes | 8 | none | 2 attacks per Attack action | None | NONE | Passive. |
| Battle Magic | 14 | yes | 8 | none | Bonus-action weapon attack after casting a bard spell with your action | None | NONE | At will, no resource. |

## College of Glamour (XGtE, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Mantle of Inspiration | 3 | yes | 7 | Value label "Mantle: N temp HP, CHA mod targets" | Costs 1 BI use (bonus action). Temp HP 5 (L3), 8 (L5), 11 (L10), 14 (L15). Targets: CHA mod (min 1) | Uses BI pool | ADD | Answer to brief: uses are the shared BI pool, no own tracker; the temp-HP value is the label. |
| Enthralling Performance | 3 | yes | 1 | 1 tick circle | 1 use (targets: CHA mod, min 1) | SR/LR (regain on SR or LR) | ADD | |
| Mantle of Majesty | 6 | yes | 1 | 1 tick circle | 1 use (free Command each turn for 1 minute) | LR | ADD | |
| Unbreakable Majesty | 14 | yes | 1 | 1 tick circle | 1 use | SR/LR (regain on SR or LR) | ADD | |

## College of Swords (XGtE, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Fighting Style | 3 | yes | 4 | Selection checklist, pick 1: Dueling (PHB), Two-Weapon Fighting (PHB) | 1 pick; only these two options in XGtE | None | EXISTS-RETAIN | Matches the current `style` entry. |
| Blade Flourish | 3 | yes | 8 | none (options chosen at time of use; spends BI pool) | Walking speed +10 ft on Attack action. One flourish per turn: Defensive, Mobile, Slashing (extra damage = BI die roll) | Uses BI pool | NONE | The three flourishes are not a per-character selection. See questions. |
| Master's Flourish | 14 | yes | 7 | Reminder "Flourish: free d6 instead of BI" | d6, no BI use spent | None | ADD | Optional; could instead be NONE. |
| Extra Attack | 6 | yes | 8 | none | 2 attacks per Attack action | None | NONE | Passive. |

## College of Whispers (XGtE, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Psychic Blades | 3 | yes | 7 | Damage-dice label "Psychic Blades: NdN" | Costs 1 BI use, once per round. 2d6 (L3), 3d6 (L5), 5d6 (L10), 8d6 (L15) | Uses BI pool | ADD | Shared BI pool; no tracker. |
| Words of Terror | 3 | yes | 1 | 1 tick circle | 1 use | SR/LR (regain on SR or LR) | ADD | |
| Mantle of Whispers | 6 | yes | 1 | 1 tick circle (labelled "shadow captured") | 1 capture per rest | SR/LR (regain on SR or LR) | ADD | A captured shadow is also lost on a LR. Circle shows whether the shadow is held / used. |
| Shadow Lore | 14 | yes | 1 | 1 tick circle | 1 use | LR | ADD | |

## College of Creation (TCoE, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Mote of Potential | 3 | yes | 8 | none (gives the BI die an extra effect) | Effect scales with the BI die number | Uses the BI die being granted | NONE | Free with BI; no resource. |
| Performance of Creation | 3, 6, 14 | yes | 1 + 7 | 1 tick circle + label "max N gp, size" | 1 use. Max item value 20 gp x bard level. Size Medium (L3), Large (L6), Huge (L14). Lasts PB hours. Extra uses by expending a spell slot of 2nd+ | LR | ADD | Slot expenditure is tracked on Page 3. |
| Animating Performance | 6 | yes | 1 | 1 tick circle | 1 use. Extra uses by expending a spell slot of 3rd+ | LR | ADD | Dancing Item HP / stat block: see questions. |
| Creative Crescendo | 14 | yes | 7 | Value label "Items: CHA mod (min 2)" | CHA mod (min 2) items at once | None (rides on Performance of Creation) | ADD | |

## College of Eloquence (TCoE, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Silver Tongue | 3 | yes | 8 | none | Persuasion/Deception d20 of 9 or lower treated as 10 | None | NONE | Passive skill-check effect. |
| Unsettling Words | 3 | yes | 8 | none (spends from the BI pool) | 1 BI use, bonus action, 60 ft; target subtracts die from its next save | Uses BI pool | NONE | Shared BI pool; no tracker. |
| Unfailing Inspiration | 6 | yes | 8 | none | Ally keeps a BI die after a failed roll | None | NONE | Passive. |
| Universal Speech | 6 | yes | 1 | 1 tick circle | 1 use; up to CHA mod (min 1) creatures, 1 hour; extra uses by expending any spell slot | LR | ADD | Slot expenditure is on Page 3. |
| Infectious Inspiration | 14 | yes | 1 | CHA-mod tick circles | CHA mod (min 1) uses; free BI die, no BI use spent | LR | ADD | Separate pool from BI (explicitly "without expending any of your Bardic Inspiration uses"). |

## College of Spirits (VRGtR, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Guiding Whispers | 3 | yes | 8 | none | Free guidance cantrip, 60 ft | None | NONE | Cantrip (Page 3). |
| Spiritual Focus | 3, 6 | yes | 7 | Damage-dice label "Spirit focus: +d6" from L6 | +d6 to one damage or healing roll of a spell cast through the focus (L6+) | None | ADD | Focus options (candle, crystal ball, skull, spirit board, tarokka deck) are equipment: not shown. |
| Tales from Beyond | 3 | yes | 4 + 6 | Selection checklist of the six tales (circle the tale currently held) plus a write-in field for the rolled value | 1 BI use per roll; roll the BI die on the Spirit Tales table; only 1 tale held. Tales: Clever Animal, Renowned Duelist, Beloved Friends, Runaway, Avenger, Traveler (per 5e.tools; table shows six entries, d6-based) | Uses BI pool; tale is lost after SR/LR or when re-rolled | ADD | Verify table rows 1-6 against the book before building: rows beyond the die size are unverified. |
| Spirit Session | 6 | yes | 1 | 1 tick circle | 1 use; ritual of 1 hour, up to PB creatures; learn 1 divination or necromancy spell until the next LR | LR | ADD | The temporary spell is a Page 3 entry. |
| Mystical Connection | 14 | yes | 8 | none | Roll twice on the Spirit Tales table and choose | None | NONE | Passive improvement of Tales from Beyond. |

## Excluded features

- Spellcasting (L1): spellcasting, Page 3.
- Bard College (L3 and L6/L14 placeholders): subclass acquisition, administrative.
- Ability Score Improvement (L4, 8, 12, 16, 19): administrative.
- Expertise (L3, L10): skill proficiency, Page 1.
- Magical Secrets (L10, 14, 18): spells, Page 3.
- Lore: Bonus Proficiencies (L3, three skills); Additional Magical Secrets (L6, spells).
- Valor: Bonus Proficiencies (L3, armor, shields, martial weapons).
- Swords: Bonus Proficiencies (L3, medium armor, scimitar).
- Spirits: Guiding Whispers is a cantrip (Rep 8 above, shown for completeness).

## Questions for the owner

1. Bardic Inspiration: show the L1-4 versus L5+ recharge split as a single "LR (SR/LR from L5)" tag, or let the label change with level? Current data says SR/LR throughout, which is wrong below L5.
2. Jack of All Trades (+1/2 PB) as a level-based label: wanted, or leave it on Page 1 only (Rep 8)? It does not follow from any ability score.
3. Swords Blade Flourish: reminder of the three flourish options (Defensive, Mobile, Slashing) for table use, or leave as Rep 8?
4. Creation Animating Performance: a Rep 6 field for the Dancing Item's current HP? Its HP formula was not verified from the stat block here; treated as low priority.
5. Spirits Tales from Beyond: is a "held tale" checklist wanted, or only the write-in recording field?
6. Mantle of Whispers: one tick circle for "shadow captured / used", or leave it as a plain 1/SR-LR tracker?


---
**Revision 2026-12-08:** owner decisions changed some dispositions in this matrix (Page 3 / Page 5 deferrals, optional-feature gating, removed standalone values, unlimited and per-use choices). See `DISPOSITION.md`; the as-built result for this class is in `AS-BUILT.md`.
