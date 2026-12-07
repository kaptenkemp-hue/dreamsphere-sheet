(window.DS_SPECS = window.DS_SPECS || {})["Monk"] = {
  class: [
    { kind: "tracker", label: "Ki Points", level: 2, capacity: "level", rest: "SR" },
    { kind: "value", label: "Martial Arts Die", level: 1, values: { 1: "d4", 5: "d6", 11: "d8", 17: "d10" } },
    { kind: "value", label: "Unarmored Movement", level: 2, values: { 2: "+10 ft.", 6: "+15 ft.", 10: "+20 ft.", 14: "+25 ft.", 18: "+30 ft." } },
  ],
  subclasses: {
    "Way of the Four Elements": [
      { kind: "lines", label: "Elemental Disciplines", level: 3, count: { 3: 1, 6: 2, 11: 3, 17: 4 } },
    ],
    "Way of the Kensei": [
      { kind: "lines", label: "Kensei Weapons", level: 3, count: { 3: 2, 6: 3, 11: 4, 17: 5 } },
    ],
  },
};
