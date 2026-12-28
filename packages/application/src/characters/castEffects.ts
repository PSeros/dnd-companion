import {
  assertCastTargets,
  assertHealingShares,
  type CastLevel,
  type Character,
  conditionsToRemove,
  creatureForSummoner,
  deliverEffects,
  effectOfAction,
  type EffectSource,
  effectTargetIds,
  endConcentrationOn,
  type EffectAction,
  type EntryAction,
  type EntryMechanics,
  baseLevelOf,
  findPool,
  fixedHealing,
  healingBonusOf,
  grantTemporaryHitPointsTo,
  type HealAction,
  type HealingShare,
  healTargets,
  InvalidCastTargetsError,
  maximumTargets,
  NO_ENTRY_MECHANICS,
  type PowerUsage,
  type RemoveConditionsAction,
  removeConditionsFrom,
  type SummonAction,
  summonActionOf,
  summonCandidatesFor,
  summonCreature,
  summonMaximum,
  targetsOf,
  type TemporaryHitPointsAction,
  temporaryHitPointsAmount,
  withSpentCharges,
} from '@dnd/domain';
import { type ItemContext, powerSpellOf, powerUsageOf } from './itemUse';
import type { StateChange, StateChangeContext } from './stateChange';

type CastChange = Extract<StateChange, { readonly kind: 'castSpell' | 'useFeature' | 'useItem' }>;
type ItemUse = Extract<StateChange, { readonly kind: 'useItem' }>;

/** Was gewirkt wird: Zauber, Merkmale und Gegenstände tragen dieselbe Mechanik. */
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
  if (change.kind === 'useItem') {
    return castEntryOf(change, context)?.concentration === true;
  }
  return change.kind === 'castSpell' && context.spellById(change.spellId)?.concentration === true;
}

export function isCast(change: StateChange): change is CastChange {
  return change.kind === 'castSpell' || change.kind === 'useFeature' || change.kind === 'useItem';
}

/** Heilt das Wirken jemanden? Dann braucht es die Höchstwerte der Ziele samt Ausrüstung. */
export function castHeals(change: StateChange, context: StateChangeContext): boolean {
  return (
    isCast(change) &&
    castTargetIdsOf(change).length > 0 &&
    (castEntryOf(change, context)?.mechanics.actions.some(({ kind }) => kind === 'heal') ?? false)
  );
}

export function castTargetIdsOf(change: StateChange): readonly string[] {
  return isCast(change) ? (change.targetIds ?? []) : [];
}

export function castEntryNameOf(change: StateChange, context: StateChangeContext): string | null {
  return isCast(change) ? (castEntryOf(change, context)?.name ?? null) : null;
}

