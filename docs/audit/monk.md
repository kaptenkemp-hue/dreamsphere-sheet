# Monk: Page 2 specialization audit

**Summary.** 73 rows. By Rep (a row can carry several codes): Rep 1 x7, Rep 2 x1, Rep 4/5 x6 (Four Elements disciplines checklist-or-write-in, Kensei weapons, Dedicated Weapon), Rep 6 x1, Rep 7 x25, Rep 8 x38. By Status: EXISTS-RETAIN 4, EXISTS-MODIFY 0, ADD 32, NONE 37. Main gaps: (1) Martial Arts die, Unarmored Movement, Deflect Missiles, Slow Fall and the Ki save DC reminder are missing as Rep 7 labels; (2) separate-pool trackers are missing: Wholeness of Body (1/LR), Hand of Ultimate Mercy (1/LR), Draconic Disciple (1/LR), Breath of the Dragon (PB/LR), Wings Unfurled (PB/LR), Aspect of the Wyrm (1/LR, or 3 ki); (3) Touch of Death temp HP field; (4) Perfect Self and Dedicated Weapon; (5) Four Elements discipline list (17, with level prerequisites). Everything else that spends ki shares the single Ki pool (already tracked).

Source data: 5e.tools `class-monk.json` and `optionalfeatures.json` (PHB, XGtE, SCAG, TCoE, FToD only). Existing data: `data/classes/monk.js`.

**Ki pool rule (applies to every Monk row below):** there is ONE shared Ki pool (points = monk level, from L2, SR; see base row "Ki"). Every "spend N ki" feature (Flurry of Blows, Patient Defense, Step of the Wind, Deflect Missiles catch, Stunning Strike, Diamond Soul, Empty Body, Quivering Palm, Focused Aim, Quickened Healing, Ki-Fueled Attack, and the subclass spends) draws from it and needs NO separate tracker. Only the features marked "separate pool" (own uses per rest) get their own tick circles. Ki save DC = 8 + PB + WIS mod.

