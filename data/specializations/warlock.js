(window.DS_SPECS = window.DS_SPECS || {})["Warlock"] = {
  class: [
    { kind: "lines", label: "Eldritch Invocations", level: 2, count: { 2: 2, 5: 3, 7: 4, 9: 5, 12: 6, 15: 7, 18: 8 } },
    { kind: "checklist", label: "Pact Boon", level: 3, picks: 1, options: [ { n: "Chain", s: "PHB" }, { n: "Blade", s: "PHB" }, { n: "Tome", s: "PHB" }, { n: "Talisman", s: "TCoE" } ] },
    { kind: "lines", label: "Mystic Arcanum", level: 11, count: { 11: 1, 13: 2, 15: 3, 17: 4 } },
  ],
  subclasses: {
    "The Celestial": [
      { kind: "tracker", label: "Healing Light Dice", level: 1, capacity: { per: 1, of: "level", plus: 1 }, rest: "LR" },
    ],
    "The Fathomless": [
      { kind: "tracker", label: "Tentacle of the Deeps", level: 1, capacity: { pb: true }, rest: "LR" },
    ],
    "The Undead": [
      { kind: "tracker", label: "Form of Dread", level: 1, capacity: { pb: true }, rest: "LR" },
    ],
  },
};
