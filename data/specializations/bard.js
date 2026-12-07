(window.DS_SPECS = window.DS_SPECS || {})["Bard"] = {
  class: [
    { kind: "tracker", label: "Bardic Inspiration", level: 1, capacity: { mod: "CHA", min: 1 }, rest: "SR/LR", die: { 1: "d6", 5: "d8", 10: "d10", 15: "d12" } },
    { kind: "value", label: "Song of Rest", level: 2, values: { 2: "d6", 9: "d8", 13: "d10", 17: "d12" } },
    { kind: "lines", label: "Expertise", level: 3, count: { 3: 2, 10: 4 } },
    { kind: "lines", label: "Magical Secrets", level: 10, count: { 10: 2, 14: 4, 18: 6 } },
  ],
  subclasses: {
    "College of Swords": [
      { kind: "style", level: 3, picks: 1, options: [ { n: "Dueling", s: "PHB" }, { n: "Two-Weapon Fighting", s: "PHB" } ] },
    ],
  },
};
