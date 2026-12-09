# Page 5 companion completeness and rules-verification audit

Status: closeout verification, 9 December 2026 (completeness pass, then a rules pass against the published text; both recorded below).

Scope: official 2014-era WotC sources supported by the generator (PHB, XGtE, TCoE, SCAG, EGtW, VRGtR, MToF, GGtR, FToD, SCC, BGG, DSotDQ, DMG). No Unearthed Arcana, no 2024 content. Evidence base: the structured class-feature, subclass-feature, optional-feature, spell and bestiary data of the 5etools project (raw JSON from the public 5etools-src repository, retrieved 9 December 2026), which reproduces the printed 2014 text of those books. The printed books themselves were not consulted; "verified" below means "agrees with the published text as transcribed there".

## Inclusion rule (applied consistently)
A candidate gets a **dedicated companion column** when ALL of these hold:
1. It is a **persistent** creature or object that acts on its own turn or under the player's command (not a one-off effect);
2. It has **its own game statistics** the player must track (HP, AC, attacks, trackers or an action economy rule) for **more than one scene / a long duration** (an hour or longer, or until dismissed/destroyed);
3. It is **granted** by the character's actual selections (class, subclass, level, ticked optional feature), never merely possible.

Temporary effects are **not** given a column: spells with a duration of 1 minute or less, concentration summons that are a spell-slot-scaled swarm of identical creatures (Conjure Animals / Woodland Beings / Minor Elementals / Fey / Celestial / Elemental, Summon * from TCoE, Spiritual Weapon, Spirit Guardians, Animate Objects, Giant Insect, Dancing Lights, Unseen Servant, Phantom Steed's mount-only statistics, Flaming Sphere, Arcane Hand, Create Undead/Animate Dead are covered below), Wild Shape / polymorph forms (the character, not a companion), and abilities that only mimic a creature (Beast Master's none). Those belong to the spell entries on Page 3 or the feature trackers on Page 2. Anything the player wants anyway can be added as a **Custom companion** (manual option, any class).

Alternative access is never restricted: Find Familiar, Find Steed, Find Greater Steed, Animate Dead style undead servants and Simulacrum are offered to **every class** through the *Optional Features & Selections* panel (spell lists, feats such as Ritual Caster / Fey Touched, multiclass spellcasting, Magic Initiate and magic items all provide the same spells). Only automatic generation uses the class grant; the checkbox is the player's statement that they have access.