## Base class

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Unarmored Defense | 1 | yes | 8 | none | AC 10 + DEX + WIS | None | NONE | Passive; AC is computed by the player on Page 1 |
| Martial Arts | 1 | yes | 7 | die label "Martial Arts: d_" | d4 (L1), d6 (L5), d8 (L11), d10 (L17) | None | ADD | Previously removed; die size is reused by Hand of Harm, Breath of the Dragon, One with the Blade etc. |
| Ki (point pool) | 2 | yes | 2 | Ki Points circles (up to 20) | = monk level, 2 (L2) ... 20 (L20) | SR (all points; 30 min meditation) | EXISTS-RETAIN | Existing tracker `Ki Points`, capacity level, SR. Shared pool for all ki spends |
| Ki (save DC reminder) | 2 | yes | 7 | label "Ki DC 8+PB+WIS" | formula, no number | None | ADD | Reminder only; not computed. Used by Stunning Strike, Quivering Palm, Dragon features, Searing Sunburst |
| Unarmored Movement | 2 | yes | 7 | label "Unarmored speed +__ ft" | +10 (L2), +15 (L6), +20 (L10), +25 (L14), +30 (L18) | None | ADD | Previously removed. Table values verified from class table |
| Unarmored Movement improvement | 9 | yes | 8 | none | wall/water movement | None | NONE | Passive; no resource |
| Flurry of Blows | 2 | yes | 8 | none (spends from Ki pool) | 1 ki: 2 unarmed strikes (bonus action) | None | NONE | Shares Ki pool; no separate tracker |
| Patient Defense | 2 | yes | 8 | none (spends from Ki pool) | 1 ki | None | NONE | Shares Ki pool |
| Step of the Wind | 2 | yes | 8 | none (spends from Ki pool) | 1 ki | None | NONE | Shares Ki pool; Wings Unfurled and Drunken Technique key off it |
| Deflect Missiles | 3 | yes | 7 | label "Reduce 1d10+DEX+level" | 1d10 + DEX mod + monk level; catch + throw 1 ki | None (uses reaction) | ADD | Level-dependent number; ki catch/throw draws from Ki pool |
| Slow Fall | 4 | yes | 7 | label "Fall dmg -5 x level" | 5 x monk level reduction | None (reaction) | ADD | Level-dependent number |
| Extra Attack | 5 | yes | 8 | none | 2 attacks | None | NONE | Passive |
| Stunning Strike | 5 | yes | 8 | none (spends from Ki pool; DC via Ki DC label) | 1 ki; CON save | None | NONE | Shares Ki pool |
| Ki-Empowered Strikes | 6 | yes | 8 | none | unarmed strikes magical | None | NONE | Passive |
| Evasion | 7 | yes | 8 | none | passive | None | NONE | Passive |
| Stillness of Mind | 7 | yes | 8 | none | action, unlimited | None | NONE | No resource |
| Purity of Body | 10 | yes | 8 | none | passive | None | NONE | Passive |
| Diamond Soul | 14 | yes | 8 | none (spends from Ki pool) | 1 ki reroll failed save; all saves proficient | None | NONE | Saving-throw proficiencies live on Page 1; reroll uses Ki pool |
| Timeless Body | 15 | yes | 8 | none | passive | None | NONE | Passive |
| Empty Body | 18 | yes | 8 | none (spends from Ki pool) | 4 ki invisible 1 min; 8 ki astral projection | None | NONE | Shares Ki pool |
| Perfect Self | 20 | yes | 7 | label "0 ki at init: regain 4" | regain 4 ki | Special: when you roll initiative with 0 ki | ADD | Reminder only; refills the Ki pool |
| Dedicated Weapon (TCoE optional) | 2 | yes | 5 | 1 write-in line "Dedicated weapon" | 1 weapon; rechosen after every SR/LR | Special (re-pick on SR/LR) | ADD | Selection of a simple/martial weapon without heavy/special; proficiency required |
| Ki-Fueled Attack (TCoE optional) | 3 | yes | 8 | none (Ki pool) | bonus-action attack after spending 1+ ki | None | NONE | Shares Ki pool |
| Quickened Healing (TCoE optional) | 4 | yes | 8 | none (Ki pool) | 2 ki: Martial Arts die + PB HP, action | None | NONE | Shares Ki pool; no "uses per rest" limit in text |
| Focused Aim (TCoE optional) | 5 | yes | 8 | none (Ki pool) | 1-3 ki, +2 attack per ki | None | NONE | Shares Ki pool |

## Way of the Open Hand (PHB, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Open Hand Technique | 3 | yes | 8 | none | on Flurry hit: prone (DEX save), push 15 ft (STR save), or no reactions | None | NONE | Per-hit option, no resource; DEX/STR save vs Ki DC |
| Wholeness of Body | 6 | yes | 1 + 7 | 1 tick circle + label "Heal 3 x level" | 1 use; heals 3 x monk level | LR | ADD | Separate pool (not ki); action |
| Tranquility | 11 | yes | 8 | none | sanctuary until next LR; DC 8+WIS+PB | LR (auto, end of long rest) | NONE | Automatic each long rest, no tracker; spell effect, DC formula matches Ki DC |
| Quivering Palm | 17 | yes | 1 (optional) + 8 | one tick "Vibrating target" optional; spend 3 ki from Ki pool | 3 ki to set; lasts days = monk level; 1 target at a time; failed CON = 0 HP, success 10d10 necrotic | Special | ADD | Optional: 1 circle to track the active vibration; ki spend uses Ki pool. Low priority |

## Way of Shadow (PHB, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Shadow Arts | 3 | yes | 8 | none (spends from Ki pool) | 2 ki: darkness, darkvision, pass without trace, silence; minor illusion cantrip | None | NONE | Spells themselves are Page 3 (these are ki-cast, not slots); shares Ki pool |
| Shadow Step | 6 | yes | 8 | none | bonus action teleport 60 ft dim/dark; advantage first melee attack | None (unlimited) | NONE | No resource |
| Cloak of Shadows | 11 | yes | 8 | none | action: invisible in dim/dark | None (unlimited) | NONE | No resource |
| Opportunist | 17 | yes | 8 | none | reaction melee attack | None (reaction) | NONE | No resource |

