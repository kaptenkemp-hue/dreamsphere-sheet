# Rules data file format (one file per base class: `data/classes/<slug>.js`)

Each file is plain JavaScript that registers one class. No other code, no comments with prose beyond `//` source notes.

```js
(window.DS_RULES = window.DS_RULES || { classes: {} }).classes["Bard"] = {
  name: "Bard",
  hitDie: 8,
  features: [
    // Base-class features, levels 1-20, in level order.
    { level: 1, name: "Bardic Inspiration", scale: { 1: "d6", 5: "d8", 10: "d10", 15: "d12" }, page1: true, source: "PHB p.53" },
    { level: 1, name: "Spellcasting", page1: false, source: "PHB p.52" },
    { level: 4, name: "Ability Score Improvement", page1: false, source: "PHB p.54" },
    { level: 3, name: "Expertise", page1: true, source: "PHB p.54" },
  ],
  optional: [
    // Official optional / replacement class features (Tasha's Cauldron of Everything "Optional Class Features",
    // and similar official optional features). Never UA.
    //   replaces: exact name of the base feature it replaces, or null if it only adds a feature.
    //   group: a short id so features that belong together toggle together (e.g. "tcoe-ranger-favored-foe").
    { level: 1, name: "Favored Foe", replaces: "Favored Enemy", group: "tcoe-ranger-foe", page1: true, source: "TCoE p.56" },
  ],
  subclasses: [
    {
      name: "College of Lore",          // the subclass name exactly as printed (e.g. "Path of the Berserker", "Oath of Devotion")
      source: "PHB p.54",               // book code + page
      grantLevel: 3,                    // class level at which the subclass is chosen (1, 2 or 3)
      features: [
        { level: 3, name: "Bonus Proficiencies", page1: true, source: "PHB p.54" },
        { level: 3, name: "Cutting Words", page1: true, source: "PHB p.54" },
        { level: 6, name: "Additional Magical Secrets", page1: true, source: "PHB p.54" },
      ],
    },
  ],
};
```

## Field rules

* `level`: class level (1-20) at which the feature is gained.
* `name`: the feature's official name, WITHOUT scaling numbers.
* `scale` (optional): map `{levelFrom: "value"}`. The value at class level L is the entry with the greatest key <= L.
  The sheet prints `name (value)`. Use it for things like Bardic Inspiration (d6/d8/d10/d12), Rage (2 uses, +2 dmg),
  Sneak Attack (1d6 ... 10d6), Eldritch Invocations (2, 3, 4, 5, 6, 7, 8), Extra Attack (2/3/4 attacks), Channel Divinity
  (1/2/3 uses), Martial Arts die, Ki points are NOT shown (too long) but Unarmored Movement speed is. Only put a `scale`
  where a value changes with level and is the point of the entry. The `scale` keys must start at the feature's own `level`.
  Keep values very short (<= 14 characters).
* If a feature is upgraded by a LATER named feature with a different name (e.g. Extra Attack -> Improved Extra Attack in
  other games) just list them as separate records. If the official table shows the same feature name repeated at higher
  levels (e.g. "Extra Attack" at 5, 11, 20 for Fighter; "Expertise" at 3 and 10; "Indomitable"), prefer ONE record with `scale`,
  unless the later gain is a distinct named feature (e.g. "Improved Critical" -> "Superior Critical" are two records).
* `page1`: `true` for meaningful abilities, passive benefits, resources, subclass mechanics, bonus proficiencies,
  expanded spell lists, bonus cantrips, Fighting Style, Pact Boon, Eldritch Invocations, Channel Divinity, Wild Shape,
  etc. `false` for: Spellcasting, Pact Magic, Ability Score Improvement, the generic "acquire a subclass" feature
  (Bard College, Divine Domain, Martial Archetype, Primal Path, Sacred Oath, Ranger Archetype, Roguish Archetype,
  Sorcerous Origin, Otherworldly Patron, Arcane Tradition, Druid Circle, Monastic Tradition, Artificer Specialist),
  starting proficiencies, starting equipment, hit points, and *subclass* "Spellcasting" features (Eldritch Knight /
  Arcane Trickster spellcasting), and the capstone-less "Subclass feature" placeholders. Still record them (with
  `page1:false`) so the database is complete; just do not omit them. Subclass spell-list features
  ("Expanded Spell List", "Domain Spells", "Oath Spells", "Circle Spells", "Psionic Spells", "Bonus Spells") are
  `page1: true`.
* `source`: book code and page, e.g. `PHB p.54`. Codes: PHB, XGtE, TCoE, SCAG, EGtW, VRGtR, MToF, GGtR, AI, MOoT, FToD,
  SCC, SatO, DSotDQ, BGDiA, other official 2014-rules 5e books by their usual abbreviation. If you cannot determine a
  page, give the book only (`XGtE`). Never invent a page number: omit it instead.
* A `subclass` whose book is Unearthed Arcana, a playtest, a Dragon-magazine article, a DMs Guild/homebrew or any
  non-WotC item is OUT OF SCOPE: do not include it. Also leave out any content published only for the 2024
  (revised) rules. Include the Dragonlance, Eberron, Ravnica, Theros, Strixhaven, Spelljammer, Ravenloft, Wildemount,
  Forgotten Realms, Fizban's, Acquisitions Inc. and every other OFFICIAL 5e (2014) hardcover/adventure subclass.
* Subclass features: list EVERY feature the subclass grants through level 20, in level order, including the
  one that is gained when the subclass is chosen. Do not include the base class's own features here.
* Strings use double quotes; escape any inner quote. Apostrophes are fine inside double quotes.
* File must be syntactically valid JavaScript (it will be loaded by a browser script tag and linted by a test page).

## Addendum (second verification pass)

* **Page numbers:** feature-level `source` is the book code only (e.g. `"PHB"`). A subclass-level `source` may carry a page (`"PHB p.54"`) ONLY when that page was confirmed in an independent source; otherwise the book code alone. Never guess a page.
* `replaces` (optional features) may be a string or an array of strings, and may name BASE or SUBCLASS feature names (e.g. Blessed Strikes: `replaces: ["Divine Strike", "Potent Spellcasting"]`). The named features are hidden while the optional group is on.
* A subclass may carry its own `optional: [ ... ]` array (same record format) for official optional subclass features, e.g. the Tasha's Beast Master "Primal Companion", which replaces "Ranger's Companion". They are shown in the same collapsed optional section when that subclass is chosen.
* `page1` rules unchanged.

* **Specializations (Page 2):** each class and each subclass may also carry `specializations: [...]` (schema in `data/FORMAT-SPECS.md`). They sit beside `features` and use the same `level` semantics, so one selection (class, subclass, level) drives both pages.
