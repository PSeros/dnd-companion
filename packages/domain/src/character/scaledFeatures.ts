import type { EntryAction, EntryGrants, HealAction } from '../compendium/entryMechanics';
import type { Feature, FeatureEffect } from '../compendium/feature';
import { resolveScaledChange, type ScaleContext } from '../effects/scaledChange';
import { rollAtLevel } from '../spellcasting/amountRoll';

/**
 * Setzt Werte, die mit Stufe oder Attribut wachsen, für einen Charakter ein: Danach tragen Wirkungen und Auslöser nur
 * noch feste Zahlen. Was die Stufe noch nicht erreicht (auch gewährte Zauber), fällt weg.
 */
export function scaledFeature(feature: Feature, context: ScaleContext): Feature {
  const { mechanics } = feature;
  return {
    ...feature,
    effects: feature.effects.flatMap((effect) => scaledEffect(effect, context)),
    mechanics: {
      ...mechanics,
      actions: mechanics.actions.map((action) => scaledAction(action, context)),
      grants: grantsAt(mechanics.grants, context.level),
    },
  };
}

function grantsAt(grants: EntryGrants, level: number): EntryGrants {
  const reached = ({ minLevel }: { readonly minLevel?: number }) => (minLevel ?? 0) <= level;
  return {
    ...grants,
    spells: grants.spells.filter(reached),
    ...(grants.preparedSpells === undefined ? {} : { preparedSpells: grants.preparedSpells.filter(reached) }),
  };
}

function scaledEffect(effect: FeatureEffect, context: ScaleContext): FeatureEffect[] {
  if (effect.target !== 'sheet' || effect.scale === undefined) {
    return [effect];
  }
  const { scale, ...rest } = effect;
  const change = resolveScaledChange({ change: effect.change, value: scale }, context);
  return change === null ? [] : [{ ...rest, change }];
}

function withSharedAtLevel(action: HealAction, level: number): HealAction {
  const { total = 0, perLevel = 0 } = action.shared ?? {};
  return { ...action, shared: { total: total + perLevel * level } };
}

function scaledAction(action: EntryAction, context: ScaleContext): EntryAction {
  if (action.kind === 'heal' && action.shared !== undefined) {
    return withSharedAtLevel(action, context.level);
  }
  if (action.kind === 'heal' || action.kind === 'temporaryHitPoints') {
    return action.roll === undefined ? action : { ...action, roll: rollAtLevel(action.roll, context.level) };
  }
  if (action.kind !== 'effect' || action.scaled === undefined) {
    return action;
  }
  const { scaled, ...rest } = action;
  return {
    ...rest,
    changes: [...action.changes, ...scaled.flatMap((entry) => resolveScaledChange(entry, context) ?? [])],
  };
}
