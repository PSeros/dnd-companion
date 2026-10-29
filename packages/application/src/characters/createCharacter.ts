import {
  asCharacterId,
  buildProblems,
  type CharacterBuild,
  type CharacterId,
  createCharacter,
  type Edition,
  freshCharacterState,
  resolveBuild,
  type UserId,
} from '@dnd/domain';
import { InvalidCharacterBuildError } from '../errors';
import type { Clock } from '../ports/clock';
import type { CompendiumCatalog } from '../ports/compendiumCatalog';
import type { IdGenerator } from '../ports/idGenerator';
import type { UnitOfWork } from '../ports/unitOfWork';
import { buildCatalogFor } from './buildOptions';
import { characterSheet } from './characterSheet';

export interface CreateCharacterInput {
  readonly actorId: UserId;
  readonly name: string;
  readonly edition: Edition;
  readonly build: CharacterBuild;
}

/** Legt einen vollständig gebauten Charakter an; Unvollständiges wird mit den offenen Punkten abgelehnt. */
export class CreateCharacter {
  constructor(
    private readonly deps: {
      readonly unitOfWork: UnitOfWork;
      readonly clock: Clock;
      readonly ids: IdGenerator;
      readonly catalog: CompendiumCatalog;
    },
  ) {}

  async execute(input: CreateCharacterInput): Promise<{ readonly characterId: CharacterId }> {
    const catalog = await buildCatalogFor(this.deps.catalog, input.edition);
    const problems = buildProblems(resolveBuild(input.build, catalog));
    const sheet = characterSheet({ ...input, state: freshCharacterState(0) }, catalog);
    if (problems.length > 0 || sheet === null) {
      throw new InvalidCharacterBuildError(problems);
    }
    const character = createCharacter({
      id: asCharacterId(this.deps.ids.next()),
      ownerId: input.actorId,
      name: input.name,
      edition: input.edition,
      build: input.build,
      hitPointMaximum: sheet.hitPoints.maximum,
      now: this.deps.clock.now(),
    });
    await this.deps.unitOfWork.run(({ characters }) => characters.save(character));
    return { characterId: character.id };
  }
}
