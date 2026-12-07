(window.DS_SPECS = window.DS_SPECS || {})["Paladin"] = {
  class: [
    { kind: "style", level: 2, picks: 1, options: [
      { n: "Blessed Warrior", s: "TCoE" },
      { n: "Blind Fighting", s: "TCoE" },
      { n: "Defense", s: "PHB" },
      { n: "Dueling", s: "PHB" },
      { n: "Great Weapon Fighting", s: "PHB" },
      { n: "Interception", s: "TCoE" },
      { n: "Protection", s: "PHB" },
    ] },
    { kind: "tracker", label: "Lay on Hands", level: 1, capacity: { per: 5, of: "level" }, rest: "LR" },
    { kind: "tracker", label: "Cleansing Touch", level: 14, capacity: { mod: "CHA", min: 1 }, rest: "LR" },
  ],
  subclasses: {},
};