## Supported (22 entries: 21 named companions + the Custom option)
| Companion | Source of grant | Automatic or by tick | Notes |
|---|---|---|---|
| Steel Defender | Artificer: Battle Smith 3 | automatic | AC/HP scale (2 + 5 x Artificer level + INT); Improved Defender at 15; Repair tracker |
| Eldritch Cannon | Artificer: Artillerist 3 | automatic | object layout, no ability scores; variants Flamethrower / Force Ballista / Protector |
| Homunculus Servant | Artificer 2, Infusion | tick (Homunculus) | HP 1 + INT + Artificer level; PB-dependent values left as formulas |
| Ranger's Companion | Ranger: Beast Master 3 | automatic (unless Primal Companion ticked) | HP minimum 4 x Ranger level; PB/level-dependent values as formulas |
| Primal Companion | Ranger: Beast Master 3, TCoE option | tick (replaces Ranger's Companion) | Land / Sea / Sky form circles |
| Drake Companion | Ranger: Drakewarden 3 | automatic | six Essence circles; Bite damage and size/speed scale with Ranger level |
| Spirit of Wildfire | Druid: Circle of Wildfire 2 | automatic | HP 5 x Druid level; Fiery Teleportation / Enhanced Bond |
| Hound of Ill Omen | Sorcerer: Shadow Magic 6 | automatic | 1 hour, once per long rest tracker |
| Manifest Echo | Fighter: Echo Knight 3 | automatic | object-like layout; Unleash Incarnation and Reclaim Potential (CON-modifier trackers) are Page 2 trackers, not part of this column |
| Dancing Item | Bard: College of Creation 6 | automatic | scales with Bard level; Animating Performance tracker |
| Accursed Specter | Warlock: The Hexblade 6 | automatic | slain humanoid; temporary HP formula (CHA) |
| Pact of the Chain familiar | Warlock 3, Pact Boon | tick (Chain familiar) | Imp / Pseudodragon / Quasit / Sprite / Normal-form circles; Investment of the Chain Master |
| Find Familiar | spell (any class); Druid Wild Companion | tick; Druid: tick of Wild Companion | familiar form is player-written |
| Find Steed | spell (Paladin 2 lists; any class access) | tick | companion creature, 5e.tools bestiary statistics by selection |
| Find Greater Steed | spell (Paladin 4; any class access) | tick | |
| Fungal Zombie (Spores Zombie) | Druid: Circle of Spores 6 (Symbiotic Entity / Fungal Infestation) | automatic | uses per long rest = WIS modifier (min 1), handwritten |
| Thrall | Warlock: Great Old One 14 (Create Thrall) | automatic | charmed humanoid; stats of the creature, player-written |
| Controlled Undead | Paladin: Oathbreaker 3 (Control Undead) | automatic | undead under the Oathbreaker's control, max CR by level |
| Commanded Undead | Wizard: Necromancy 14 (Command Undead) | automatic | one target at a time |
| Undead Servant | Animate Dead / Create Undead / Necromancy Undead Thralls | tick (Undead servant) | Skeleton / Zombie / Ghoul / Ghast / Wight / Mummy circles; Necromancy 6 Undead Thralls line |
| Simulacrum | spell (any class access) | tick | half HP of the original; cannot regain slots |
| Custom companion | any pet, mount, creature, summon | tick (Manual) | all fields blank, three columns max |

## Considered and NOT given a dedicated column (reason)
| Candidate | Source | Reason |
|---|---|---|
| Conjure Animals, Conjure Woodland Beings, Conjure Minor Elementals, Conjure Fey, Conjure Celestial, Conjure Elemental | PHB | concentration summons (up to 1 hour) of several identical creatures; temporary effect, tracked on the Page 3 spell entry; a Custom companion can hold one if wanted |
| Summon Beast, Summon Fey, Summon Shadowspawn, Summon Undead, Summon Construct, Summon Aberration, Summon Elemental, Summon Greater Demon, Summon Lesser Demons, Summon Celestial, Summon Draconic Spirit, Summon Fiend (TCoE; FToD) | TCoE, FToD | concentration, up to 1 hour, statistics depend on spell slot level and spell save/attack; temporary effect |
| Phantom Steed | PHB | 1 hour, a mount without attacks of its own; Custom companion |
| Animate Objects | PHB | many objects, 1 minute, concentration |
| Animate Dead, Create Undead | PHB | **supported** through the Undead Servant option |
| Spiritual Weapon, Spirit Guardians, Flaming Sphere, Arcane Hand (Bigby's Hand), Dancing Lights, Unseen Servant, Guardian of Faith, Arcane Sword, Giant Insect | PHB | effects or short/concentration constructs without lasting statistics; Page 3 spell entries |
| Wild Shape (every Druid circle), Polymorph, True Polymorph | PHB | the character or a target changes form; Wild Shape trackers are on Page 2 |
| Awaken (Awakened Shrub / Tree / Beast) | PHB | permanent, but not tied to any class selection and fully manual; Custom companion |
| Ordinary pets, riding / war horses, hirelings, retainers | PHB, DMG | Custom companion (manual) |
| Aberrant Mind / Clockwork Soul / Spirit Shroud / Psionic effects | TCoE | not creatures |
| Circle of Stars Starry Form, Circle of the Moon, Totem Warrior spirits, Rune Knight Giant's Might | PHB, XGtE, TCoE | the character's own transformation or spirit effects |
| Mage Hand, Find Traps, Sending, Message | PHB | effects |

Features checked and found NOT to create a companion (so nothing is missing): Barbarian (all paths), Monk (all traditions), Rogue (all archetypes), Cleric (all domains, including Grave / Order / Twilight), Fighter other than Echo Knight, Paladin other than Oathbreaker, Bard other than Creation, Sorcerer other than Shadow Magic, Warlock other than Hexblade / Great Old One / Chain, Wizard other than Necromancy. If a class or subclass not listed here is later found to grant a persistent creature, add it to data/companions.js (nothing else changes).

## Rules verification record (closeout)
Every entry was compared with the class/subclass feature text, the stat block and the spell text. "Match" means every printed number, die, range, duration, action type and command rule agrees. Values that need an ability modifier, the proficiency bonus (PB) or a total level are printed as formulas, never as numbers, and each companion reads only its granting class's own level (never a sum of class levels), so standard multiclass and gestalt characters (up to three classes, each at its own level 1-20) get correct values.

| # | Entry | Checked against | Result | Correction made in this pass |
|---|---|---|---|---|
| 1 | Steel Defender | TCoE Battle Smith: Steel Defender, Improved Defender; Steel Defender stat block | Match: AC 15 (+2 from 15), HP 2 + INT + 5 x level, speed 40, ability scores, saves, skills, senses, immunities, Rend 1d8 + PB force, Repair 2d8 + PB (3/day), Deflect Attack (+1d4 + INT at 15), Vigilant, shares initiative, Dodge unless commanded by bonus action | none |
| 2 | Eldritch Cannon | TCoE Artillerist: Eldritch Cannon, Explosive Cannon (9), Fortified Position (15) | Match: AC 18, HP 5 x level, immunities, 1 hour, bonus-action activation within 60 ft, 15 ft movement if legged, Flamethrower 15-ft cone 2d8, Force Ballista 120 ft 2d8 + 5 ft push, Protector 10 ft 1d8 + INT (min 1) temporary HP, Explosive +1d8 and 20-ft 3d8 detonation, two cannons | "cover" corrected to "half cover" (Fortified Position) |
| 3 | Homunculus Servant | TCoE infusion; Homunculus Servant stat block | Match: AC 13, HP 1 + INT + level, speed 20 / fly 30, scores 4/15/12/10/10/7, Evasion, Force Strike 1d4 + PB at 30 ft, Channel Magic (within 120 ft) | none |
| 4 | Beast Companion (Ranger's Companion) | PHB Beast Master 3, 7, 11, 15 | Match: PB to AC, attacks, damage, saves, skills; HP = higher of normal and 4 x level; CR 1/4 or lower, Medium or smaller; command rules; Exceptional Training; Bestial Fury; Share Spells; 8-hour re-bond | none |
| 5 | Primal Companion | TCoE Primal Companion; Beast of the Land / Sea / Sky stat blocks | Match: AC 13 + PB, HP 5 + 5 x level (Land, Sea) and 4 + 4 x level (Sky), speeds, scores, Maul / Binding Strike / Shred, Charge, Flyby, Primal Bond | added Sea Amphibious and the damage choice of Binding Strike; "acts after you" corrected to "acts during your turn" (the Steel Defender wording had been copied); ability scores now keyed "Land & Sea / Sky". **Not independently confirmed:** whether Tasha's reprint of Exceptional Training for the Primal Companion also allows Dodge; the sheet prints the PHB wording (Dash, Disengage, Help). Web sources disagree and none reaches the book text |
| 6 | Drake Companion | FToD Drakewarden 3, 7, 15; Drake Companion stat block | Match: AC 14 + PB, HP 5 + 5 x level, size by level, speed (fly from 7), scores, saves, Bite 3 + PB to hit 1d6 + PB, Magic Fang +1d6 (7), Empowered Bite 2d6 (15), Infused Strikes, Reflexive Resistance (PB uses), summon 1/long rest or slot | none (Drake's Breath at 11 is a Page 2 feature) |
| 7 | Spirit of Wildfire | TCoE Circle of Wildfire 2, 6; Wildfire Spirit stat block | Match: AC 13, HP 5 + 5 x level, speeds, scores, immunities, Flame Seed 1d6 + PB, Fiery Teleportation, summon cost and 10-ft burst, Enhanced Bond | none |
| 8 | Hound of Ill Omen | XGtE Shadow Magic 6; Monster Manual dire wolf | Match: AC 14, HP 37, speed 50, scores 17/15/15/3/12/7, Perception +3, Stealth +4, Bite +5 2d6 + 3, STR DC 13, Pack Tactics, 3 sorcery points, 120 ft target, 30 ft appearance, 5 minutes | the 5 force damage applies only when it ends its turn inside an **object** (was "creature/object") |
| 9 | Manifest Echo | EGtW Echo Knight 3, 7 | Match: AC 14 + PB, 1 HP, immune to all conditions, uses your saves, 15 ft manifest, 30 ft free move, destroyed beyond 30 ft, swap for 15 ft, attacks from its space, opportunity attacks, Echo Avatar (10 min, 1,000 ft) | added the missing end condition "or if you are incapacitated" |
| 10 | Dancing Item | TCoE Creation 6; Dancing Item stat block | Match: AC 16, HP 10 + 5 x level, speed 30 / fly 30, scores, immunities, Slam 1d10 + PB, Irrepressible Dance, 30 ft, 1 hour, once per long rest or 3rd-level+ slot, free command with Bardic Inspiration | none |
| 11 | Accursed Specter | XGtE Hexblade 6; Monster Manual specter | Match: AC 12, HP 22, fly 50, scores 1/14/11/10/10/11, resistances and immunities, Life Drain +4 + CHA (min 0) 3d6 necrotic, DC 10, temporary HP = half level, until the end of the next long rest | none |
| 12 | Familiar (Pact of the Chain) | PHB Pact of the Chain; TCoE Investment of the Chain Master; PHB Voice of the Chain Master | Match: ritual casting, imp / pseudodragon / quasit / sprite forms, forgo-an-attack rule, Investment benefits | wording condensed to restore 6.0 pt text; content unchanged |
| 13 | Familiar (Find Familiar) | PHB Find Familiar; TCoE Wild Companion | Match: 15 forms, celestial / fey / fiend, own initiative, cannot attack, 100-ft telepathy, touch-spell delivery, dismissal | none |
| 14 | Steed (Find Steed) | PHB Find Steed | Match: five forms, INT becomes 6, mount rules, 1-mile telepathy, one bonded steed | none |
| 15 | Greater Steed | XGtE Find Greater Steed | Match: six forms, rules, shared bond limit with Find Steed | none |
| 16 | Fungal Zombie | TCoE Circle of Spores 6; Monster Manual zombie | Match: reaction, Small / Medium beast or humanoid within 10 ft, 1 HP, 1 hour, only Attack, WIS-modifier uses (minimum 1, handwritten); AC 8, HP 22, speed 20, scores, Slam +3 1d6 + 1 | none |
| 17 | Thrall | PHB Great Old One 14 (Create Thrall) | Match | none |
| 18 | Controlled Undead | DMG Oathbreaker 3 (Control Undead); PHB Paladin Channel Divinity | Match: WIS save at the Paladin spell save DC (Channel Divinity rule), 24 hours, CR immunity | none |
| 19 | Commanded Undead | PHB Necromancy 14 (Command Undead) | Match: 60 ft, CHA save at spell DC, INT 8 / 12 rules | none |
| 20 | Undead Servant | PHB Animate Dead, Create Undead, Necromancy 6 Undead Thralls; TCoE Undying Servitude | Match: bonus-action command at 60 / 120 ft, 24-hour control and re-casting, forms, +Wizard level max HP, + PB weapon damage | none |
| 21 | Simulacrum | PHB Simulacrum | Match: half HP, no equipment, friendly, spoken commands, no levelling or slots, 100 gp per HP repair | none |
| 22 | Custom companion | not a rule | All fields blank by design | none |

Handwritten by design (never computed): everything that needs an ability modifier (INT, CHA, WIS, CON), the proficiency bonus (printed as "PB" / "2xPB"), or a form chosen at the table (essence, form circles, Primal Companion form, familiar, steed, undead form). Object-type entities (Eldritch Cannon, Echo) print no ability-score boxes; Thrall, Controlled Undead, Commanded Undead, Simulacrum, steeds, familiars and the Beast Companion print blank boxes because the creature's own statistics are used.

## Result and open items
- 22 entries, each generated by its own selection in the test suite and fitted at every class level at which it exists: body text 6.2 pt for most; 6.0 pt (Hound of Ill Omen, Chain familiar); 5.8 pt (Primal Companion below 11, Steel Defender at 15+); 5.6 pt (the documented floor) for the densest high-level text of the Beast Companion, Primal Companion (11+) and Drake Companion (15+).
- No official persistent companion with its own turn is omitted without a Custom option.
- Rules ambiguities: Primal Companion replaces Ranger's Companion only when its Tasha's option is on; when more than three companions qualify, the overflow panel lets the player choose, and the sheet prints the names not shown.
- Not confirmed against the printed books: the evidence base is the 5etools transcription (see above); the Primal Companion Exceptional Training / Dodge question is open.
