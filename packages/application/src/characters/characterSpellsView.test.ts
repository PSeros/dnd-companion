import { NO_ITEM_MECHANICS } from '@dnd/domain';
import { anItem, aMonster } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { itemCreaturesView } from './characterSpellsView';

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
