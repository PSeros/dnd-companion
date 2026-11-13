import type { Item } from '../compendium/item';
import type { ItemCharges, ItemPower } from '../compendium/itemMechanics';
import type { RechargeTrigger } from '../rest/resourcePool';
import type { RestKind } from '../rest/restKind';
import type { InventoryEntryId } from '../shared/ids';
import { isInEffect } from './equipment';
import type { EntryResolver, Inventory, InventoryEntry } from './inventory';

/** Morgengrauen läuft mit der langen Rast. */
const TRIGGERED_BY: Readonly<Record<RestKind, readonly RechargeTrigger[]>> = {
  shortRest: ['shortRest'],
  longRest: ['shortRest', 'longRest', 'dawn'],
};

/** Verbrauchte Ladungen beim Hinzufügen; ein gewürfelter Bestand ohne Wurf gilt als voll. */
export function startingChargesUsed(charges: ItemCharges | null, rolled: number | null): number {
  if (charges === null) {
    return 0;
  }
  const { start, maximum } = charges;
  if (start === 'full') {
    return 0;
  }
  if (start === 'empty') {
    return maximum;
  }
  return rolled === null ? 0 : maximum - clamp(rolled, maximum);
}

/** Ein Gegenstand, der bei dieser Rast gewürfelt auflädt; die Runde tippt den Wurf ein. */
export interface RechargeRoll {
  readonly entryId: InventoryEntryId;
  readonly name: string;
  readonly dice: string;
}

export function rechargeRollsFor(inventory: Inventory, rest: RestKind, resolve: EntryResolver): RechargeRoll[] {
  return inventory.entries.flatMap((entry) => {
    const item = resolve(entry);
    const amount = item === null ? null : rechargeAmount(item.charges, rest);
    return item === null || entry.chargesUsed === 0 || amount === null || typeof amount !== 'object'
      ? []
      : [{ entryId: entry.id, name: item.name, dice: amount.dice }];
  });
}

export interface ItemRest {
  readonly rest: RestKind;
  /** Eingetippte Würfe je Eintrag für gewürfeltes Aufladen; fehlt einer, bleibt der Verbrauch. */
  readonly rolls: Readonly<Partial<Record<InventoryEntryId, number>>>;
}

/** Lädt Ladungen und die Vorräte der Eigenschaften auf, die bei dieser Rast zurückkommen. */
export function rechargeItems(inventory: Inventory, rest: ItemRest, resolve: EntryResolver): Inventory {
  return {
    ...inventory,
    entries: inventory.entries.map((entry) => {
      const item = resolve(entry);
      return item === null ? entry : rechargedEntry(entry, { item, rest });
    }),
  };
}

function rechargedEntry(
  entry: InventoryEntry,
  context: { readonly item: Item; readonly rest: ItemRest },
): InventoryEntry {
  const { item, rest } = context;
  const recharging = new Set(
    item.mechanics.powers.filter((power) => recharges(power, rest.rest)).map(({ name }) => name),
  );
  const powersUsed = Object.fromEntries(Object.entries(entry.powersUsed).filter(([name]) => !recharging.has(name)));
  const regained = regainedCharges(entry, context);
  return regained === 0 && recharging.size === 0
    ? entry
    : { ...entry, chargesUsed: entry.chargesUsed - regained, powersUsed };
}

function recharges(power: ItemPower, rest: RestKind): boolean {
  return power.uses !== undefined && TRIGGERED_BY[rest].includes(power.uses.recharge);
}

function regainedCharges(
  entry: InventoryEntry,
  { item, rest }: { readonly item: Item; readonly rest: ItemRest },
): number {
  const amount = rechargeAmount(item.charges, rest.rest);
  if (amount === null) {
    return 0;
  }
  if (amount === 'all') {
    return entry.chargesUsed;
  }
  const regained = typeof amount === 'number' ? amount : (rest.rolls[entry.id] ?? 0);
  return clamp(regained, entry.chargesUsed);
}

function rechargeAmount(charges: ItemCharges | null, rest: RestKind) {
  const recharge = charges?.recharge ?? null;
  return recharge !== null && TRIGGERED_BY[rest].includes(recharge.on) ? recharge.amount : null;
}

/** Ein Angebot nach erlittenem Schaden, Ladungen zu sammeln (Seelenamulett); nie automatisch */
export interface ChargeGainOffer {
  readonly entryId: InventoryEntryId;
  readonly name: string;
  readonly amount: number;
  readonly damage: number;
  readonly divisor: number;
}

/** Nur angelegt und eingestimmt, und nur so viel, wie noch Platz ist */
export function chargeGainOffers(inventory: Inventory, damage: number, resolve: EntryResolver): ChargeGainOffer[] {
  return inventory.entries.flatMap((entry) => {
    const item = resolve(entry);
    const divisor = item?.charges?.gainOnDamage?.divisor;
    if (item === null || divisor === undefined || !isInEffect(entry, item)) {
      return [];
    }
    const amount = clamp(Math.floor(damage / divisor), entry.chargesUsed);
    return amount === 0 ? [] : [{ entryId: entry.id, name: item.name, amount, damage, divisor }];
  });
}

function clamp(value: number, maximum: number): number {
  return Math.min(maximum, Math.max(0, value));
}
