(window.DS_SPECS = window.DS_SPECS || {})["Barbarian"] = {
  class: [
    { kind: "tracker", label: "Rage Uses", level: 1, capacity: { 1: 2, 3: 3, 6: 4, 12: 5, 17: 6, 20: "unlimited" }, rest: "LR" },
    { kind: "value", label: "Rage Damage", level: 1, values: { 1: "+2", 9: "+3", 16: "+4" } },
    { kind: "value", label: "Brutal Critical", level: 9, values: { 9: "1 die", 13: "2 dice", 17: "3 dice" } },
  ],
  subclasses: {
    "Path of the Ancestral Guardian": [
      { kind: "value", label: "Spirit Shield", level: 6, values: { 6: "2d6", 10: "3d6", 14: "4d6" } },
    ],
    "Path of the Giant": [
      { kind: "checklist", label: "Giant Power Cantrip", level: 3, picks: 1, options: [ { n: "Druidcraft", s: "BGG" }, { n: "Thaumaturgy", s: "BGG" } ] },
    ],
    "Path of the Storm Herald": [
      { kind: "checklist", label: "Storm Environment", level: 3, picks: 1, options: [ { n: "Desert", s: "XGtE" }, { n: "Sea", s: "XGtE" }, { n: "Tundra", s: "XGtE" } ] },
    ],
    "Path of the Totem Warrior": [
      { kind: "checklist", label: "Totem Spirit", level: 3, picks: 1, options: [ { n: "Bear", s: "PHB" }, { n: "Eagle", s: "PHB" }, { n: "Wolf", s: "PHB" }, { n: "Elk", s: "SCAG" }, { n: "Tiger", s: "SCAG" } ] },
      { kind: "checklist", label: "Aspect of the Beast", level: 6, picks: 1, options: [ { n: "Bear", s: "PHB" }, { n: "Eagle", s: "PHB" }, { n: "Wolf", s: "PHB" }, { n: "Elk", s: "SCAG" }, { n: "Tiger", s: "SCAG" } ] },
      { kind: "checklist", label: "Totemic Attunement", level: 14, picks: 1, options: [ { n: "Bear", s: "PHB" }, { n: "Eagle", s: "PHB" }, { n: "Wolf", s: "PHB" }, { n: "Elk", s: "SCAG" }, { n: "Tiger", s: "SCAG" } ] },
    ],
    "Path of Wild Magic": [
      { kind: "tracker", label: "Magic Awareness", level: 3, capacity: { pb: true }, rest: "LR" },
      { kind: "tracker", label: "Bolstering Magic", level: 6, capacity: { pb: true }, rest: "LR" },
    ],
    "Path of the Zealot": [
      { kind: "checklist", label: "Divine Fury Damage", level: 3, picks: 1, options: [ { n: "Necrotic", s: "XGtE" }, { n: "Radiant", s: "XGtE" } ] },
    ],
  },
};
