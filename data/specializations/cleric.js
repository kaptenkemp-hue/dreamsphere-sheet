(window.DS_SPECS = window.DS_SPECS || {})["Cleric"] = {
  class: [
    { kind: "tracker", label: "Channel Divinity", level: 2, capacity: { 2: 1, 6: 2, 18: 3 }, rest: "SR" },
    { kind: "value", label: "Destroy Undead CR", level: 5, values: { 5: "CR 1/2", 8: "CR 1", 11: "CR 2", 14: "CR 3", 17: "CR 4" } },
  ],
  subclasses: {
    "Arcana Domain": [
      { kind: "lines", label: "Arcane Initiate Cantrips", level: 1, count: 2 },
    ],
    "Death Domain": [
      { kind: "lines", label: "Reaper Cantrip", level: 1, count: 1 },
      { kind: "value", label: "Divine Strike", level: 8, values: { 8: "1d8", 14: "2d8" } },
    ],
    "Forge Domain": [
      { kind: "value", label: "Divine Strike", level: 8, values: { 8: "1d8", 14: "2d8" } },
    ],
    "Grave Domain": [
      { kind: "tracker", label: "Eyes of the Grave", level: 1, capacity: { mod: "WIS", min: 1 }, rest: "LR" },
    ],
    "Knowledge Domain": [
      { kind: "lines", label: "Blessings: Languages", level: 1, count: 2 },
      { kind: "checklist", label: "Blessings: Skills", level: 1, picks: 2, options: [
        { n: "Arcana", s: "PHB" }, { n: "History", s: "PHB" }, { n: "Nature", s: "PHB" }, { n: "Religion", s: "PHB" },
      ] },
    ],
    "Life Domain": [
      { kind: "value", label: "Divine Strike", level: 8, values: { 8: "1d8", 14: "2d8" } },
    ],
    "Light Domain": [
      { kind: "tracker", label: "Warding Flare", level: 1, capacity: { mod: "WIS", min: 1 }, rest: "LR" },
    ],
    "Nature Domain": [
      { kind: "checklist", label: "Acolyte of Nature Skill", level: 1, picks: 1, options: [
        { n: "Animal Handling", s: "PHB" }, { n: "Nature", s: "PHB" }, { n: "Survival", s: "PHB" },
      ] },
      { kind: "lines", label: "Druid Cantrip", level: 1, count: 1 },
      { kind: "value", label: "Divine Strike", level: 8, values: { 8: "1d8", 14: "2d8" } },
    ],
    "Order Domain": [
      { kind: "value", label: "Divine Strike", level: 8, values: { 8: "1d8", 14: "2d8" } },
    ],
    "Peace Domain": [
      { kind: "tracker", label: "Emboldening Bond", level: 1, capacity: { pb: true }, rest: "LR" },
    ],
    "Tempest Domain": [
      { kind: "tracker", label: "Wrath of the Storm", level: 1, capacity: { mod: "WIS", min: 1 }, rest: "LR" },
      { kind: "value", label: "Divine Strike", level: 8, values: { 8: "1d8", 14: "2d8" } },
    ],
    "Trickery Domain": [
      { kind: "value", label: "Divine Strike", level: 8, values: { 8: "1d8", 14: "2d8" } },
    ],
    "Twilight Domain": [
      { kind: "value", label: "Divine Strike", level: 8, values: { 8: "1d8", 14: "2d8" } },
    ],
    "War Domain": [
      { kind: "tracker", label: "War Priest", level: 1, capacity: { mod: "WIS", min: 1 }, rest: "LR" },
      { kind: "value", label: "Divine Strike", level: 8, values: { 8: "1d8", 14: "2d8" } },
    ],
  },
};
