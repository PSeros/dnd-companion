import { describe, expect, it } from 'vitest';
import { armorSummary, costText, damageText, weaponSummary, weightText } from './itemLabels';

const t = (key: string, values?: Record<string, string | number>) =>
  values === undefined ? key : `${key}(${Object.values(values).join(',')})`;

describe('itemLabels', () => {
  it('Given Kosten und Gewicht, When sie formatiert werden, Then wie im Regelwerk', () => {
    expect([costText({ amount: 1500, coin: 'gp' }), weightText(0.25), weightText(27.5)]).toEqual([
      '1.500 GM',
      '0,25 kg',
      '27,5 kg',
    ]);
  });

  it.each([
    [3, '1W8+3 items.damageTypes.slashing'],
    [-1, '1W8−1 items.damageTypes.slashing'],
    [0, '1W8 items.damageTypes.slashing'],
  ])('Given Modifikator %d, When der Schaden formatiert wird, Then „%s“', (modifier, expected) => {
    expect(damageText({ dice: '1W8', modifier, type: 'slashing' }, t)).toBe(expected);
  });

  it('Given ein Langschwert, When es zusammengefasst wird, Then Schaden und Eigenschaften', () => {
    const summary = weaponSummary(
      {
        category: 'martial',
        kind: 'melee',
        damage: { dice: '1W8', type: 'slashing' },
        extraDamage: [],
        ability: null,
        versatileDice: '1W10',
        range: null,
        properties: ['versatile'],
        propertiesText: 'Vielseitig (1W10)',
        mastery: null,
      },
      t,
    );

    expect(summary).toBe('1W8 items.damageTypes.slashing · Vielseitig (1W10)');
  });

  it('Given ein Schild +1 und ein Kettenpanzer, When sie zusammengefasst werden, Then mit Bonus und Stärke', () => {
    const shield = armorSummary({ type: 'shield', armorClass: 2, strength: null, stealthDisadvantage: false }, 1, t);
    const chain = armorSummary({ type: 'heavy', armorClass: 16, strength: 13, stealthDisadvantage: true }, null, t);

    expect([shield, chain]).toEqual([
      'items.shieldBonus(3)',
      'items.armorClassBy.heavy(16) · items.strengthRequired(13)',
    ]);
  });
});
