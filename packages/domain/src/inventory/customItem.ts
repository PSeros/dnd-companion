import { ABILITIES } from '../abilities/abilityScore';
import { DAMAGE_DEFENSES, DAMAGE_TYPES } from '../combat/damage';
import {
  ARMOR_TYPES,
  type ArmorStats,
  type DamagePart,
  ITEM_CATEGORIES,
  ITEM_RARITIES,
  type ItemCost,
  WEAPON_PROPERTIES,
  type WeaponStats,
} from '../compendium/item';
import { D20_TESTS, type D20Scope } from '../effects/d20Scope';
import { type EffectChange, NUMERIC_STATS, STAT_OPERATIONS } from '../effects/effectChange';
import { SKILLS } from '../proficiency/skill';
import { COINS } from './coins';
import type { CustomItem } from './inventory';
import { InvalidInventoryEntryError } from './inventoryCommands';

const MAX_NAME_LENGTH = 80;
const MAX_DESCRIPTION_LENGTH = 4000;
const MAX_SHORT_TEXT_LENGTH = 200;
const MAX_WEIGHT_KG = 1000;
const MAX_CHARGES = 100;
const MAX_COST = 1_000_000;
const MAX_EXTRA_DAMAGE = 4;
const MAX_CHANGES = 12;
const MAX_RANGE_METERS = 1000;
const MAX_ARMOR_CLASS = 30;
const MAX_SCORE = 30;
const MAX_MAGIC_BONUS = 3;
const MAX_STAT_CHANGE = 100;
const MAX_D20_BONUS = 10;
/** „1W8“, „2W6“, „1“ (Blasrohr) */
const DICE = /^\d{1,2}(W\d{1,3})?$/;

/** Prüft einen selbst angelegten Gegenstand und kürzt Leerraum; wirft bei unsinnigen Werten. */
export function validCustomItem(item: CustomItem): CustomItem {
  const name = item.name.trim();
  const description = item.description.trim();
  assert(name !== '' && name.length <= MAX_NAME_LENGTH, 'name');
  assert(description.length <= MAX_DESCRIPTION_LENGTH, 'description');
  assertBasics(item);
  assertMechanics(item);
  return { ...item, name, description, weapon: item.weapon === null ? null : trimmedWeapon(item.weapon) };
}

function assertBasics(item: CustomItem): void {
  assert(ITEM_CATEGORIES.includes(item.category), 'category');
  assert(item.rarity === null || ITEM_RARITIES.includes(item.rarity), 'rarity');
  assert(item.weight === null || (item.weight >= 0 && item.weight <= MAX_WEIGHT_KG), 'weight');
  assert(item.charges === null || isWholeNumber(item.charges, 1, MAX_CHARGES), 'charges');
  assert(item.cost === null || isCost(item.cost), 'cost');
}

/** Waffenwerte nur an Waffen, Rüstungswerte nur an Rüstungen */
function assertMechanics(item: CustomItem): void {
  assert(item.bonus === null || isWholeNumber(item.bonus, 1, MAX_MAGIC_BONUS), 'bonus');
  assert(item.weapon === null || (item.category === 'weapon' && isWeapon(item.weapon)), 'weapon');
  assert(item.armor === null || (item.category === 'armor' && isArmor(item.armor)), 'armor');
  assert(item.changes.length <= MAX_CHANGES && item.changes.every(isSupportedChange), 'changes');
}

function isCost(cost: ItemCost): boolean {
  return COINS.includes(cost.coin) && isWholeNumber(cost.amount, 0, MAX_COST);
}

function isWeapon(weapon: WeaponStats): boolean {
  return (
    ['simple', 'martial'].includes(weapon.category) &&
    ['melee', 'ranged'].includes(weapon.kind) &&
    (weapon.ability === null || ABILITIES.includes(weapon.ability)) &&
    hasValidDamage(weapon) &&
    (weapon.range === null || isRange(weapon.range)) &&
    hasValidProperties(weapon)
  );
}

function hasValidDamage(weapon: WeaponStats): boolean {
  return (
    (weapon.damage === null || isDamagePart(weapon.damage)) &&
    weapon.extraDamage.length <= MAX_EXTRA_DAMAGE &&
    weapon.extraDamage.every(isDamagePart) &&
    (weapon.versatileDice === null || DICE.test(weapon.versatileDice))
  );
}

function hasValidProperties(weapon: WeaponStats): boolean {
  return (
    new Set(weapon.properties).size === weapon.properties.length &&
    weapon.properties.every((property) => WEAPON_PROPERTIES.includes(property)) &&
    weapon.propertiesText.length <= MAX_SHORT_TEXT_LENGTH &&
    (weapon.mastery === null || weapon.mastery.trim().length <= MAX_NAME_LENGTH)
  );
}

function isDamagePart(part: DamagePart): boolean {
  return DICE.test(part.dice) && DAMAGE_TYPES.includes(part.type);
}

function isRange(range: NonNullable<WeaponStats['range']>): boolean {
  return range.normal > 0 && range.normal <= range.long && range.long <= MAX_RANGE_METERS;
}

function isArmor(armor: ArmorStats): boolean {
  return (
    ARMOR_TYPES.includes(armor.type) &&
    isWholeNumber(armor.armorClass, 0, MAX_ARMOR_CLASS) &&
    (armor.strength === null || isWholeNumber(armor.strength, 1, MAX_SCORE))
  );
}

/** Der Editor kennt Werte, W20-Boni, Vorteil/Nachteil und Schadensabwehr; Formeln wie „13 + GES“ bleiben dem Kompendium. */
function isSupportedChange(change: EffectChange): boolean {
  switch (change.kind) {
    case 'stat':
      return isStatChange(change);
    case 'd20Bonus':
      return isScope(change.scope) && isWholeNumber(change.amount, -MAX_D20_BONUS, MAX_D20_BONUS);
    case 'rollMode':
      return isScope(change.scope) && ['advantage', 'disadvantage'].includes(change.mode);
    case 'damageDefense':
      return isDefenseChange(change);
    default:
      return false;
  }
}

function isStatChange(change: Extract<EffectChange, { kind: 'stat' }>): boolean {
  return (
    NUMERIC_STATS.includes(change.stat) &&
    STAT_OPERATIONS.includes(change.operation) &&
    isWholeNumber(change.value, -MAX_STAT_CHANGE, MAX_STAT_CHANGE)
  );
}

function isDefenseChange(change: Extract<EffectChange, { kind: 'damageDefense' }>): boolean {
  return (
    DAMAGE_DEFENSES.includes(change.defense) &&
    (change.damageType === 'all' || DAMAGE_TYPES.includes(change.damageType))
  );
}

function isScope(scope: D20Scope): boolean {
  return (
    (scope.test === undefined || D20_TESTS.includes(scope.test)) &&
    (scope.ability === undefined || ABILITIES.includes(scope.ability)) &&
    (scope.skill === undefined || SKILLS.includes(scope.skill))
  );
}

function trimmedWeapon(weapon: WeaponStats): WeaponStats {
  const mastery = weapon.mastery?.trim() ?? '';
  return { ...weapon, propertiesText: weapon.propertiesText.trim(), mastery: mastery === '' ? null : mastery };
}

function isWholeNumber(value: number, min: number, max: number): boolean {
  return Number.isInteger(value) && value >= min && value <= max;
}

function assert(valid: boolean, field: string): void {
  if (!valid) {
    throw new InvalidInventoryEntryError(field);
  }
}
