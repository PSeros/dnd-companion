import { type CharacterId, EncounterError, setInitiative, type UserId } from '@dnd/domain';
import { loadOwnCharacter } from '../characters/loadOwnCharacter';
import type { UnitOfWork } from '../ports/unitOfWork';
import { retryOnConflict } from './encounterAccess';

/** Der Spieler trägt die Initiative seines eigenen Charakters ein, am Tisch oder in der App gewürfelt. */
export class EnterInitiative {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly characterId: CharacterId;
    readonly initiative: number;
  }): Promise<void> {
    await retryOnConflict(() =>
      this.deps.unitOfWork.run(async ({ characters, encounters, events }) => {
        const character = await loadOwnCharacter(characters, input);
        const encounter = character.campaignId === null ? null : await encounters.findLive(character.campaignId);
        const hero = encounter?.combatants.find(
          (combatant) =>
            combatant.kind === 'hero' && combatant.characterId === character.id && combatant.initiativeRequested,
        );
        if (encounter === null || hero === undefined) {
          throw new EncounterError('notStarted');
        }
        await encounters.save(setInitiative(encounter, [hero.id], input.initiative));
        await events.record(encounter.campaignId, { topics: ['table'] });
      }),
    );
  }
}
