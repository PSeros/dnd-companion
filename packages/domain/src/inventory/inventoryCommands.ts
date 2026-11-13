import { MAX_SPELL_LEVEL } from '../compendium/spell';
import type { InventoryEntryId } from '../shared/ids';
import { equipmentSlotOf, isEquippable } from './equipment';
import {
  attunedCount,
  contentsOf,
  type CustomItem,
  type EntryResolver,
  findEntry,
  type Inventory,
  type InventoryEntry,
  MAX_ATTUNED_ITEMS,
  replaceEntry,
} from './inventory';

export class InvalidContainerError extends Error {
  constructor(readonly reason: 'notAContainer' | 'insideItself') {
    super(`Ungültiger Behälter: ${reason}`);
    this.name = 'InvalidContainerError';
  }
}

export class AttunementError extends Error {
  constructor(readonly reason: 'notRequired' | 'limitReached') {
    super(`Einstimmung nicht möglich: ${reason}`);
    this.name = 'AttunementError';
  }
}

export class InvalidInventoryEntryError extends Error {
  constructor(reason: string) {
    super(`Ungültiger Inventareintrag: ${reason}`);
    this.name = 'InvalidInventoryEntryError';
  }
}

/** Ob ein neuer Eintrag angelegt ist, entscheidet `addEntries`. */
export type NewInventoryEntry = Omit<InventoryEntry, 'equipped'>;

/**
 * Neue Einträge dürfen in Behälter, die schon im Inventar liegen oder gleichzeitig hinzukommen. Was am Körper
 * ankommt, wird angelegt – außer es würde eine angelegte Rüstung bzw. einen angelegten Schild verdrängen.
 */
export function addEntries(
  inventory: Inventory,
  entries: readonly NewInventoryEntry[],
  resolve: EntryResolver,
): Inventory {
  const next: Inventory = {
    ...inventory,
    entries: [...inventory.entries, ...entries.map((entry) => ({ ...entry, equipped: false }))],
  };
  for (const entry of entries) {
    if (!Number.isInteger(entry.quantity) || entry.quantity < 1) {
      throw new InvalidInventoryEntryError('quantity');
    }
    assertContainer(next, entry.containerId, resolve);
    assertCopy(entry, resolve);
  }
  return entries.reduce<Inventory>((current, { id }) => {
    const entry = findEntry(current, id);
    return arrivesEquipped(current, entry, resolve) ? equip(current, entry, resolve) : current;
  }, next);
}

/** Die Anzahl sinkt höchstens auf 0 – verbrauchte Fackeln oder Bolzen bleiben zum Nachkaufen stehen. */
export function changeQuantity(
  inventory: Inventory,
  change: { readonly entryId: InventoryEntryId; readonly delta: number },
): Inventory {
  const entry = findEntry(inventory, change.entryId);
  return replaceEntry(inventory, { ...entry, quantity: Math.max(0, entry.quantity + change.delta) });
}

/** `containerId: null` = an den Körper; ein Behälter kann nicht in sich selbst oder in seinen Inhalt. */
export function moveEntry(
  inventory: Inventory,
  move: { readonly entryId: InventoryEntryId; readonly containerId: InventoryEntryId | null },
  resolve: EntryResolver,
): Inventory {
  const entry = findEntry(inventory, move.entryId);
  assertContainer(inventory, move.containerId, resolve);
  if (move.containerId !== null && isWithin(inventory, move.containerId, entry.id)) {
    throw new InvalidContainerError('insideItself');
  }
  return replaceEntry(inventory, {
    ...entry,
    containerId: move.containerId,
    equipped: entry.equipped && move.containerId === null,
  });
}

/** Der Inhalt eines entfernten Behälters bleibt dort, wo der Behälter lag. */
export function removeEntry(inventory: Inventory, entryId: InventoryEntryId): Inventory {
  const removed = findEntry(inventory, entryId);
  const entries = inventory.entries
    .filter((entry) => entry.id !== entryId)
    .map((entry) => (entry.containerId === entryId ? { ...entry, containerId: removed.containerId } : entry));
  return { ...inventory, entries };
}

export function setAttunement(
  inventory: Inventory,
  change: { readonly entryId: InventoryEntryId; readonly attuned: boolean },
  resolve: EntryResolver,
): Inventory {
  const entry = findEntry(inventory, change.entryId);
  if (change.attuned && !entry.attuned) {
    if (resolve(entry)?.attunement !== true) {
      throw new AttunementError('notRequired');
    }
    if (attunedCount(inventory) >= MAX_ATTUNED_ITEMS) {
      throw new AttunementError('limitReached');
    }
  }
  return replaceEntry(inventory, { ...entry, attuned: change.attuned });
}

/** Anlegen holt den Eintrag an den Körper und legt eine bisherige Rüstung bzw. einen bisherigen Schild ab. */
export function setEquipped(
  inventory: Inventory,
  change: { readonly entryId: InventoryEntryId; readonly equipped: boolean },
  resolve: EntryResolver,
): Inventory {
  const entry = findEntry(inventory, change.entryId);
  if (!change.equipped) {
    return replaceEntry(inventory, { ...entry, equipped: false });
  }
  const item = resolve(entry);
  if (item === null || !isEquippable(item)) {
    throw new InvalidInventoryEntryError('notEquippable');
  }
  return equip(inventory, entry, resolve);
}

