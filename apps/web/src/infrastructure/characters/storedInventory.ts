import type { CustomItem, Inventory, InventoryEntry } from '@dnd/domain';

type Stored<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/** Eigene Gegenstände von früher kannten nur Name, Art, Gewicht und Text – die übrigen Werte ergänzt der Adapter. */
export type StoredCustomItem = Stored<CustomItem, 'cost' | 'weapon' | 'armor' | 'bonus' | 'changes'>;

type StoredEntry = Stored<InventoryEntry, 'received'>;

export function customItemWithDefaults(stored: StoredCustomItem): CustomItem {
  const weapon = stored.weapon ?? null;
  return {
    ...stored,
    cost: stored.cost ?? null,
    weapon: weapon === null ? null : { ...weapon, extraDamage: weapon.extraDamage ?? [] },
    armor: stored.armor ?? null,
    bonus: stored.bonus ?? null,
    changes: stored.changes ?? [],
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
    item:
      entry.item.source === 'custom'
        ? { ...entry.item, custom: customItemWithDefaults(entry.item.custom) }
        : entry.item,
  };
}
