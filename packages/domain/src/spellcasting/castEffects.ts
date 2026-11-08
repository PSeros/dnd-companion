import type { Edition } from '../campaign/edition';
import type { ActionDuration, ActionTargets, EntryAction, EntryMechanics } from '../compendium/entryMechanics';
import type { Monster } from '../compendium/monster';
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
type SummonAction = Extract<EntryAction, { readonly kind: 'summon' }>;

/** Die Ziele der ersten Wirkung, die Ziele hat; null, wenn der Eintrag niemanden anvisiert */
export function targetsOf(mechanics: EntryMechanics): ActionTargets | null {
  for (const action of mechanics.actions) {
    if (action.kind !== 'summon') {
      return action.targets;
    }
  }
  return null;
}

export function summonActionOf(mechanics: EntryMechanics): SummonAction | null {
  return mechanics.actions.find((action): action is SummonAction => action.kind === 'summon') ?? null;
}

/** Zauber nennen Kreaturen beim Namen; welche Werte dazu gehören, hängt von der Regelversion ab. */
export function summonCandidates(
  monsters: readonly Monster[],
  input: { readonly names: readonly string[]; readonly edition: Edition },
): readonly Monster[] {
  return input.names.flatMap(
    (name) => monsters.find((monster) => monster.name === name && monster.edition === input.edition) ?? [],
  );
}

/** Ohne Platz (Ritual, Zaubertrick) bleibt es bei der Grundzahl. */
export function maximumTargets(
  targets: ActionTargets,
  cast: { readonly spellLevel: number; readonly slotLevel: number | null },
): number {
  return targets.allies + targets.perSlotAbove * Math.max(0, (cast.slotLevel ?? cast.spellLevel) - cast.spellLevel);
}

/** Die Wirkung, wie sie auf jedem Ziel liegt; jedes bekommt eine eigene Kopie und kann sie allein beenden. */
export function effectOfAction(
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
