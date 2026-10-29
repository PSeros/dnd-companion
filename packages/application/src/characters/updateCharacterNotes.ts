import { type CharacterId, type CharacterNoteField, characterNotes, type UserId, withNotes } from '@dnd/domain';
import type { Clock } from '../ports/clock';
import type { UnitOfWork } from '../ports/unitOfWork';
import { loadOwnCharacter } from './loadOwnCharacter';

export class UpdateCharacterNotes {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork; readonly clock: Clock }) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly characterId: CharacterId;
    readonly notes: Readonly<Partial<Record<CharacterNoteField, string>>>;
  }): Promise<void> {
    const notes = characterNotes(input.notes);
    await this.deps.unitOfWork.run(async ({ characters }) => {
      const character = await loadOwnCharacter(characters, input);
      await characters.save(withNotes(character, notes, this.deps.clock.now()));
    });
  }
}
