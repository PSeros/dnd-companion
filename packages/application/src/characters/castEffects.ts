import {
  assertCastTargets,
  type Character,
  deliverEffects,
  effectsOfEntry,
  effectTargetIds,
  findPool,
  InvalidCastTargetsError,
  maximumTargets,
  type Spell,
  targetsOf,
  updateEffectHolders,
  withoutConcentrationEffects,
} from '@dnd/domain';
import type { StateChange, StateChangeContext } from './stateChange';

type CastChange = Extract<StateChange, { readonly kind: 'castSpell' }>;

export interface PartyChange {
  readonly caster: Character;
  readonly concentrationBroken: boolean;
  readonly change: StateChange;
  readonly context: StateChangeContext;
  readonly now: Date;
}

/** Auch wer denselben Zauber neu wirkt, beginnt seine Konzentration von vorn. */
export function startsConcentration(change: StateChange, context: StateChangeContext): boolean {
  return change.kind === 'castSpell' && context.spellById(change.spellId)?.concentration === true;
}

export function castTargetIdsOf(change: StateChange): readonly string[] {
  return change.kind === 'castSpell' ? (change.targetIds ?? []) : [];
}

/**
 * Erst endet die alte Konzentration, dann kommt die neue Wirkung: sonst fiele sie dem Ende gleich mit zum Opfer. Beides
 * läuft auf denselben Objekten, damit jeder Bogen nur einmal gespeichert wird.
 */
export function partyAfterChange(party: readonly Character[], input: PartyChange): readonly Character[] {
  const { caster, now } = input;
  const cleared = input.concentrationBroken
    ? party.map((hero) => updateEffectHolders(hero, (holder) => withoutConcentrationEffects(holder, caster.id), now))
    : party;
  return withCastEffects(cleared, input);
}

/** Schreiben auf fremde Bögen gibt es nur hier: Ziele müssen zur Gruppe gehören, die der Wirkende mit ins Abenteuer bringt. */
function withCastEffects(party: readonly Character[], input: PartyChange): readonly Character[] {
  const { change, context, caster, now } = input;
  const targetIds = castTargetIdsOf(change);
  if (change.kind !== 'castSpell' || targetIds.length === 0) {
    return party;
  }
  const spell = context.spellById(change.spellId);
  if (spell === null) {
    throw new InvalidCastTargetsError();
  }
  assertCastTargets(targetIds, { maximum: maximumOf(spell, change, context), allowed: effectTargetIds(party) });
  const effects = effectsOfEntry(spell, { source: 'spell', caster });
  return party.map((hero) => deliverEffects(hero, { targetIds, effects, nextId: () => context.ids.next() }, now));
}

function maximumOf(spell: Spell, change: CastChange, context: StateChangeContext): number {
  const targets = targetsOf(spell.mechanics);
  if (targets === null) {
    return 0;
  }
  const slot = change.poolId === null ? null : findPool(context.pools, change.poolId);
  return maximumTargets(targets, {
    spellLevel: spell.level,
    slotLevel: slot === null || slot.kind === 'feature' ? null : slot.slotLevel,
  });
}
