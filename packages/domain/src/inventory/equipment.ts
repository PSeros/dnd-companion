import type { Ability } from '../abilities/abilityScore';
import type { ArmorClassFormula } from '../armor/armorClassFormula';
import type { WornArmor } from '../armor/wornArmor';
import type { Item, ItemCategory } from '../compendium/item';
import type { ItemPassive } from '../compendium/itemMechanics';
import type { EffectChange } from '../effects/effectChange';
import type { ProficiencyLevel } from '../proficiency/proficiencyLevel';
import type { Skill } from '../proficiency/skill';
import type { SheetFeature, SheetInput } from '../sheet/sheetInput';
import type { EntryResolver, Inventory, InventoryEntry } from './inventory';

/** Übungen, die Gegenstände am Körper gewähren; Waffen als Text wie bei Klassen („Langbogen, Kurzbogen“) */
export interface EquipmentProficiencies {
  readonly savingThrows: readonly Ability[];
  readonly skills: readonly Skill[];
  readonly weapons: readonly string[];
}

/** Was die Ausrüstung am Körper zum Bogen beiträgt */
export interface SheetEquipment {
  readonly armorClassFormulas: readonly ArmorClassFormula[];
  readonly armor: WornArmor;
  readonly features: readonly SheetFeature[];
  readonly proficiencies: EquipmentProficiencies;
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

/**
 * Was man anlegt oder führt: Waffen, Rüstungen, magische Gegenstände und Ausrüstung mit passiven Werten (Lupe) –
 * keine Verbrauchsgüter und Behälter
 */
export function isEquippable(item: Item): boolean {
  return (
    item.container === null &&
    (item.weapon !== null ||
      item.armor !== null ||
      WORN_CATEGORIES.has(item.category) ||
      item.mechanics.passive.length > 0)
  );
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
    const item = isWorn(entry) ? resolve(entry) : null;
    return item === null ? [] : [{ entry, item }];
  });
  const magic = worn.filter(({ entry, item }) => isInEffect(entry, item));
  return {
    armorClassFormulas: worn.flatMap(({ item }) => bodyArmorFormula(item) ?? []),
    armor: wornArmorOf(worn),
    features: [...shieldFeature(worn), ...stealthFeatures(worn), ...magic.flatMap(({ item }) => magicFeatures(item))],
    proficiencies: proficienciesOf(magic.map(({ item }) => item)),
  };
}

function isWorn(entry: InventoryEntry): boolean {
  return entry.equipped && entry.containerId === null && entry.quantity > 0;
}

/** Angelegt und, wenn er es verlangt, eingestimmt: Nur so wirkt Magie am Körper. */
export function isInEffect(entry: InventoryEntry, item: Pick<Item, 'attunement'>): boolean {
  return isWorn(entry) && (!item.attunement || entry.attuned);
}

/** Bei mehreren Rüstungen zählt die schwerste. */
function wornArmorOf(worn: readonly Worn[]): WornArmor {
  const types = worn.flatMap(({ item }) => (item.armor === null ? [] : [item.armor.type]));
  const body = (['heavy', 'medium', 'light'] as const).find((type) => types.includes(type)) ?? null;
  return { body, shield: types.includes('shield') };
}

export function withEquipment(input: SheetInput, equipment: SheetEquipment): SheetInput {
  const { savingThrows, skills } = equipment.proficiencies;
  return {
    ...input,
    armorClassFormulas: [...input.armorClassFormulas, ...equipment.armorClassFormulas],
    armor: equipment.armor,
    features: [...input.features, ...equipment.features],
    savingThrowProficiencies: [...new Set([...input.savingThrowProficiencies, ...savingThrows])],
    skillProficiencies: skills.reduce(withSkill, input.skillProficiencies),
  };
}

/** Eine gewährte Übung hebt nur an: Expertise bleibt Expertise. */
function withSkill(
  proficiencies: SheetInput['skillProficiencies'],
  skill: Skill,
): Readonly<Partial<Record<Skill, ProficiencyLevel>>> {
  return proficiencies[skill] === 'expertise' ? proficiencies : { ...proficiencies, [skill]: 'proficient' };
}

function proficienciesOf(items: readonly Item[]): EquipmentProficiencies {
  const grants = items.map((item) => item.mechanics.grants);
  return {
    savingThrows: [...new Set(grants.flatMap(({ savingThrows }) => savingThrows))],
    skills: [...new Set(grants.flatMap(({ skills }) => skills))],
    weapons: grants.flatMap(({ weapons }) => weapons),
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

/**
 * Je Bedingung ein Merkmal; was nur für Angriffe mit dieser Waffe gilt (Flammenzunge), rechnet der Angriff der Waffe
 * selbst.
 */
function magicFeatures(item: Item): SheetFeature[] {
  const passive = item.mechanics.passive.filter(({ change }) => !isOwnWeaponChange(change));
  const conditions = [...new Set(passive.map(({ when }) => when))];
  return conditions.map((when) => ({
    name: item.name,
    changes: passive.filter((candidate) => candidate.when === when).map(({ change }) => change),
    ...(when === undefined ? {} : { when }),
  }));
}

/** Gilt nur für Angriffe mit dem Gegenstand selbst */
export function isOwnWeaponChange(change: EffectChange): boolean {
  return (change.kind === 'weaponBonus' || change.kind === 'weaponDamageDice') && change.when === 'thisWeapon';
}

/** Die passiven Werte, die nur für Angriffe mit dieser Waffe gelten */
export function ownWeaponChanges(passive: readonly ItemPassive[]): EffectChange[] {
  return passive.flatMap(({ change }) => (isOwnWeaponChange(change) ? [change] : []));
}

function armorClassBonus(value: number): EffectChange {
  return { kind: 'stat', stat: 'armorClass', operation: 'add', value };
}
