import {
  addEffect,
  assertCastTargets,
  type Character,
  type CharacterState,
  effectsOfEntry,
  findPool,
  InvalidCastTargetsError,
  maximumTargets,
  type Spell,
  targetsOf,
} from '@dnd/domain';
import type { StateChange, StateChangeContext } from './stateChange';

type CastChange = Extract<StateChange, { readonly kind: 'castSpell' }>;

/** Auch wer denselben Zauber neu wirkt, beginnt seine Konzentration von vorn. */
export function startsConcentration(change: StateChange, context: StateChangeContext): boolean {
  return change.kind === 'castSpell' && context.spellById(change.spellId)?.concentration === true;
}

/** Legt die Wirkung des Zaubers auf die gewählten Ziele; vorerst kann das nur der Wirkende selbst sein. */
export function withCastEffects(
  state: CharacterState,
  change: StateChange,
  input: { readonly caster: Character; readonly context: StateChangeContext },
): CharacterState {
  if (change.kind !== 'castSpell' || (change.targetIds ?? []).length === 0) {
    return state;
  }
  const { caster, context } = input;
  const spell = context.spellById(change.spellId);
  if (spell === null) {
    throw new InvalidCastTargetsError();
  }
  assertCastTargets(change.targetIds ?? [], { maximum: maximumOf(spell, change, context), allowed: [caster.id] });
  return effectsOfEntry(spell, { source: 'spell', caster }).reduce(
    (current, effect) => addEffect(current, { ...effect, id: context.ids.next() }),
    state,
  );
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
