import type { HomebrewEntry, HomebrewId, UserId } from '@dnd/domain';
import type { UnitOfWork } from '../ports/unitOfWork';
import { loadOwnHomebrewEntry } from './loadOwnHomebrewEntry';

export class GetHomebrewEntry {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  execute(input: { readonly actorId: UserId; readonly id: HomebrewId }): Promise<HomebrewEntry> {
    return this.deps.unitOfWork.read(({ homebrew }) => loadOwnHomebrewEntry(homebrew, input));
  }
}
