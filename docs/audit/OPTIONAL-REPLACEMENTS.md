# Optional replacement features: approved and implemented (owner, 2026-12-08)

Status: items 1-3 below are built (`js/rules.js` `enabledOptional` / `replacedNames`, `of:` on the Favored Enemy and Natural Explorer items, split Ranger groups, tests). Item 4 stands.

## What exists today
- Each Tasha's optional feature is an entry in a class or subclass `optional` list with a `group` id and an optional `replaces` (a name or a list of names). The optional-features panel shows one checkbox per **group**, per column.
- Page 1 already hides a replaced original when its group is on (`js/rules.js`, the `replaced` set built from `replaces`). Example: switching on Favored Foe hides Favored Enemy on Page 1.
- Page 2 does **not** follow that: the original's specialization item (for example the Favored Enemy write-in lines or the Natural Explorer terrain checklist) stays visible. That is the inconsistency you flagged.
- Granularity problem: some groups hold several optional features. `tcoe-ranger-explorer` holds Deft Explorer (replaces Natural Explorer), Roving and Tireless, so one checkbox switches all three on and hides Natural Explorer even if the player took only Tireless. `Blessed Strikes` replaces two features (Divine Strike, Potent Spellcasting) at once.
- Replacement pairs in the data: Deft Explorer → Natural Explorer; Favored Foe → Favored Enemy; Primal Awareness → Primeval Awareness; Nature's Veil → Hide in Plain Sight; Primal Companion → Ranger's Companion; Blessed Strikes → Divine Strike + Potent Spellcasting. All other optional features are additions.

## Proposal (needs your approval; no new interface, no character-building logic)
1. **One checkbox per optional feature** (not per bundle) in the existing panel, so the player states exactly which replacements they took. Roving, Tireless and Deft Explorer become three checkboxes; the group id stays unique per feature. Nothing is ever switched on automatically and enabling one never implies another.
2. **Page 2 follows Page 1 from the same source of truth.** Each specialization item gets an optional `of: "<Page 1 feature name>"` (for example the Natural Explorer checklist `of: "Natural Explorer"`, Favored Enemy lines `of: "Favored Enemy"`). When the optional feature that `replaces` that name is on, Page 2 skips items with that `of`, exactly as Page 1 skips the feature. Entries typed into the hidden item are kept in storage, so switching the option off brings them back.
3. **Replacements with their own tracker keep it behind the same checkbox** (already done through `opt:`): Favored Foe, Tireless, Nature's Veil, Harness Divine Power, Superior Technique.
4. **No automatic detection of what the player actually picked** beyond the checkbox: the sheet cannot know whether Superior Technique was chosen as a fighting style, so the die and maneuver line appear whenever the Tasha's fighting-style group is on and are labelled "if chosen".
Effort: small data change (about 8 `of`/split edits) plus one rule in `specializations()` and tests. Awaiting approval before any of it is built.
