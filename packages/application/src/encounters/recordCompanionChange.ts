import type { Character, Companion } from '@dnd/domain';
import type { CompanionChange } from '../characters/companionChange';
import type { Repositories } from '../ports/unitOfWork';
import type { EncounterLogEntry } from './encounterLog';
import { heroTopics } from './liveTopics';

interface CompanionTransition {
  readonly before: Character;
  readonly after: Character;
  readonly change: CompanionChange;
}

/** Läuft ein Kampf, sieht die Spielleitung gerufene Wesen und ihre TP sofort und im Verlauf. */
export async function recordCompanionChange(
  repositories: Pick<Repositories, 'encounters' | 'events'>,
  transition: CompanionTransition,
): Promise<void> {
  const { campaignId } = transition.before;
  if (campaignId === null || transition.before.companions === transition.after.companions) {
    return;
  }
  const encounter = await repositories.encounters.findLive(campaignId);
  if (encounter === null) {
    return;
  }
  await repositories.events.record(campaignId, {
    topics: heroTopics([transition]),
    entries: entriesOf(transition, encounter.round),
  });
}

function entriesOf(transition: CompanionTransition, round: number): readonly EncounterLogEntry[] {
  const before = transition.before.companions;
  const after = transition.after.companions;
  return [...rosterEntries({ before, after, round }), ...amountEntries(transition, round)];
}

/** Wer neu dazukam oder gegangen ist */
export function rosterEntries(input: {
  readonly before: readonly Companion[];
  readonly after: readonly Companion[];
  readonly round: number;
}): readonly EncounterLogEntry[] {
  const { before, after, round } = input;
  return [
    ...missingFrom(before, after).map(({ name }) => ({ kind: 'joined' as const, round, name })),
    ...missingFrom(after, before).map(({ name }) => ({ kind: 'left' as const, round, name })),
  ];
}

function missingFrom(known: readonly Companion[], others: readonly Companion[]): readonly Companion[] {
  return others.filter(({ id }) => !known.some((companion) => companion.id === id));
}

function amountEntries(transition: CompanionTransition, round: number): readonly EncounterLogEntry[] {
  const { change, before, after } = transition;
  if (change.kind !== 'damage' && change.kind !== 'heal' && change.kind !== 'temporaryHitPoints') {
    return [];
  }
  const previous = before.companions.find(({ id }) => id === change.companionId);
  const current = after.companions.find(({ id }) => id === change.companionId);
  if (previous === undefined || current === undefined) {
    return [];
  }
  const { name } = current;
  const dropped = previous.hitPoints.current > 0 && current.hitPoints.current === 0;
  return [
    { kind: change.kind, round, name, amount: change.amount },
    ...(dropped ? [{ kind: 'dropped' as const, round, name }] : []),
  ];
}
