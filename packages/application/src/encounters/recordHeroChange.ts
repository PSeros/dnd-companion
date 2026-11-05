import { type Character, type CharacterState } from '@dnd/domain';
import type { StateChange } from '../characters/stateChange';
import type { Repositories } from '../ports/unitOfWork';
import type { EncounterLogEntry } from './encounterLog';

/** Läuft ein Kampf, sieht die Spielleitung die Änderung sofort und im Verlauf. */
export async function recordHeroChange(
  repositories: Pick<Repositories, 'encounters' | 'events'>,
  input: { readonly character: Character; readonly state: CharacterState; readonly change: StateChange },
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

function entriesOf(
  input: { readonly character: Character; readonly state: CharacterState; readonly change: StateChange },
  round: number,
): readonly EncounterLogEntry[] {
  const { character, state, change } = input;
  const name = character.name;
  if (change.kind !== 'damage' && change.kind !== 'heal' && change.kind !== 'temporaryHitPoints') {
    return [];
  }
  const dropped = character.state.hitPoints > 0 && state.hitPoints === 0;
  return [
    { kind: change.kind, round, name, amount: change.amount },
    ...(dropped ? [{ kind: 'dropped', round, name } as const] : []),
  ];
}
