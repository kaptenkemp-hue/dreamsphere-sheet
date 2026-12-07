(window.DS_SPECS = window.DS_SPECS || {})["Ranger"] = {
  class: [
    { kind: "style", level: 2, picks: 1, options: [
      { n: "Archery", s: "PHB" },
      { n: "Defense", s: "PHB" },
      { n: "Dueling", s: "PHB" },
      { n: "Two-Weapon Fighting", s: "PHB" },
      { n: "Blind Fighting", s: "TCoE" },
      { n: "Druidic Warrior", s: "TCoE" },
      { n: "Thrown Weapon Fighting", s: "TCoE" },
    ] },
    { kind: "lines", label: "Favored Enemy", level: 1, count: { 1: 1, 6: 2, 14: 3 } },
    { kind: "lines", label: "Natural Explorer", level: 1, count: { 1: 1, 6: 2, 10: 3 } },
  ],
  subclasses: {
    "Hunter": [
      { kind: "checklist", label: "Hunter's Prey", level: 3, picks: 1, options: [
        { n: "Colossus Slayer", s: "PHB" }, { n: "Giant Killer", s: "PHB" }, { n: "Horde Breaker", s: "PHB" },
      ] },
      { kind: "checklist", label: "Defensive Tactics", level: 7, picks: 1, options: [
        { n: "Escape the Horde", s: "PHB" }, { n: "Multiattack Defense", s: "PHB" }, { n: "Steel Will", s: "PHB" },
      ] },
      { kind: "checklist", label: "Multiattack", level: 11, picks: 1, options: [
        { n: "Volley", s: "PHB" }, { n: "Whirlwind Attack", s: "PHB" },
      ] },
      { kind: "checklist", label: "Superior Hunter's Defense", level: 15, picks: 1, options: [
        { n: "Evasion", s: "PHB" }, { n: "Stand Against the Tide", s: "PHB" }, { n: "Uncanny Dodge", s: "PHB" },
      ] },
    ],
    "Swarmkeeper": [
      { kind: "value", label: "Gathered Swarm Damage", level: 3, values: { 3: "1d6", 11: "1d8" } },
    ],
  },
};
