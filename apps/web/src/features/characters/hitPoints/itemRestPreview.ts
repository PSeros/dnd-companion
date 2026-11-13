import type { InventoryView } from '@dnd/application';
import {
  chargesLeft,
  type EntryResolver,
  type Inventory,
  type InventoryEntry,
  type Item,
  powerUsesLeft,
  rechargeItems,
  rechargeRollsFor,
  type RestKind,
} from '@dnd/domain';

/** Ein Gegenstand, der bei der Rast auflädt: vorher → nachher; gewürfeltes Aufladen tippt die Runde ein. */
export interface ItemRestRow {
  /** Eintrag oder Eintrag und Eigenschaft */
  readonly id: string;
  readonly entryId: string;
  readonly label: string;
  readonly before: number;
  /** Ohne Wurf; mit Wurf rechnet `itemRestAfter` */
  readonly after: number;
  readonly maximum: number;
  /** „1W6+4“; null, wenn fest aufgeladen wird */
  readonly dice: string | null;
}

/** Ladungen und die Vorräte der Eigenschaften, die bei dieser Rast zurückkommen */
export function itemRestRows(inventory: Inventory, view: InventoryView, rest: RestKind): ItemRestRow[] {
  const items = new Map(view.entries.map(({ entry, item }) => [entry.id, item]));
  const resolve: EntryResolver = (entry) => items.get(entry.id) ?? null;
  const dice = new Map(rechargeRollsFor(inventory, rest, resolve).map(({ entryId, dice: text }) => [entryId, text]));
  const recharged = new Map(
    rechargeItems(inventory, { rest, rolls: {} }, resolve).entries.map((entry) => [entry.id, entry]),
  );
  return inventory.entries.flatMap((entry) => {
    const item = resolve(entry);
    const after = recharged.get(entry.id);
    return item === null || after === undefined
      ? []
      : [...chargeRows({ entry, after, item }, dice.get(entry.id) ?? null), ...powerRows({ entry, after, item })];
  });
}

interface RestedEntry {
  readonly entry: InventoryEntry;
  readonly after: InventoryEntry;
  readonly item: Item;
}

function chargeRows({ entry, after, item }: RestedEntry, dice: string | null): ItemRestRow[] {
  const before = chargesLeft(entry, item);
  const regained = chargesLeft(after, item);
  return item.charges === null || (regained === before && dice === null)
    ? []
    : [
        {
          id: entry.id,
          entryId: entry.id,
          label: item.name,
          before,
          after: regained,
          maximum: item.charges.maximum,
          dice,
        },
      ];
}

function powerRows({ entry, after, item }: RestedEntry): ItemRestRow[] {
  return item.mechanics.powers.flatMap((power) => {
    const before = powerUsesLeft(entry, power);
    const regained = powerUsesLeft(after, power);
    return power.uses === undefined || before === null || regained === null || before === regained
      ? []
      : [
          {
            id: `${entry.id}:${power.name}`,
            entryId: entry.id,
            label: `${item.name} · ${power.name}`,
            before,
            after: regained,
            maximum: power.uses.count,
            dice: null,
          },
        ];
  });
}

/** Mit eingetipptem Wurf, höchstens bis zum Maximum */
export function itemRestAfter(row: ItemRestRow, rolled: number | null): number {
  return rolled === null ? row.after : Math.min(row.maximum, row.before + rolled);
}
