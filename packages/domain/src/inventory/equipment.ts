import type { Ability } from '../abilities/abilityScore';
import type { ArmorClassFormula } from '../armor/armorClassFormula';
import type { WornArmor } from '../armor/wornArmor';
import type { Item, ItemCategory } from '../compendium/item';
import type { EffectChange } from '../effects/effectChange';
import type { SheetFeature, SheetInput } from '../sheet/sheetInput';
import type { EntryResolver, Inventory, InventoryEntry } from './inventory';

/** Was die Ausrüstung am Körper zum Bogen beiträgt */
export interface SheetEquipment {
  readonly armorClassFormulas: readonly ArmorClassFormula[];
  readonly armor: WornArmor;
  readonly features: readonly SheetFeature[];
}

interface Worn {
  readonly entry: InventoryEntry;
  readonly item: Item;
}

/** Rüstung und Schild trägt man je nur einmal; alles andere darf mehrfach angelegt sein. */
export type EquipmentSlot = 'armor' | 'shield';

const SHIELD_ARMOR_CLASS = 2;
const MEDIUM_ARMOR_DEXTERITY_CAP = 2;
const WORN_CATEGORIES: ReadonlySet<ItemCategory> = new Set([
  'weapon',
  'armor',
  'ring',
  'rod',
  'staff',
  'wand',
  'wondrous',
]);

/** Was man anlegt oder führt: Waffen, Rüstungen und magische Gegenstände – keine Verbrauchsgüter und Behälter */
export function isEquippable(item: Item): boolean {
  return item.container === null && (item.weapon !== null || item.armor !== null || WORN_CATEGORIES.has(item.category));
}

export function equipmentSlotOf(item: Item | null): EquipmentSlot | null {
  const type = item?.armor?.type;
  if (type === undefined) {
    return null;
  }
  return type === 'shield' ? 'shield' : 'armor';
}

/**
 * Nur Angelegtes wirkt: Rüstung bestimmt die RK, ein Schild erhöht sie (mehrere zählen nicht), magische Gegenstände
 * wirken – eingestimmt, wenn sie es verlangen.
 */
export function equipmentOf(inventory: Inventory, resolve: EntryResolver): SheetEquipment {
  const worn = inventory.entries.flatMap((entry): Worn[] => {
    const item = entry.equipped && entry.containerId === null ? resolve(entry) : null;
    return item === null || entry.quantity === 0 ? [] : [{ entry, item }];
  });
  return {
    armorClassFormulas: worn.flatMap(({ item }) => bodyArmorFormula(item) ?? []),
    armor: wornArmorOf(worn),
    features: [...shieldFeature(worn), ...stealthFeatures(worn), ...magicFeatures(worn)],
  };
}

/** Bei mehreren Rüstungen zählt die schwerste. */
function wornArmorOf(worn: readonly Worn[]): WornArmor {
  const types = worn.flatMap(({ item }) => (item.armor === null ? [] : [item.armor.type]));
  const body = (['heavy', 'medium', 'light'] as const).find((type) => types.includes(type)) ?? null;
  return { body, shield: types.includes('shield') };
}

export function withEquipment(input: SheetInput, equipment: SheetEquipment): SheetInput {
  return {
    ...input,
    armorClassFormulas: [...input.armorClassFormulas, ...equipment.armorClassFormulas],
    armor: equipment.armor,
    features: [...input.features, ...equipment.features],
  };
}

function bodyArmorFormula(item: Item): ArmorClassFormula | null {
  const armor = item.armor;
  if (armor === null || armor.type === 'shield') {
    return null;
  }
  const abilities: Ability[] = armor.type === 'heavy' ? [] : ['dexterity'];
  return {
    name: item.name,
    base: armor.armorClass + (item.bonus ?? 0),
    abilities,
    ...(armor.type === 'medium' ? { abilityBonusCap: MEDIUM_ARMOR_DEXTERITY_CAP } : {}),
  };
}

function shieldFeature(worn: readonly Worn[]): SheetFeature[] {
  const shields = worn.filter(({ item }) => item.armor?.type === 'shield');
  const best = shields.reduce<Worn | null>(
    (current, candidate) =>
      current === null || shieldBonus(candidate.item) > shieldBonus(current.item) ? candidate : current,
    null,
  );
  return best === null ? [] : [{ name: best.item.name, changes: [armorClassBonus(shieldBonus(best.item))] }];
}

function shieldBonus(item: Item): number {
  return (item.armor?.armorClass ?? SHIELD_ARMOR_CLASS) + (item.bonus ?? 0);
}

function stealthFeatures(worn: readonly Worn[]): SheetFeature[] {
  return worn
    .filter(({ item }) => item.armor?.stealthDisadvantage === true)
    .map(({ item }) => ({
      name: item.name,
      changes: [{ kind: 'rollMode', scope: { test: 'abilityCheck', skill: 'stealth' }, mode: 'disadvantage' }],
    }));
}

function magicFeatures(worn: readonly Worn[]): SheetFeature[] {
  return worn
    .filter(({ entry, item }) => item.changes.length > 0 && (!item.attunement || entry.attuned))
    .map(({ item }) => ({ name: item.name, changes: item.changes }));
}

function armorClassBonus(value: number): EffectChange {
  return { kind: 'stat', stat: 'armorClass', operation: 'add', value };
}
