import type { CreatureSize } from '../compendium/creatureSize';
import type { SheetFeature } from '../sheet/sheetInput';
import type { InventoryEntryId } from '../shared/ids';
import { coinWeight } from './coins';
import { contentsOf, type EntryResolver, type Inventory } from './inventory';

/** Wie ein Abenteuer die Traglast handhabt; die SL legt es fest. */
export const ENCUMBRANCE_RULES = ['off', 'standard', 'variant'] as const;
export type EncumbranceRule = (typeof ENCUMBRANCE_RULES)[number];

export type EncumbranceLevel = 'none' | 'encumbered' | 'heavilyEncumbered' | 'overCapacity';

export interface Encumbrance {
  readonly rule: Exclude<EncumbranceRule, 'off'>;
  /** Kilogramm samt Münzen */
  readonly weight: number;
  readonly capacity: number;
  /** Nur bei der Variante: ab diesen Gewichten belastet bzw. stark belastet */
  readonly thresholds: { readonly encumbered: number; readonly heavilyEncumbered: number } | null;
  readonly level: EncumbranceLevel;
}

/** Stärke × 7,5 kg; jede Größenkategorie über Mittelgroß verdoppelt, Winzig halbiert. */
const CAPACITY_FACTOR: Readonly<Record<CreatureSize, number>> = {
  tiny: 0.5,
  small: 1,
  medium: 1,
  large: 2,
  huge: 4,
  gargantuan: 8,
};
const KG_PER_STRENGTH = 7.5;
const ENCUMBERED_PER_STRENGTH = 2.5;
const HEAVILY_ENCUMBERED_PER_STRENGTH = 5;
const ENCUMBERED_SPEED_PENALTY = 3;
const HEAVILY_ENCUMBERED_SPEED_PENALTY = 6;

/** Alles, was der Charakter bei sich hat, samt Münzen – außer dem Inhalt schwereloser Behälter. */
export function carriedWeight(inventory: Inventory, resolve: EntryResolver): number {
  return weightWithin(inventory, null, resolve) + coinWeight(inventory.coins);
}

export function carryingCapacity(strength: number, size: CreatureSize): number {
  return strength * KG_PER_STRENGTH * CAPACITY_FACTOR[size];
}

/** null, wenn das Abenteuer die Traglast nicht verfolgt */
export function encumbranceOf(input: {
  readonly rule: EncumbranceRule;
  readonly weight: number;
  readonly strength: number;
  readonly size: CreatureSize;
}): Encumbrance | null {
  if (input.rule === 'off') {
    return null;
  }
  const capacity = carryingCapacity(input.strength, input.size);
  const thresholds =
    input.rule === 'variant'
      ? {
          encumbered: input.strength * ENCUMBERED_PER_STRENGTH,
          heavilyEncumbered: input.strength * HEAVILY_ENCUMBERED_PER_STRENGTH,
        }
      : null;
  return {
    rule: input.rule,
    weight: input.weight,
    capacity,
    thresholds,
    level: levelOf(input.weight, capacity, thresholds),
  };
}

/**
 * Was die Variante „Belastung“ am Bogen ändert: belastet −3 m Bewegungsrate, stark belastet −6 m und Nachteil bei
 * Attributs-, Angriffs- und Rettungswürfen mit Stärke, Geschicklichkeit oder Konstitution.
 */
export function encumbranceFeature(encumbrance: Encumbrance | null): SheetFeature | null {
  if (encumbrance === null || encumbrance.thresholds === null) {
    return null;
  }
  if (encumbrance.level === 'encumbered') {
    return { name: 'Belastet', changes: [speedPenalty(ENCUMBERED_SPEED_PENALTY)] };
  }
  if (encumbrance.level === 'none') {
    return null;
  }
  const disadvantages = (['strength', 'dexterity', 'constitution'] as const).flatMap((ability) =>
    (['abilityCheck', 'attackRoll', 'savingThrow'] as const).map((test) => ({
      kind: 'rollMode' as const,
      scope: { test, ability },
      mode: 'disadvantage' as const,
    })),
  );
  return { name: 'Stark belastet', changes: [speedPenalty(HEAVILY_ENCUMBERED_SPEED_PENALTY), ...disadvantages] };
}

function levelOf(weight: number, capacity: number, thresholds: Encumbrance['thresholds']): EncumbranceLevel {
  if (weight > capacity) {
    return 'overCapacity';
  }
  if (thresholds === null || weight <= thresholds.encumbered) {
    return 'none';
  }
  return weight > thresholds.heavilyEncumbered ? 'heavilyEncumbered' : 'encumbered';
}

function speedPenalty(meters: number) {
  return { kind: 'stat' as const, stat: 'speed' as const, operation: 'add' as const, value: -meters };
}

function weightWithin(inventory: Inventory, containerId: InventoryEntryId | null, resolve: EntryResolver): number {
  return contentsOf(inventory, containerId).reduce((sum, entry) => {
    const item = resolve(entry);
    const own = (item?.weight ?? 0) * entry.quantity;
    const contents = item?.container?.weightless === true ? 0 : weightWithin(inventory, entry.id, resolve);
    return sum + own + contents;
  }, 0);
}
