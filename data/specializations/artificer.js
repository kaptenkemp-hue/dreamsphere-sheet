(window.DS_SPECS = window.DS_SPECS || {})["Artificer"] = {
  class: [
    { kind: "lines", label: "Infusions Known", level: 2, count: { 2: 4, 6: 6, 10: 8, 14: 10, 18: 12 } },
    { kind: "tracker", label: "Infused Items", level: 2, capacity: { 2: 2, 6: 3, 10: 4, 14: 5, 18: 6 } },
    { kind: "tracker", label: "Flash of Genius", level: 7, capacity: { mod: "INT", min: 1 }, rest: "LR" },
  ],
  subclasses: {
    "Alchemist": [
      { kind: "tracker", label: "Restorative Reagents", level: 9, capacity: { mod: "INT", min: 1 }, rest: "LR" },
    ],
    "Armorer": [
      { kind: "tracker", label: "Defensive Field", level: 3, capacity: { pb: true }, rest: "LR" },
      { kind: "tracker", label: "Guardian Pull", level: 15, capacity: { pb: true }, rest: "LR" },
    ],
    "Battle Smith": [
      { kind: "tracker", label: "Arcane Jolt", level: 9, capacity: { mod: "INT", min: 1 }, rest: "LR" },
    ],
  },
};
