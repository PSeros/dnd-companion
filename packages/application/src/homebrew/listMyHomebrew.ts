import type { HomebrewEntry, UserId } from '@dnd/domain';
import type { UnitOfWork } from '../ports/unitOfWork';

export class ListMyHomebrew {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: { readonly actorId: UserId }): Promise<readonly HomebrewEntry[]> {
    const entries = await this.deps.unitOfWork.read(({ homebrew }) => homebrew.findByOwner(input.actorId));
    return [...entries].sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
  }
}
