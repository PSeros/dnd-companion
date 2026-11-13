import {
  type CustomItem,
  type EffectChange,
  type Inventory,
  type InventoryEntry,
  type ItemCharges,
  passiveMechanics,
  plainCharges,
} from '@dnd/domain';

type Stored<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/**
 * Eigene Gegenstände von früher kannten nur Name, Art, Gewicht und Text, später passive `changes` und Ladungen als
 * bloße Höchstzahl – die übrigen Werte ergänzt der Adapter.
 */
export type StoredCustomItem = Stored<
  Omit<CustomItem, 'charges'>,
  'cost' | 'weapon' | 'armor' | 'bonus' | 'mechanics'
> & {
  readonly charges: ItemCharges | number | null;
  readonly changes?: readonly EffectChange[];
};

type StoredEntry = Stored<InventoryEntry, 'received' | 'powersUsed' | 'variant' | 'scroll'>;

export function customItemWithDefaults(stored: StoredCustomItem): CustomItem {
  const { changes, charges, ...item } = stored;
  const weapon = item.weapon ?? null;
  return {
    ...item,
    cost: item.cost ?? null,
    weapon: weapon === null ? null : { ...weapon, extraDamage: weapon.extraDamage ?? [] },
    armor: item.armor ?? null,
    bonus: item.bonus ?? null,
    charges: typeof charges === 'number' ? plainCharges(charges) : charges,
    mechanics: item.mechanics ?? passiveMechanics(changes ?? []),
  };
}

/** Ältere Zeilen ohne „Neu“-Marke und mit schmalen eigenen Gegenständen; eine Migration braucht es dafür nicht. */
export function inventoryWithDefaults(stored: Inventory): Inventory {
  return { ...stored, entries: stored.entries.map((entry: StoredEntry) => entryWithDefaults(entry)) };
}

function entryWithDefaults(entry: StoredEntry): InventoryEntry {
  return {
    ...entry,
    received: entry.received ?? false,
    powersUsed: entry.powersUsed ?? {},
    variant: entry.variant ?? null,
    scroll: entry.scroll ?? null,
    item:
      entry.item.source === 'custom'
        ? { ...entry.item, custom: customItemWithDefaults(entry.item.custom) }
        : entry.item,
  };
}
