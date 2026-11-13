import { asInventoryEntryId, NO_COINS } from '@dnd/domain';
import { anItem } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { inventoryModel } from './inventoryPresenter';
import { withMovedTile } from './tileMoves';

const t = (key: string) => key;

function aView(name: string, changes: { container?: boolean; containerId?: string } = {}) {
  return {
    entry: {
      id: asInventoryEntryId(name),
      item: { source: 'compendium' as const, reference: { id: `2014:${name}`, name } },
      baseItem: null,
      quantity: 1,
      containerId: changes.containerId === undefined ? null : asInventoryEntryId(changes.containerId),
      equipped: false,
      attuned: false,
      favorite: false,
      chargesUsed: 0,
      powersUsed: {},
      variant: null,
      scroll: null,
      received: false,
    },
    item: anItem({ name, container: changes.container === true ? { capacity: 15, weightless: false } : null }),
    attack: null,
  };
}

function groupsOf(...views: ReturnType<typeof aView>[]) {
  const inventory = { entries: views, coins: NO_COINS, attuned: 0, weight: 0, encumbrance: null };
  return inventoryModel(inventory, { selectedId: null, t }).groups;
}

const namesIn = (groups: ReturnType<typeof groupsOf>) =>
  groups.map((group) => [group.name, group.tiles.map((tile) => tile.name)]);

describe('withMovedTile', () => {
  it('Given ein leerer Rucksack am Körper, When das Seil hineingezogen wird, Then bekommt der Rucksack eine Gruppe', () => {
    const groups = groupsOf(aView('Rucksack', { container: true }), aView('Seil'));

    const result = withMovedTile(groups, { entryId: 'Seil', containerId: 'Rucksack' });

    expect(namesIn(result)).toEqual([
      ['characters.inventory.body', ['Rucksack']],
      ['Rucksack', ['Seil']],
    ]);
  });

  it('Given ein Seil als einziges im Rucksack, When es an den Körper gezogen wird, Then verschwindet die Rucksack-Gruppe', () => {
    const groups = groupsOf(aView('Rucksack', { container: true }), aView('Seil', { containerId: 'Rucksack' }));

    const result = withMovedTile(groups, { entryId: 'Seil', containerId: null });

    expect(namesIn(result)).toEqual([['characters.inventory.body', ['Rucksack', 'Seil']]]);
  });
});
