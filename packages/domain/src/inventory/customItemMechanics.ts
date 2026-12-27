import { ABILITIES } from '../abilities/abilityScore';
import type { ArmorClassFormula } from '../armor/armorClassFormula';
import { DAMAGE_DEFENSES, DAMAGE_TYPES } from '../combat/damage';
import { ANY_NUMBER_OF_ALLIES, type ActionTargets, type EntryToggle } from '../compendium/entryMechanics';
import { ARMOR_CONDITIONS, type ArmorCondition } from '../compendium/feature';
import type { ItemCategory } from '../compendium/item';
import type {
  ItemAction,
  ItemCharges,
  ItemGrants,
  ItemMechanics,
  ItemPassive,
  ItemPower,
  ItemPowerCost,
  ItemPowerEffect,
  ItemVariant,
} from '../compendium/itemMechanics';
import { MOVEMENT_MODES } from '../compendium/monster';
import { MAX_SPELL_LEVEL } from '../compendium/spell';
import { isAmountRoll } from '../spellcasting/amountRoll';
import { CREATURE_THREATS, D20_TESTS, D20_THREATS, type D20Scope } from '../effects/d20Scope';
import { EFFECT_CONDITIONS } from '../effects/effect';
import { type EffectChange, NUMERIC_STATS, SENSES, STAT_OPERATIONS } from '../effects/effectChange';
import { WEAPON_CONDITIONS } from '../effects/weaponCondition';
import { SKILLS } from '../proficiency/skill';
import { RECHARGE_TRIGGERS } from '../rest/resourcePool';

const MAX_ENTRIES = 20;
/** Horn von Walhalla: bis zu 25 Berserker */
const MAX_SUMMONED = 50;
const MAX_ACTIONS = 8;
const MAX_TOGGLES = 6;
const MAX_NAME_LENGTH = 80;
const MAX_SHORT_TEXT_LENGTH = 200;
const MAX_CHARGES = 100;
const MAX_USES = 20;
const MAX_DC = 30;
const MAX_ATTACK_BONUS = 20;
const MAX_STAT_CHANGE = 100;
const MAX_SCORE = 30;
const MAX_D20_BONUS = 10;
const MAX_WEAPON_ATTACK = 10;
const MAX_WEAPON_DAMAGE = 20;
const MAX_METERS = 1000;
const MAX_HEALING = 1000;
const MAX_TEMPORARY_BASE = 500;
const MAX_PER_LEVEL = 10;
const MAX_ROUNDS = 14_400;
const MAX_TARGETS_PER_SLOT = 10;
const SPECIAL_MOVEMENT_MODES = MOVEMENT_MODES.filter((mode) => mode !== 'walk');
/** „1W4“, für Abzüge „-1W4“ (Schwächen) */
const DICE = /^-?\d{1,2}W\d{1,3}$/;
/** Zusatzschaden auch als feste Zahl: „14“ bei einer natürlichen 20 (Schwert der Schärfe) */
const DAMAGE_DICE = /^\d{1,2}(W\d{1,3})?$/;

/**
 * Was ein selbst angelegter Gegenstand an Mechanik haben darf: alles, was Kompendium und Inhaltspakete kennen, mit den
 * Grenzen des Paketformats. Eigenschaften, die Ladungen kosten, verlangen Ladungen.
 */
export function isValidItemMechanics(
  mechanics: ItemMechanics,
  item: { readonly category: ItemCategory; readonly charges: ItemCharges | null },
): boolean {
  const hasCharges = item.charges !== null;
  return (
    isPassiveList(mechanics.passive) &&
    isPowerList(mechanics.powers, hasCharges) &&
    mechanics.toggles.length <= MAX_TOGGLES &&
    mechanics.toggles.every(isToggle) &&
    isGrants(mechanics.grants) &&
    areVariants(mechanics, hasCharges) &&
    (mechanics.unhinderedArmor === undefined || item.category === 'armor')
  );
}

/** Werte, die der Gegenstand am Bogen, am Angriff oder als Wirkung ändern kann */
export function isSupportedChange(change: EffectChange): boolean {
  switch (change.kind) {
    case 'stat':
      return isStatChange(change);
    case 'd20Bonus':
    case 'd20Dice':
    case 'rollMode':
    case 'autoFail':
      return isScope(change.scope) && isD20Value(change);
    case 'weaponBonus':
      return isWeaponBonus(change);
    case 'weaponDamageDice':
      return isWeaponDice(change);
    case 'armorClassFormula':
      return isArmorClassFormula(change.formula);
    default:
      return isOtherChange(change);
  }
}

