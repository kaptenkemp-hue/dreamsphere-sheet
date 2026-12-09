# Artificer: Page 2 specialization audit

Source data: 5e.tools `class-artificer.json` (TCE entries only; EFA/RHW subclasses ignored per brief) and `data/classes/artificer.js`. Current data: 3 base specializations (Infusions Known lines, Infused Items tracker, Flash of Genius) plus Alchemist (Restorative Reagents), Armorer (Defensive Field, Guardian Pull), Battle Smith (Arcane Jolt). Artillerist has none.

**Summary.** 50 rows (base 17, Alchemist 6, Armorer 12, Artillerist 8, Battle Smith 7). Status: EXISTS-RETAIN 5, EXISTS-MODIFY 2, ADD 22, NONE 21. Rep (primary, approximate; combined rows count once): Rep 1 about 12, Rep 4 2, Rep 5 1, Rep 6 2, Rep 7 about 12, Rep 8 21; Rep 2 and 3 none. Main gaps: (1) Experimental Elixir has no tracker (1 / 2 / 3 elixirs by level, plus slot-created extras) and no "effect rolled" write-in; (2) Chemical Mastery (greater restoration and heal, once each per LR) and Eldritch Cannon (1 free use per LR, cannon HP = 5 x level variable field, cannon type selection) have nothing on Page 2; (3) Spell-Storing Item (2 x INT mod, min 2 uses) and Magical Tinkering (INT mod objects) are not tracked; (4) Armorer's Armor Model (Guardian/Infiltrator) selection and the Guardian Pull/Defensive Field entries need review (Defensive Field and Guardian Pull exist; Defensive Field belongs to the Guardian model only, and the L9 +2 Infused Items increase is missing); (5) Battle Smith Arcane Jolt dice label (2d6 -> 4d6 at 15) and Steel Defender HP field are missing; Infused Items capacity should not change for non-Armorers but Armorer L9 adds +2.

Notes on the existing infusions: 5e.tools table confirms Infusions Known 4 (L2), 6 (L6), 8 (L10), 10 (L14), 12 (L18) and Infused Items 2 (L2), 3 (L6), 4 (L10), 5 (L14), 6 (L18), matching current data. Replicate Magic Item, Enhanced Arcane Focus, Homunculus Servant, etc. are infusion OPTIONS: the player writes them into the Infusions Known lines (Rep 5); no per-infusion checklist is proposed (the full list is long, ~16 base infusions, with level prerequisites; verify against `optionalfeatures.json` if a checklist is later wanted: unverified here).

