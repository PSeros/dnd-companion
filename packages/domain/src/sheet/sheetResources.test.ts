import { describe, expect, it } from 'vitest';
import { featurePools } from './sheetResources';

const modifiers = { strength: 0, dexterity: 2, constitution: 1, intelligence: 0, wisdom: 1, charisma: -1 };

describe('featurePools', () => {
  it('Given den Charismamodifikator als Anzahl, When er negativ ist, Then gilt das Minimum', () => {
    const [pool] = featurePools(
      [
        {
          id: 'bard.inspiration',
          name: 'Bardische Inspiration',
          maximum: { ability: 'charisma', bonus: 0, minimum: 1 },
          recharges: [{ on: 'longRest', amount: 'all' }],
        },
      ],
      modifiers,
    );

    expect(pool?.maximum).toBe(1);
  });

  it('Given Modifikator plus Bonus, When er positiv ist, Then zählt beides', () => {
    const [pool] = featurePools(
      [
        {
          id: 'paladin.divineSense',
          name: 'Göttliches Gespür',
          maximum: { ability: 'dexterity', bonus: 1, minimum: 1 },
          recharges: [],
        },
      ],
      modifiers,
    );

    expect(pool?.maximum).toBe(3);
  });
});
