import {
  ARMOR_CONDITIONS,
  type ItemAction,
  type ItemCharges,
  type ItemMechanics,
  type ItemPassive,
  type ItemPower,
  type ItemPowerCost,
  type ItemPowerEffect,
  type ItemRecharge,
  NO_ITEM_GRANTS,
  plainCharges,
} from '@dnd/domain';
import type { z } from 'zod';
import type { chargesSchema, itemMechanicsFields, powerSchema } from './itemPackSchema';
import type { PackEffect } from './mechanicsSchema';
import { sheetChangeOf, weaponConditionOf } from './packChanges';
import { actionOf, entryMechanicsOf } from './packMechanics';

type PackCharges = z.infer<typeof chargesSchema>;
type PackPower = z.infer<typeof powerSchema>;
type PackItemAction = NonNullable<PackPower['actions']>[number];
type Fields = typeof itemMechanicsFields;

interface PackItemMechanics {
  readonly name: string;
  readonly effects?: z.infer<Fields['effects']>;
  readonly powers?: z.infer<Fields['powers']>;
  readonly toggles?: z.infer<Fields['toggles']>;
  readonly grants?: z.infer<Fields['grants']>;
  readonly variants?: z.infer<Fields['variants']>;
  readonly spellScroll?: true;
  readonly unhinderedArmor?: true;
}

/** `charges: 7` heißt: sieben Ladungen, voll beim Hinzufügen, ohne Aufladen. */
export function chargesOf(charges: PackCharges): ItemCharges {
  if (typeof charges === 'number') {
    return plainCharges(charges);
  }
  const { maximum, recharge, start, gainOnDamage, gainEntered } = charges;
  return {
    maximum,
    recharge: recharge === undefined ? null : { on: recharge.on, amount: rechargeAmountOf(recharge.amount) },
    start: start === 'full' || start === 'empty' ? start : { dice: start },
    ...(gainOnDamage === undefined ? {} : { gainOnDamage: { divisor: gainOnDamage } }),
    ...(gainEntered === undefined ? {} : { gainEntered }),
  };
}

function rechargeAmountOf(amount: 'all' | number | string): ItemRecharge['amount'] {
  return typeof amount === 'string' && amount !== 'all' ? { dice: amount } : amount;
}

/** Übersetzt die Paketfelder eines Gegenstands in seine Mechanik. */
export function itemMechanicsOf(entry: PackItemMechanics): ItemMechanics {
  const passiveOfEntry = (effect: PackEffect) => passiveOf(effect, entry.name);
  const powerOfEntry = (power: PackPower) => powerOf(power, entry.name);
  return {
    passive: (entry.effects ?? []).map(passiveOfEntry),
    powers: (entry.powers ?? []).map(powerOfEntry),
    toggles: entryMechanicsOf({ toggles: entry.toggles ?? [] }).toggles,
    grants: entry.grants ?? NO_ITEM_GRANTS,
    variants: (entry.variants ?? []).map((variant) => ({
      name: variant.name,
      passive: variant.effects.map(passiveOfEntry),
      powers: variant.powers.map(powerOfEntry),
    })),
    ...(entry.spellScroll === undefined ? {} : { spellScroll: entry.spellScroll }),
    ...(entry.unhinderedArmor === undefined ? {} : { unhinderedArmor: entry.unhinderedArmor }),
  };
}

/** Ein Waffenbonus mit Waffenbedingung (`bow`, `thisWeapon`) gilt am Angriff, alles andere am Bogen. */
function passiveOf(effect: PackEffect, name: string): ItemPassive {
  const weapon = weaponConditionOf(effect.when);
  if (weapon !== undefined && (effect.weaponAttack !== undefined || effect.weaponDamage !== undefined)) {
    return {
      change: { kind: 'weaponBonus', attack: effect.weaponAttack ?? 0, damage: effect.weaponDamage ?? 0, when: weapon },
    };
  }
  const when = ARMOR_CONDITIONS.find((condition) => condition === effect.when);
  return { change: sheetChangeOf(effect, name).change, ...(when === undefined ? {} : { when }) };
}

function powerOf(power: PackPower, itemName: string): ItemPower {
  return {
    name: power.name,
    effect: powerEffectOf(power, itemName),
    cost: costOf(power.cost),
    ...(power.uses === undefined ? {} : { uses: power.uses }),
  };
}

function powerEffectOf(power: PackPower, itemName: string): ItemPowerEffect {
  const { spell, level, saveDc, attackBonus, adjustment } = power;
  if (spell !== undefined) {
    return {
      kind: 'spell',
      spell,
      ...(level === undefined ? {} : { level }),
      ...(saveDc === undefined ? {} : { saveDc }),
      ...(attackBonus === undefined ? {} : { attackBonus }),
    };
  }
  if (adjustment !== undefined) {
    return { kind: 'adjustment', change: sheetChangeOf(adjustment, itemName).change };
  }
  return { kind: 'actions', actions: (power.actions ?? []).map(itemActionOf) };
}

const NAMED_COSTS: Readonly<Record<'free' | 'consume' | 'all', ItemPowerCost>> = {
  free: { kind: 'free' },
  consume: { kind: 'consume' },
  all: { kind: 'allCharges' },
};

function costOf(cost: PackPower['cost']): ItemPowerCost {
  if (typeof cost === 'string') {
    return NAMED_COSTS[cost];
  }
  if (typeof cost === 'number') {
    return { kind: 'charges', amount: cost };
  }
  if ('min' in cost) {
    return { kind: 'chosenCharges', min: cost.min, max: cost.max };
  }
  const { charges, perLevelAbove, maxLevel } = cost;
  return {
    kind: 'charges',
    amount: charges,
    ...(perLevelAbove === undefined ? {} : { perLevelAbove }),
    ...(maxLevel === undefined ? {} : { maxLevel }),
  };
}

function itemActionOf(action: PackItemAction): ItemAction {
  if ('heal' in action && action.heal === 'spentCharges') {
    return { kind: 'heal', targets: spentChargesTargetsOf(action.targets), amount: 'spentCharges' };
  }
  if ('temporaryHitPoints' in action && action.temporaryHitPoints === 'spentCharges') {
    return { kind: 'temporaryHitPoints', targets: spentChargesTargetsOf(action.targets), amount: 'spentCharges' };
  }
  return actionOf(action);
}

function spentChargesTargetsOf(targets: { readonly allies: number; readonly self?: true }) {
  return { allies: targets.allies, perSlotAbove: 0, ...(targets.self === undefined ? {} : { self: targets.self }) };
}
