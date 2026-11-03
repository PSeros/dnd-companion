import {
  contentId,
  addCoins,
  addEntries,
  asInventoryEntryId,
  changeQuantity,
  type CoinAmount,
  type Coins,
  type CustomItem,
  type Edition,
  type EntryResolver,
  InvalidInventoryEntryError,
  type Inventory,
  type InventoryEntryId,
  type InventoryItem,
  isBaseItemFor,
  type Item,
  moveEntry,
  type NewInventoryEntry,
  payCoins,
  payCoinsWithChange,
  removeEntry,
  setAttunement,
  setEquipped,
  setFavorite,
  useCharges,
  validCustomItem,
} from '@dnd/domain';
import { CompendiumEntryNotFoundError } from '../errors';
import type { IdGenerator } from '../ports/idGenerator';

/** Was ein Spieler an seinem Inventar ändern kann – als Delta-Kommandos, damit gleichzeitige Änderungen nicht kollidieren */
export type InventoryChange =
  | {
      readonly kind: 'addItem';
      readonly itemId: string;
      readonly quantity: number;
      readonly containerId: InventoryEntryId | null;
      /** Grundwaffe bzw. -rüstung eines magischen Gegenstands wie „Rüstung, +1“ */
      readonly baseItemId: string | null;
    }
  | {
      readonly kind: 'addCustomItem';
      readonly item: CustomItem;
      readonly quantity: number;
      readonly containerId: InventoryEntryId | null;
    }
  | { readonly kind: 'changeQuantity'; readonly entryId: InventoryEntryId; readonly delta: number }
  | { readonly kind: 'move'; readonly entryId: InventoryEntryId; readonly containerId: InventoryEntryId | null }
  | { readonly kind: 'remove'; readonly entryId: InventoryEntryId }
  | { readonly kind: 'setAttunement'; readonly entryId: InventoryEntryId; readonly attuned: boolean }
  | { readonly kind: 'setEquipped'; readonly entryId: InventoryEntryId; readonly equipped: boolean }
  | { readonly kind: 'setFavorite'; readonly entryId: InventoryEntryId; readonly favorite: boolean }
  | { readonly kind: 'useCharges'; readonly entryId: InventoryEntryId; readonly delta: number }
  | { readonly kind: 'addCoins'; readonly amount: CoinAmount }
  | { readonly kind: 'payCoins'; readonly amount: CoinAmount }
  | { readonly kind: 'payCoinsWithChange'; readonly amount: CoinAmount };

export interface InventoryContext {
  readonly edition: Edition;
  readonly items: ReadonlyMap<string, Item>;
  readonly resolve: EntryResolver;
  readonly ids: IdGenerator;
}

export function applyInventoryChange(
  inventory: Inventory,
  change: InventoryChange,
  context: InventoryContext,
): Inventory {
  return isCoinChange(change)
    ? { ...inventory, coins: applyCoinChange(inventory.coins, change) }
    : applyEntryChange(inventory, change, context);
}

type CoinChange = Extract<InventoryChange, { kind: 'addCoins' | 'payCoins' | 'payCoinsWithChange' }>;

function isCoinChange(change: InventoryChange): change is CoinChange {
  return change.kind === 'addCoins' || change.kind === 'payCoins' || change.kind === 'payCoinsWithChange';
}

function applyCoinChange(coins: Coins, change: CoinChange): Coins {
  switch (change.kind) {
    case 'addCoins':
      return addCoins(coins, change.amount);
    case 'payCoins':
      return payCoins(coins, change.amount);
    case 'payCoinsWithChange':
      return payCoinsWithChange(coins, change.amount);
  }
}

function applyEntryChange(
  inventory: Inventory,
  change: Exclude<InventoryChange, CoinChange>,
  context: InventoryContext,
): Inventory {
  switch (change.kind) {
    case 'addItem':
      return addEntries(inventory, entriesForItem(change, context), context.resolve);
    case 'addCustomItem':
      return addEntries(inventory, [customEntry(change, context)], context.resolve);
    case 'changeQuantity':
      return changeQuantity(inventory, change);
    case 'move':
      return moveEntry(inventory, change, context.resolve);
    case 'remove':
      return removeEntry(inventory, change.entryId);
    case 'setAttunement':
      return setAttunement(inventory, change, context.resolve);
    case 'setEquipped':
      return setEquipped(inventory, change, context.resolve);
    case 'setFavorite':
      return setFavorite(inventory, change);
    case 'useCharges':
      return useCharges(inventory, change, context.resolve);
  }
}

type AddItem = Extract<InventoryChange, { kind: 'addItem' }>;

function entriesForItem(change: AddItem, context: InventoryContext): NewInventoryEntry[] {
  const item = itemOfEdition(change.itemId, context);
  if (item.contents.length > 0) {
    return packEntries(item, change, context);
  }
  const baseItem = baseOf(item, change, context);
  return [
    newEntry(context, {
      item: referenceTo(item),
      quantity: change.quantity,
      containerId: change.containerId,
      baseItem,
    }),
  ];
}

/** Ein Ausrüstungspaket kommt als sein Inhalt ins Inventar; der erste Behälter darin (Rucksack) nimmt den Rest auf. */
function packEntries(pack: Item, change: AddItem, context: InventoryContext): NewInventoryEntry[] {
  const contents = pack.contents.flatMap(({ slug, quantity }) => {
    const content = context.items.get(contentId(pack.edition, slug));
    return content === undefined ? [] : [{ content, quantity: quantity * change.quantity }];
  });
  const container = contents.find(({ content }) => content.container !== null);
  const containerEntry =
    container === undefined
      ? null
      : newEntry(context, {
          item: referenceTo(container.content),
          quantity: container.quantity,
          containerId: change.containerId,
          baseItem: null,
        });
  const rest = contents
    .filter((candidate) => candidate !== container)
    .map(({ content, quantity }) =>
      newEntry(context, {
        item: referenceTo(content),
        quantity,
        containerId: containerEntry?.id ?? change.containerId,
        baseItem: null,
      }),
    );
  return containerEntry === null ? rest : [containerEntry, ...rest];
}

function baseOf(item: Item, change: AddItem, context: InventoryContext): NewInventoryEntry['baseItem'] {
  if (change.baseItemId === null) {
    return null;
  }
  const base = itemOfEdition(change.baseItemId, context);
  if (!isBaseItemFor(base, item)) {
    throw new InvalidInventoryEntryError('baseItem');
  }
  return { id: base.id, name: base.name };
}

function customEntry(
  change: Extract<InventoryChange, { kind: 'addCustomItem' }>,
  context: InventoryContext,
): NewInventoryEntry {
  return newEntry(context, {
    item: { source: 'custom', custom: validCustomItem(change.item) },
    quantity: change.quantity,
    containerId: change.containerId,
    baseItem: null,
  });
}

function itemOfEdition(id: string, context: InventoryContext): Item {
  const item = context.items.get(id);
  if (item === undefined || item.edition !== context.edition) {
    throw new CompendiumEntryNotFoundError('item', id);
  }
  return item;
}

function referenceTo(item: Item): InventoryItem {
  return { source: 'compendium', reference: { id: item.id, name: item.name } };
}

function newEntry(
  context: InventoryContext,
  fields: Pick<NewInventoryEntry, 'item' | 'quantity' | 'containerId' | 'baseItem'>,
): NewInventoryEntry {
  return {
    id: asInventoryEntryId(context.ids.next()),
    ...fields,
    attuned: false,
    favorite: false,
    chargesUsed: 0,
  };
}