## Base class

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Magical Tinkering | 1 | Yes | 1 | Tick circles for objects currently carrying a property (INT mod); optional "INT mod" label | INT mod (min 1) objects at one time | None (a cap, oldest effect ends when exceeded) | ADD | Not a rest-based use; circles are "objects enchanted now". Low priority; could be Rep 7 "INT mod objects" instead (see questions) |
| Spellcasting | 1 | No | 8 | Page 3 | n/a | None | NONE | Excluded (spell feature); includes tools-as-focus rule |
| Infuse Item (Infusions Known) | 2 | Yes | 5 | Write-in lines for known infusions | 4 (L2), 6 (L6), 8 (L10), 10 (L14), 12 (L18) | None (replace one on level-up) | EXISTS-RETAIN | Includes Replicate Magic Item and every infusion chosen; options not listed individually |
| Infuse Item (Infused Items) | 2 | Yes | 1 | Tick circles for items currently infused | 2 (L2), 3 (L6), 4 (L10), 5 (L14), 6 (L18); +2 for Armorer L9 (see Armorer) | LR (infuse after a long rest; infusion persists) | EXISTS-RETAIN | Pool 2 of 2 is correct as a count of items. Not a use/rest tracker strictly; keep as is |
| Replicate Magic Item (infusion) | 2 | No | 8 | Covered by Infusions Known write-in lines | n/a | None | NONE | Infusion option, not a separate feature. Noted because the brief names it |
| Artificer Specialist | 3 | No | 8 | Subclass acquisition | n/a | None | NONE | Administrative |
| The Right Tool for the Job | 3 | Yes | 8 | None | n/a | None | NONE | 1 hour to create one set of artisan's tools; no uses or choices tracked (tools vanish when re-used). Optional Rep 7 label unnecessary |
| Ability Score Improvement | 4, 8, 12, 16, 19 | No | 8 | none | n/a | None | NONE | Administrative |
| Artificer Specialist feature | 5, 9, 15 | No | 8 | See subclass tables | n/a | None | NONE | Administrative placeholder |
| Tool Expertise | 6 | Yes | 8 | None | n/a | None | NONE | Excluded (tool proficiency / expertise) |
| Flash of Genius | 7 | Yes | 1 | Tick circles labelled INT mod | INT mod (min 1) | LR | EXISTS-RETAIN | Reaction, add INT mod to a check or save within 30 ft; consider Rep 7 label "+INT to roll" |
| Magic Item Adept | 10 | Yes | 7 | Short label "Attune max 4" (optional) | 4 attuned items | None | ADD | Optional; attunement cap is a number the player tracks. Crafting time/cost: passive |
| Spell-Storing Item | 11 | Yes | 1 + 6 | Tick circles for uses left plus one write-in field for the stored spell | 2 x INT mod uses (min 2) | LR (re-store each LR; uses are lost if re-stored) | ADD | Stored spell is a 1st/2nd-level, 1-action artificer spell (spell content: a plain write-in name, not Page 3). Circles count total uses available per storing |
| Magic Item Savant | 14 | Yes | 7 | Short label "Attune max 5" (optional) | 5 attuned items | None | ADD | Merge with Magic Item Adept/Master as one "Attunement max" label that scales 3 (default), 4 (L10), 5 (L14), 6 (L18) |
| Magic Item Master | 18 | Yes | 7 | Short label "Attune max 6" (optional) | 6 attuned items | None | ADD | Same combined label as above |
| Soul of Artifice | 20 | Yes | 7 | Short label "+1 save per attuned item" (and "end infusion: 1 HP" is a reaction with no tracker) | +1 to all saves per attuned magic item (max = 6) | None | ADD | Reaction to drop to 1 HP by ending an infusion has no use limit, so no tracker |
| Firearm Proficiency (optional) | 1 | Yes | 8 | None | n/a | None | NONE | Excluded (weapon proficiency, optional rule) |

## Alchemist (TCoE p.14, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Tool Proficiency | 3 | Yes | 8 | None | n/a | None | NONE | Excluded (tool proficiency) |
| Alchemist Spells | 3 | Yes | 8 | Page 3 | n/a | None | NONE | Excluded (always-prepared spells) |
| Experimental Elixir | 3 | Yes | 1 + 7 | Tick circles for elixirs made at the last LR plus a "slot elixirs extra" free write-in line is not needed; label "d6 roll" | 1 (L3), 2 (L6), 3 (L15) elixirs per LR; extra elixirs by spending a 1st+ slot (unlimited by count) | LR (elixir lasts until drunk or next LR) | ADD | 6-row effect table (healing 2d4+INT, +10 ft speed, +1 AC, d4 attack/saves, fly 10 ft, alter self): optional write-in for the rolled effect per flask. Not currently tracked |
| Alchemical Savant | 5 | Yes | 7 | Label "+INT to roll" (healing/acid/fire/necrotic/poison, one roll) | +INT mod (min +1) | None | ADD | Value from ability modifier; passive but table-useful. Low priority |
| Restorative Reagents | 9 | Yes | 1 (+7) | Tick circles for free lesser restoration casts; label "2d6+INT temp HP" | INT mod (min 1) uses of lesser restoration; temp HP 2d6 + INT mod per elixir drunk | LR | EXISTS-RETAIN | Current tracker covers the lesser restoration uses; the temp HP part is a passive amount (label optional) |
| Chemical Mastery | 15 | Yes | 1 | Two tick circles: greater restoration, heal | 1 each (2 total) | LR | ADD | Resistance (acid/poison) and poison immunity are passive (Rep 8). Casting spells: spell exclusion applies only to lists, but uses are non-slot features |

