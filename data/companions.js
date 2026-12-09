/* Companions for Page 5: one source of truth, separate from presentation (js/sheet5.js draws it). 2014 rules, official sources only
 * (PHB, XGtE, TCoE, FToD, EGtW; stat blocks checked against the published text). A companion appears only when its class / subclass /
 * level (and, where the feature is a choice the sheet cannot see, an explicit optional-feature checkbox) is selected; nothing is generated
 * because a character merely could acquire it.
 *   grant   [{cls, sub?, level, opt?, unlessOpt?}]  any entry matching a column qualifies; `level` is that class's OWN level (never a combined level)
 *   scaling uses the granting class's level only. Anything that needs an ability modifier, proficiency bonus or total character level stays a
 *   handwritten field with its formula (PB, INT, CHA ... are written as text, never computed).
 *   ac / hp / speed: text shown in the stat box. hp = {base, per, mod?} -> "base + per x class level" (+ modifier text). null = handwritten.
 *   abil: six fixed scores, or null for handwritten. forms: selection circles (the player marks one); `formAbil` shows per-form values.
 *   lines: printed in SENSES / DEFENSES; acts: printed in ACTIONS / FEATURES; entries {l: minLevel, t: text} appear from that class level.
 *   trackers: limited-use circles (count known from class data). */
