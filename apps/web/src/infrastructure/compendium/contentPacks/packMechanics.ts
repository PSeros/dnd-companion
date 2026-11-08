import {
  ARMOR_CONDITIONS,
  type ArmorCondition,
  type ChoiceCount,
  type ChoiceSource,
  type EffectChange,
  type Feature,
  type FeatureEffect,
  type FeatureUsesCount,
  WEAPON_CONDITIONS,
  type WeaponCondition,
  type WildShapeEffect,
} from '@dnd/domain';
import type { z } from 'zod';
import type { choiceSchema, PackEffect, usesSchema, wildShapeSchema } from './mechanicsSchema';

type PackChoice = z.infer<typeof choiceSchema>;
type PackUses = z.infer<typeof usesSchema>;
type PackWildShape = z.infer<typeof wildShapeSchema>;

interface PackMechanics {
  readonly name: string;
  readonly choice?: PackChoice;
  readonly effects?: readonly PackEffect[];
  readonly uses?: PackUses;
}

/** Übersetzt die Paketfelder `choice`, `effects` und `uses` in die Mechanik einer Fähigkeit. */
export function mechanicsOf(entry: PackMechanics): Pick<Feature, 'choice' | 'effects' | 'uses'> {
  return {
    choice:
      entry.choice === undefined
        ? null
        : { source: sourceOf(entry.choice), count: countOf(entry.choice.count), swappable: entry.choice.swappable },
    effects: (entry.effects ?? []).map((effect) => effectOf(effect, entry.name)),
    uses: entry.uses === undefined ? null : { count: usesCountOf(entry.uses.count), recharge: entry.uses.recharge },
  };
}

function sourceOf(choice: PackChoice): ChoiceSource {
  if (choice.feats !== undefined) {
    return { kind: 'feats', category: choice.feats };
  }
  if (choice.expertise === true) {
    return { kind: 'expertise' };
  }
  return { kind: 'options', origin: choice.from ?? '', names: choice.names ?? null };
}

function countOf(count: PackChoice['count']): ChoiceCount {
  if (typeof count === 'number') {
    return { kind: 'fixed', count };
  }
  if ('column' in count) {
    return { kind: 'column', column: count.column };
  }
  const steps = Object.entries(count.steps)
    .map(([level, amount]) => [Number(level), amount] as const)
    .sort(([a], [b]) => a - b);
  return { kind: 'steps', steps };
}

function usesCountOf(count: PackUses['count']): FeatureUsesCount {
  if (count === 'proficiencyBonus') {
    return { kind: 'proficiencyBonus' };
  }
  return typeof count === 'number' ? { kind: 'fixed', count } : { kind: 'abilityModifier', ...count };
}

function effectOf(effect: PackEffect, name: string): FeatureEffect {
  if (effect.wildShape !== undefined) {
    return { target: 'wildShape', effect: wildShapeEffectOf(effect.wildShape) };
  }
  if (effect.companion !== undefined) {
    return { target: 'companion', effect: effect.companion };
  }
  const weapon = WEAPON_CONDITIONS.find((condition): condition is WeaponCondition => condition === effect.when);
  if (weapon !== undefined) {
    return { target: 'weapon', attack: effect.weaponAttack ?? 0, damage: effect.weaponDamage ?? 0, when: weapon };
  }
  const armor = ARMOR_CONDITIONS.find((condition): condition is ArmorCondition => condition === effect.when);
  return { target: 'sheet', change: changeOf(effect, name), when: armor ?? null, per: effect.per ?? null };
}

function changeOf(effect: PackEffect, name: string): EffectChange {
  if (effect.armorClassFormula !== undefined) {
    return { kind: 'armorClassFormula', formula: { name, ...effect.armorClassFormula } };
  }
  if (effect.resistance !== undefined) {
    return { kind: 'damageDefense', defense: 'resistance', damageType: effect.resistance };
  }
  return d20ChangeOf(effect) ?? statChangeOf(effect);
}

function d20ChangeOf(effect: PackEffect): EffectChange | null {
  const tests = [
    ['initiative', effect.initiative],
    ['savingThrow', effect.savingThrows],
    ['attackRoll', effect.attackRolls],
  ] as const;
  const [test, amount] = tests.find(([, value]) => value !== undefined) ?? [];
  return test === undefined || amount === undefined ? null : { kind: 'd20Bonus', scope: { test }, amount };
}

function statChangeOf(effect: PackEffect): EffectChange {
  const stats = [
    ['armorClass', effect.armorClass],
    ['speed', effect.speed],
    ['hitPointMaximum', effect.hitPointMaximum],
  ] as const;
  const [stat, value] = stats.find(([, amount]) => amount !== undefined) ?? ['armorClass', 0];
  return { kind: 'stat', stat, operation: 'add', value: value ?? 0 };
}

/** Das Schema lässt genau einen Wert zu; die Reihenfolge hier ist darum gleichgültig. */
function wildShapeEffectOf(effect: PackWildShape): WildShapeEffect {
  if (effect.maxChallenge !== undefined) {
    return { kind: 'maxChallenge', ...effect.maxChallenge };
  }
  if (effect.armorClass !== undefined) {
    return { kind: 'armorClass', ...effect.armorClass };
  }
  if (effect.temporaryHitPoints !== undefined) {
    return { kind: 'temporaryHitPoints', perLevel: effect.temporaryHitPoints };
  }
  if (effect.forms !== undefined) {
    return { kind: 'extraForms', names: effect.forms, cost: effect.cost ?? 1 };
  }
  if (effect.slotHealing !== undefined) {
    return { kind: 'slotHealing', die: effect.slotHealing };
  }
  return {
    kind: 'savingThrowBonus',
    ability: effect.savingThrow ?? 'constitution',
    bonusFrom: effect.bonus ?? 'wisdom',
  };
}
