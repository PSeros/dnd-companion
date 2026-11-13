import type { EntryAction } from '../compendium/entryMechanics';
import type { Item } from '../compendium/item';
import { fixedTemporaryHitPoints, type ItemAction, type ItemPower } from '../compendium/itemMechanics';
import type { InventoryEntryId } from '../shared/ids';
import { type EntryResolver, findEntry, type Inventory, type InventoryEntry, replaceEntry } from './inventory';

export type ItemPowerFailure =
  'unknownPower' | 'notAttuned' | 'notInEffect' | 'invalidChoice' | 'notEnoughCharges' | 'noUsesLeft' | 'noneLeft';

export class ItemPowerError extends Error {
  constructor(readonly reason: ItemPowerFailure) {
    super(`Eigenschaft nicht nutzbar: ${reason}`);
    this.name = 'ItemPowerError';
  }
}

/** Was beim Benutzen gewählt wird */
export interface PowerChoice {
  /** Bei Zaubern, die je Grad mehr Ladungen kosten */
  readonly level?: number;
  /** Bei wählbarer Ladungszahl (Ring des Widders) */
  readonly charges?: number;
}

export interface PowerRequest extends PowerChoice {
  readonly entryId: InventoryEntryId;
  /** Name der Eigenschaft */
  readonly power: string;
}

export interface PowerContext {
  readonly resolve: EntryResolver;
  /** Grad eines Zaubers der Fassung; null, wenn es ihn nicht gibt */
  readonly spellLevel: (spell: string) => number | null;
}

export interface PowerLevel {
  readonly level: number;
  readonly charges: number;
}

/** Die Grade, auf denen eine Eigenschaft ihren Zauber wirkt, mit den Ladungen, die sie dort kostet */
export function powerLevels(power: ItemPower, baseLevel: number): PowerLevel[] {
  const { cost } = power;
  if (cost.kind !== 'charges') {
    return [{ level: baseLevel, charges: 0 }];
  }
  const highest = cost.perLevelAbove === undefined ? baseLevel : (cost.maxLevel ?? baseLevel);
  return Array.from({ length: highest - baseLevel + 1 }, (_, index) => ({
    level: baseLevel + index,
    charges: cost.amount + (cost.perLevelAbove ?? 0) * index,
  }));
}

/** Wie viele Ladungen das Benutzen kostet; wirft bei einer unpassenden Wahl oder zu wenig Ladungen */
export function powerCharges(
  power: ItemPower,
  choice: PowerChoice,
  context: { readonly baseLevel: number; readonly remaining: number },
): number {
  const charges = chargesFor(power, choice, context);
  if (charges > context.remaining || (power.cost.kind === 'allCharges' && charges === 0)) {
    throw new ItemPowerError('notEnoughCharges');
  }
  return charges;
}

function chargesFor(
  power: ItemPower,
  choice: PowerChoice,
  context: { readonly baseLevel: number; readonly remaining: number },
): number {
  const { cost } = power;
  switch (cost.kind) {
    case 'free':
    case 'consume':
      return 0;
    case 'allCharges':
      return context.remaining;
    case 'chosenCharges':
      return chosen(choice.charges, cost);
    case 'charges':
      return chargesAtLevel(power, { level: choice.level ?? context.baseLevel, baseLevel: context.baseLevel });
  }
}

function chosen(charges: number | undefined, range: { readonly min: number; readonly max: number }): number {
  if (charges === undefined || !Number.isInteger(charges) || charges < range.min || charges > range.max) {
    throw new ItemPowerError('invalidChoice');
  }
  return charges;
}

function chargesAtLevel(power: ItemPower, levels: { readonly level: number; readonly baseLevel: number }): number {
  const match = powerLevels(power, levels.baseLevel).find(({ level }) => level === levels.level);
  if (match === undefined) {
    throw new ItemPowerError('invalidChoice');
  }
  return match.charges;
}

/** Ladungen, die dieses Benutzen verbraucht; daran hängen Beträge wie die temporären TP des Seelenamuletts. */
export function spentChargesOf(inventory: Inventory, request: PowerRequest, context: PowerContext): number {
  return powerUsage(inventory, request, context).charges;
}

