(window.DS_SPECS = window.DS_SPECS || {})["Rogue"] = {
  class: [
    { kind: "value", label: "Sneak Attack", level: 1, values: { 1: "1d6", 3: "2d6", 5: "3d6", 7: "4d6", 9: "5d6", 11: "6d6", 13: "7d6", 15: "8d6", 17: "9d6", 19: "10d6" } },
    { kind: "lines", label: "Expertise", level: 1, count: { 1: 2, 6: 4 } },
  ],
  subclasses: {
    "Phantom": [
      { kind: "tracker", label: "Wails from the Grave", level: 3, capacity: { pb: true }, rest: "LR" },
      { kind: "tracker", label: "Soul Trinkets", level: 9, capacity: { pb: true } },
    ],
    "Soulknife": [
      { kind: "tracker", label: "Psionic Energy Dice", level: 3, capacity: { 3: 4, 5: 6, 9: 8, 13: 10, 17: 12 }, die: { 3: "d6", 5: "d8", 11: "d10", 17: "d12" }, rest: "LR" },
    ],
  },
};
