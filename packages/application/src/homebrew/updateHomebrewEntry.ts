import { type HomebrewContent, type HomebrewId, reviseHomebrewEntry, type UserId } from '@dnd/domain';
import type { Clock } from '../ports/clock';
import type { UnitOfWork } from '../ports/unitOfWork';
import { loadOwnHomebrewEntry } from './loadOwnHomebrewEntry';

export class UpdateHomebrewEntry {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork; readonly clock: Clock }) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly id: HomebrewId;
    readonly content: HomebrewContent;
  }): Promise<void> {
    await this.deps.unitOfWork.run(async ({ homebrew }) => {
      const entry = await loadOwnHomebrewEntry(homebrew, input);
      await homebrew.save(reviseHomebrewEntry(entry, { ...input, now: this.deps.clock.now() }));
    });
  }
}
