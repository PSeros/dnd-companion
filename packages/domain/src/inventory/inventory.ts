import type { Edition } from '../campaign/edition';
import type { ArmorStats, Item, ItemCategory, ItemCost, ItemRarity, WeaponStats } from '../compendium/item';
import type { ItemCharges, ItemMechanics } from '../compendium/itemMechanics';
import type { InventoryEntryId } from '../shared/ids';
import { type Coins, NO_COINS } from './coins';
import { itemOfCopy, type ScrollSpell } from './itemCopy';

/** Bis zu drei magische Gegenstände gleichzeitig (beide Regelversionen) */
export const MAX_ATTUNED_ITEMS = 3;

/** Verweis auf einen Gegenstand der Schatzkammer; der Name hält, falls der Eintrag später fehlt. */
export interface ItemReference {
  readonly id: string;
  readonly name: string;
}

/**
 * Ein selbst angelegter Gegenstand mit allen Werten: eigener Gegenstand eines Charakters („Versiegelter Brief“) oder
 * ein Gegenstand, den die Spielleitung im Abenteuer anlegt.
 */
export interface CustomItem {
  readonly name: string;
  readonly category: ItemCategory;
  /** null = nichtmagisch */
  readonly rarity: ItemRarity | null;
  /** Kilogramm pro Stück */
  readonly weight: number | null;
  readonly cost: ItemCost | null;
  readonly attunement: boolean;
  readonly charges: ItemCharges | null;
  readonly container: boolean;
  /** Nur bei Waffen */
  readonly weapon: WeaponStats | null;
  /** Nur bei Rüstungen und Schilden */
  readonly armor: ArmorStats | null;
  /** Magischer Bonus (+1 bis +3) auf Angriff und Schaden bzw. auf die RK */
  readonly bonus: number | null;
  readonly mechanics: ItemMechanics;
  /** Markdown */
  readonly description: string;
}

export type InventoryItem =
  | { readonly source: 'compendium'; readonly reference: ItemReference }
  | { readonly source: 'custom'; readonly custom: CustomItem };

export interface InventoryEntry {
  readonly id: InventoryEntryId;
  readonly item: InventoryItem;
  /** Grundwaffe oder -rüstung eines magischen Gegenstands wie „Rüstung, +1“ */
  readonly baseItem: ItemReference | null;
  readonly quantity: number;
  /** null = am Körper; sonst der Behälter, in dem der Eintrag liegt */
  readonly containerId: InventoryEntryId | null;
  /** Angelegt bzw. in der Hand – nur am Körper möglich, und nur Angelegtes wirkt auf den Bogen */
  readonly equipped: boolean;
  readonly attuned: boolean;
  readonly favorite: boolean;
  readonly chargesUsed: number;
  /** Verbrauchte Anwendungen je Eigenschaft mit eigenem Vorrat, nach Name der Eigenschaft */
  readonly powersUsed: Readonly<Record<string, number>>;
  /** Die beim Hinzufügen gewählte Sorte (Trank des Widerstands: „Feuer“) */
  readonly variant: string | null;
  /** Zauber und Grad einer Zauberschriftrolle */
  readonly scroll: ScrollSpell | null;
  /** Von der Spielleitung bekommen und vom Besitzer noch nicht angesehen („Neu“) */
  readonly received: boolean;
}

export interface Inventory {
  readonly entries: readonly InventoryEntry[];
  readonly coins: Coins;
}

export const EMPTY_INVENTORY: Inventory = { entries: [], coins: NO_COINS };

export class InvalidItemToggleError extends Error {
  constructor(toggleIndex: number) {
    super(`Kein Schalter ${toggleIndex} am Gegenstand`);
    this.name = 'InvalidItemToggleError';
  }
}

/** Die Daten des Gegenstands hinter einem Eintrag; null, wenn er im Kompendium fehlt (etwa ein entferntes Paket) */
export type EntryResolver = (entry: InventoryEntry) => Item | null;

export class InventoryEntryNotFoundError extends Error {
  constructor(entryId: string) {
    super(`Kein Gegenstand ${entryId} im Inventar`);
    this.name = 'InventoryEntryNotFoundError';
  }
}

/**
 * Löst Einträge gegen die Schatzkammer auf. Bei magischen Waffen und Rüstungen mit Grundgegenstand kommen Werte und
 * Gewicht von diesem, alles Magische vom magischen Gegenstand. Sorte und Zauber einer Schriftrolle kommen vom Exemplar.
 */
export function entryResolver(lookup: (id: string) => Item | null, edition: Edition): EntryResolver {
  return (entry) => {
    const item = itemBehind(entry, { lookup, edition });
    return item === null ? null : itemOfCopy(item, entry);
  };
}

function itemBehind(
  entry: InventoryEntry,
  context: { readonly lookup: (id: string) => Item | null; readonly edition: Edition },
): Item | null {
  if (entry.item.source === 'custom') {
    return itemFromCustom(entry.item.custom, { id: `custom:${entry.id}`, slug: entry.id, edition: context.edition });
  }
  const item = context.lookup(entry.item.reference.id);
  const base = entry.baseItem === null ? null : context.lookup(entry.baseItem.id);
  return item === null || base === null ? item : withBase(item, base);
}

export function findEntry(inventory: Inventory, entryId: InventoryEntryId): InventoryEntry {
  const entry = inventory.entries.find((candidate) => candidate.id === entryId);
  if (entry === undefined) {
    throw new InventoryEntryNotFoundError(entryId);
  }
  return entry;
}

export function replaceEntry(inventory: Inventory, replacement: InventoryEntry): Inventory {
  return {
    ...inventory,
    entries: inventory.entries.map((entry) => (entry.id === replacement.id ? replacement : entry)),
  };
}

/** Was direkt in einem Behälter liegt; `null` = am Körper */
export function contentsOf(inventory: Inventory, containerId: InventoryEntryId | null): InventoryEntry[] {
  return inventory.entries.filter((entry) => entry.containerId === containerId);
}

export function attunedCount(inventory: Inventory): number {
  return inventory.entries.filter((entry) => entry.attuned).length;
}

/** Der Name, unter dem ein Eintrag geführt wird – auch wenn der Gegenstand im Kompendium fehlt */
export function entryName(entry: InventoryEntry): string {
  return entry.item.source === 'custom' ? entry.item.custom.name : entry.item.reference.name;
}

function withBase(item: Item, base: Item): Item {
  const armor =
    base.armor === null || item.mechanics.unhinderedArmor !== true
      ? base.armor
      : { ...base.armor, strength: null, stealthDisadvantage: false };
  return { ...item, weapon: base.weapon, armor, weight: item.weight ?? base.weight };
}

/** Ein selbst angelegter Gegenstand als Gegenstand der Schatzkammer, unter der Kennung seines Fundorts */
export function itemFromCustom(
  custom: CustomItem,
  identity: { readonly id: string; readonly slug: string; readonly edition: Edition },
): Item {
  return {
    ...identity,
    source: 'homebrew',
    name: custom.name,
    category: custom.category,
    rarity: custom.rarity,
    variant: null,
    attunement: custom.attunement,
    attunementRequirement: null,
    cost: custom.cost,
    weight: custom.weight,
    bundle: 1,
    weapon: custom.weapon,
    armor: custom.armor,
    bonus: custom.bonus,
    container: custom.container ? { capacity: null, weightless: false } : null,
    contents: [],
    charges: custom.charges,
    mechanics: custom.mechanics,
    description: custom.description,
  };
}
