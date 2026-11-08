import type { ActionDuration, ActionTargets, EntryAction, EntryMechanics } from '../compendium/entryMechanics';
import type { EffectDuration, EffectSource, NewEffect } from '../effects/effect';

/** Wer wirkt: Die Runden zählen an seinem Zug, seine Konzentration hält die Wirkung. */
export interface EffectCaster {
  readonly id: string;
  readonly name: string;
}

export class InvalidCastTargetsError extends Error {
  constructor() {
    super('Diese Ziele passen nicht zum Zauber.');
    this.name = 'InvalidCastTargetsError';
  }
}

type EffectAction = Extract<EntryAction, { readonly kind: 'effect' }>;

/** Die Ziele der ersten Wirkung, die Ziele hat; null, wenn der Eintrag niemanden anvisiert */
export function targetsOf(mechanics: EntryMechanics): ActionTargets | null {
  for (const action of mechanics.actions) {
    if (action.kind !== 'summon') {
      return action.targets;
    }
  }
  return null;
}

/** Ohne Platz (Ritual, Zaubertrick) bleibt es bei der Grundzahl. */
export function maximumTargets(
  targets: ActionTargets,
  cast: { readonly spellLevel: number; readonly slotLevel: number | null },
): number {
  return targets.allies + targets.perSlotAbove * Math.max(0, (cast.slotLevel ?? cast.spellLevel) - cast.spellLevel);
}

/** Jedes Ziel bekommt eine eigene Kopie, so kann es seine Wirkung allein beenden. */
export function effectsOfEntry(
  entry: { readonly name: string; readonly mechanics: EntryMechanics },
  context: { readonly source: EffectSource; readonly caster: EffectCaster },
): readonly NewEffect[] {
  return entry.mechanics.actions.flatMap((action) =>
    action.kind === 'effect' ? [effectOf(action, { ...context, name: entry.name })] : [],
  );
}

function effectOf(
  action: EffectAction,
  context: { readonly name: string; readonly source: EffectSource; readonly caster: EffectCaster },
): NewEffect {
  const { name, source, caster } = context;
  return {
    name,
    source,
    changes: action.changes,
    duration: durationOf(action.duration, caster.id),
    ...(action.duration.concentration ? { concentrationOf: caster.id } : {}),
    casterName: caster.name,
  };
}

/** Der Zug des Wirkenden taktet die Runden: Gewirkt in seinem Zug, endet die Wirkung genau n Züge später. */
function durationOf(duration: ActionDuration, casterId: string): EffectDuration {
  return duration.rounds === null
    ? { kind: 'untilRemoved' }
    : {
        kind: 'rounds',
        remaining: duration.rounds,
        total: duration.rounds,
        tickOn: 'startOfTurn',
        anchorId: casterId,
      };
}

export function assertCastTargets(
  targetIds: readonly string[],
  limits: { readonly maximum: number; readonly allowed: readonly string[] },
): void {
  const unique = new Set(targetIds);
  const valid =
    unique.size === targetIds.length &&
    targetIds.length <= limits.maximum &&
    targetIds.every((id) => limits.allowed.includes(id));
  if (!valid) {
    throw new InvalidCastTargetsError();
  }
}
