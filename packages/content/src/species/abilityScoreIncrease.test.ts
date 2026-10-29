import { describe, expect, it } from 'vitest';
import { abilityScoreIncreaseIn } from './abilityScoreIncrease';

describe('abilityScoreIncreaseIn', () => {
  it.each([
    ['Dein Geschicklichkeitswert steigt um 2.', { dexterity: 2 }],
    ['Dein Stärkewert steigt um 2 und deine Konstitution um 1.', { strength: 2, constitution: 1 }],
    ['Dein Intelligenzwert steigt um 1 und dein Charismawert um 2.', { intelligence: 1, charisma: 2 }],
  ])('%s', (text, fixed) => {
    expect(abilityScoreIncreaseIn(text)).toEqual({ fixed, choice: null });
  });

  it('liest frei wählbare Erhöhungen neben festen', () => {
    const result = abilityScoreIncreaseIn(
      'Dein Charismawert steigt um 2, zwei andere Attributswerte deiner Wahl steigen um 1.',
    );

    expect(result).toEqual({ fixed: { charisma: 2 }, choice: { count: 2, amount: 1 } });
  });

  it('erhöht beim Menschen jedes Attribut', () => {
    const result = abilityScoreIncreaseIn('Jeder deiner Attributswerte steigt um 1.');

    expect(result.fixed).toEqual({
      strength: 1,
      dexterity: 1,
      constitution: 1,
      intelligence: 1,
      wisdom: 1,
      charisma: 1,
    });
  });
});
