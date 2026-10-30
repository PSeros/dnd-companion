import { describe, expect, it } from 'vitest';
import { parseInventoryChange } from './inventoryChangeSchema';

const ENTRY = '6f1c2a3b-1234-4abc-9def-0123456789ab';

describe('parseInventoryChange', () => {
  it('Given eine Mengenänderung, When sie geprüft wird, Then kommt sie unverändert durch', () => {
    expect(parseInventoryChange({ kind: 'changeQuantity', entryId: ENTRY, delta: -1 })).toEqual({
      kind: 'changeQuantity',
      entryId: ENTRY,
      delta: -1,
    });
  });

  it.each([
    { kind: 'changeQuantity', entryId: 'kein-uuid', delta: 1 },
    { kind: 'payCoins', amount: { coin: 'gp', amount: 0 } },
    { kind: 'addItem', itemId: 'srd51:seil', quantity: 1, containerId: null },
    { kind: 'deleteEverything' },
  ])('Given %o, When geprüft wird, Then wird es abgelehnt', (input) => {
    expect(parseInventoryChange(input)).toBeNull();
  });
});
