(window.DS_SPECS = window.DS_SPECS || {})["Druid"] = {
  class: [
    { kind: "tracker", label: "Wild Shape Uses", level: 2, capacity: 2, rest: "SR" },
    { kind: "value", label: "Wild Shape Max CR", level: 2, values: { 2: "1/4", 4: "1/2", 8: "1" } },
  ],
  subclasses: {
    "Circle of the Land": [
      { kind: "checklist", label: "Land Terrain", level: 3, picks: 1, options: [
        { n: "Arctic", s: "PHB" }, { n: "Coast", s: "PHB" }, { n: "Desert", s: "PHB" }, { n: "Forest", s: "PHB" },
        { n: "Grassland", s: "PHB" }, { n: "Mountain", s: "PHB" }, { n: "Swamp", s: "PHB" }, { n: "Underdark", s: "PHB" },
      ] },
    ],
    "Circle of the Moon": [
      { kind: "value", label: "Circle Forms Max CR", level: 2, values: { 2: "1", 6: "2", 9: "3", 12: "4", 15: "5", 18: "6" } },
    ],
    "Circle of Dreams": [
      { kind: "tracker", label: "Balm of the Summer Court", level: 2, capacity: "level", die: { 2: "d6" }, rest: "LR" },
      { kind: "tracker", label: "Hidden Paths", level: 10, capacity: { mod: "WIS", min: 1 }, rest: "LR" },
    ],
    "Circle of Spores": [
      { kind: "value", label: "Halo of Spores", level: 2, values: { 2: "1d4", 6: "1d6", 10: "1d8", 14: "1d10" } },
      { kind: "tracker", label: "Fungal Infestation", level: 6, capacity: { mod: "WIS", min: 1 }, rest: "LR" },
    ],
    "Circle of Stars": [
      { kind: "tracker", label: "Free Guiding Bolt", level: 2, capacity: { pb: true }, rest: "LR" },
      { kind: "tracker", label: "Cosmic Omen", level: 6, capacity: { pb: true }, rest: "LR" },
    ],
    "Circle of Wildfire": [
      { kind: "tracker", label: "Cauterizing Flames", level: 10, capacity: { pb: true }, rest: "LR" },
    ],
  },
};