export function setFavorite(
  inventory: Inventory,
  change: { readonly entryId: InventoryEntryId; readonly favorite: boolean },
): Inventory {
  return replaceEntry(inventory, { ...findEntry(inventory, change.entryId), favorite: change.favorite });
}

/** Die Marke „Neu“ verschwindet, sobald der Besitzer den Gegenstand ansieht. */
export function markSeen(inventory: Inventory, entryId: InventoryEntryId): Inventory {
  return replaceEntry(inventory, { ...findEntry(inventory, entryId), received: false });
}

/**
 * Ändert die Werte eines eigenen Gegenstands. Was nicht mehr passt, fällt weg: Einstimmung, verbrauchte Ladungen über
 * dem neuen Höchstwert, „angelegt“; ein Behälter mit Inhalt bleibt Behälter.
 */
export function reviseCustomItem(
  inventory: Inventory,
  change: { readonly entryId: InventoryEntryId; readonly item: CustomItem },
  resolve: EntryResolver,
): Inventory {
  const entry = findEntry(inventory, change.entryId);
  if (entry.item.source !== 'custom') {
    throw new InvalidInventoryEntryError('notCustom');
  }
  if (!change.item.container && contentsOf(inventory, entry.id).length > 0) {
    throw new InvalidContainerError('notAContainer');
  }
  const revised: InventoryEntry = {
    ...entry,
    item: { source: 'custom', custom: change.item },
    attuned: entry.attuned && change.item.attunement,
    chargesUsed: Math.min(entry.chargesUsed, change.item.charges?.maximum ?? 0),
  };
  const item = resolve(revised);
  return replaceEntry(inventory, { ...revised, equipped: revised.equipped && item !== null && isEquippable(item) });
}

/** Positives `delta` verbraucht Ladungen, negatives gewinnt sie zurück – jeweils bis zur Grenze. */
export function useCharges(
  inventory: Inventory,
  change: { readonly entryId: InventoryEntryId; readonly delta: number },
  resolve: EntryResolver,
): Inventory {
  const entry = findEntry(inventory, change.entryId);
  const maximum = resolve(entry)?.charges?.maximum ?? 0;
  const chargesUsed = Math.min(maximum, Math.max(0, entry.chargesUsed + change.delta));
  return replaceEntry(inventory, { ...entry, chargesUsed });
}

function equip(inventory: Inventory, entry: InventoryEntry, resolve: EntryResolver): Inventory {
  const slot = equipmentSlotOf(resolve(entry));
  const displaced = (other: InventoryEntry) =>
    slot !== null && other.equipped && equipmentSlotOf(resolve(other)) === slot;
  return {
    ...inventory,
    entries: inventory.entries.map((other) => {
      if (other.id === entry.id) {
        return { ...other, containerId: null, equipped: true };
      }
      return displaced(other) ? { ...other, equipped: false } : other;
    }),
  };
}

function arrivesEquipped(inventory: Inventory, entry: InventoryEntry, resolve: EntryResolver): boolean {
  const item = resolve(entry);
  if (entry.containerId !== null || item === null || !isEquippable(item)) {
    return false;
  }
  const slot = equipmentSlotOf(item);
  return (
    slot === null || !inventory.entries.some((other) => other.equipped && equipmentSlotOf(resolve(other)) === slot)
  );
}

function assertContainer(inventory: Inventory, containerId: InventoryEntryId | null, resolve: EntryResolver): void {
  if (containerId !== null && (resolve(findEntry(inventory, containerId))?.container ?? null) === null) {
    throw new InvalidContainerError('notAContainer');
  }
}

/** Eine Sorte gibt es am Gegenstand; eine Schriftrolle ist mindestens auf dem Grad ihres Zaubers geschrieben. */
function assertCopy(entry: NewInventoryEntry, resolve: EntryResolver): void {
  const item = resolve({ ...entry, equipped: false });
  if (entry.variant !== null && !(item?.mechanics.variants.some(({ name }) => name === entry.variant) ?? false)) {
    throw new InvalidInventoryEntryError('variant');
  }
  const { scroll } = entry;
  if (
    scroll !== null &&
    (!Number.isInteger(scroll.level) || scroll.level < scroll.spell.level || scroll.level > MAX_SPELL_LEVEL)
  ) {
    throw new InvalidInventoryEntryError('scroll');
  }
}

/** Liegt `candidateId` in `ancestorId` – direkt oder in einem Behälter darin – oder ist es derselbe Eintrag? */
function isWithin(inventory: Inventory, candidateId: InventoryEntryId, ancestorId: InventoryEntryId): boolean {
  if (candidateId === ancestorId) {
    return true;
  }
  return contentsOf(inventory, ancestorId).some((child) => isWithin(inventory, candidateId, child.id));
}
