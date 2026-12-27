import {
  type ActionDuration,
  type ActionTargets,
  type AmountRoll,
  ANY_NUMBER_OF_ALLIES,
  ARMOR_CONDITIONS,
  type ArmorCondition,
  type ChoiceCount,
  type ChoiceSource,
  type EffectAction,
  type EffectChange,
  type EntryAction,
  type EntryGrants,
  type EntryMechanics,
  type Feature,
  type FeatureEffect,
  type FeatureUsesCount,
  type ResourceCost,
  type TemporaryHitPointsAction,
  type WildShapeEffect,
} from '@dnd/domain';
import type { z } from 'zod';
import { changesOf, sheetChangeOf, weaponConditionOf } from './packChanges';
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
type PackTargets = NonNullable<PackAction['targets']>;
type PackToggle = z.infer<typeof toggleSchema>;
type PackGrants = z.infer<typeof grantsSchema>;

interface PackEntryMechanics {
  readonly actions?: readonly PackAction[];
  readonly toggles?: readonly PackToggle[];
  readonly grants?: PackGrants;
  readonly cost?: ResourceCost;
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
        : {
            source: sourceOf(entry.choice),
            count: countOf(entry.choice.count ?? 1),
            swappable: entry.choice.swappable,
          },
    effects: (entry.effects ?? []).map((effect) => effectOf(effect, entry.name)),
    uses: entry.uses === undefined ? null : { count: usesCountOf(entry.uses.count), recharge: entry.uses.recharge },
  };
}

/** Ausgelöstes, Schalter, Gewährtes und Kosten; Zauber haben nur `actions`. */
export function entryMechanicsOf(entry: PackEntryMechanics): EntryMechanics {
  return {
    actions: (entry.actions ?? []).map(actionOf),
    toggles: (entry.toggles ?? []).map((toggle) => ({ changes: toggleChangesOf(toggle) })),
    grants: grantsOf(entry.grants),
    ...(entry.cost === undefined ? {} : { cost: entry.cost }),
  };
}

function toggleChangesOf(toggle: PackToggle): readonly EffectChange[] {
  if ('apply' in toggle) {
    return changesOf(toggle.apply).changes;
  }
  return [
    { kind: 'weaponBonus', attack: toggle.weaponAttack ?? 0, damage: toggle.weaponDamage ?? 0, when: toggle.when },
  ];
}

/** Immer vorbereitete Zauber stehen im Paket als `{ ab Stufe: [Namen] }`. */
function grantsOf(grants: PackGrants | undefined): EntryGrants {
  if (grants === undefined) {
    return { spells: [], savingThrows: [] };
  }
  const { preparedSpells, skills, spells, savingThrows } = grants;
  return {
    spells: spells.map(({ minLevel, ...spell }) => ({ ...spell, ...(minLevel === undefined ? {} : { minLevel }) })),
    savingThrows,
    ...(preparedSpells === undefined
      ? {}
      : {
          preparedSpells: Object.entries(preparedSpells)
            .map(([level, names]) => ({ minLevel: Number(level), names }))
            .sort((a, b) => a.minLevel - b.minLevel),
        }),
    ...(skills === undefined ? {} : { skills }),
  };
}

/** Das Schema lässt genau eine Wirkungsart zu und verlangt `targets` für alle außer `summon`. */
export function actionOf(action: PackAction): EntryAction {
  if (action.summon !== undefined) {
    return { kind: 'summon', ...action.summon };
  }
  const targets = targetsOf(action.targets ?? { allies: 1, perSlotAbove: 0 });
  if (action.heal !== undefined) {
    return typeof action.heal === 'object'
      ? { kind: 'heal', targets, ...action.heal }
      : { kind: 'heal', targets, amount: action.heal, ...rollOf(action) };
  }
  if (action.temporaryHitPoints !== undefined) {
    return {
      kind: 'temporaryHitPoints',
      targets,
      amount: temporaryHitPointsOf(action.temporaryHitPoints),
      ...rollOf(action),
    };
  }
  if (action.cure !== undefined) {
    return { kind: 'removeConditions', targets, ...action.cure };
  }
  return effectActionOf(action, targets);
}

function rollOf({ roll }: PackAction): { readonly roll?: AmountRoll } {
  if (roll === undefined) {
    return {};
  }
  const { diceByLevel, ...rest } = roll;
  return {
    roll: {
      ...rest,
      ...(diceByLevel === undefined
        ? {}
        : {
            diceByLevel: Object.entries(diceByLevel)
              .map(([level, dice]) => [Number(level), dice] as const)
              .toSorted(([a], [b]) => a - b),
          }),
    },
  };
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
  const { changes, scaled } = changesOf(apply);
  return {
    kind: 'effect',
    targets,
    duration: durationOf(action.duration),
    ...(apply.condition === undefined ? {} : { condition: apply.condition }),
    changes,
    ...(scaled.length === 0 ? {} : { scaled }),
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
      : { variants: variants.map((variant) => ({ name: variant.name, changes: changesOf(variant.apply).changes })) }),
    ...(higherSlots === undefined
      ? {}
      : {
          higherSlots: higherSlots.map((slot) => ({ minSlot: slot.minSlot, changes: changesOf(slot.apply).changes })),
        }),
  };
}

function sourceOf(choice: PackChoice): ChoiceSource {
  if (choice.feats !== undefined) {
    return { kind: 'feats', category: choice.feats };
  }
  if (choice.expertise === true) {
    return { kind: 'expertise' };
  }
  return trainingSourceOf(choice) ?? { kind: 'options', origin: choice.from ?? '', names: choice.names ?? null };
}

/** Übung in Fertigkeiten oder Rettungswürfen, oder Zauber aus einer Liste; null bei anderen Wahlen */
function trainingSourceOf(choice: PackChoice): ChoiceSource | null {
  if (choice.skills !== undefined) {
    return { kind: 'skills', from: choice.skills === 'any' ? null : choice.skills };
  }
  if (choice.savingThrows !== undefined) {
    return { kind: 'savingThrows', from: choice.savingThrows === 'any' ? null : choice.savingThrows };
  }
  if (choice.spells !== undefined) {
    const { lists, abilities, cantrips, spells, level } = choice.spells;
    return { kind: 'spells', lists, abilities: abilities ?? null, cantrips, spells, spellLevel: level };
  }
  return null;
}

function countOf(count: NonNullable<PackChoice['count']>): ChoiceCount {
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
  const special = specialEffectOf(effect);
  if (special !== null) {
    return special;
  }
  const armor = ARMOR_CONDITIONS.find((condition): condition is ArmorCondition => condition === effect.when);
  const { change, value } = sheetChangeOf(effect, name);
  return {
    target: 'sheet',
    change,
    when: armor ?? null,
    per: effect.per ?? null,
    ...(value === null ? {} : { scale: value }),
  };
}

/** Tiergestalt, Tiergefährte und Waffenbonus; null für alles, was am Bogen rechnet */
function specialEffectOf(effect: PackEffect): FeatureEffect | null {
  if (effect.wildShape !== undefined) {
    return { target: 'wildShape', effect: wildShapeEffectOf(effect.wildShape) };
  }
  if (effect.companion !== undefined) {
    return { target: 'companion', effect: effect.companion };
  }
  const weapon = weaponConditionOf(effect.when);
  return weapon !== undefined && (effect.weaponAttack !== undefined || effect.weaponDamage !== undefined)
    ? { target: 'weapon', attack: effect.weaponAttack ?? 0, damage: effect.weaponDamage ?? 0, when: weapon }
    : null;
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
