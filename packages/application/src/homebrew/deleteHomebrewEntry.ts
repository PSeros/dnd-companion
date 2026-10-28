import type { HomebrewId, UserId } from '@dnd/domain';
import type { UnitOfWork } from '../ports/unitOfWork';
import { loadOwnHomebrewEntry } from './loadOwnHomebrewEntry';

export class DeleteHomebrewEntry {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: { readonly actorId: UserId; readonly id: HomebrewId }): Promise<void> {
    await this.deps.unitOfWork.run(async ({ homebrew }) => {
      const entry = await loadOwnHomebrewEntry(homebrew, input);
      await homebrew.delete(entry.id);
    });
  }
}
