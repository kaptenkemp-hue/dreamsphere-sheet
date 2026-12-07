(window.DS_SPECS = window.DS_SPECS || {})["Sorcerer"] = {
  class: [
    { kind: "tracker", label: "Sorcery Points", level: 2, capacity: "level", rest: "LR" },
    { kind: "lines", label: "Metamagic", level: 3, count: { 3: 2, 10: 3, 17: 4 } },
  ],
  subclasses: {
    "Draconic Bloodline": [
      { kind: "checklist", label: "Dragon Ancestor", level: 1, picks: 1, options: [
        { n: "Black (acid)", s: "PHB" },
        { n: "Blue (lightning)", s: "PHB" },
        { n: "Brass (fire)", s: "PHB" },
        { n: "Bronze (lightning)", s: "PHB" },
        { n: "Copper (acid)", s: "PHB" },
        { n: "Gold (fire)", s: "PHB" },
        { n: "Green (poison)", s: "PHB" },
        { n: "Red (fire)", s: "PHB" },
        { n: "Silver (cold)", s: "PHB" },
        { n: "White (cold)", s: "PHB" },
      ] },
    ],
    "Divine Soul": [
      { kind: "checklist", label: "Divine Magic Affinity", level: 1, picks: 1, options: [
        { n: "Good", s: "XGtE" },
        { n: "Evil", s: "XGtE" },
        { n: "Law", s: "XGtE" },
        { n: "Chaos", s: "XGtE" },
        { n: "Neutrality", s: "XGtE" },
      ] },
    ],
    "Clockwork Soul": [
      { kind: "tracker", label: "Restore Balance", level: 1, capacity: { pb: true }, rest: "LR" },
    ],
  },
};