## Armorer (TCoE p.15, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Tools of the Trade | 3 | Yes | 8 | None | n/a | None | NONE | Excluded (armor and tool proficiency) |
| Armorer Spells | 3 | Yes | 8 | Page 3 | n/a | None | NONE | Excluded |
| Arcane Armor | 3 | Yes | 8 | None | n/a | None | NONE | Always-on state; no resource. Covered by Armor Model |
| Armor Model | 3 | Yes | 4 | Selection circles: Guardian / Infiltrator (TCoE) | 1 choice, changeable after SR or LR | None | ADD | Model grants a special weapon (Thunder Gauntlets or Lightning Launcher), 1d8 thunder / 1d6 lightning (+1d6 once per turn) and an INT-based attack option; optional Rep 7 label for the weapon dice |
| Guardian model features (Thunder Gauntlets 1d8; Defensive Field) | 3 | Yes | 7 | Label "Thunder 1d8" (model-dependent) | 1d8 thunder | None | ADD | Optional; shown only to explain the chosen model |
| Defensive Field | 3 | Yes | 1 + 6 | Tick circles for uses; plus optional "temp HP = level" label | PB uses; temp HP = artificer level | LR | EXISTS-RETAIN | Guardian model only (bonus action). Retain; consider adding label "Temp HP = level" (Rep 7) |
| Infiltrator model features (Lightning Launcher 1d6 + 1d6; Powered Steps; Dampening Field) | 3 | Yes | 7 | Label "Lightning 1d6+1d6" | 1d6 (+1d6 once per turn) | None | ADD | Optional; speed +5 and Stealth advantage are passive |
| Extra Attack | 5 | Yes | 8 | None | n/a | None | NONE | Passive |
| Armor Modifications | 9 | Yes | 7 | Increase Infused Items by 2 (armor, boots, helmet, weapon) | +2 infused items (Armorer only) | LR (with Infuse Item) | ADD | Modify Infused Items capacity at L9 for this subclass: 4+2=6 at L10, 7 at L14, 8 at L18; unverified as an engine feature (see questions) |
| Guardian (Perfected Armor) | 15 | Yes | 1 | Tick circles | PB uses | LR | EXISTS-MODIFY | Current label is "Guardian Pull": correct tracker, but it is a Guardian-model-only feature (pull Huge or smaller creature 25 ft, Strength save, reaction) |
| Infiltrator (Perfected Armor) | 15 | Yes | 8 | None | n/a | None | NONE | Passive glimmer/damage effect, no resource |
| Perfected Armor | 15 | Yes | 8 | None | n/a | None | NONE | Container feature; see the two model rows |

## Artillerist (TCoE p.17, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Tool Proficiency | 3 | Yes | 8 | None | n/a | None | NONE | Excluded (tool proficiency) |
| Artillerist Spells | 3 | Yes | 8 | Page 3 | n/a | None | NONE | Excluded |
| Eldritch Cannon (creation) | 3 | Yes | 1 | One tick circle (free creation); a second creation needs a slot | 1 per LR (or expend a 1st+ slot; 2 cannons at L15) | LR | ADD | Create Small or Tiny cannon as an action; lasts 1 hour; not re-creatable while it exists |
| Eldritch Cannon (type) | 3 | Yes | 4 | Selection circles: Flamethrower / Force Ballista / Protector (TCoE) | 1 choice per creation | None | ADD | Chosen at the time of creation; options 2d8 fire (DEX save), 2d8 force ranged, 1d8 + INT temp HP; Explosive Cannon adds +1d8 |
| Eldritch Cannon (hit points) | 3 | Yes | 6 | Variable field "Cannon HP ___ / 5 x level" | 5 x artificer level (AC 18) | None | ADD | Low priority candidate; one field for each cannon at L15 (two cannons); mending restores 2d6 |
| Arcane Firearm | 5 | Yes | 7 | Label "+1d8 to a spell damage roll" | d8 (always) | None | ADD | Bonus once per spell cast through the wand, staff or rod; recarve on LR |
| Explosive Cannon | 9 | Yes | 7 | Label "Cannon +1d8; detonate 3d8" | +1d8 cannon damage; detonate 3d8 force (20 ft, DEX save) | None | ADD | Detonation ends the cannon; no extra resource |
| Fortified Position | 15 | Yes | 7 | Label "2 cannons" | 2 cannons at once | None | ADD | Cover within 10 ft is passive; creating two uses the same action, not the same slot |

