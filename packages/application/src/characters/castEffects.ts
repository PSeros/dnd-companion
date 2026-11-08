import {
  assertCastTargets,
  type Character,
  deliverEffects,
  effectOfAction,
  effectTargetIds,
  endConcentrationOn,
  type EntryAction,
  findPool,
  healTargets,
  InvalidCastTargetsError,
  maximumTargets,
  type Spell,
  summonActionOf,
  summonCandidates,
  summonCreature,
  targetsOf,
} from '@dnd/domain';
import type { StateChange, StateChangeContext } from './stateChange';

type CastChange = Extract<StateChange, { readonly kind: 'castSpell' }>;

export interface PartyChange {
  readonly caster: Character;
  readonly concentrationBroken: boolean;
  readonly change: StateChange;
  readonly context: StateChangeContext;
  readonly hitPointMaximumOf: (hero: Character) => number;
  readonly now: Date;
}

interface CastRun {
  readonly spell: Spell;
  readonly change: CastChange;
  readonly targetIds: readonly string[];
  readonly party: PartyChange;
}

/** Auch wer denselben Zauber neu wirkt, beginnt seine Konzentration von vorn. */
export function startsConcentration(change: StateChange, context: StateChangeContext): boolean {
  return change.kind === 'castSpell' && context.spellById(change.spellId)?.concentration === true;
}

export function castTargetIdsOf(change: StateChange): readonly string[] {
  return change.kind === 'castSpell' ? (change.targetIds ?? []) : [];
}

/** Hat das Wirken jemanden erreicht oder gerufen? Dann gehört es in den Verlauf. */
export function castReachesAnyone(change: StateChange): boolean {
  return castTargetIdsOf(change).length > 0 || (change.kind === 'castSpell' && change.summon !== undefined);
}

/**
 * Erst endet die alte Konzentration, dann kommt die neue Wirkung: sonst fiele sie dem Ende gleich mit zum Opfer. Beides
 * läuft auf denselben Objekten, damit jeder Bogen nur einmal gespeichert wird.
 */
export function partyAfterChange(party: readonly Character[], input: PartyChange): readonly Character[] {
  const { caster, now } = input;
  const cleared = input.concentrationBroken ? party.map((hero) => endConcentrationOn(hero, caster.id, now)) : party;
  return withCastActions(cleared, input);
}

/** Schreiben auf fremde Bögen gibt es nur hier: Ziele müssen zur Gruppe gehören, die mit dem Wirkenden im Abenteuer ist. */
function withCastActions(party: readonly Character[], input: PartyChange): readonly Character[] {
  const { change, context } = input;
  if (change.kind !== 'castSpell' || !castReachesAnyone(change)) {
    return party;
  }
  const spell = context.spellById(change.spellId);
  if (spell === null || (change.summon !== undefined && summonActionOf(spell.mechanics) === null)) {
    throw new InvalidCastTargetsError();
  }
  const targetIds = castTargetIdsOf(change);
  assertCastTargets(targetIds, { maximum: maximumOf(spell, change, context), allowed: effectTargetIds(party) });
  const run: CastRun = { spell, change, targetIds, party: input };
  return spell.mechanics.actions.reduce((current, action) => applyAction(current, action, run), party);
}

function applyAction(party: readonly Character[], action: EntryAction, run: CastRun): readonly Character[] {
  switch (action.kind) {
    case 'effect':
      return applyEffect(party, action, run);
    case 'heal':
      return applyHealing(party, run);
    case 'summon':
      return applySummon(party, action, run);
    case 'temporaryHitPoints':
      return party;
  }
}

function applyEffect(
  party: readonly Character[],
  action: Extract<EntryAction, { readonly kind: 'effect' }>,
  run: CastRun,
): readonly Character[] {
  const { caster, context, now } = run.party;
  const effects = [effectOfAction(action, { name: run.spell.name, source: 'spell', caster })];
  return party.map((hero) =>
    deliverEffects(hero, { targetIds: run.targetIds, effects, nextId: () => context.ids.next() }, now),
  );
}

function applyHealing(party: readonly Character[], run: CastRun): readonly Character[] {
  const { targetIds, change } = run;
  if (targetIds.length === 0) {
    return party;
  }
  if (change.healing === undefined) {
    throw new InvalidCastTargetsError();
  }
  const { healing: amount } = change;
  const { hitPointMaximumOf, now } = run.party;
  return party.map((hero) => healTargets(hero, { targetIds, amount, maximum: hitPointMaximumOf(hero) }, now));
}

function applySummon(
  party: readonly Character[],
  action: Extract<EntryAction, { readonly kind: 'summon' }>,
  run: CastRun,
): readonly Character[] {
  const { summon } = run.change;
  if (summon === undefined) {
    return party;
  }
  const { caster, context, now } = run.party;
  const candidates = summonCandidates(context.monsters, { names: action.creatures, edition: caster.edition });
  const creature = candidates.find(({ id }) => id === summon.creatureId);
  if (creature === undefined || summon.count < 1 || summon.count > action.count) {
    throw new InvalidCastTargetsError();
  }
  const ids = Array.from({ length: summon.count }, () => context.ids.next());
  const concentrationOf = run.spell.concentration ? caster.id : null;
  return party.map((hero) =>
    hero.id === caster.id ? summonCreature(hero, { creature, ids, concentrationOf }, now) : hero,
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
