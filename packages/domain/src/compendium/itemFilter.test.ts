import { describe, expect, it } from 'vitest';
import { isBaseItemFor, type Item, needsBaseItem } from './item';
import { filterItems } from './itemFilter';
import { NO_ITEM_MECHANICS } from './itemMechanics';

function anItem(changes: Partial<Item> & Pick<Item, 'name'>): Item {
  return {
    id: `2014:${changes.name}`,
    slug: changes.name,
    source: 'srd51',
    edition: '2014',
    category: 'gear',
    rarity: null,
    variant: null,
    attunement: false,
    attunementRequirement: null,
    cost: null,
    weight: null,
    bundle: 1,
    weapon: null,
    armor: null,
    bonus: null,
    container: null,
    contents: [],
    charges: null,
    mechanics: NO_ITEM_MECHANICS,
    description: '',
    ...changes,
  };
}

const longsword = anItem({
  name: 'Langschwert',
  category: 'weapon',
  weapon: {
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
});
const flameTongue = anItem({ name: 'Flammenzunge', category: 'weapon', rarity: 'rare', attunement: true });
const rope = anItem({ name: 'Seil' });

describe('filterItems', () => {
  it('Given magische und nichtmagische Gegenstände, When nur magische gefragt sind, Then bleibt die Flammenzunge', () => {
    const result = filterItems([longsword, flameTongue, rope], { magic: true });

    expect(result.map((item) => item.name)).toEqual(['Flammenzunge']);
  });

  it('Given eine Suche, When sie einen Namensanfang trifft, Then steht dieser Treffer vorn', () => {
    const result = filterItems([anItem({ name: 'Brecheisen' }), anItem({ name: 'Eisenkette' })], { query: 'eisen' });

    expect(result.map((item) => item.name)).toEqual(['Eisenkette', 'Brecheisen']);
  });

  it('Given verschiedene Arten, When nach Waffen gefiltert wird, Then bleiben nur Waffen', () => {
    const result = filterItems([longsword, rope, flameTongue], { categories: ['weapon'], magic: false });

    expect(result.map((item) => item.name)).toEqual(['Langschwert']);
  });
});

describe('needsBaseItem', () => {
  it('Given eine magische Waffe ohne eigene Werte, When gefragt wird, Then braucht sie eine Grundwaffe', () => {
    expect([needsBaseItem(flameTongue), needsBaseItem(longsword), needsBaseItem(rope)]).toEqual([true, false, false]);
  });
});

describe('isBaseItemFor', () => {
  it('Given ein Langschwert, When es Grundlage einer magischen Waffe sein soll, Then passt es nur zur gleichen Fassung', () => {
    const result = [
      isBaseItemFor(longsword, flameTongue),
      isBaseItemFor(longsword, { ...flameTongue, edition: '2024' }),
      isBaseItemFor(rope, flameTongue),
    ];

    expect(result).toEqual([true, false, false]);
  });
});
