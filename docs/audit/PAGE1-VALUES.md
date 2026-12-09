# Page 1 mechanical values: verification (read-only; Page 1 was not modified)
Checked by running `DS.rules.page1Features` at every relevant level and comparing with the 2014 class tables (PHB, XGtE, SCAG, TCoE).

| Value | Printed on Page 1 | Result |
|---|---|---|
| Sneak Attack | `Sneak Attack (1d6)` L1, 2d6 L3, 3d6 L5, … 5d6 L9, 6d6 L11, 7d6 L13, 9d6 L17, 10d6 L19-20 | correct at every level |
| Rage uses and damage | `Rage (2/day, +2)` … `(3/day, +2)` L3, `(4/day)` L6, `+3` L9, `(5/day)` L12, `+4` L16, `(6/day)` L17, `(Unlimited, +4)` L20 | correct |
| Brutal Critical | 1 die L9, 2 dice L13, 3 dice L17 | correct |
| Martial Arts die | d4, d6 at 5, d8 at 11, d10 at 17 | correct |
| Unarmored Movement | +10 ft L2, +15 L6, +20 L10, +25 L14, +30 L18 | correct |
| Bardic Inspiration die / Song of Rest | d6, d8 L5, d10 L10, d12 L15; Song d6, d8 L9, d10 L13, d12 L17 | correct |
| Extra Attack (Fighter) | 2 at 5, 3 at 11, 4 at 20; Action Surge 1 / 2; Indomitable 1/2/3 | correct |
| Channel Divinity uses, Destroy Undead CR | 1/2/3 uses; CR 1/2 (5), 1 (8), 2 (11), 3 (14), 4 (17) | correct |
| Wild Shape CR | 1/4, 1/2 L4, 1 L8 | correct |
| Aura of Protection / Courage range | 10 ft, 30 ft from 18 | correct |
| Infuse Item | `(4 known, 2 on)` … `(12 known, 6 on)` | correct |
| Invocations, Metamagic, Favored Enemy, Natural Explorer counts | correct at every level | correct |

## Values Page 1 does not print (gaps; I did not change Page 1)
These were never printed on Page 1 and are not on Page 2 either, because they are damage or effect values rather than counts. Say which, if any, you want added to Page 1 as scale text:
- Divine Strike dice (1d8, 2d8 at 14) for the nine Divine Strike domains; Gathered Swarm (1d6, 1d8 at 11); Improved/Superior Critical range (19-20, 18-20); Survivor; Dark One's Blessing temp HP; Psychic Blades dice (Whispers 2d6 … 8d6; Soulknife 1d6/1d4); Radiant Sun Bolt die; Mantle of Inspiration temp HP (5/8/11/14); Circle Forms resolves only as "CR lvl/3" (Page 2 prints the number from level 6); Wild Shape duration and fly/swim limits (duration is now a Page 2 label); Divine Smite and Improved Divine Smite dice (also on the Page 3 list); Ki, Lay on Hands, Font of Magic show no pool size on Page 1 (pools are on Page 2).
No incorrect value was found.


## Update (owner approval, 2026-12-08): values added to Page 1 (verified against the 2014 text, 5e.tools PHB/DMG/XGtE/TCoE/BGG)
Divine Strike `(1d8)` L8, `(2d8)` L14 in all nine domains (Death DMG; Forge XGtE; Life, Nature, Tempest, Trickery, War PHB; Order, Twilight TCoE); Improved Critical `(19-20)`; Superior Critical `(18-20)`; Psychic Blades (Whispers) `(2d6)` / 3d6 L5 / 5d6 L10 / 8d6 L15, (Soulknife) `(1d6 / 1d4)`; Mantle of Inspiration `(5 THP)` / 8 L5 / 11 L10 / 14 L15; Gathered Swarm `(1d6)` / 1d8 L11 (Mighty Swarm); Planar Warrior `(1d8)` / 2d8 L11; Dreadful Strikes `(1d4)` / 1d6 L11; Radiant Sun Bolt `(d4)` / d6 L5 / d8 L11 / d10 L17 (the Martial Arts die); Guardian Coil `(1d8)` / 2d8 L10; Starry Form `(1d8)` / 2d8 L10 (Archer and Chalice); Elemental Cleaver `(1d6)` / 2d6 L14.
Not added (flat, or depend on an ability modifier or a choice): Survivor, Dark One's Blessing, Slayer's Prey, Colossus Slayer, Blessed Strikes, Improved Divine Smite, Storm Aura (depends on environment). Divine Smite stays on the Page 3 record. Page 1 layout and sizing are unchanged (all Page 1 fit tests pass; `screens/p1-champion-cleric-values.png`).