function castEntryOf(change: CastChange, context: StateChangeContext): CastEntry | null {
  if (change.kind === 'useItem') {
    return itemCastEntryOf(change, context);
  }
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

/**
 * Ein Zauber aus dem Gegenstand wirkt wie gewirkt; sonst wirken die Aktionen der Eigenschaft unter dem Namen des
 * Gegenstands, mit den eben verbrauchten Ladungen als Betrag. Fehlt der Zauber, zählen nur die Kosten.
 */
function itemCastEntryOf(change: ItemUse, context: ItemContext): CastEntry | null {
  const usage = powerUsageOf(change, context);
  const { effect } = usage.power;
  if (effect.kind === 'spell') {
    const spell = powerSpellOf(usage, context);
    return spell === null ? null : { ...spell, source: 'spell' };
  }
  return effect.kind === 'actions' ? itemActionsEntry(usage, withSpentCharges(effect.actions, usage.charges)) : null;
}

function itemActionsEntry(usage: PowerUsage, actions: readonly EntryAction[]): CastEntry {
  return {
    id: `item:${usage.entry.id}`,
    name: usage.item.name,
    level: 0,
    concentration: false,
    mechanics: { ...NO_ENTRY_MECHANICS, actions },
    source: 'item',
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
      return applyHealing(party, action, run);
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

function applyHealing(party: readonly Character[], action: HealAction, run: CastRun): readonly Character[] {
  const { hitPointMaximumOf, now } = run.party;
  const limit = action.upToHalf === undefined ? {} : { upToHalf: action.upToHalf };
  return healingSharesOf(action, run).reduce(
    (current, { targetId, amount }) =>
      current.map((hero) =>
        healTargets(hero, { targetIds: [targetId], amount, maximum: hitPointMaximumOf(hero), ...limit }, now),
      ),
    party,
  );
}

/** Aus einem Vorrat bekommt jedes Ziel seinen Anteil, sonst alle denselben Betrag. */
function healingSharesOf(action: HealAction, run: CastRun): readonly HealingShare[] {
  const { targetIds, change } = run;
  if (targetIds.length === 0) {
    return [];
  }
  if (action.shared !== undefined) {
    const shares = change.healingShares ?? [];
    assertHealingShares(shares, { targetIds, total: action.shared.total });
    const bonus = sharedBonusOf(run);
    return shares.map(({ targetId, amount }) => ({ targetId, amount: amount + bonus }));
  }
  const amount = healingAmountOf(action, run);
  return targetIds.map((targetId) => ({ targetId, amount }));
}

/**
 * Heilboni kommen je Ziel zum Anteil dazu, ohne den Vorrat zu belasten. Bei einem Betrag für alle stecken sie schon im
 * eingetippten Wert.
 */
function sharedBonusOf({ entry, change, level, party }: CastRun): number {
  const { casterSheet } = party.context;
  if (entry.source !== 'spell' || casterSheet === null) {
    return 0;
  }
  const withSlot = change.kind === 'castSpell' && level.slotLevel !== null;
  return healingBonusOf(casterSheet.spellHealing, { cast: level, withSlot });
}

/** Eingetippt kommt der Betrag aus dem Dialog, sonst gilt der feste Betrag des Eintrags. */
function healingAmountOf(action: HealAction, run: CastRun): number {
  const amount = run.change.healing ?? fixedHealing(action, run.level);
  if (amount === null) {
    throw new InvalidCastTargetsError();
  }
  return amount;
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
  const candidates = summonCandidatesFor(context.monsters, { action, edition: caster.edition });
  const block = candidates.find(({ id }) => id === summon.creatureId);
  const maximum = summonMaximum(action, { cast: run.level, creature: block ?? null });
  if (block === undefined || summon.count < 1 || summon.count > maximum) {
    throw new InvalidCastTargetsError();
  }
  const creature = context.summoner === null ? block : creatureForSummoner(block, context.summoner);
  const ids = Array.from({ length: summon.count }, () => context.ids.next());
  const concentrationOf = run.entry.concentration ? caster.id : null;
  const summoning = { creature, ids, concentrationOf, summonedBy: run.entry.id, exclusive: action.exclusive };
  return party.map((hero) => (hero.id === caster.id ? summonCreature(hero, summoning, now) : hero));
}

function maximumOf(entry: CastEntry, level: CastLevel): number {
  const targets = targetsOf(entry.mechanics);
  return targets === null ? 0 : maximumTargets(targets, level);
}

/** Merkmale und Zauber ohne Platz bleiben auf ihrem Grad; ein Gegenstand wirkt auf dem gewählten oder seinem Grad. */
function castLevelOf(entry: CastEntry, change: CastChange, context: StateChangeContext): CastLevel {
  if (change.kind === 'useItem') {
    return { spellLevel: entry.level, slotLevel: itemCastLevelOf(change, context) };
  }
  const slot = change.kind === 'castSpell' && change.poolId !== null ? findPool(context.pools, change.poolId) : null;
  return {
    spellLevel: entry.level,
    slotLevel: slot === null || slot.kind === 'feature' ? null : slot.slotLevel,
  };
}

function itemCastLevelOf(change: ItemUse, context: ItemContext): number | null {
  const { power } = powerUsageOf(change, context);
  if (power.effect.kind !== 'spell') {
    return null;
  }
  return change.level ?? baseLevelOf(power, (name) => context.spellNamed(name)?.level ?? null);
}
