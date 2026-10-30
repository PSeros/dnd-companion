import {
  buildProblems,
  type CharacterBuild,
  type CharacterId,
  resolveBuild,
  type UserId,
  withBuild,
} from '@dnd/domain';
import type { CompendiumDeps } from '../compendium/visibleCompendium';
import { InvalidCharacterBuildError } from '../errors';
import type { Clock } from '../ports/clock';
import { buildCatalogFor } from './buildOptions';
import { characterSheet } from './characterSheet';
import { loadOwnCharacter } from './loadOwnCharacter';

export interface UpdateCharacterInput {
  readonly actorId: UserId;
  readonly characterId: CharacterId;
  readonly name: string;
  readonly build: CharacterBuild;
}

/** Den Charakter im Wizard überarbeiten; die Regelversion bleibt, die TP folgen dem neuen Maximum. */
export class UpdateCharacter {
  constructor(private readonly deps: CompendiumDeps & { readonly clock: Clock }) {}

  async execute(input: UpdateCharacterInput): Promise<void> {
    await this.deps.unitOfWork.run(async ({ characters }) => {
      const character = await loadOwnCharacter(characters, input);
      const catalog = await buildCatalogFor(this.deps.catalog, character.edition);
      const problems = buildProblems(resolveBuild(input.build, catalog));
      const after = characterSheet({ ...character, build: input.build }, catalog);
      if (problems.length > 0 || after === null) {
        throw new InvalidCharacterBuildError(problems);
      }
      const before = characterSheet(character, catalog)?.hitPoints.maximum ?? after.hitPoints.maximum;
      const hitPointMaximum = { before, after: after.hitPoints.maximum };
      await characters.save(
        withBuild(character, { name: input.name, build: input.build, hitPointMaximum }, this.deps.clock.now()),
      );
    });
  }
}