/** Benutzen verbraucht Ladungen, eine Anwendung der Eigenschaft bzw. ein Stück. */
export function useItemPower(inventory: Inventory, request: PowerRequest, context: PowerContext): Inventory {
  const { entry, power, charges } = powerUsage(inventory, request, context);
  const uses = power.uses === undefined ? {} : { [power.name]: usedOf(entry, power) + 1 };
  return replaceEntry(inventory, {
    ...entry,
    chargesUsed: entry.chargesUsed + charges,
    quantity: power.cost.kind === 'consume' ? entry.quantity - 1 : entry.quantity,
    powersUsed: { ...entry.powersUsed, ...uses },
  });
}

/** Was ein Benutzen trifft und kostet, bevor es das Inventar ändert */
export interface PowerUsage {
  readonly entry: InventoryEntry;
  readonly item: Item;
  readonly power: ItemPower;
  readonly charges: number;
}

/** Wirft, wenn die Eigenschaft gerade nicht nutzbar ist. */
export function powerUsage(inventory: Inventory, request: PowerRequest, context: PowerContext): PowerUsage {
  const entry = findEntry(inventory, request.entryId);
  const item = context.resolve(entry);
  const power = item?.mechanics.powers.find(({ name }) => name === request.power);
  if (item === null || power === undefined) {
    throw new ItemPowerError('unknownPower');
  }
  assertUsable(entry, { item, power });
  const charges = powerCharges(power, request, {
    baseLevel: baseLevelOf(power, context.spellLevel),
    remaining: chargesLeft(entry, item),
  });
  return { entry, item, power, charges };
}

function assertUsable(entry: InventoryEntry, { item, power }: { readonly item: Item; readonly power: ItemPower }) {
  if (item.attunement && !entry.attuned) {
    throw new ItemPowerError('notAttuned');
  }
  if (power.uses !== undefined && usedOf(entry, power) >= power.uses.count) {
    throw new ItemPowerError('noUsesLeft');
  }
  if (power.cost.kind === 'consume' && entry.quantity < 1) {
    throw new ItemPowerError('noneLeft');
  }
}

/** Der Grad, auf dem der Gegenstand seinen Zauber wirkt: fest angegeben oder der des Zaubers */
export function baseLevelOf(power: ItemPower, spellLevel: (spell: string) => number | null): number {
  const { effect } = power;
  return effect.kind === 'spell' ? (effect.level ?? spellLevel(effect.spell) ?? 0) : 0;
}

export function chargesLeft(entry: InventoryEntry, item: Pick<Item, 'charges'>): number {
  return Math.max(0, (item.charges?.maximum ?? 0) - entry.chargesUsed);
}

/** Übrige Anwendungen einer Eigenschaft mit eigenem Vorrat; null ohne Vorrat */
export function powerUsesLeft(entry: InventoryEntry, power: ItemPower): number | null {
  return power.uses === undefined ? null : Math.max(0, power.uses.count - usedOf(entry, power));
}

function usedOf(entry: InventoryEntry, power: ItemPower): number {
  return entry.powersUsed[power.name] ?? 0;
}

/** Setzt die eben verbrauchten Ladungen als Betrag ein; danach sind es Aktionen wie bei Zaubern und Merkmalen. */
export function withSpentCharges(actions: readonly ItemAction[], spent: number): EntryAction[] {
  return actions.map((action) => (usesSpentCharges(action) ? withAmount(action, spent) : action));
}

type SpentChargesAction = Exclude<ItemAction, EntryAction>;

function usesSpentCharges(action: ItemAction): action is SpentChargesAction {
  return (action.kind === 'heal' || action.kind === 'temporaryHitPoints') && action.amount === 'spentCharges';
}

function withAmount(action: SpentChargesAction, spent: number): EntryAction {
  return action.kind === 'heal' ? { ...action, amount: spent } : { ...action, amount: fixedTemporaryHitPoints(spent) };
}