## Battle Smith (TCoE p.18, chosen at level 3)

| Feature | Lvl | On Page 1 now | Rep | Proposed Page 2 representation | Capacity / scaling | Recharge | Status | Notes / reason for exclusion |
|---|---|---|---|---|---|---|---|---|
| Tool Proficiency | 3 | Yes | 8 | None | n/a | None | NONE | Excluded (tool proficiency) |
| Battle Smith Spells | 3 | Yes | 8 | Page 3 | n/a | None | NONE | Excluded |
| Battle Ready | 3 | Yes | 8 | None | n/a | None | NONE | Martial weapon proficiency (excluded) plus INT for magic weapon attacks: passive. Optional Rep 7 "attack with INT" not needed |
| Steel Defender | 3 | Yes | 6 | Variable field "Defender HP ___" | 2 + INT mod + 5 x artificer level (stat block; unverified here); AC 15; PB-scaled | None | ADD | Low priority candidate; revive costs a 1st+ slot; new one each LR |
| Extra Attack | 5 | Yes | 8 | None | n/a | None | NONE | Passive |
| Arcane Jolt | 9 | Yes | 1 + 7 | Tick circles + die label | INT mod (min 1) uses, max once per turn; 2d6 (L9), 4d6 (L15) | LR | EXISTS-MODIFY | Tracker exists; add die label "2d6" / "4d6" (L15 via Improved Defender) |
| Improved Defender | 15 | Yes | 7 | Label "Jolt 4d6" | 4d6 jolt; defender +2 AC; Deflect Attack 1d4 + INT force | None | ADD | Merge into the Arcane Jolt die label; no new tracker |

## Excluded features
- Spellcasting (L1): spell feature, Page 3.
- Alchemist Spells, Armorer Spells, Artillerist Spells, Battle Smith Spells (L3): always-prepared spells, Page 3.
- Tool Expertise (L6): tool proficiency bonus, excluded.
- Tool Proficiency (Alchemist, Artillerist, Battle Smith, L3) and Tools of the Trade (Armorer, L3): proficiency, Page 2 proficiency boxes.
- Firearm Proficiency (optional, L1): weapon proficiency.
- Artificer Specialist, Artificer Specialist feature (L3, 5, 9, 15): administrative.
- Ability Score Improvement (L4, 8, 12, 16, 19): administrative.
- Extra Attack (Armorer, Battle Smith, L5), Arcane Armor, Perfected Armor and Infiltrator (Armorer), Battle Ready, Dampening Field, Powered Steps: passive or always-on, no resource.
- Magic Item Adept/Savant/Master crafting benefits: passive.

## Questions for the owner
1. Should magic item attunement limits (3 default, 4 at L10, 5 at L14, 6 at L18; Soul of Artifice +1 save per attuned item) be shown as a short label, or left to Page 1 / equipment?
2. Magical Tinkering: tick circles for "objects enchanted now" (INT mod) or a Rep 7 label only?
3. Eldritch Cannon HP (5 x level) and Steel Defender HP: add the low-priority variable-value fields? If yes, two fields at L15 for the cannons?
4. Experimental Elixir: tick circles (1/2/3) only, or also a write-in per elixir for the rolled effect and a spell-slot extra count?
5. Armor Modifications: should the Armorer's Infused Items tracker gain +2 at L9 (a subclass override of the base tracker), and should Defensive Field be shown only when Guardian is chosen?
6. Infusion option list (Replicate Magic Item and the rest): keep as write-in lines (proposed) or add a checklist of the TCoE infusions with level prerequisites?
7. Unverified items: Steel Defender stat-block HP formula (2 + INT + 5 x level) and Eldritch Cannon type damage values were read from memory of the stat block, not from the downloaded feature text; the 5e.tools file stores them in tables not flattened here.


---
**Revision 2026-12-08:** owner decisions changed some dispositions in this matrix (Page 3 / Page 5 deferrals, optional-feature gating, removed standalone values, unlimited and per-use choices). See `DISPOSITION.md`; the as-built result for this class is in `AS-BUILT.md`.
