import type { CharacterId, UserId } from '@dnd/domain';
import type { UnitOfWork } from '../ports/unitOfWork';
import { loadOwnCharacter } from './loadOwnCharacter';

export class DeleteCharacter {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: { readonly actorId: UserId; readonly characterId: CharacterId }): Promise<void> {
    await this.deps.unitOfWork.run(async ({ characters }) => {
      const character = await loadOwnCharacter(characters, input);
      await characters.delete(character.id);
    });
  }
}