## Way of the Four Elements (PHB, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Disciple of the Elements / Elemental Disciplines known | 3, 6, 11, 17 | yes | 5 | write-in lines "Elemental Disciplines" | 1 (L3), 2 (L6), 3 (L11), 4 (L17) lines, PLUS Elemental Attunement (always known, not counted) | None | EXISTS-RETAIN | Existing `lines` spec with counts 1/2/3/4 matches the book (Attunement + 1 at L3; +1 at 6, 11, 17). Can swap one discipline on each new learn |
| Elemental Disciplines option list (17, PHB) | 3 | yes | 4 or 5 | write-in (recommended) OR checklist of 17 | Always: Elemental Attunement. No prerequisite: Fangs of the Fire Snake, Fist of Four Thunders, Rush of the Gale Spirits, Shape the Flowing River, Sweeping Cinder Strike, Unbroken Air, Water Whip. L6: Clench of the North Wind, Gong of the Summit. L11: Flames of the Phoenix, Mist Stance, Ride the Wind. L17: Breath of Winter, Eternal Mountain Defense, River of Hungry Flame, Wave of Rolling Earth | None | ADD | Decision for owner (see Questions): keep write-in lines vs add a 17-item checklist with level prerequisites |
| Elemental Attunement | 3 | yes | 8 | none (always known; can be written in line 0) | no ki cost for the Attunement effect itself | None | NONE | Always known; minor cantrip-like effect; no resource |
| Discipline ki cost / spell enhancement | 3, 5+ | yes | 7 | label "Max ki per spell: __" | max ki on a discipline spell: 3 (L5-8), 4 (L9-12), 5 (L13-16), 6 (L17-20) | None | ADD | Level-dependent cap on extra ki. Costs come from the Ki pool (no separate pool) |
| Extra Elemental Discipline | 6, 11, 17 | yes | 5 | covered by the lines above | +1 line each | None | EXISTS-RETAIN | Same selection list; not a separate row on the sheet |

## Way of the Drunken Master (XGtE, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Bonus Proficiencies | 3 | yes | 8 | none | Performance, brewer's supplies | None | NONE | Skill/tool proficiency, excluded |
| Drunken Technique | 3 | yes | 8 | none | on Flurry: Disengage + 10 ft speed | None | NONE | Passive rider on Flurry (Ki pool) |
| Leap to Your Feet (part of Tipsy Sway) | 6 | yes | 8 | none | stand for 5 ft movement | None | NONE | Passive |
| Redirect Attack (part of Tipsy Sway) | 6 | yes | 8 | none (spends from Ki pool) | 1 ki reaction | None | NONE | Shares Ki pool |
| Drunkard's Luck | 11 | yes | 8 | none (spends from Ki pool) | 2 ki cancels disadvantage | None | NONE | Shares Ki pool |
| Intoxicated Frenzy | 17 | yes | 7 | label "Flurry: up to 5 attacks" | 5 Flurry attacks (3 extra), each on a different target | None | ADD | Optional label; low priority |

## Way of the Kensei (XGtE, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Path of the Kensei: Kensei Weapons | 3, 6, 11, 17 | yes | 5 | write-in lines "Kensei Weapons" | 2 (L3: 1 melee + 1 ranged), 3 (L6), 4 (L11), 5 (L17) | None | EXISTS-RETAIN | Existing `lines` spec counts 2/3/4/5 matches book. Weapon proficiency itself excluded |
| Agile Parry | 3 | yes | 7 | label "Agile Parry +2 AC" | +2 AC until next turn | None | ADD | Optional label; low priority |
| Kensei's Shot | 3 | yes | 7 | label "Kensei's Shot +1d4" | +1d4 ranged damage, bonus action | None | ADD | Optional; no use count |
| One with the Blade | 6 | yes | 7 | label "+Martial Arts die (1 ki)" | 1 ki: extra damage = Martial Arts die; once per turn | None | ADD | Optional; uses Ki pool; die from Martial Arts label |
| Sharpen the Blade | 11 | yes | 7 | label "Blade bonus: 1-3 (ki spent)" | up to 3 ki: +1 to +3 attack/damage for 1 min | None | ADD | Optional recording of current bonus could be Rep 6; spends from Ki pool |
| Unerring Accuracy | 17 | yes | 8 | none | reroll a miss, once per turn | None | NONE | No resource |