type D20Change = Extract<EffectChange, { readonly kind: 'd20Bonus' | 'd20Dice' | 'rollMode' | 'autoFail' }>;

function isD20Value(change: D20Change): boolean {
  switch (change.kind) {
    case 'd20Bonus':
      return isWholeNumber(change.amount, -MAX_D20_BONUS, MAX_D20_BONUS);
    case 'd20Dice':
      return DICE.test(change.dice);
    case 'rollMode':
      return ['advantage', 'disadvantage'].includes(change.mode);
    case 'autoFail':
      return true;
  }
}

function isOtherChange(change: EffectChange): boolean {
  switch (change.kind) {
    case 'halfProficiency':
      return isScope(change.scope) && ['down', 'up'].includes(change.rounding);
    case 'minimumRoll':
      return isScope(change.scope) && isD20Face(change.value) && typeof change.proficientOnly === 'boolean';
    case 'criticalRange':
      return isD20Face(change.minimum);
    default:
      return isTraitChange(change);
  }
}

function isTraitChange(change: EffectChange): boolean {
  switch (change.kind) {
    case 'damageDefense':
      return isOneOf(change.defense, DAMAGE_DEFENSES) && isDamageTypeOrAll(change.damageType);
    case 'movement':
      return isOneOf(change.mode, SPECIAL_MOVEMENT_MODES) && isSpeed(change.value);
    case 'sense':
      return isOneOf(change.sense, SENSES) && isMeters(change.value);
    case 'conditionImmunity':
      return isOneOf(change.condition, EFFECT_CONDITIONS);
    default:
      return false;
  }
}

function isD20Face(value: number): boolean {
  return isWholeNumber(value, 2, 20);
}

function isPassiveList(passive: readonly ItemPassive[]): boolean {
  return passive.length <= MAX_ENTRIES && passive.every(isPassive);
}

function isPassive({ change, when }: ItemPassive): boolean {
  return isSupportedChange(change) && isArmorCondition(when);
}

function isArmorCondition(when: ArmorCondition | undefined): boolean {
  return when === undefined || isOneOf(when, ARMOR_CONDITIONS);
}

function isPowerList(powers: readonly ItemPower[], hasCharges: boolean): boolean {
  return powers.length <= MAX_ENTRIES && hasUniqueNames(powers) && powers.every((power) => isPower(power, hasCharges));
}

function isPower(power: ItemPower, hasCharges: boolean): boolean {
  return (
    isName(power.name) &&
    isPowerEffect(power.effect) &&
    isCost(power.cost, hasCharges) &&
    (power.uses === undefined ||
      (isWholeNumber(power.uses.count, 1, MAX_USES) && isOneOf(power.uses.recharge, RECHARGE_TRIGGERS)))
  );
}

function isPowerEffect(effect: ItemPowerEffect): boolean {
  switch (effect.kind) {
    case 'spell':
      return (
        isName(effect.spell) &&
        isOptionalWhole(effect.level, 0, MAX_SPELL_LEVEL) &&
        isOptionalWhole(effect.saveDc, 1, MAX_DC) &&
        isOptionalWhole(effect.attackBonus, -MAX_ATTACK_BONUS, MAX_ATTACK_BONUS)
      );
    case 'actions':
      return effect.actions.length <= MAX_ACTIONS && effect.actions.every(isAction);
    case 'adjustment':
      return isSupportedChange(effect.change);
  }
}

/** Ladungen kosten nur Gegenstände mit Ladungen. */
function isCost(cost: ItemPowerCost, hasCharges: boolean): boolean {
  return cost.kind === 'free' || cost.kind === 'consume' || (hasCharges && isChargeCost(cost));
}

function isChargeCost(cost: ItemPowerCost): boolean {
  switch (cost.kind) {
    case 'chosenCharges':
      return isWholeNumber(cost.min, 1, MAX_CHARGES) && isWholeNumber(cost.max, cost.min, MAX_CHARGES);
    case 'charges':
      return (
        isWholeNumber(cost.amount, 0, MAX_CHARGES) &&
        isOptionalWhole(cost.perLevelAbove, 1, MAX_CHARGES) &&
        isOptionalWhole(cost.maxLevel, 1, MAX_SPELL_LEVEL)
      );
    default:
      return true;
  }
}

