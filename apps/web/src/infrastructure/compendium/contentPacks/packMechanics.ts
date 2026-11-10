import {
  type ActionDuration,
  type ActionTargets,
  ANY_NUMBER_OF_ALLIES,
  ARMOR_CONDITIONS,
  type ArmorCondition,
  type ChoiceCount,
  type ChoiceSource,
  type EffectAction,
  type EffectChange,
  type EntryAction,
  type EntryMechanics,
  type Feature,
  type FeatureEffect,
  type FeatureUsesCount,
  type TemporaryHitPointsAction,
  WEAPON_CONDITIONS,
  type WeaponCondition,
  type WildShapeEffect,
} from '@dnd/domain';
import type { z } from 'zod';
import type {
  actionSchema,
  choiceSchema,
  grantsSchema,
  PackEffect,
  toggleSchema,
  usesSchema,
  wildShapeSchema,
} from './mechanicsSchema';

type PackChoice = z.infer<typeof choiceSchema>;
type PackUses = z.infer<typeof usesSchema>;
type PackWildShape = z.infer<typeof wildShapeSchema>;
type PackAction = z.infer<typeof actionSchema>;
type PackApply = NonNullable<PackAction['apply']>;
type PackTargets = NonNullable<PackAction['targets']>;
type PackToggle = z.infer<typeof toggleSchema>;
type PackGrants = z.infer<typeof grantsSchema>;

interface PackEntryMechanics {
  readonly actions?: readonly PackAction[];
  readonly toggles?: readonly PackToggle[];
  readonly grants?: PackGrants;
}

interface PackMechanics extends PackEntryMechanics {
  readonly name: string;
  readonly choice?: PackChoice;
  readonly effects?: readonly PackEffect[];
  readonly uses?: PackUses;
}

/** Übersetzt die Paketfelder `choice`, `effects` und `uses` in die Mechanik einer Fähigkeit. */
export function mechanicsOf(entry: PackMechanics): Pick<Feature, 'choice' | 'effects' | 'uses' | 'mechanics'> {
  return {
    mechanics: entryMechanicsOf(entry),
    choice:
      entry.choice === undefined
        ? null
        : { source: sourceOf(entry.choice), count: countOf(entry.choice.count), swappable: entry.choice.swappable },
    effects: (entry.effects ?? []).map((effect) => effectOf(effect, entry.name)),
    uses: entry.uses === undefined ? null : { count: usesCountOf(entry.uses.count), recharge: entry.uses.recharge },
  };
}

/** Ausgelöstes, Schalter und Gewährtes; Zauber haben nur `actions`. */
export function entryMechanicsOf(entry: PackEntryMechanics): EntryMechanics {
  return {
    actions: (entry.actions ?? []).map(actionOf),
    toggles: (entry.toggles ?? []).map((toggle) => ({
      changes: [
        {
          kind: 'weaponBonus',
          attack: toggle.weaponAttack ?? 0,
          damage: toggle.weaponDamage ?? 0,
          when: toggle.when,
        },
      ],
    })),
    grants: entry.grants ?? { spells: [], savingThrows: [] },
  };
}

/** Das Schema lässt genau eine Wirkungsart zu und verlangt `targets` für alle außer `summon`. */
function actionOf(action: PackAction): EntryAction {
  if (action.summon !== undefined) {
    return { kind: 'summon', ...action.summon };
  }
  const targets = targetsOf(action.targets ?? { allies: 1, perSlotAbove: 0 });
  if (action.heal !== undefined) {
    return typeof action.heal === 'object'
      ? { kind: 'heal', targets, ...action.heal }
      : { kind: 'heal', targets, amount: action.heal };
  }
  if (action.temporaryHitPoints !== undefined) {
    return { kind: 'temporaryHitPoints', targets, amount: temporaryHitPointsOf(action.temporaryHitPoints) };
  }
  if (action.cure !== undefined) {
    return { kind: 'removeConditions', targets, ...action.cure };
  }
  return effectActionOf(action, targets);
}

function targetsOf(targets: PackTargets): ActionTargets {
  const allies = targets.allies === 'any' ? ANY_NUMBER_OF_ALLIES : targets.allies;
  return { allies, perSlotAbove: targets.perSlotAbove, ...(targets.self === true ? { self: true } : {}) };
}

function temporaryHitPointsOf(
  amount: NonNullable<PackAction['temporaryHitPoints']>,
): TemporaryHitPointsAction['amount'] {
  if (amount === 'entered') {
    return 'entered';
  }
  const { ability, ...rest } = amount;
  return { ...rest, ability: ability ?? null };
}

function effectActionOf(action: PackAction, targets: ActionTargets): EntryAction {
  const { apply = {} } = action;
  return {
    kind: 'effect',
    targets,
    duration: durationOf(action.duration),
    ...(apply.condition === undefined ? {} : { condition: apply.condition }),
    changes: changesOf(apply),
    ...alternativesOf(action),
  };
}

/** Ohne Angabe gilt die Wirkung ohne Konzentration, bis jemand sie beendet. */
function durationOf(duration: PackAction['duration']): ActionDuration {
  return {
    concentration: duration?.concentration ?? false,
    rounds: duration?.rounds ?? null,
    ...(duration?.endsOnRest === undefined ? {} : { endsOnRest: duration.endsOnRest }),
    ...(duration?.whileTemporaryHitPoints === true ? { whileTemporaryHitPoints: true } : {}),
  };
}

/** Wahl beim Wirken und Werte für höhere Grade */
function alternativesOf(action: PackAction): Pick<EffectAction, 'variants' | 'higherSlots'> {
  const { variants, higherSlots } = action;
  return {
    ...(variants === undefined
      ? {}
      : { variants: variants.map((variant) => ({ name: variant.name, changes: changesOf(variant.apply) })) }),
    ...(higherSlots === undefined
      ? {}
      : { higherSlots: higherSlots.map((slot) => ({ minSlot: slot.minSlot, changes: changesOf(slot.apply) })) }),
  };
}

const MOVEMENT_KEYS = ['fly', 'climb', 'swim', 'burrow'] as const;

function changesOf(apply: Omit<PackApply, 'condition'>): EffectChange[] {
  const addTo = (stat: 'armorClass' | 'speed' | 'hitPointMaximum', value: number | undefined): EffectChange[] =>
    value === undefined ? [] : [{ kind: 'stat', stat, operation: 'add', value }];
  return [
    ...d20ChangesOf('attackRoll', apply.attackRolls),
    ...d20ChangesOf('savingThrow', apply.savingThrows),
    ...addTo('armorClass', apply.armorClass),
    ...addTo('speed', apply.speed),
    ...addTo('hitPointMaximum', apply.hitPointMaximum),
    ...(apply.resistance === undefined
      ? []
      : [{ kind: 'damageDefense', defense: 'resistance', damageType: apply.resistance } as const]),
    ...MOVEMENT_KEYS.flatMap((mode): EffectChange[] => {
      const value = apply[mode];
      return value === undefined ? [] : [{ kind: 'movement', mode, value }];
    }),
    ...(apply.weaponDice === undefined
      ? []
      : [
          { kind: 'weaponDamageDice', dice: apply.weaponDice.dice, damageType: apply.weaponDice.type ?? null } as const,
        ]),
  ];
}

function d20ChangesOf(test: 'attackRoll' | 'savingThrow', value: number | string | undefined): EffectChange[] {
  if (value === undefined) {
    return [];
  }
  return [
    typeof value === 'number'
      ? { kind: 'd20Bonus', scope: { test }, amount: value }
      : { kind: 'd20Dice', scope: { test }, dice: value },
  ];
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