## Way of the Sun Soul (XGtE, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Radiant Sun Bolt | 3 | yes | 7 | label "Sun Bolt d_ radiant" | Martial Arts die: d4 (L3), d6 (L5), d8 (L11), d10 (L17); 30 ft; 1 ki for 2 bonus-action bolts | None | ADD | Not a spell slot; spend from Ki pool. Optional |
| Searing Arc Strike | 6 | yes | 7 | label "Arc Strike max ki: level/2" | 2 ki base; max total ki = half monk level | None | ADD | Casts burning hands (Page 3 if needed); uses Ki pool |
| Searing Sunburst | 11 | yes | 7 | label "Sunburst 2d6 +2d6/ki (max 3)" | 2d6 radiant, +2d6 per ki (max 3 ki), CON save vs Ki DC | None | ADD | Optional; Ki pool |
| Sun Shield | 17 | yes | 7 | label "Sun Shield 5 + WIS" | radiant 5 + WIS mod on melee hit (reaction) | None | ADD | Optional; no resource |

## Way of the Long Death (SCAG, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Touch of Death | 3 | yes | 6 + 7 | variable field "Temp HP from Touch of Death" + label "Temp HP WIS + level" | temp HP = WIS mod + monk level (min 1) on reducing a creature to 0 within 5 ft | Special (when you drop a creature) | ADD | Value computed by player; field is for the current temp HP |
| Hour of Reaping | 6 | yes | 8 | none | action, 30 ft WIS save or frightened; unlimited | None | NONE | No resource; save vs Ki DC? Source text gives no DC wording; unverified, treat as Ki DC |
| Mastery of Death | 11 | yes | 8 | none (spends from Ki pool) | 1 ki: drop to 1 HP instead of 0 | None | NONE | Shares Ki pool |
| Touch of the Long Death | 17 | yes | 7 | label "2d10 necrotic per ki (1-10)" | 1-10 ki, 2d10 per ki, CON save | None | ADD | Optional; Ki pool |

## Way of Mercy (TCoE, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Implements of Mercy | 3 | yes | 8 | none | Insight, Medicine, herbalism kit, mask | None | NONE | Skill/tool proficiency, excluded |
| Hand of Healing | 3 | yes | 7 | label "Heal: Martial die + WIS" | 1 ki: heal = Martial Arts die + WIS mod; free when replacing a Flurry strike | None | ADD | Optional; Ki pool |
| Hand of Harm | 3 | yes | 7 | label "Harm: +Martial die + WIS" | 1 ki: extra necrotic = Martial Arts die + WIS mod; once per turn | None | ADD | Optional; Ki pool |
| Physician's Touch | 6 | yes | 8 | none | rider on Hand of Healing/Harm | None | NONE | Passive rider |
| Flurry of Healing and Harm | 11 | yes | 8 | none | free Healing/Harm inside Flurry of Blows; no WIS-mod use limit in the text | None | NONE | The brief's "WIS mod uses" does not match the 2014 text: no usage count exists, ki-free inside Flurry |
| Hand of Ultimate Mercy | 17 | yes | 1 | 1 tick circle | 1 use; 5 ki + restores 4d10 + WIS | LR | ADD | Separate use limit in addition to 5 ki from Ki pool |

