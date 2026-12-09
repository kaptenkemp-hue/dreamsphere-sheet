(window.DS_RULES = window.DS_RULES || { classes: {} }).classes["Druid"] = {
  name: "Druid",
  hitDie: 8,
  spellcasting: { ability: "WIS", level: 1 },
  features: [
    { level: 1, name: "Druidic", page1: true, source: "PHB" },
    { level: 1, name: "Spellcasting", page1: false, source: "PHB" },
    { level: 2, name: "Wild Shape", scale: { 2: "CR 1/4", 4: "CR 1/2", 8: "CR 1" }, page1: true, source: "PHB" },
    { level: 2, name: "Druid Circle", page1: false, source: "PHB" },
    { level: 4, name: "Ability Score Improvement", page1: false, source: "PHB" },
    { level: 8, name: "Ability Score Improvement", page1: false, source: "PHB" },
    { level: 12, name: "Ability Score Improvement", page1: false, source: "PHB" },
    { level: 16, name: "Ability Score Improvement", page1: false, source: "PHB" },
    { level: 18, name: "Timeless Body", page1: true, source: "PHB" },
    { level: 18, name: "Beast Spells", page1: true, source: "PHB" },
    { level: 19, name: "Ability Score Improvement", page1: false, source: "PHB" },
    { level: 20, name: "Archdruid", page1: true, source: "PHB" },
  ],
  optional: [
    { level: 2, name: "Wild Companion", replaces: null, group: "tcoe-druid-wild-companion", page1: true, source: "TCoE" },
    { level: 4, name: "Cantrip Versatility", replaces: null, group: "tcoe-druid-cantrip-versatility", page1: true, source: "TCoE" },
  ],
  specializations: [
    { kind: "tracker", label: "Wild Shape Uses", level: 2, capacity: { 2: 2, 20: "unlimited" }, rest: "SR", note: { 2: "1 hr", 4: "2 hr", 6: "3 hr", 8: "4 hr", 10: "5 hr", 12: "6 hr", 14: "7 hr", 16: "8 hr", 18: "9 hr", 20: "10 hr" } },
  ],
  subclasses: [
    {
      name: "Circle of the Land",
      source: "PHB p.68",
      grantLevel: 2,
      specializations: [
        { kind: "checklist", label: "Land Terrain", level: 3, picks: 1, options: [{ n: "Arctic", s: "PHB" }, { n: "Coast", s: "PHB" }, { n: "Desert", s: "PHB" }, { n: "Forest", s: "PHB" }, { n: "Grassland", s: "PHB" }, { n: "Mountain", s: "PHB" }, { n: "Swamp", s: "PHB" }, { n: "Underdark", s: "PHB" }] },
      ],
      features: [
        { level: 2, name: "Bonus Cantrip", page1: true, source: "PHB" },
        { level: 2, name: "Natural Recovery", page1: true, source: "PHB" },
        { level: 3, name: "Circle Spells", scale: { 3: "to 2nd lvl", 5: "to 3rd lvl", 7: "to 4th lvl", 9: "to 5th lvl" }, page1: true, source: "PHB" },
        { level: 6, name: "Land's Stride", page1: true, source: "PHB" },
        { level: 10, name: "Nature's Ward", page1: true, source: "PHB" },
        { level: 14, name: "Nature's Sanctuary", page1: true, source: "PHB" },
      ],
    },
    {
      name: "Circle of the Moon",
      source: "PHB p.69",
      grantLevel: 2,
      specializations: [
        { kind: "value", label: "Circle Forms Max CR", level: 6, values: { 6: "2", 9: "3", 12: "4", 15: "5", 18: "6" } },
      ],
      features: [
        { level: 2, name: "Combat Wild Shape", page1: true, source: "PHB" },
        { level: 2, name: "Circle Forms", scale: { 2: "CR 1", 6: "CR lvl/3" }, page1: true, source: "PHB" },
        { level: 6, name: "Primal Strike", page1: true, source: "PHB" },
        { level: 10, name: "Elemental Wild Shape", page1: true, source: "PHB" },
        { level: 14, name: "Thousand Forms", page1: true, source: "PHB" },
      ],
    },
    {
      name: "Circle of Dreams",
      source: "XGtE p.22",
      grantLevel: 2,
      specializations: [
        { kind: "tracker", label: "Balm of the Summer Court", level: 2, capacity: "level", rest: "LR", die: { 2: "d6" }, cat: "pool", note: "spend ≤ ½ lvl" },
        { kind: "tracker", label: "Hidden Paths", level: 10, capacity: { mod: "WIS", min: 1 }, rest: "LR" },
      ],
      features: [
        { level: 2, name: "Balm of the Summer Court", page1: true, source: "XGtE" },
        { level: 6, name: "Hearth of Moonlight and Shadow", page1: true, source: "XGtE" },
        { level: 10, name: "Hidden Paths", page1: true, source: "XGtE" },
        { level: 14, name: "Walker in Dreams", page1: true, source: "XGtE" },
      ],
    },
    {
      name: "Circle of the Shepherd",
      source: "XGtE p.23",
      grantLevel: 2,
      specializations: [
        { kind: "tracker", label: "Spirit Totem", level: 2, capacity: 1, rest: "SR" },
      ],
      features: [
        { level: 2, name: "Speech of the Woods", page1: true, source: "XGtE" },
        { level: 2, name: "Spirit Totem", page1: true, source: "XGtE" },
        { level: 6, name: "Mighty Summoner", page1: true, source: "XGtE" },
        { level: 10, name: "Guardian Spirit", page1: true, source: "XGtE" },
        { level: 14, name: "Faithful Summons", page1: true, source: "XGtE" },
      ],
    },
    {
      name: "Circle of Spores",
      source: "TCoE p.36",
      grantLevel: 2,
      specializations: [
        { kind: "tracker", label: "Symbiotic Entity THP", level: 2, capacity: { per: 4, of: "level" }, cat: "pool", note: "1 Wild Shape use" },
        { kind: "tracker", label: "Fungal Infestation", level: 6, capacity: { mod: "WIS", min: 1 }, rest: "LR" },
      ],
      features: [
        { level: 2, name: "Circle Spells", page1: true, source: "TCoE" },
        { level: 2, name: "Halo of Spores", scale: { 2: "1d4", 6: "1d6", 10: "1d8", 14: "1d10" }, page1: true, source: "TCoE" },
        { level: 2, name: "Symbiotic Entity", page1: true, source: "TCoE" },
        { level: 6, name: "Fungal Infestation", page1: true, source: "TCoE" },
        { level: 10, name: "Spreading Spores", page1: true, source: "TCoE" },
        { level: 14, name: "Fungal Body", page1: true, source: "TCoE" },
      ],
    },
    {
      name: "Circle of Stars",
      source: "TCoE p.38",
      grantLevel: 2,
      specializations: [
        { kind: "tracker", label: "Cosmic Omen", level: 6, capacity: { pb: true }, rest: "LR" },
      ],
      features: [
        { level: 2, name: "Star Map", page1: true, source: "TCoE" },
        { level: 2, name: "Starry Form", scale: { 2: "1d8", 10: "2d8" }, page1: true, source: "TCoE" },
        { level: 6, name: "Cosmic Omen", page1: true, source: "TCoE" },
        { level: 10, name: "Twinkling Constellations", page1: true, source: "TCoE" },
        { level: 14, name: "Full of Stars", page1: true, source: "TCoE" },
      ],
    },
    {
      name: "Circle of Wildfire",
      source: "TCoE p.39",
      grantLevel: 2,
      specializations: [
        { kind: "tracker", label: "Cauterizing Flames", level: 10, capacity: { pb: true }, rest: "LR" },
        { kind: "tracker", label: "Blazing Revival", level: 14, capacity: 1, rest: "LR" },
      ],
      features: [
        { level: 2, name: "Circle Spells", page1: true, source: "TCoE" },
        { level: 2, name: "Summon Wildfire Spirit", page1: true, source: "TCoE" },
        { level: 6, name: "Enhanced Bond", page1: true, source: "TCoE" },
        { level: 10, name: "Cauterizing Flames", page1: true, source: "TCoE" },
        { level: 14, name: "Blazing Revival", page1: true, source: "TCoE" },
      ],
    },
  ],
};
