(window.DS_RULES = window.DS_RULES || { classes: {} }).classes["Wizard"] = {
  name: "Wizard",
  hitDie: 6,
  spellcasting: { ability: "INT", level: 1 },
  features: [
    { level: 1, name: "Spellcasting", page1: false, source: "PHB" },
    { level: 1, name: "Arcane Recovery", page1: true, source: "PHB" },
    { level: 2, name: "Arcane Tradition", page1: false, source: "PHB" },
    { level: 4, name: "Ability Score Improvement", page1: false, source: "PHB" },
    { level: 8, name: "Ability Score Improvement", page1: false, source: "PHB" },
    { level: 12, name: "Ability Score Improvement", page1: false, source: "PHB" },
    { level: 16, name: "Ability Score Improvement", page1: false, source: "PHB" },
    { level: 18, name: "Spell Mastery", page1: true, source: "PHB" },
    { level: 19, name: "Ability Score Improvement", page1: false, source: "PHB" },
    { level: 20, name: "Signature Spells", page1: true, source: "PHB" },
  ],
  optional: [
    { level: 1, name: "Find Familiar (spell or any other source)", replaces: null, group: "comp-find-familiar", page1: false, source: "PHB" },
    { level: 1, name: "Find Steed (spell or any other source)", replaces: null, group: "comp-find-steed", page1: false, source: "PHB" },
    { level: 1, name: "Find Greater Steed (spell or any other source)", replaces: null, group: "comp-greater-steed", page1: false, source: "XGtE" },
    { level: 1, name: "Undead servant (Animate Dead, Create Undead, Undying Servitude)", replaces: null, group: "comp-undead-servant", page1: false, source: "PHB" },
    { level: 1, name: "Simulacrum (spell)", replaces: null, group: "comp-simulacrum", page1: false, source: "PHB" },
    { level: 1, name: "Custom companion (pet, mount or creature)", replaces: null, group: "comp-manual", page1: false, source: "PHB" },
    { level: 3, name: "Cantrip Formulas", replaces: null, group: "tcoe-wizard-cantrip-formulas", page1: true, source: "TCoE" },
  ],
  subclasses: [
    {
      name: "School of Abjuration", source: "PHB p.115", grantLevel: 2,
      specializations: [
        { kind: "tracker", label: "Arcane Ward HP", level: 2, capacity: { per: 2, of: "level", addMod: "INT" }, rest: "LR", cat: "pool" },
      ],
      features: [
        { level: 2, name: "Abjuration Savant", page1: true, source: "PHB" },
        { level: 2, name: "Arcane Ward", page1: true, source: "PHB" },
        { level: 6, name: "Projected Ward", page1: true, source: "PHB" },
        { level: 10, name: "Improved Abjuration", page1: true, source: "PHB" },
        { level: 14, name: "Spell Resistance", page1: true, source: "PHB" },
      ],
    },
    {
      name: "Bladesinging", source: "SCAG", grantLevel: 2,
      specializations: [
        { kind: "tracker", label: "Bladesong", level: 2, capacity: { pb: true }, rest: "LR", note: "AC, conc. +INT" },
      ],
      features: [
        { level: 2, name: "Training in War and Song", page1: true, source: "SCAG" },
        { level: 2, name: "Bladesong", page1: true, source: "SCAG" },
        { level: 6, name: "Extra Attack", page1: true, source: "SCAG" },
        { level: 10, name: "Song of Defense", page1: true, source: "SCAG" },
        { level: 14, name: "Song of Victory", page1: true, source: "SCAG" },
      ],
    },
    {
      name: "Chronurgy Magic", source: "EGtW p.184", grantLevel: 2,
      specializations: [
        { kind: "tracker", label: "Chronal Shift", level: 2, capacity: 2, rest: "LR" },
        { kind: "tracker", label: "Momentary Stasis", level: 6, capacity: { mod: "INT", min: 1 }, rest: "LR" },
      ],
      features: [
        { level: 2, name: "Chronal Shift", page1: true, source: "EGtW" },
        { level: 2, name: "Temporal Awareness", page1: true, source: "EGtW" },
        { level: 6, name: "Momentary Stasis", page1: true, source: "EGtW" },
        { level: 10, name: "Arcane Abeyance", page1: true, source: "EGtW" },
        { level: 14, name: "Convergent Future", page1: true, source: "EGtW" },
      ],
    },
    {
      name: "School of Conjuration", source: "PHB p.116", grantLevel: 2,
      specializations: [
        { kind: "tracker", label: "Benign Transposition", level: 6, capacity: 1, rest: "Special", note: "or cast conj. spell" },
      ],
      features: [
        { level: 2, name: "Conjuration Savant", page1: true, source: "PHB" },
        { level: 2, name: "Minor Conjuration", page1: true, source: "PHB" },
        { level: 6, name: "Benign Transposition", page1: true, source: "PHB" },
        { level: 10, name: "Focused Conjuration", page1: true, source: "PHB" },
        { level: 14, name: "Durable Summons", page1: true, source: "PHB" },
      ],
    },
    {
      name: "School of Divination", source: "PHB p.116", grantLevel: 2,
      specializations: [
        { kind: "tracker", label: "Portent Dice", level: 2, capacity: { 2: 2, 14: 3 }, rest: "LR", die: { 2: "d20" } },
        { kind: "record", label: "Portent Rolls", level: 2, count: { 2: 2, 14: 3 }, w: 0.8, note: "rolled values" },
      ],
      features: [
        { level: 2, name: "Divination Savant", page1: true, source: "PHB" },
        { level: 2, name: "Portent", page1: true, source: "PHB" },
        { level: 6, name: "Expert Divination", page1: true, source: "PHB" },
        { level: 10, name: "The Third Eye", page1: true, source: "PHB" },
        { level: 14, name: "Greater Portent", page1: true, source: "PHB" },
      ],
    },
    {
      name: "School of Enchantment", source: "PHB p.117", grantLevel: 2,
      features: [
        { level: 2, name: "Enchantment Savant", page1: true, source: "PHB" },
        { level: 2, name: "Hypnotic Gaze", page1: true, source: "PHB" },
        { level: 6, name: "Instinctive Charm", page1: true, source: "PHB" },
        { level: 10, name: "Split Enchantment", page1: true, source: "PHB" },
        { level: 14, name: "Alter Memories", page1: true, source: "PHB" },
      ],
    },
    {
      name: "School of Evocation", source: "PHB p.117", grantLevel: 2,
      specializations: [
        { kind: "record", label: "Overchannel uses", level: 14, count: 1, rest: "LR", w: 0.8 },
      ],
      features: [
        { level: 2, name: "Evocation Savant", page1: true, source: "PHB" },
        { level: 2, name: "Sculpt Spells", page1: true, source: "PHB" },
        { level: 6, name: "Potent Cantrip", page1: true, source: "PHB" },
        { level: 10, name: "Empowered Evocation", page1: true, source: "PHB" },
        { level: 14, name: "Overchannel", page1: true, source: "PHB" },
      ],
    },
    {
      name: "Graviturgy Magic", source: "EGtW p.185", grantLevel: 2,
      specializations: [
        { kind: "tracker", label: "Violent Attraction", level: 10, capacity: { mod: "INT", min: 1 }, rest: "LR" },
        { kind: "tracker", label: "Event Horizon", level: 14, capacity: 1, rest: "Special" },
      ],
      features: [
        { level: 2, name: "Adjust Density", page1: true, source: "EGtW" },
        { level: 6, name: "Gravity Well", page1: true, source: "EGtW" },
        { level: 10, name: "Violent Attraction", page1: true, source: "EGtW" },
        { level: 14, name: "Event Horizon", page1: true, source: "EGtW" },
      ],
    },
    {
      name: "School of Illusion", source: "PHB p.118", grantLevel: 2,
      specializations: [
        { kind: "tracker", label: "Illusory Self", level: 10, capacity: 1, rest: "SR" },
      ],
      features: [
        { level: 2, name: "Illusion Savant", page1: true, source: "PHB" },
        { level: 2, name: "Improved Minor Illusion", page1: true, source: "PHB" },
        { level: 6, name: "Malleable Illusions", page1: true, source: "PHB" },
        { level: 10, name: "Illusory Self", page1: true, source: "PHB" },
        { level: 14, name: "Illusory Reality", page1: true, source: "PHB" },
      ],
    },
    {
      name: "School of Necromancy", source: "PHB p.118", grantLevel: 2,
      features: [
        { level: 2, name: "Necromancy Savant", page1: true, source: "PHB" },
        { level: 2, name: "Grim Harvest", page1: true, source: "PHB" },
        { level: 6, name: "Undead Thralls", page1: true, source: "PHB" },
        { level: 10, name: "Inured to Undeath", page1: true, source: "PHB" },
        { level: 14, name: "Command Undead", page1: true, source: "PHB" },
      ],
    },
    {
      name: "Order of Scribes", source: "TCoE p.77", grantLevel: 2,
      specializations: [
        { kind: "tracker", label: "Manifest Mind", level: 6, capacity: { pb: true }, rest: "LR" },
        { kind: "tracker", label: "One with the Word", level: 14, capacity: 1, rest: "LR" },
      ],
      features: [
        { level: 2, name: "Wizardly Quill", page1: true, source: "TCoE" },
        { level: 2, name: "Awakened Spellbook", page1: true, source: "TCoE" },
        { level: 6, name: "Manifest Mind", page1: true, source: "TCoE" },
        { level: 10, name: "Master Scrivener", page1: true, source: "TCoE" },
        { level: 14, name: "One with the Word", page1: true, source: "TCoE" },
      ],
    },
    {
      name: "School of Transmutation", source: "PHB p.119", grantLevel: 2,
      specializations: [
        { kind: "checklist", label: "Transmuter's Stone", level: 6, picks: 1, options: [{ n: "Darkvision", s: "PHB" }, { n: "Speed +10 ft", s: "PHB" }, { n: "CON save prof.", s: "PHB" }, { n: "Resistance", s: "PHB" }] },
        { kind: "tracker", label: "Master Transmuter", level: 14, capacity: 1, rest: "Special" },
      ],
      features: [
        { level: 2, name: "Transmutation Savant", page1: true, source: "PHB" },
        { level: 2, name: "Minor Alchemy", page1: true, source: "PHB" },
        { level: 6, name: "Transmuter's Stone", page1: true, source: "PHB" },
        { level: 10, name: "Shapechanger", page1: true, source: "PHB" },
        { level: 14, name: "Master Transmuter", page1: true, source: "PHB" },
      ],
    },
    {
      name: "War Magic", source: "XGtE p.59", grantLevel: 2,
      specializations: [
        { kind: "tracker", label: "Power Surges", level: 6, capacity: { mod: "INT", min: 1 }, rest: "Special", note: "resets to 1 on LR" },
      ],
      features: [
        { level: 2, name: "Arcane Deflection", page1: true, source: "XGtE" },
        { level: 2, name: "Tactical Wit", page1: true, source: "XGtE" },
        { level: 6, name: "Power Surge", page1: true, source: "XGtE" },
        { level: 10, name: "Durable Magic", page1: true, source: "XGtE" },
        { level: 14, name: "Deflecting Shroud", page1: true, source: "XGtE" },
      ],
    },
  ],
};
