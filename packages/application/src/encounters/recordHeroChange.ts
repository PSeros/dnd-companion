import { type Character, type CharacterState } from '@dnd/domain';
import type { StateChange } from '../characters/stateChange';
import type { Repositories } from '../ports/unitOfWork';
import type { EncounterLogEntry } from './encounterLog';

interface HeroChange {
  readonly character: Character;
  readonly state: CharacterState;
  readonly change: StateChange;
  /** Name des Zaubers, wenn er Ziele erreicht hat */
  readonly spellOnTargets: string | null;
}

/** Läuft ein Kampf, sieht die Spielleitung die Änderung sofort und im Verlauf. */
export async function recordHeroChange(
  repositories: Pick<Repositories, 'encounters' | 'events'>,
  input: HeroChange,
): Promise<void> {
  const { campaignId } = input.character;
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
  const { character, state, change, spellOnTargets } = input;
  const name = character.name;
  if (spellOnTargets !== null) {
    return [{ kind: 'effectCast', round, name, spell: spellOnTargets }];
  }
  if (change.kind !== 'damage' && change.kind !== 'heal' && change.kind !== 'temporaryHitPoints') {
    return [];
  }
  const dropped = character.state.hitPoints > 0 && state.hitPoints === 0;
  return [
    { kind: change.kind, round, name, amount: change.amount },
    ...(dropped ? [{ kind: 'dropped', round, name } as const] : []),
  ];
}
