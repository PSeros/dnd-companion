import {
  type CharacterBuild,
  type CharacterId,
  type EffectChange,
  type UserId,
  withAdjustment,
  withBuild,
  withoutAdjustment,
} from '@dnd/domain';
import type { CompendiumDeps } from '../compendium/visibleCompendium';
import type { Clock } from '../ports/clock';
import type { IdGenerator } from '../ports/idGenerator';
import { buildCatalogFor } from './buildOptions';
import { characterSheet } from './characterSheet';
import { loadOwnCharacter } from './loadOwnCharacter';

/** Eigene Anpassungen als Delta-Kommandos */
export type AdjustmentChange =
  | { readonly kind: 'add'; readonly name: string; readonly change: EffectChange }
  | { readonly kind: 'remove'; readonly id: string };

/** Was die App nicht selbst rechnet, trägt der Besitzer als eigene Anpassung ein; die TP folgen dem Maximum. */
export class ChangeAdjustments {
  constructor(private readonly deps: CompendiumDeps & { readonly clock: Clock; readonly ids: IdGenerator }) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly characterId: CharacterId;
    readonly change: AdjustmentChange;
  }): Promise<void> {
    await this.deps.unitOfWork.run(async ({ characters }) => {
      const character = await loadOwnCharacter(characters, input);
      const catalog = await buildCatalogFor(this.deps.catalog, character.edition);
      const build = this.changed(character.build, input.change);
      const before = characterSheet(character, catalog)?.hitPoints.maximum ?? 0;
      const after = characterSheet({ ...character, build }, catalog)?.hitPoints.maximum ?? before;
      await characters.save(
        withBuild(
          character,
          { name: character.name, build, hitPointMaximum: { before, after } },
          this.deps.clock.now(),
        ),
      );
    });
  }

  private changed(build: CharacterBuild, change: AdjustmentChange): CharacterBuild {
    return change.kind === 'add'
      ? withAdjustment(build, { id: this.deps.ids.next(), name: change.name, change: change.change })
      : withoutAdjustment(build, change.id);
  }
}
