import { describe, expect, it } from 'vitest';
import type { Monster } from '../compendium/monster';
import { creatureForSummoner, type Summoner } from './scaledCreature';

/** Werte für Übungsbonus +2, Zauberangriff +4 und SG 12 */
const BEAST = {
  name: 'Nebelwolf',
  armorClass: 15,
  hitPoints: 20,
  hitDice: '3W8',
  proficiencyBonus: 2,
  savingThrows: { strength: 4, dexterity: 4, constitution: 4, intelligence: 1, wisdom: 4, charisma: 2 },
  traits: [{ name: 'Ansturm', description: 'Stärkerettungswurf gegen SG 12.', attack: null }],
  actions: [
    {
      name: 'Biss',
      description: 'Nahkampfwaffenangriff: +4 auf Treffer. Treffer: 8 (1W8+4) Hiebschaden.',
      attack: {
        kind: 'melee',
        attackBonus: 4,
        reach: '1,5 m',
        damage: [{ average: 8, dice: '1W8+4', type: 'slashing' }],
      },
    },
  ],
  bonusActions: [],
  reactions: [],
  scaling: { characterClass: 'ranger', hitPoints: 5, hitPointsPerLevel: 5 },
} as unknown as Monster;

const RANGER: Summoner = {
  proficiencyBonus: 3,
  classes: [{ key: 'ranger', level: 7, casting: { attackBonus: 6, saveDc: 14 } }],
};

describe('creatureForSummoner', () => {
  it('Given ein Waldläufer der Stufe 7, Then wachsen RK, TP und Trefferwürfel', () => {
    const { armorClass, hitPoints, hitDice } = creatureForSummoner(BEAST, RANGER);

    expect([armorClass, hitPoints, hitDice]).toEqual([16, 40, '7W8']);
  });

  it('Given sein Zauberangriff +6, Then trifft das Wesen damit und macht mehr Schaden', () => {
    expect(creatureForSummoner(BEAST, RANGER).actions[0]?.description).toBe(
      'Nahkampfwaffenangriff: +6 auf Treffer. Treffer: 9 (1W8+5) Hiebschaden.',
    );
  });

  it('Given sein Zauber-SG 14, Then steht er im Merkmal', () => {
    expect(creatureForSummoner(BEAST, RANGER).traits[0]?.description).toBe('Stärkerettungswurf gegen SG 14.');
  });

  it('Then kommt der höhere Übungsbonus auf die Rettungswürfe', () => {
    expect(creatureForSummoner(BEAST, RANGER).savingThrows.strength).toBe(5);
  });

  it('Then ist das Ergebnis ein fester Wertekasten, der nicht noch einmal wächst', () => {
    expect(creatureForSummoner(BEAST, RANGER).scaling).toBeUndefined();
  });

  it('Given keine Stufe in der Klasse, Then bleibt der Kasten, wie er ist', () => {
    expect(creatureForSummoner(BEAST, { ...RANGER, classes: [] })).toBe(BEAST);
  });
});