type SummonAction = Extract<ItemAction, { readonly kind: 'summon' }>;

function isAction(action: ItemAction): boolean {
  return action.kind === 'summon' ? isSummon(action) : isTargets(action.targets) && isTargetedAction(action);
}

function isSummon(action: SummonAction): boolean {
  return (
    action.creatures.length > 0 &&
    action.creatures.length <= MAX_ENTRIES &&
    action.creatures.every(isName) &&
    isWholeNumber(action.count, 1, MAX_SUMMONED) &&
    isOptionalWhole(action.perSlotAbove, 0, MAX_PER_LEVEL)
  );
}

function isTargetedAction(action: Exclude<ItemAction, SummonAction>): boolean {
  if ('roll' in action && action.roll !== undefined && !isAmountRoll(action.roll)) {
    return false;
  }
  switch (action.kind) {
    case 'effect':
      return isEffectAction(action);
    case 'heal':
      return isHealing(action);
    case 'temporaryHitPoints':
      return isTemporaryHitPoints(action.amount);
    case 'removeConditions':
      return action.conditions.length > 0 && action.conditions.every(isEffectCondition);
  }
}

function isTargets(targets: ActionTargets): boolean {
  return (
    isWholeNumber(targets.allies, 1, ANY_NUMBER_OF_ALLIES) &&
    isWholeNumber(targets.perSlotAbove, 0, MAX_TARGETS_PER_SLOT)
  );
}

type EffectAction = Extract<ItemAction, { readonly kind: 'effect' }>;

function isEffectAction(action: EffectAction): boolean {
  const { rounds } = action.duration;
  return (
    (rounds === null || isWholeNumber(rounds, 1, MAX_ROUNDS)) &&
    areChanges(action.changes) &&
    (action.condition === undefined || isEffectCondition(action.condition)) &&
    areEffectVariants(action.variants ?? []) &&
    areHigherSlots(action.higherSlots ?? [])
  );
}

function areEffectVariants(variants: NonNullable<EffectAction['variants']>): boolean {
  return (
    variants.length <= MAX_ENTRIES && variants.every((variant) => isName(variant.name) && areChanges(variant.changes))
  );
}

function areHigherSlots(slots: NonNullable<EffectAction['higherSlots']>): boolean {
  return (
    slots.length <= MAX_SPELL_LEVEL &&
    slots.every((slot) => isWholeNumber(slot.minSlot, 1, MAX_SPELL_LEVEL) && areChanges(slot.changes))
  );
}

function isEffectCondition(condition: string): boolean {
  return isOneOf(condition, EFFECT_CONDITIONS);
}

function isHealing(action: Extract<ItemAction, { readonly kind: 'heal' }>): boolean {
  return (
    action.amount === 'entered' ||
    action.amount === 'spentCharges' ||
    (isWholeNumber(action.amount, 1, MAX_HEALING) &&
      isOptionalWhole('perSlotAbove' in action ? action.perSlotAbove : undefined, 0, MAX_STAT_CHANGE))
  );
}

function isTemporaryHitPoints(amount: Extract<ItemAction, { readonly kind: 'temporaryHitPoints' }>['amount']): boolean {
  if (amount === 'entered' || amount === 'spentCharges') {
    return true;
  }
  return (
    isWholeNumber(amount.perLevel, 0, MAX_PER_LEVEL) &&
    (amount.ability === null || isOneOf(amount.ability, ABILITIES)) &&
    isOptionalWhole(amount.base, 0, MAX_TEMPORARY_BASE) &&
    isOptionalWhole(amount.perSlotAbove, 0, MAX_STAT_CHANGE)
  );
}

function isToggle(toggle: EntryToggle): boolean {
  return areChanges(toggle.changes) && (toggle.rounds === undefined || isWholeNumber(toggle.rounds, 1, MAX_ROUNDS));
}

function areChanges(changes: readonly EffectChange[]): boolean {
  return changes.length <= MAX_ENTRIES && changes.every(isSupportedChange);
}

function isGrants(grants: ItemGrants): boolean {
  return (
    isSubset(grants.savingThrows, ABILITIES) &&
    isSubset(grants.skills, SKILLS) &&
    grants.weapons.length <= MAX_ENTRIES &&
    grants.weapons.every((weapon) => isText(weapon, MAX_SHORT_TEXT_LENGTH))
  );
}

