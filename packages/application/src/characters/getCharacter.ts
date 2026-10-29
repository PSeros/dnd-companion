import {
  type Character,
  type CharacterFeature,
  characterFeatures,
  type CharacterId,
  type DerivedSheet,
  type UserId,
} from '@dnd/domain';
import { type CompendiumDeps, visibleCompendium } from '../compendium/visibleCompendium';
import { buildCatalogFor } from './buildOptions';
import { characterSheet } from './characterSheet';
import { type CharacterSummary, summaryOf } from './listMyCharacters';
import { loadOwnCharacter } from './loadOwnCharacter';

export interface CharacterView {
  readonly character: Character;
  readonly summary: CharacterSummary;
  /** null, wenn die Klasse im Kompendium fehlt (etwa ein entferntes Paket) */
  readonly sheet: DerivedSheet | null;
  /** Merkmale aus dem Kompendium samt Homebrew, das der Besitzer sehen darf */
  readonly features: readonly CharacterFeature[];
}

export class GetCharacter {
  constructor(private readonly deps: CompendiumDeps) {}

  async execute(input: { readonly actorId: UserId; readonly characterId: CharacterId }): Promise<CharacterView> {
    const character = await this.deps.unitOfWork.run(({ characters }) => loadOwnCharacter(characters, input));
    const [catalog, { features }] = await Promise.all([
      buildCatalogFor(this.deps.catalog, character.edition),
      visibleCompendium(this.deps, { viewerId: input.actorId }),
    ]);
    return {
      character,
      summary: summaryOf(character),
      sheet: characterSheet(character, catalog),
      features: characterFeatures(character.build, catalog, features),
    };
  }
}
