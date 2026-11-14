import { ABILITIES } from '../abilities/abilityScore';
import { DAMAGE_TYPES } from '../combat/damage';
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
import type { ItemCharges, RolledAmount } from '../compendium/itemMechanics';
import { RECHARGE_TRIGGERS } from '../rest/resourcePool';
import { COINS } from './coins';
import { isValidItemMechanics } from './customItemMechanics';
import type { CustomItem } from './inventory';
import { InvalidInventoryEntryError } from './inventoryCommands';

const MAX_NAME_LENGTH = 80;
/** Wie bei Homebrew; Vorlagen aus der Schatzkammer sind teils länger als 4000 Zeichen. */
const MAX_DESCRIPTION_LENGTH = 20_000;
const MAX_SHORT_TEXT_LENGTH = 200;
const MAX_WEIGHT_KG = 1000;
const MAX_CHARGES = 100;
const MAX_COST = 1_000_000;
const MAX_EXTRA_DAMAGE = 4;
const MAX_RANGE_METERS = 1000;
const MAX_ARMOR_CLASS = 30;
const MAX_SCORE = 30;
const MAX_MAGIC_BONUS = 3;
const MAX_DAMAGE_DIVISOR = 10;
/** „1W8“, „2W6“, „1“ (Blasrohr) */
const DICE = /^\d{1,2}(W\d{1,3})?$/;
/** Gewürfelte Ladungen: „1W6+4“, „2W4“ */
const ROLLED = /^\d{1,2}W\d{1,3}([+-]\d{1,3})?$/;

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
  assert(item.charges === null || isCharges(item.charges), 'charges');
  assert(item.cost === null || isCost(item.cost), 'cost');
}

/** Waffenwerte nur an Waffen, Rüstungswerte nur an Rüstungen */
function assertMechanics(item: CustomItem): void {
  assert(item.bonus === null || isWholeNumber(item.bonus, 1, MAX_MAGIC_BONUS), 'bonus');
  assert(item.weapon === null || (item.category === 'weapon' && isWeapon(item.weapon)), 'weapon');
  assert(item.armor === null || (item.category === 'armor' && isArmor(item.armor)), 'armor');
  assert(isValidItemMechanics(item.mechanics, item), 'mechanics');
}

function isCharges(charges: ItemCharges): boolean {
  const { recharge, start, gainOnDamage } = charges;
  return (
    isWholeNumber(charges.maximum, 1, MAX_CHARGES) &&
    (recharge === null ||
      (RECHARGE_TRIGGERS.includes(recharge.on) && (recharge.amount === 'all' || isAmount(recharge.amount)))) &&
    (start === 'full' || start === 'empty' || isRolled(start)) &&
    (gainOnDamage === undefined || isWholeNumber(gainOnDamage.divisor, 1, MAX_DAMAGE_DIVISOR))
  );
}

function isAmount(amount: number | RolledAmount): boolean {
  return typeof amount === 'number' ? isWholeNumber(amount, 1, MAX_CHARGES) : isRolled(amount);
}

function isRolled(amount: RolledAmount): boolean {
  return ROLLED.test(amount.dice);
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
