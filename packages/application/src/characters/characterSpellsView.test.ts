import { NO_ENTRY_MECHANICS, NO_ITEM_MECHANICS } from '@dnd/domain';
import { aFeature, anItem, aMonster } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { featureCreaturesView, itemCreaturesView } from './characterSpellsView';

describe('itemCreaturesView', () => {
  const horn = anItem({
    name: 'Horn von Walhalla',
    mechanics: {
      ...NO_ITEM_MECHANICS,
      powers: [
        {
          name: 'Blasen',
          effect: {
            kind: 'actions',
            actions: [{ kind: 'summon', creatures: ['Berserker'], count: 2, exclusive: true }],
          },
          cost: { kind: 'free' },
        },
      ],
    },
  });
  const monsters = [
    aMonster({ name: 'Berserker', edition: '2014' }),
    aMonster({ name: 'Berserker', edition: '2024' }),
    aMonster({ name: 'Ritter', edition: '2014' }),
  ];

  it('Given zwei Hörner im Inventar, When die Wesen gesammelt werden, Then steht der Berserker der Fassung einmal da', () => {
    const creatures = itemCreaturesView([horn, horn, null], { monsters, edition: '2014' });

    expect(creatures.map(({ name, edition }) => `${name} ${edition}`)).toEqual(['Berserker 2014']);
  });
});

describe('featureCreaturesView', () => {
  const companion = aFeature({
    name: 'Der Begleiter des Waldläufers',
    mechanics: {
      ...NO_ENTRY_MECHANICS,
      actions: [{ kind: 'summon', creatures: ['Wolf', 'Panther'], count: 1, exclusive: true }],
    },
  });
  const monsters = [
    aMonster({ name: 'Wolf', edition: '2014' }),
    aMonster({ name: 'Panther', edition: '2014' }),
    aMonster({ name: 'Ritter', edition: '2014' }),
  ];

  it('Given den Begleiter des Waldläufers, When die Wesen gesammelt werden, Then stehen Wolf und Panther da', () => {
    const creatures = featureCreaturesView([companion], { monsters, edition: '2014' });

    expect(creatures.map(({ name }) => name).sort()).toEqual(['Panther', 'Wolf']);
  });
});
