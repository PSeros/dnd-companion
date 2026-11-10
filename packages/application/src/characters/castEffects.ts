import {
  assertCastTargets,
  type CastLevel,
  type Character,
  conditionsToRemove,
  deliverEffects,
  effectOfAction,
  type EffectSource,
  effectTargetIds,
  endConcentrationOn,
  type EffectAction,
  type EntryAction,
  type EntryMechanics,
  findPool,
  grantTemporaryHitPointsTo,
  healTargets,
  InvalidCastTargetsError,
  maximumTargets,
  type RemoveConditionsAction,
  removeConditionsFrom,
  type SummonAction,
  summonActionOf,
  summonCandidates,
  summonCreature,
  summonMaximum,
  targetsOf,
  type TemporaryHitPointsAction,
  temporaryHitPointsAmount,
} from '@dnd/domain';
import type { StateChange, StateChangeContext } from './stateChange';

type CastChange = Extract<StateChange, { readonly kind: 'castSpell' | 'useFeature' }>;

/** Was gewirkt wird: Zauber und Merkmale tragen dieselbe Mechanik. */
interface CastEntry {
  readonly id: string;
  readonly name: string;
  readonly level: number;
  readonly concentration: boolean;
  readonly mechanics: EntryMechanics;
  readonly source: EffectSource;
}

export interface PartyChange {
  readonly caster: Character;
  readonly concentrationBroken: boolean;
  readonly change: StateChange;
  readonly context: StateChangeContext;
  readonly hitPointMaximumOf: (hero: Character) => number;
  readonly now: Date;
}

interface CastRun {
  readonly entry: CastEntry;
  readonly change: CastChange;
  readonly targetIds: readonly string[];
  readonly level: CastLevel;
  readonly party: PartyChange;
}

/** Auch wer denselben Zauber neu wirkt, beginnt seine Konzentration von vorn. */
export function startsConcentration(change: StateChange, context: StateChangeContext): boolean {
  return change.kind === 'castSpell' && context.spellById(change.spellId)?.concentration === true;
}

function isCast(change: StateChange): change is CastChange {
  return change.kind === 'castSpell' || change.kind === 'useFeature';
}

export function castTargetIdsOf(change: StateChange): readonly string[] {
  return isCast(change) ? (change.targetIds ?? []) : [];
}

export function castEntryNameOf(change: StateChange, context: StateChangeContext): string | null {
  return isCast(change) ? (castEntryOf(change, context)?.name ?? null) : null;
}

function castEntryOf(change: CastChange, context: StateChangeContext): CastEntry | null {
  if (change.kind === 'castSpell') {
    const spell = context.spellById(change.spellId);
    return spell === null ? null : { ...spell, source: 'spell' };
  }
  const feature = context.features.find(({ id }) => id === change.featureId);
  return feature === undefined
    ? null
    : {
        id: feature.id,
        name: feature.name,
        level: 0,
        concentration: false,
        mechanics: feature.mechanics,
        source: 'feature',
      };
}

/** Hat das Wirken jemanden erreicht oder gerufen? Dann gehört es in den Verlauf. */
export function castReachesAnyone(change: StateChange): boolean {
  return castTargetIdsOf(change).length > 0 || (isCast(change) && change.summon !== undefined);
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
  if (!isCast(change) || !castReachesAnyone(change)) {
    return party;
  }
  const entry = castEntryOf(change, context);
  if (entry === null || (change.summon !== undefined && summonActionOf(entry.mechanics) === null)) {
    throw new InvalidCastTargetsError();
  }
  const targetIds = castTargetIdsOf(change);
  const level = castLevelOf(entry, change, context);
  assertCastTargets(targetIds, { maximum: maximumOf(entry, level), allowed: allowedTargets(entry, party, input) });
  const run: CastRun = { entry, change, targetIds, level, party: input };
  return entry.mechanics.actions.reduce((current, action) => applyAction(current, action, run), party);
}

