import type { Character } from '@dnd/domain';
import type { StateChange } from '../characters/stateChange';
import type { Repositories } from '../ports/unitOfWork';
import type { EncounterLogEntry } from './encounterLog';
import { rosterEntries } from './recordCompanionChange';

interface HeroChange {
  readonly before: Character;
  readonly after: Character;
  readonly change: StateChange;
  /** Name des Zaubers, wenn er jemanden erreicht oder gerufen hat */
  readonly spellOnTargets: string | null;
}

/** Läuft ein Kampf, sieht die Spielleitung die Änderung sofort und im Verlauf. */
export async function recordHeroChange(
  repositories: Pick<Repositories, 'encounters' | 'events'>,
  input: HeroChange,
): Promise<void> {
  const { campaignId } = input.before;
  if (campaignId === null) {
    return;
  }
  const encounter = await repositories.encounters.findLive(campaignId);
  if (encounter === null) {
    return;
  }
  await repositories.events.record(campaignId, entriesOf(input, encounter.round));
}

function entriesOf(input: HeroChange, round: number): readonly EncounterLogEntry[] {
  const { before, after } = input;
  return [
    ...spellEntries(input, round),
    ...hitPointEntries(input, round),
    ...rosterEntries({ before: before.companions, after: after.companions, round }),
  ];
}

function spellEntries(input: HeroChange, round: number): readonly EncounterLogEntry[] {
  return input.spellOnTargets === null
    ? []
    : [{ kind: 'effectCast', round, name: input.before.name, spell: input.spellOnTargets }];
}

function hitPointEntries(input: HeroChange, round: number): readonly EncounterLogEntry[] {
  const { before, after, change } = input;
  if (change.kind !== 'damage' && change.kind !== 'heal' && change.kind !== 'temporaryHitPoints') {
    return [];
  }
  const { name } = before;
  const dropped = before.state.hitPoints > 0 && after.state.hitPoints === 0;
  return [
    { kind: change.kind, round, name, amount: change.amount },
    ...(dropped ? [{ kind: 'dropped', round, name } as const] : []),
  ];
}
