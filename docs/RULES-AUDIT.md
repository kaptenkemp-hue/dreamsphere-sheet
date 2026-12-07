# Rules database audit (second pass complete)

Scope (owner): every official WotC 2014-rules (5e) subclass in the database; no Unearthed Arcana, playtests, magazines, third-party or 2024-revision content.
Owner exclusions: **Way of the Cobalt Soul** (Monk) and **Knight of Solamnia** (Fighter) are not present (enforced by a test).
Sourcebook restriction: `js/config.js` -> `allowedBooks` (tested).

## Method
1. Pass 1 (one research pass per class): dnd5e.wikidot.com.
2. Pass 2 (independent, one pass per class): **5e.tools** raw data (`class-*.json` from the 5etools mirror), with Roll20/D&D Beyond as fallback. Every feature name and level, every subclass `source`/`grantLevel`, and every `page1` flag was re-checked against it; disagreements were fixed in the data.
3. Page numbers: all feature-level pages were removed (feature `source` is the book code only). A subclass-level page is kept only where 5e.tools' own `page` field confirms it; otherwise only the book code is shown. No page was guessed.

## What pass 2 changed (summary)
- **Artificer:** feature sources corrected ERLW -> TCoE (5e.tools files the class under Tasha's); added Artificer Specialist features 9 and 15 (hidden); optional Firearm Proficiency added; subclass pages corrected.
- **Barbarian:** Giant's Power -> "Giant Power"; Giant page confirmed (BGG p.11); 3 pages corrected.
- **Bard:** 3 subclass pages corrected.
- **Cleric:** added Channel Divinity: Turn Undead; Thunderous Strike -> Thunderbolt Strike (Tempest); Forge "Bonus Proficiency"; Order Domain re-attributed to TCoE; Blessed Strikes now replaces Divine Strike / Potent Spellcasting; 14 subclass pages confirmed.
- **Druid / Wizard:** subclass pages confirmed or corrected; no feature changes.
- **Fighter:** Battle Master "Maneuver Options" (TCoE optional) added; Psi Warrior page corrected.
- **Monk:** added Flurry of Blows / Patient Defense / Step of the Wind and Unarmored Movement Improvement; Four Elements disciplines named "Extra Elemental Discipline"; Elemental Attunement removed (not a feature in the source data); Kensei Agile Parry and Kensei's Shot added; Sun Soul re-attributed to XGtE; Hand of Healing/Harm spelling; pages corrected.
- **Paladin:** added Channel Divinity (3) and Aura Improvements (18, hidden); optional renamed "Channel Divinity: Harness Divine Power"; Crown "Unyielding Spirit"; Oathbreaker spells name; pages corrected.
- **Ranger:** Beast Master optional **Primal Companion** (replaces Ranger's Companion) added as a subclass-level optional; Deft Explorer / Favored Foe / Primal Awareness / Nature's Veil replacement mappings confirmed; 5 pages corrected.
- **Rogue:** added the second Expertise record (level 6); the seven formerly memory-only subclasses were checked; pages corrected.
- **Sorcerer:** optional Metamagic Options added; 6 subclass pages added.
- **Warlock:** Celestial Resilience spelling; Genie's Wrath and Bottled Respite added; 9 subclass pages added; Expanded Spell List level 1 confirmed.

## Items from the first audit
| Item | Status |
|---|---|
| Page numbers unverified | Resolved: unverifiable pages removed; remaining subclass pages are 5e.tools-confirmed |
| Rogue seven subclasses from memory | Resolved (see above), two small residuals below |
| Cleric Domain Spells level 1, Warlock Expanded Spell List level 1, Sorcerer level-1 grants | Resolved: 5e.tools places them in each subclass's first (level 1) entry. Domain Spells is not a separate record there, so this is "consistent with", not an independent per-feature confirmation |
| Divine Soul "Otherworldly Wings", Fathomless "Tentacle of the Deeps", Kensei names, Four Elements disciplines | Resolved against 5e.tools (names changed where it disagreed) |
| Optional-feature book attribution and replacements | Resolved against 5e.tools; Blessed Strikes and Primal Companion are now modelled as replacements |
| Ranger Primal Companion missing | Resolved (added) |
| Knight of Solamnia, Cobalt Soul | Excluded by owner decision |
| Barbarian Giant without page | Resolved (BGG p.11) |

## Closeout pass (full-file comparison)
The earlier 5e.tools fetches were truncated. The closeout downloaded the **complete** 5e.tools class files and compared every base and subclass feature (name and level), subclass source/page/grantLevel and feature book code **programmatically** for all 13 classes (2014-era entries only; XPHB, FRHoF, WoW, RHW, PSA/PSK, UA/AU and non-WotC sources ignored). Result: every feature name and level, every subclass choose-level and every subclass source/page matches. Changes made: Druid Circle of the Land: see the next paragraph; Purple Dragon Knight "Inspiring Surge" scale (1 ally, 2 allies at 18); Bladesinging page removed (5e.tools only confirms TCoE p.76; attribution stays SCAG).

Resolved by the full data: Fighter Rune Knight (all features), Psi Warrior; Barbarian Storm Herald parents and Path of the Giant ("Giant Power" is the 5e.tools name); Monk Mercy / Kensei / Four Elements names; Cleric Domain Spells (level 1 in every domain's first entry) and Blessed Strikes names per domain; Druid Spores (TCoE); Sorcerer late features and levels for all 8 origins; Warlock Genie levels 1/6/10/14 and Eldritch Versatility (TCoE); Rogue Inquisitive/Mastermind names and Steady Aim (TCoE); Paladin oaths; Ranger Roving/Tireless (TCoE names).

Exclusions verified by test: only PHB, DMG, XGtE, TCoE, SCAG, EGtW, VRGtR, MToF, GGtR, FToD, DSotDQ, BGG appear as sources. Nothing from the 2024 rules (XPHB), Heroes of Faerun, Plane Shift, Unearthed Arcana or third-party publishers. Purple Dragon Knight (Banneret) from SCAG is included (tested).

## Design decisions that remain (not data errors)
- Feature granularity: sub-options (Totem animals, Maneuvers, Metamagic and Invocation options, Hunter's Prey, Blade Flourishes, Tenets) are not listed; Page 1 shows the parent feature. Warlock Mystic Arcanum is one record with a scale. Expanded Spell List / Domain Spells are shown as their own Page 1 records (inside the first feature in the source data).
- Book attribution where a subclass is reprinted: Circle of Spores -> TCoE, Bladesinging -> SCAG, Storm Sorcery -> XGtE, Sun Soul -> XGtE. Matters only for `allowedBooks`.
- Names follow the 5e.tools data where it differs from memory; capitalisation of "Strength Before Death" / "Rage Beyond Death" follows the printed titles.
- Residual limit: this is a two-source cross-check (wikidot, then 5e.tools), not a read of the printed books.

## Circle of the Land (owner follow-up)
Checked against SRD/PHB-based sources (dnd5eapi.co 2014 data and the PHB text on dnd5e.wikidot.com; the printed book itself was not available). The subclass is chosen at Druid level 2 and grants **Bonus Cantrip** and **Natural Recovery** at 2. **Circle Spells** has no level of its own in the API; the text reads "At 3rd, 5th, 7th, and 9th level you gain access to circle spells connected to the land where you became a druid", and the spells are gated at Druid 3, 5, 7 and 9. Therefore the sheet shows Circle Spells from **level 3** with the reachable tier ("to 2nd lvl" at 3, "to 3rd lvl" at 5, "to 4th lvl" at 7, "to 5th lvl" at 9); nothing appears at level 2. This replaces the earlier 5e.tools-derived level 2 entry. Covered by tests.