/** Sorten gibt es nur zur Wahl, also mindestens zwei; ihre Eigenschaften heißen anders als die festen. */
function areVariants(mechanics: ItemMechanics, hasCharges: boolean): boolean {
  const { variants } = mechanics;
  return (
    (variants.length === 0 || (variants.length >= 2 && variants.length <= MAX_ENTRIES)) &&
    hasUniqueNames(variants) &&
    variants.every((variant) => isVariant(variant, { fixed: mechanics.powers, hasCharges }))
  );
}

function isVariant(
  variant: ItemVariant,
  context: { readonly fixed: readonly ItemPower[]; readonly hasCharges: boolean },
): boolean {
  return (
    isName(variant.name) &&
    isPassiveList(variant.passive) &&
    isPowerList([...context.fixed, ...variant.powers], context.hasCharges)
  );
}

/** `maximum` nur beim Addieren (Ionenstein: +2, höchstens 20) */
function isStatChange(change: Extract<EffectChange, { readonly kind: 'stat' }>): boolean {
  return (
    isOneOf(change.stat, NUMERIC_STATS) &&
    isOneOf(change.operation, STAT_OPERATIONS) &&
    isWholeNumber(change.value, -MAX_STAT_CHANGE, MAX_STAT_CHANGE) &&
    (change.maximum === undefined || (change.operation === 'add' && isWholeNumber(change.maximum, 1, MAX_SCORE)))
  );
}

function isWeaponBonus(change: Extract<EffectChange, { readonly kind: 'weaponBonus' }>): boolean {
  return (
    isWholeNumber(change.attack, -MAX_WEAPON_ATTACK, MAX_WEAPON_ATTACK) &&
    isWholeNumber(change.damage, -MAX_WEAPON_ATTACK, MAX_WEAPON_DAMAGE) &&
    isOneOf(change.when, WEAPON_CONDITIONS)
  );
}

function isWeaponDice(change: Extract<EffectChange, { readonly kind: 'weaponDamageDice' }>): boolean {
  return (
    DAMAGE_DICE.test(change.dice) &&
    (change.damageType === null || isOneOf(change.damageType, DAMAGE_TYPES)) &&
    (change.when === undefined || isOneOf(change.when, WEAPON_CONDITIONS)) &&
    (change.against === undefined || isOneOf(change.against, CREATURE_THREATS)) &&
    (change.onNatural20 === undefined || change.onNatural20)
  );
}

function isArmorClassFormula(formula: ArmorClassFormula): boolean {
  return (
    isName(formula.name) &&
    isWholeNumber(formula.base, 0, MAX_SCORE) &&
    isSubset(formula.abilities, ABILITIES) &&
    isOptionalWhole(formula.abilityBonusCap, 0, MAX_D20_BONUS)
  );
}

function isScope(scope: D20Scope): boolean {
  return (
    (scope.test === undefined || isOneOf(scope.test, D20_TESTS)) &&
    (scope.ability === undefined || isOneOf(scope.ability, ABILITIES)) &&
    (scope.skill === undefined || isOneOf(scope.skill, SKILLS)) &&
    (scope.against === undefined || isOneOf(scope.against, D20_THREATS))
  );
}

function isDamageTypeOrAll(type: string): boolean {
  return type === 'all' || isOneOf(type, DAMAGE_TYPES);
}

function isSpeed(value: number | 'walking'): boolean {
  return value === 'walking' || isMeters(value);
}

function isMeters(value: number): boolean {
  return Number.isFinite(value) && value >= 0 && value <= MAX_METERS;
}

function hasUniqueNames(entries: readonly { readonly name: string }[]): boolean {
  return new Set(entries.map(({ name }) => name.trim())).size === entries.length;
}

function isName(name: string): boolean {
  return isText(name, MAX_NAME_LENGTH);
}

function isText(text: string, maxLength: number): boolean {
  const trimmed = text.trim();
  return trimmed !== '' && trimmed.length <= maxLength;
}

function isSubset(values: readonly string[], allowed: readonly string[]): boolean {
  return new Set(values).size === values.length && values.every((value) => allowed.includes(value));
}

function isOneOf(value: string, allowed: readonly string[]): boolean {
  return allowed.includes(value);
}

function isOptionalWhole(value: number | undefined, min: number, max: number): boolean {
  return value === undefined || isWholeNumber(value, min, max);
}

function isWholeNumber(value: number, min: number, max: number): boolean {
  return Number.isInteger(value) && value >= min && value <= max;
}