(function () {
  "use strict";
  var COMP = [
    { id: "steel-defender", name: "STEEL DEFENDER", src: "TCoE", grant: [{ cls: "Artificer", sub: "Battle Smith", level: 3 }],
      type: "Medium construct", ac: { 3: "15", 15: "17" }, hp: { base: 2, per: 5, mod: "INT" }, speed: "40 ft.", abil: [14, 12, 14, 4, 10, 6],
      lines: ["Darkvision 60 ft.; passive Perception 10 + 2xPB. Immune poison; charmed, exhaustion, poisoned. Saves DEX +1+PB, CON +2+PB. Skills Athletics +2+PB, Perception +2xPB."],
      acts: ["Rend: melee spell attack, 5 ft., 1d8 + PB force. Vigilant: can't be surprised.", "Repair (action): regains 2d8 + PB HP, or a construct/object within 5 ft.",
        { join: ["Deflect Attack (reaction): disadvantage on an attack vs another creature within 5 ft.", { l: 15, t: " Improved: +2 AC; the attacker takes 1d4 + INT force." }] },
        "Acts after you; only Dodge unless you command it (bonus action)."],
      trackers: [{ label: "Repair", marks: 3, rest: "LR" }] },

    { id: "eldritch-cannon", name: "ELDRITCH CANNON", src: "TCoE", grant: [{ cls: "Artificer", sub: "Artillerist", level: 3 }],
      type: "Small or Tiny object", ac: { 3: "18" }, hp: { base: 0, per: 5 }, speed: "15 if legs", abil: null, noAbil: true,
      forms: ["Flamethrower", "Force Ballista", "Protector"],
      lines: ["Immune poison, psychic, all conditions; checks and saves as 10 (+0). Lasts 1 hour."],
      acts: ["Bonus action (within 60 ft.): activate; if legged, walk or climb 15 ft.", "Flamethrower: 15-ft. cone, DEX save vs spell DC, 2d8 fire (half).",
        "Force Ballista: ranged spell attack, 120 ft., 2d8 force, push 5 ft.", "Protector: 10-ft. burst, 1d8 + INT temp HP (min 1) for it and others.",
        { l: 9, t: "Explosive: damage +1d8; action: detonate, 20 ft., DEX save, 3d8." }, { l: 15, t: "Two cannons at once; you and allies within 10 ft. have half cover." }],
      trackers: [{ label: "Create", marks: 1, rest: "LR", note: "or a spell slot" }] },

    { id: "homunculus", name: "HOMUNCULUS SERVANT", src: "TCoE", opt: "comp-homunculus", grant: [{ cls: "Artificer", level: 2, opt: "comp-homunculus" }],
      type: "Tiny construct", ac: { 2: "13" }, hp: { base: 1, per: 1, mod: "INT" }, speed: "20, fly 30", abil: [4, 15, 12, 10, 10, 7],
      lines: ["Darkvision 60 ft.; passive Perception 10 + 2xPB. Immune poison; exhaustion, poisoned.", "Save DEX +2+PB. Skills Perception +2xPB, Stealth +2+PB."],
      acts: ["Evasion. Force Strike: ranged spell attack, 30 ft., 1d4 + PB force.", "Channel Magic (reaction): delivers a touch spell you cast; within 120 ft. of you.", "Acts after you; only Dodge unless you command it (bonus action)."] },

    { id: "rangers-companion", name: "BEAST COMPANION", src: "PHB", grant: [{ cls: "Ranger", sub: "Beast Master", level: 3, unlessOpt: "tcoe-ranger-primal-companion" }],
      type: null, ac: null, hp: { max4: 4 }, speed: null, abil: null,
      lines: ["Add PB to its AC, attack and damage rolls, saves and skills it is proficient in.", "Max HP: its normal maximum or 4 x Ranger level (shown), whichever is higher. CR 1/4 or lower, Medium or smaller."],
      acts: ["Acts on your initiative. You direct its movement (free); your action: Attack, Dash, Disengage or Help; otherwise it Dodges. Reactions are its own.",
        { l: 5, t: "Extra Attack: you may attack once when you command it to Attack." }, { l: 7, t: "Exceptional Training: bonus action: Dash, Disengage or Help if it did not attack. Attacks count as magical." },
        { l: 11, t: "Bestial Fury: two attacks (or Multiattack) on Attack." }, { l: 15, t: "Share Spells: your self-targeting spells also affect it within 30 ft." }, "If it dies: 8 hours to bond with a new beast."] },

    { id: "primal-companion", name: "PRIMAL COMPANION", src: "TCoE", grant: [{ cls: "Ranger", sub: "Beast Master", level: 3, opt: "tcoe-ranger-primal-companion" }],
      type: "Beast, Medium or Small", ac: { 3: "13 + PB" }, hp: null, speed: null, abil: [14, 12, 15, 8, 14, 11],
      forms: ["Land", "Sea", "Sky"], formAbil: { 0: [14, 14, 15, 8, 14, 11], 1: [14, 14, 15, 8, 14, 11], 2: [6, 16, 13, 8, 14, 11] }, primalHp: true,
      lines: ["Speed: Land 40, climb 40; Sea 5, swim 60; Sky 10, fly 60. Darkvision 60 ft. PB on checks, saves. Scores: Land & Sea / Sky."],
      acts: ["Land Maul: melee spell attack, 5 ft., 1d8+2+PB slashing. Charge (20 ft.): +1d6; STR save (spell DC) or prone.",
        "Sea Binding Strike: melee spell attack, 5 ft., 1d6+2+PB piercing or bludgeoning; grapples (escape DC = spell DC). Amphibious.", "Sky Shred: melee spell attack, 5 ft., 1d4+3+PB slashing. Flyby.",
        "Acts during your turn; Dodge unless commanded (bonus action or one attack).",
        { join: [{ l: 7, t: "Lv 7: bonus-action Dash/Disengage/Help; magical." }, { l: 11, t: " Lv 11: 2 attacks." }, { l: 15, t: " Lv 15: Share Spells." }] }] },

    { id: "drake-companion", name: "DRAKE COMPANION", src: "FToD", grant: [{ cls: "Ranger", sub: "Drakewarden", level: 3 }],
      type: { 3: "Small dragon", 7: "Medium dragon", 15: "Large dragon" }, ac: { 3: "14 + PB" }, hp: { base: 5, per: 5 }, speed: { 3: "40 ft.", 7: "40, fly 40" }, abil: [16, 12, 15, 8, 14, 8],
      forms: ["Acid", "Cold", "Fire", "Lightning", "Poison"], formLabel: "Essence",
      lines: ["Darkvision 60 ft.; passive Perception 12. Saves DEX +1+PB, WIS +2+PB. Immune to its essence type."],
      acts: [{ join: ["Bite: melee attack, +3+PB, 5 ft., 1d6 + PB piercing", { l: 7, t: ", +1d6 essence" }, { l: 15, t: ", +2d6 total" }, "."] },
        "Infused Strikes (reaction): +1d6 essence dmg on another's hit within 30 ft.", "Summon: action. Acts after you; Dodge unless commanded (bonus action).",
        { l: 7, t: "You resist its essence type; ride it if Medium or smaller." }, { l: 15, t: "Reflexive Resistance (reaction): you or it resist one hit within 30 ft." }],
      trackers: [{ label: "Summon", marks: 1, rest: "LR", note: "or slot" }, { l: 15, label: "Resist", marks: 6, rest: "LR", note: "PB" }] },

    { id: "wildfire-spirit", name: "WILDFIRE SPIRIT", src: "TCoE", grant: [{ cls: "Druid", sub: "Circle of Wildfire", level: 2 }],
      type: "Small elemental", ac: { 2: "13" }, hp: { base: 5, per: 5 }, speed: "30, fly 30", abil: [10, 14, 14, 13, 15, 11],
      lines: ["Darkvision 60 ft.; passive Perception 12. Immune fire; charmed, frightened, grappled, prone, restrained."],
      acts: ["Summon: action, spend a Wild Shape use; within 30 ft.; others within 10 ft. DEX save or 2d6 fire. Lasts 1 hour.", "Flame Seed: ranged spell attack, 60 ft., 1d6 + PB fire.",
        "Fiery Teleportation: it and willing creatures within 5 ft. teleport 15 ft.; creatures within 5 ft. of its start: DEX save or 1d6 + PB fire.", "Acts after you; only Dodge unless a bonus action commands it.",
        { l: 6, t: "Enhanced Bond: +d8 to one fire/healing roll of your spells; spells may originate from it." }] },

    { id: "hound-of-ill-omen", name: "HOUND OF ILL OMEN", src: "XGtE", grant: [{ cls: "Sorcerer", sub: "Shadow Magic", level: 6 }],
      type: "Medium monstrosity", ac: { 6: "14" }, hp: { base: 37, per: 0, fixed: true }, speed: "50 ft.", abil: [17, 15, 15, 3, 12, 7],
      lines: ["Appears with temp HP = half your Sorcerer level. Perception +3, Stealth +4 (passive 13). Pack Tactics; keen hearing and smell."],
      acts: ["Bonus action, 3 sorcery points: appears within 30 ft. of a target within 120 ft.; lasts 5 minutes or until it or the target is at 0 HP.", "Moves only toward its target and only attacks it (opportunity attacks too).",
        "Bite: melee attack, +5, 5 ft., 2d6 + 3 piercing; STR save DC 13 or prone.", "Moves through creatures/objects as difficult terrain; 5 force damage if it ends its turn inside an object.", "Target has disadvantage on saves vs your spells while the hound is within 5 ft."] },

    { id: "manifest-echo", name: "ECHO", src: "EGtW", grant: [{ cls: "Fighter", sub: "Echo Knight", level: 3 }],
      type: "Magical image, your size", ac: { 3: "14 + PB" }, hp: { base: 1, per: 0, fixed: true }, speed: "30 ft.", abil: null, noAbil: true,
      lines: ["Immune to all conditions. Saves use your saving throw bonuses. Destroyed if more than 30 ft. from you at the end of your turn, or if you are incapacitated."],
      acts: ["Bonus action: manifest within 15 ft. (replaces any other); dismiss as a bonus action. Free: move it up to 30 ft.", "Bonus action: swap places with it (costs 15 ft. of movement).",
        "Attack action: each attack may originate from your space or its space.", "Reaction: opportunity attack as if in its space (creature within 5 ft. of it moves away).",
        { l: 7, t: "Echo Avatar (action, 10 min.): see and hear through it up to 1,000 ft. away; you are blinded and deafened." }] },

    { id: "dancing-item", name: "DANCING ITEM", src: "TCoE", grant: [{ cls: "Bard", sub: "College of Creation", level: 6 }],
      type: "Large construct", ac: { 6: "16" }, hp: { base: 10, per: 5 }, speed: "30, fly 30", abil: [18, 14, 16, 4, 10, 6],
      lines: ["Darkvision 60 ft.; passive Perception 10. Immune poison, psychic; charmed, exhaustion, poisoned, frightened."],
      acts: ["Animate (action): a Large or smaller nonmagical item within 30 ft.; 1 hour; one at a time.", "Slam: melee spell attack, 5 ft., 1d10 + PB force. Immutable Form.",
        "Irrepressible Dance: a creature starting its turn within 10 ft.: you raise or lower its speed by 10 ft.", "Acts after you; only Dodge unless commanded (bonus action; free with Bardic Inspiration)."],
      trackers: [{ label: "Animate", marks: 1, rest: "LR", note: "or a 3rd-level+ slot" }] },

    { id: "accursed-specter", name: "ACCURSED SPECTER", src: "XGtE / MM", grant: [{ cls: "Warlock", sub: "The Hexblade", level: 6 }],
      type: "Medium undead", ac: { 6: "12" }, hp: { base: 22, per: 0, fixed: true }, speed: "fly 50", abil: [1, 14, 11, 10, 10, 11],
      lines: ["Rises with temp HP = half your Warlock level. Darkvision 60 ft. Resist acid, cold, fire, lightning, thunder, nonmagical weapons. Immune necrotic, poison; most conditions."],
      acts: ["Rises when you slay a humanoid; gone after your next long rest. Obeys your verbal commands; own turns.", "Life Drain: melee attack, +4 + your CHA mod (min +0), 5 ft., 3d6 necrotic; CON save DC 10 or max HP reduced.",
        "Incorporeal Movement. Sunlight Sensitivity."],
      trackers: [{ label: "Bind", marks: 1, rest: "LR" }] },

    { id: "chain-familiar", name: "FAMILIAR (CHAIN)", src: "PHB", opt: "comp-chain-familiar", grant: [{ cls: "Warlock", level: 3, opt: "comp-chain-familiar" }],
      type: null, ac: null, hp: null, speed: null, abil: null,
      forms: ["Imp", "Pseudodragon", "Quasit", "Sprite", "Normal form"], formLabel: "Form",
      lines: ["Normal form: any Find Familiar animal. Monster Manual stats."],
      acts: ["Find Familiar as a ritual, no slot. Own initiative; obeys you; cannot attack, but when you take the Attack action you may forgo one attack so it attacks with its reaction.",
        "Telepathy 100 ft.; action: perceive through it; reaction: delivers touch spells. 0 HP: vanishes, recast to return.",
        "If taken: Investment of the Chain Master (fly/swim 40, bonus-action Attack, magical, your DC, reaction resistance); Voice of the Chain Master."] },

    { id: "find-familiar", name: "FAMILIAR", src: "PHB", opt: "comp-find-familiar", grant: [{ level: 1, opt: "comp-find-familiar" }, { cls: "Druid", level: 2, opt: "tcoe-druid-wild-companion" }],
      type: null, ac: null, hp: null, speed: null, abil: null,
      forms: ["Bat", "Cat", "Crab", "Frog", "Hawk", "Lizard", "Octopus", "Owl", "Snake", "Fish", "Rat", "Raven", "Sea horse", "Spider", "Weasel"], formLabel: "Form",
      lines: ["Celestial, fey or fiend (your choice); Monster Manual stats of its form."],
      acts: ["Own initiative; obeys you; cannot attack, but may take other actions.", "Telepathy within 100 ft.; action: see and hear through it until your next turn. Reaction: delivers touch spells.",
        "At 0 HP it vanishes; recast to return. Action: dismiss to a pocket dimension, or forever."] },

    { id: "find-steed", name: "STEED", src: "PHB", opt: "comp-find-steed", grant: [{ level: 1, opt: "comp-find-steed" }],
      type: null, ac: null, hp: null, speed: null, abil: null,
      forms: ["Warhorse", "Pony", "Camel", "Elk", "Mastiff"], formLabel: "Form",
      lines: ["Celestial, fey or fiend (your choice); Monster Manual stats. INT 5 or less becomes 6; it understands one language you speak."],
      acts: ["Your mount in combat and out. Spells you cast that target only you also target it while you ride.", "Telepathy within 1 mile. One bonded steed at a time.",
        "At 0 HP it disappears; recast to restore it to full HP. Action: dismiss, or release it."] },

    { id: "find-greater-steed", name: "GREATER STEED", src: "XGtE", opt: "comp-greater-steed", grant: [{ level: 1, opt: "comp-greater-steed" }],
      type: null, ac: null, hp: null, speed: null, abil: null,
      forms: ["Griffon", "Pegasus", "Peryton", "Dire wolf", "Rhinoceros", "Saber-toothed tiger"], formLabel: "Form",
      lines: ["Celestial, fey or fiend (your choice); Monster Manual stats. INT 5 or less becomes 6; it understands one language you speak."],
      acts: ["You control the mount in combat. Spells you cast that target only you also target it while you ride.", "Telepathy within 1 mile. One bonded mount (steed or greater steed) at a time.",
        "At 0 HP or dismissed it disappears; recast to restore it to full HP. Action: release it."] },

    { id: "fungal-zombie", name: "FUNGAL ZOMBIE", src: "TCoE / MM", grant: [{ cls: "Druid", sub: "Circle of Spores", level: 6 }],
      type: "Medium undead (zombie)", ac: { 6: "8" }, hp: { base: 22, per: 0, fixed: true }, speed: "20 ft.", abil: [13, 6, 16, 3, 6, 5],
      lines: ["Rises with 1 HP (maximum 22). Darkvision 60 ft.; passive Perception 8. Save WIS +0. Immune poison; poisoned."],
      acts: ["Fungal Infestation (reaction): a Small or Medium beast or humanoid dies within 10 ft.; it rises, obeys your mental commands, and collapses after 1 hour.",
        "Acts right after you; its only action is Attack: Slam, melee attack, +3, 5 ft., 1d6 + 1 bludgeoning. Undead Fortitude."],
      trackers: [{ label: "Uses", field: "WIS mod (min 1)", rest: "LR" }] },

    { id: "thrall", name: "THRALL", src: "PHB", grant: [{ cls: "Warlock", sub: "The Great Old One", level: 14 }],
      type: null, ac: null, hp: null, speed: null, abil: null,
      lines: ["Any humanoid you touch while it is incapacitated (Create Thrall, action): use the statistics of that creature."],
      acts: ["Charmed by you until remove curse is cast on it, the charmed condition is removed, or you use Create Thrall again.", "You can communicate telepathically with it while you are on the same plane."] },

    { id: "controlled-undead", name: "CONTROLLED UNDEAD", src: "DMG", grant: [{ cls: "Paladin", sub: "Oathbreaker", level: 3 }],
      type: null, ac: null, hp: null, speed: null, abil: null,
      lines: ["Use the statistics of the undead creature you control."],
      acts: ["Control Undead (Channel Divinity, action): one undead within 30 ft.; WIS save vs your spell DC or it obeys your commands for 24 hours, or until you use this again.",
        "An undead whose CR is equal to or greater than your Paladin level is immune."] },

    { id: "commanded-undead", name: "COMMANDED UNDEAD", src: "PHB", grant: [{ cls: "Wizard", sub: "School of Necromancy", level: 14 }],
      type: null, ac: null, hp: null, speed: null, abil: null,
      lines: ["Use the statistics of the undead creature you command (including ones made by other wizards)."],
      acts: ["Command Undead (action): one undead within 60 ft.; CHA save vs your spell DC. Failed: friendly, obeys you until you use this again. Success: you cannot use this on it again.",
        "INT 8+: advantage on the save. INT 12+: repeats the save at the end of every hour."] },

    { id: "undead-servant", name: "UNDEAD SERVANT", src: "PHB / TCoE", opt: "comp-undead-servant", grant: [{ level: 1, opt: "comp-undead-servant" }],
      type: null, ac: null, hp: null, speed: null, abil: null,
      forms: ["Skeleton", "Zombie", "Ghoul", "Ghast", "Wight", "Mummy"], formLabel: "Form",
      lines: ["Monster Manual statistics of its form.", { sub: "School of Necromancy", l: 6, t: "Undead Thralls: max HP +Wizard level (not shown in the box); adds PB to its weapon damage; one extra corpse with Animate Dead." }],
      acts: ["Animate Dead (3rd, 24 h) or Create Undead (6th, night only; ghouls, ghasts, wights, mummies as it rises): bonus action each turn to command any of them within 60 ft. (120 ft.).",
        "No order: it only defends itself. Control ends after 24 hours; recast on it before then to keep it. Undying Servitude invocation: Animate Dead once per long rest."] },

    { id: "simulacrum", name: "SIMULACRUM", src: "PHB", opt: "comp-simulacrum", grant: [{ level: 1, opt: "comp-simulacrum" }],
      type: "Construct (copy of a beast or humanoid)", ac: null, hp: null, speed: null, abil: null,
      lines: ["Half the original's hit point maximum; otherwise the original's statistics, without equipment."],
      acts: ["Friendly; obeys your spoken commands; acts on your turn. Never levels up or regains spell slots.", "Repair: alchemical laboratory, 100 gp per HP. Lasts until it drops to 0 HP."] },

    { id: "custom-companion", name: "COMPANION", src: "", manual: true, opt: "comp-manual", grant: [{ level: 1, opt: "comp-manual" }],
      type: null, ac: null, hp: null, speed: null, abil: null, lines: [], acts: [] }
  ];
  window.DS_COMPANIONS = COMP;
})();
