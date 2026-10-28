import {
  asHomebrewId,
  createHomebrewEntry,
  type Edition,
  type HomebrewContent,
  type HomebrewId,
  type UserId,
} from '@dnd/domain';
import type { Clock } from '../ports/clock';
import type { IdGenerator } from '../ports/idGenerator';
import type { UnitOfWork } from '../ports/unitOfWork';

export class CreateHomebrewEntry {
  constructor(
    private readonly deps: { readonly unitOfWork: UnitOfWork; readonly clock: Clock; readonly ids: IdGenerator },
  ) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly edition: Edition;
    readonly content: HomebrewContent;
  }): Promise<{ readonly id: HomebrewId }> {
    const entry = createHomebrewEntry({
      id: asHomebrewId(this.deps.ids.next()),
      ownerId: input.actorId,
      edition: input.edition,
      content: input.content,
      now: this.deps.clock.now(),
    });
    await this.deps.unitOfWork.run((repositories) => repositories.homebrew.save(entry));
    return { id: entry.id };
  }
}
