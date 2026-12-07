(window.DS_SPECS = window.DS_SPECS || {})["Wizard"] = {
  class: [],
  subclasses: {
    "School of Abjuration": [
      { kind: "tracker", label: "Arcane Ward HP", level: 2, capacity: { per: 2, of: "level" }, rest: "LR" },
    ],
    "Bladesinging": [
      { kind: "tracker", label: "Bladesong", level: 2, capacity: { pb: true }, rest: "LR" },
    ],
    "Chronurgy Magic": [
      { kind: "tracker", label: "Chronal Shift", level: 2, capacity: 2, rest: "LR" },
      { kind: "tracker", label: "Momentary Stasis", level: 6, capacity: { mod: "INT", min: 1 }, rest: "LR" },
    ],
    "School of Divination": [
      { kind: "tracker", label: "Portent Dice", level: 2, capacity: { 2: 2, 14: 3 }, rest: "LR" },
    ],
    "War Magic": [
      { kind: "tracker", label: "Power Surges", level: 6, capacity: { mod: "INT", min: 1 } },
    ],
  },
};
