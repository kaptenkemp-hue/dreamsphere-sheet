(window.DS_SPECS = window.DS_SPECS || {})["Fighter"] = {
  class: [
    { kind: "style", level: 1, picks: 1, options: [
      { n: "Archery", s: "PHB" },
      { n: "Blind Fighting", s: "TCoE" },
      { n: "Defense", s: "PHB" },
      { n: "Dueling", s: "PHB" },
      { n: "Great Weapon Fighting", s: "PHB" },
      { n: "Interception", s: "TCoE" },
      { n: "Protection", s: "PHB" },
      { n: "Superior Technique", s: "TCoE" },
      { n: "Thrown Weapon Fighting", s: "TCoE" },
      { n: "Two-Weapon Fighting", s: "PHB" },
      { n: "Unarmed Fighting", s: "TCoE" },
    ] },
  ],
  subclasses: {
    "Champion": [
      { kind: "style", level: 10, picks: 1, options: [
        { n: "Archery", s: "PHB" },
        { n: "Blind Fighting", s: "TCoE" },
        { n: "Defense", s: "PHB" },
        { n: "Dueling", s: "PHB" },
        { n: "Great Weapon Fighting", s: "PHB" },
        { n: "Interception", s: "TCoE" },
        { n: "Protection", s: "PHB" },
        { n: "Superior Technique", s: "TCoE" },
        { n: "Thrown Weapon Fighting", s: "TCoE" },
        { n: "Two-Weapon Fighting", s: "PHB" },
        { n: "Unarmed Fighting", s: "TCoE" },
      ] },
    ],
    "Battle Master": [
      { kind: "lines", label: "Maneuvers Known", level: 3, count: { 3: 3, 7: 5, 10: 7, 15: 9 } },
      { kind: "tracker", label: "Superiority Dice", level: 3, capacity: { 3: 4, 7: 5, 15: 6 }, die: { 3: "d8", 10: "d10", 18: "d12" }, rest: "SR" },
      { kind: "lines", label: "Student of War Tool", level: 3, count: 1 },
    ],
    "Arcane Archer": [
      { kind: "lines", label: "Arcane Shot Options", level: 3, count: { 3: 2, 7: 3, 10: 4, 15: 5, 18: 6 } },
      { kind: "tracker", label: "Arcane Shot Uses", level: 3, capacity: 2, rest: "SR" },
    ],
    "Rune Knight": [
      { kind: "lines", label: "Runes Known", level: 3, count: { 3: 2, 7: 3, 10: 4, 15: 5 } },
      { kind: "tracker", label: "Giant's Might", level: 3, capacity: { pb: true }, rest: "LR" },
    ],
    "Psi Warrior": [
      { kind: "tracker", label: "Psionic Energy Dice", level: 3, capacity: { 3: 4, 5: 6, 9: 8, 13: 10, 17: 12 }, die: { 3: "d6", 5: "d8", 11: "d10", 17: "d12" }, rest: "LR" },
    ],
    "Echo Knight": [
      { kind: "tracker", label: "Unleash Incarnation", level: 3, capacity: { mod: "CON", min: 1 }, rest: "LR" },
    ],
    "Samurai": [
      { kind: "tracker", label: "Fighting Spirit", level: 3, capacity: 3, rest: "LR" },
    ],
    "Cavalier": [
      { kind: "tracker", label: "Unwavering Mark", level: 3, capacity: { mod: "STR", min: 1 }, rest: "LR" },
    ],
  },
};
