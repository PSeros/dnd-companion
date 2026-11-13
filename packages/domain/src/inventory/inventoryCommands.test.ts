import { describe, expect, it } from 'vitest';
import type { Item } from '../compendium/item';
import { NO_ITEM_MECHANICS, plainCharges } from '../compendium/itemMechanics';
import { asInventoryEntryId, type InventoryEntryId } from '../shared/ids';
import { EMPTY_INVENTORY, entryResolver, type Inventory, type InventoryEntry } from './inventory';
import {
  addEntries,
  AttunementError,
  changeQuantity,
  InvalidContainerError,
  InvalidInventoryEntryError,
  markSeen,
  moveEntry,
  reviseCustomItem,
  removeEntry,
  setAttunement,
  setEquipped,
  useCharges,
} from './inventoryCommands';

function anItem(changes: Partial<Item> & Pick<Item, 'slug'>): Item {
  return {
    id: `2014:${changes.slug}`,
    source: 'srd51',
    edition: '2014',
    name: changes.slug,
    category: 'gear',
    rarity: null,
    variant: null,
    attunement: false,
    attunementRequirement: null,
    cost: null,
    weight: 1,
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

const ITEMS = [
  anItem({ slug: 'rucksack', container: { capacity: 15, weightless: false } }),
  anItem({ slug: 'seil' }),
  anItem({ slug: 'ring-des-schutzes', category: 'ring', rarity: 'rare', attunement: true }),
  anItem({ slug: 'zauberstab', category: 'wand', rarity: 'uncommon', charges: plainCharges(7) }),
  anItem({
    slug: 'trank-des-widerstands',
    category: 'potion',
    rarity: 'uncommon',
    mechanics: { ...NO_ITEM_MECHANICS, variants: [{ name: 'Feuer', passive: [], powers: [] }] },
  }),
  anItem({ slug: 'zauberschriftrolle', category: 'scroll', mechanics: { ...NO_ITEM_MECHANICS, spellScroll: true } }),
  anItem({ slug: 'kettenhemd', category: 'armor', armor: anArmor('medium') }),
  anItem({ slug: 'lederrustung', category: 'armor', armor: anArmor('light') }),
];

function anArmor(type: 'light' | 'medium'): Item['armor'] {
  return { type, armorClass: 11, strength: null, stealthDisadvantage: false };
}
const resolve = entryResolver((id) => ITEMS.find((item) => item.id === id) ?? null, '2014');

function anEntry(id: string, slug: string, changes: Partial<InventoryEntry> = {}): InventoryEntry {
  return {
    id: asInventoryEntryId(id),
    item: { source: 'compendium', reference: { id: `2014:${slug}`, name: slug } },
    baseItem: null,
    quantity: 1,
    containerId: null,
    equipped: false,
    attuned: false,
    favorite: false,
    chargesUsed: 0,
    powersUsed: {},
    variant: null,
    scroll: null,
    received: false,
    ...changes,
  };
}

const id = (value: string): InventoryEntryId => asInventoryEntryId(value);

const backpack = anEntry('e1', 'rucksack');
const rope = anEntry('e2', 'seil', { containerId: id('e1') });
const inventory: Inventory = { ...EMPTY_INVENTORY, entries: [backpack, rope] };
const chainShirt = anEntry('k', 'kettenhemd', { equipped: true });
const equippedOf = (result: Inventory) => result.entries.map((entry) => [entry.id, entry.equipped]);

describe('addEntries', () => {
  it('Given ein Rucksack, When ein Seil hineingelegt wird, Then liegt es darin', () => {
    const result = addEntries(EMPTY_INVENTORY, [backpack, rope], resolve);

    expect(result.entries.map((entry) => [entry.id, entry.containerId])).toEqual([
      ['e1', null],
      ['e2', 'e1'],
    ]);
  });

  it('Given ein Seil, When etwas hineingelegt werden soll, Then ist das kein Behälter', () => {
    const add = () => addEntries({ ...inventory }, [anEntry('e3', 'seil', { containerId: id('e2') })], resolve);

    expect(add).toThrow(InvalidContainerError);
  });

  it('Given ein Trank des Widerstands, When er mit der Sorte Feuer hinzukommt, Then trägt der Eintrag die Sorte', () => {
    const result = addEntries(EMPTY_INVENTORY, [anEntry('t', 'trank-des-widerstands', { variant: 'Feuer' })], resolve);

    expect(result.entries[0]?.variant).toBe('Feuer');
  });

  it('Given ein Trank des Widerstands, When er mit einer unbekannten Sorte hinzukommen soll, Then wird das abgelehnt', () => {
    const add = () =>
      addEntries(EMPTY_INVENTORY, [anEntry('t', 'trank-des-widerstands', { variant: 'Säure' })], resolve);

    expect(add).toThrow(InvalidInventoryEntryError);
  });

  it('Given eine Schriftrolle mit Feuerball, When sie auf Grad 2 geschrieben sein soll, Then wird das abgelehnt', () => {
    const scroll = { spell: { id: '2014:feuerball', name: 'Feuerball', level: 3 }, level: 2 };

    const add = () => addEntries(EMPTY_INVENTORY, [anEntry('z', 'zauberschriftrolle', { scroll })], resolve);

    expect(add).toThrow(InvalidInventoryEntryError);
  });

  it('Given ein leeres Inventar, When Ring und Seil an den Körper kommen, Then ist nur der Ring angelegt', () => {
    const result = addEntries(EMPTY_INVENTORY, [anEntry('r1', 'ring-des-schutzes'), anEntry('s1', 'seil')], resolve);

    expect(equippedOf(result)).toEqual([
      ['r1', true],
      ['s1', false],
    ]);
  });

  it('Given ein angelegtes Kettenhemd, When eine Lederrüstung an den Körper kommt, Then bleibt das Kettenhemd angelegt', () => {
    const worn = { ...EMPTY_INVENTORY, entries: [chainShirt] };

    const result = addEntries(worn, [anEntry('l', 'lederrustung')], resolve);

    expect(equippedOf(result)).toEqual([
      ['k', true],
      ['l', false],
    ]);
  });
});

describe('changeQuantity', () => {
  it('Given 10 Fackeln, When 12 verbraucht werden, Then bleiben 0 und der Eintrag bleibt stehen', () => {
    const torches = { ...EMPTY_INVENTORY, entries: [anEntry('e5', 'seil', { quantity: 10 })] };

    const result = changeQuantity(torches, { entryId: id('e5'), delta: -12 });

    expect(result.entries.map((entry) => entry.quantity)).toEqual([0]);
  });
});

describe('moveEntry', () => {
  it('Given ein Seil im Rucksack, When es an den Körper kommt, Then liegt es in keinem Behälter', () => {
    const result = moveEntry(inventory, { entryId: id('e2'), containerId: null }, resolve);

    expect(result.entries.find((entry) => entry.id === 'e2')?.containerId).toBeNull();
  });

  it('Given ein Rucksack, When er in sich selbst soll, Then geht das nicht', () => {
    const move = () => moveEntry(inventory, { entryId: id('e1'), containerId: id('e1') }, resolve);

    expect(move).toThrow(InvalidContainerError);
  });

  it('Given ein Rucksack in einem Rucksack, When der äußere in den inneren soll, Then geht das nicht', () => {
    const nested = { ...EMPTY_INVENTORY, entries: [backpack, anEntry('e9', 'rucksack', { containerId: id('e1') })] };

    const move = () => moveEntry(nested, { entryId: id('e1'), containerId: id('e9') }, resolve);

    expect(move).toThrow(InvalidContainerError);
  });

  it('Given ein angelegtes Kettenhemd, When es in den Rucksack kommt, Then ist es abgelegt', () => {
    const worn = { ...EMPTY_INVENTORY, entries: [backpack, chainShirt] };

    const result = moveEntry(worn, { entryId: id('k'), containerId: id('e1') }, resolve);

    expect(equippedOf(result)).toEqual([
      ['e1', false],
      ['k', false],
    ]);
  });
});

describe('setEquipped', () => {
  it('Given ein angelegtes Kettenhemd, When die Lederrüstung angelegt wird, Then ist das Kettenhemd abgelegt', () => {
    const armors = { ...EMPTY_INVENTORY, entries: [chainShirt, anEntry('l', 'lederrustung')] };

    const result = setEquipped(armors, { entryId: id('l'), equipped: true }, resolve);

    expect(equippedOf(result)).toEqual([
      ['k', false],
      ['l', true],
    ]);
  });

  it('Given eine Lederrüstung im Rucksack, When sie angelegt wird, Then kommt sie an den Körper', () => {
    const packed = { ...EMPTY_INVENTORY, entries: [backpack, anEntry('l', 'lederrustung', { containerId: id('e1') })] };

    const result = setEquipped(packed, { entryId: id('l'), equipped: true }, resolve);

    expect(result.entries.find((entry) => entry.id === 'l')).toMatchObject({ containerId: null, equipped: true });
  });

  it('Given ein Seil, When es angelegt werden soll, Then geht das nicht', () => {
    const equip = () => setEquipped(inventory, { entryId: id('e2'), equipped: true }, resolve);

    expect(equip).toThrow(InvalidInventoryEntryError);
  });
});

describe('removeEntry', () => {
  it('Given ein Rucksack mit Seil, When der Rucksack entfernt wird, Then fällt das Seil an den Körper', () => {
    const result = removeEntry(inventory, id('e1'));

    expect(result.entries.map((entry) => [entry.id, entry.containerId])).toEqual([['e2', null]]);
  });
});

describe('setAttunement', () => {
  it('Given drei eingestimmte Gegenstände, When ein vierter dazukommen soll, Then ist die Grenze erreicht', () => {
    const rings = ['r1', 'r2', 'r3', 'r4'].map((ring, index) =>
      anEntry(ring, 'ring-des-schutzes', { attuned: index < 3 }),
    );

    const attune = () =>
      setAttunement({ ...EMPTY_INVENTORY, entries: rings }, { entryId: id('r4'), attuned: true }, resolve);

    expect(attune).toThrow(AttunementError);
  });

  it('Given ein Seil, When es eingestimmt werden soll, Then verlangt es keine Einstimmung', () => {
    const attune = () => setAttunement(inventory, { entryId: id('e2'), attuned: true }, resolve);

    expect(attune).toThrow(AttunementError);
  });

  it('Given ein Ring, When er eingestimmt wird, Then zählt er als eingestimmt', () => {
    const rings = { ...EMPTY_INVENTORY, entries: [anEntry('r1', 'ring-des-schutzes')] };

    const result = setAttunement(rings, { entryId: id('r1'), attuned: true }, resolve);

    expect(result.entries.map((entry) => entry.attuned)).toEqual([true]);
  });
});

describe('useCharges', () => {
  it('Given ein Zauberstab mit 7 Ladungen, When 9 verbraucht werden sollen, Then sind höchstens alle 7 verbraucht', () => {
    const wand = { ...EMPTY_INVENTORY, entries: [anEntry('w1', 'zauberstab', { chargesUsed: 2 })] };

    const result = useCharges(wand, { entryId: id('w1'), delta: 9 }, resolve);

    expect(result.entries.map((entry) => entry.chargesUsed)).toEqual([7]);
  });

  it('Given verbrauchte Ladungen, When welche zurückkommen, Then sinkt der Verbrauch nicht unter 0', () => {
    const wand = { ...EMPTY_INVENTORY, entries: [anEntry('w1', 'zauberstab', { chargesUsed: 2 })] };

    const result = useCharges(wand, { entryId: id('w1'), delta: -5 }, resolve);

    expect(result.entries.map((entry) => entry.chargesUsed)).toEqual([0]);
  });
});

const letterItem = {
  name: 'Brief',
  category: 'gear',
  rarity: null,
  weight: null,
  cost: null,
  attunement: true,
  charges: plainCharges(3),
  container: true,
  weapon: null,
  armor: null,
  bonus: null,
  mechanics: NO_ITEM_MECHANICS,
  description: '',
} as const;

describe('markSeen', () => {
  it('Given ein neu erhaltener Eintrag, When er angesehen wird, Then ist er nicht mehr neu', () => {
    const gift: Inventory = { ...EMPTY_INVENTORY, entries: [anEntry('g', 'seil', { received: true })] };

    expect(markSeen(gift, id('g')).entries[0]?.received).toBe(false);
  });
});

describe('reviseCustomItem', () => {
  const custom = anEntry('c', 'brief', {
    item: { source: 'custom', custom: letterItem },
    attuned: true,
    chargesUsed: 3,
  });
  const withLetter: Inventory = { ...EMPTY_INVENTORY, entries: [custom] };

  it('Given ein eingestimmter Gegenstand mit 3 verbrauchten Ladungen, When er ohne Einstimmung und mit 1 Ladung gespeichert wird, Then passt der Zustand', () => {
    const result = reviseCustomItem(
      withLetter,
      { entryId: id('c'), item: { ...letterItem, attunement: false, charges: plainCharges(1) } },
      resolve,
    );

    expect([result.entries[0]?.attuned, result.entries[0]?.chargesUsed]).toEqual([false, 1]);
  });

  it('Given ein Behälter mit Inhalt, When er kein Behälter mehr sein soll, Then wird das abgelehnt', () => {
    const filled: Inventory = { ...withLetter, entries: [custom, anEntry('s', 'seil', { containerId: id('c') })] };

    expect(() =>
      reviseCustomItem(filled, { entryId: id('c'), item: { ...letterItem, container: false } }, resolve),
    ).toThrow(InvalidContainerError);
  });

  it('Given ein Gegenstand der Schatzkammer, When er wie ein eigener geändert wird, Then wird das abgelehnt', () => {
    expect(() => reviseCustomItem(inventory, { entryId: id('e2'), item: letterItem }, resolve)).toThrow(
      InvalidInventoryEntryError,
    );
  });
});