## Way of the Astral Self (TCoE, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Arms of the Astral Self | 3 | yes | 7 | label "Arms: 1 ki, 10 min" | 1 ki; burst = 2 Martial Arts dice force; 10 minutes | None | ADD | Optional; Ki pool |
| Visage of the Astral Self | 6 | yes | 8 | none (spends from Ki pool) | 1 ki, 10 min | None | NONE | Shares Ki pool |
| Body of the Astral Self | 11 | yes | 7 | label "Deflect 1d10+WIS; +Martial die" | reaction reduce 1d10 + WIS (min 1); extra damage = Martial Arts die once per turn | None | ADD | No resource; optional label |
| Awakened Astral Self | 17 | yes | 8 | none (spends from Ki pool) | 5 ki; 10 min; +2 AC; 3 arm attacks | None | NONE | Shares Ki pool; no separate use limit |

## Way of the Ascendant Dragon (FToD, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Draconic Disciple | 3 | yes | 1 | 1 tick circle "Disciple reroll" | 1 use (reroll failed Intimidation/Persuasion, only counts once it converts failure to success) | LR | ADD | Separate use; damage-type change and language are passive/excluded |
| Breath of the Dragon | 3 | yes | 1 + 7 | PB tick circles + label "Breath: 2 x MA die; 3 x at L11" | PB uses; 2 Martial Arts dice (3 at L11, 4 at L17 with Ascendant Aspect + 1 ki); 20-ft cone or 30-ft line; DEX save vs Ki DC | LR; at 0 uses spend 2 ki for another use | ADD | PB uses is a separate pool, with 2 ki fallback from the Ki pool |
| Wings Unfurled | 6 | yes | 1 | PB tick circles | PB uses; fly speed = walking speed on Step of the Wind | LR | ADD | Separate pool; no ki fallback in text |
| Aspect of the Wyrm | 11 | yes | 1 | 1 tick circle | 1 use; 1 min aura 10 ft; extra use costs 3 ki | LR (or 3 ki) | ADD | Separate use limit plus ki fallback from the Ki pool |
| Ascendant Aspect | 17 | yes | 7 | label "Breath +1 ki: 4 x MA die" | +1 ki: 60-ft cone / 90-ft line, 4 Martial Arts dice; blindsight 10 ft; Wyrm burst 3d10 | None | ADD | Optional; Ki pool |

## Excluded features

- Monastic Tradition (L3): subclass acquisition.
- Ability Score Improvement (L4, 8, 12, 16, 19): administrative.
- Tongue of the Sun and Moon (L13): language.
- Bonus Proficiencies (Drunken Master, L3): skill and tool proficiency.
- Implements of Mercy (Mercy, L3): skill and tool proficiency.
- Kensei weapon proficiency, calligrapher's/painter's supplies (L3): proficiency.
- Minor illusion cantrip, darkness, darkvision, pass without trace, silence (Shadow Arts): spells (Page 3).
- Burning hands via Searing Arc Strike; sanctuary via Tranquility; astral projection via Empty Body: spells (Page 3).
- Draconic Disciple language (Draconic or other, L3): language.
- Forms of Your Astral Self; Origin tables (Ascendant Dragon, Mask): flavor.

## Questions for the owner

1. Four Elements: keep write-in lines only (existing, matches counts) or add a 17-item checklist with level prerequisites? Recommendation: write-in plus a printed option list.
2. Should Quivering Palm get an optional "target vibrating" circle (Rep 1), or stay Rep 8?
3. Should every subclass ki-spend damage label (Rep 7) be added, or only level-scaling ones (Martial Arts die, Unarmored Movement, Deflect Missiles, Slow Fall)? Rows with only small formula labels are marked low priority in Notes.
4. Hour of Reaping: 5e.tools text states WIS save without naming a DC; confirm treating it as Ki DC (unverified).
5. Optional Dedicated Weapon: write-in line, or leave it as a Page 1 note only?


---
**Revision 2026-12-08:** owner decisions changed some dispositions in this matrix (Page 3 / Page 5 deferrals, optional-feature gating, removed standalone values, unlimited and per-use choices). See `DISPOSITION.md`; the as-built result for this class is in `AS-BUILT.md`.