/** Reichweite „Selbst“ erlaubt nur den Wirkenden, sonst jeden aus der Gruppe samt Wesen. */
function allowedTargets(entry: CastEntry, party: readonly Character[], input: PartyChange): readonly string[] {
  return targetsOf(entry.mechanics)?.self === true ? [input.caster.id] : effectTargetIds(party);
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
      return applyTemporaryHitPoints(party, action, run);
    case 'removeConditions':
      return applyRemoveConditions(party, action, run);
  }
}

function applyEffect(party: readonly Character[], action: EffectAction, run: CastRun): readonly Character[] {
  if (run.targetIds.length === 0) {
    return party;
  }
  const { caster, context, now } = run.party;
  const { name, source } = run.entry;
  const variant = run.change.variant ?? null;
  const effects = [effectOfAction(action, { name, source, caster, level: run.level, variant })];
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

function applyTemporaryHitPoints(
  party: readonly Character[],
  action: TemporaryHitPointsAction,
  run: CastRun,
): readonly Character[] {
  const amount = temporaryHitPointsOf(action, run);
  return amount === 0
    ? party
    : party.map((hero) => grantTemporaryHitPointsTo(hero, { targetIds: run.targetIds, amount }, run.party.now));
}

/** Eingetippt kommt der Betrag aus dem Dialog, sonst rechnet ihn der Bogen des Wirkenden. */
function temporaryHitPointsOf(action: TemporaryHitPointsAction, run: CastRun): number {
  const { casterSheet } = run.party.context;
  if (run.targetIds.length === 0) {
    return 0;
  }
  if (action.amount === 'entered') {
    if (run.change.temporaryHitPoints === undefined) {
      throw new InvalidCastTargetsError();
    }
    return run.change.temporaryHitPoints;
  }
  return casterSheet === null ? 0 : temporaryHitPointsAmount(action.amount, { sheet: casterSheet, level: run.level });
}

function applyRemoveConditions(
  party: readonly Character[],
  action: RemoveConditionsAction,
  run: CastRun,
): readonly Character[] {
  if (run.targetIds.length === 0) {
    return party;
  }
  const conditions = conditionsToRemove(action, run.change.condition ?? null);
  const cure = { targetIds: run.targetIds, conditions };
  return party.map((hero) => removeConditionsFrom(hero, cure, run.party.now));
}

function applySummon(party: readonly Character[], action: SummonAction, run: CastRun): readonly Character[] {
  const { summon } = run.change;
  if (summon === undefined) {
    return party;
  }
  const { caster, context, now } = run.party;
  const candidates = summonCandidates(context.monsters, { names: action.creatures, edition: caster.edition });
  const creature = candidates.find(({ id }) => id === summon.creatureId);
  if (creature === undefined || summon.count < 1 || summon.count > summonMaximum(action, run.level)) {
    throw new InvalidCastTargetsError();
  }
  const ids = Array.from({ length: summon.count }, () => context.ids.next());
  const concentrationOf = run.entry.concentration ? caster.id : null;
  const summoning = { creature, ids, concentrationOf, summonedBy: run.entry.id, exclusive: action.exclusive };
  return party.map((hero) => (hero.id === caster.id ? summonCreature(hero, summoning, now) : hero));
}

function maximumOf(entry: CastEntry, level: CastLevel): number {
  const targets = targetsOf(entry.mechanics);
  return targets === null ? 0 : maximumTargets(targets, level);
}

/** Merkmale und Zauber ohne Platz bleiben auf ihrem Grad. */
function castLevelOf(entry: CastEntry, change: CastChange, context: StateChangeContext): CastLevel {
  const slot = change.kind === 'castSpell' && change.poolId !== null ? findPool(context.pools, change.poolId) : null;
  return {
    spellLevel: entry.level,
    slotLevel: slot === null || slot.kind === 'feature' ? null : slot.slotLevel,
  };
}
