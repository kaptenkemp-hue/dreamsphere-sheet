# Page 2 specializations: third-round report (awaiting owner approval; not committed, not deployed)

Earlier rounds: `DISPOSITION.md`, `AS-BUILT.md` (regenerated), `PAGE3-DEFERRED.md` (spell-cast classification approved; unchanged), `PAGE5-COMPANIONS.md`.

## 1. Optional features (implemented)
One checkbox per optional feature. Enabling one never enables another. A feature that replaces an original hides the original and its Page 2 specialization (`of:`) on both pages from the same state and class data; additive options hide nothing; a replacement takes effect only once its own level is reached. Ranger's bundled explorer checkbox is split (Deft Explorer, Roving, Tireless). Tests: Tireless alone suppresses nothing; Deft Explorer hides Natural Explorer on both pages and nothing else; Favored Foe hides Favored Enemy on both pages (lines gone, tracker present); typed text returns when the option is switched off; Blessed Strikes replaces Divine Strike, Harness Divine Power does not. Old shared links that used the bundled id keep Deft Explorer and drop the others.

## 2. Conditional class options (reviewed)
- **Removed:** the five specific Warlock invocation trackers (Cloak of Flies, Tomb of Levistus, Gift of the Protectors, Protection and Bond of the Talisman) and the automatic Superior Technique die and maneuver line.
- **Added, manual:** `Invocation use` rows beside the Warlock's Invocations (blank name field plus 6 tick marks; 2 rows from level 5, 3 from level 12) and one `Style option use` row for Fighters while Tasha's fighting-style options are on (blank name plus 3 marks). Nothing is assumed chosen, nothing is a digital selection.
- **Other optional selections reviewed, no change:** Armorer Defensive Field and Guardian Pull are named Armorer features (the model is changeable each rest), now labelled "Guardian"; Rune Uses, Arcane Shot uses and Superiority Dice belong to acquired features; Totem, Hunter, Dragon, Genie, Metamagic, Maneuver and Elemental Discipline choices carry no resource pools. Tasha's optional features that bring their own uses (Harness Divine Power, Favored Foe, Tireless, Nature's Veil) are explicitly enabled by the player.
- Known limitation: the manual rows are placed by the packer, not always directly next to the Invocations list.

## 3. Page 1 values (implemented; layout unchanged)
Added and verified against the 2014 text: Divine Strike dice (nine domains), Improved Critical (19-20) and Superior Critical (18-20), Psychic Blades (Whispers and Soulknife), Mantle of Inspiration temp HP, Gathered Swarm, Planar Warrior, Dreadful Strikes, Radiant Sun Bolt, Guardian Coil, Starry Form, Elemental Cleaver. Skipped (flat or ability-dependent): Survivor, Dark One's Blessing, Slayer's Prey, Improved Divine Smite, Storm Aura. Details: `PAGE1-VALUES.md`.

## 4. Spell-cast classification
Approved; record preserved.

## 5. Overflow
After the replacement and conditional-tracker changes: **0 overflow** in 8,424 default-option builds and **0 in 8,424 builds with every optional feature on** (every pair and triple of distinct classes among the three heaviest subclasses of each class, level 20; `tools/crowd-search.js`). Also 0 of 262 single class/subclass builds and 0 of 84 earlier combinations. The previously overflowing Rune Knight / Hunter / Fiend build now fits with every optional feature on (`screens/v-rune-hunter-fiend-all-optional.png`), because Favored Enemy and Natural Explorer are suppressed by Favored Foe and Deft Explorer. No content was moved, no eligibility tag removed, no selection count reduced, no text below the floors. **Remaining overflow: none found.** The compact and flow layouts from round two remain as safeguards.

## 6. Verification
- Regression: **1,455 passed, 0 failed** (1,441 before; 14 new checks: split optional ids, replacement on both pages, additive options, manual rows, Page 1 values).
- Rendered audit: 262 single builds, 0 overflow, smallest text 5.8 pt, circles 6.0 pt; the three standard crowded builds fit at the standard size.
- Print flows: all pass (3 pages, 1 for blank). Data lint: no errors.
- **Mobile, Page 1 and now Page 2** (`tests/mobile.html`, 360 px and 390 px): no horizontal overflow, sheet inside the viewport with the correct aspect, specializations inside the fixed box, tick circles toggle, for the Rune/Hunter/Fiend all-options build, the crowded Ranger/Fighter/Artificer build, a Fighter/Wizard/Monk build and an empty Cleric 1. Limitation: the sheet is shown 280 px wide on a phone, so Page 2 text is about 2.5 css px (5.8 pt) and must be zoomed or printed, as with Page 1.
- Previews: `docs/audit/screens/` (Rune/Hunter/Fiend with and without options, Ranger with Deft Explorer only, Tireless only, Favored Foe, default, Warlock invocation rows, Fighter style-option row, Bard/Warlock, Eloquence/Great Old One, Divination and Abjuration Wizards, Monk, Lunar Sorcerer, three-class and crowded builds, Page 1 with the new values).
- Minimum text 5.8 pt (5.6 body / 5.1 tags in the tightest crowded builds); circles 6.0 pt (5.3 pt tightest); write-in lines 12 x 70 pt standard, 9 x 54 pt floor; record fields 19-53 pt, pool fields 30 pt, manual option-use name fields 58 pt.

## Unresolved design questions
1. Manual option-use rows: placement beside the associated list is not enforced (could group them with their list if you prefer).
2. Superior Technique's maneuver has no dedicated line: the player writes it in the manual row's name field or Maneuvers Known if the class has that list.
3. Phone display scale for Page 1 and Page 2 (unchanged from the approved design).
4. Page 5 companion formulas remain unverified (deferred).
Pages 3, 4, 5 not started.
