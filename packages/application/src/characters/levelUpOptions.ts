import type { Character, CharacterId, Feature, UserId } from '@dnd/domain';
import { type FeatureSummary, featureSummary } from '../compendium/searchFeatures';
import type { SpellSummary } from '../compendium/searchSpells';
import { type CompendiumDeps, visibleCompendium } from '../compendium/visibleCompendium';
import { type BuildOptions, ListBuildOptions } from './buildOptions';
import { loadOwnCharacter } from './loadOwnCharacter';

/** Alles, woraus die Seite „Stufenaufstieg“ wählt – in der Regelversion des Charakters */
export interface LevelUpOptions {
  readonly character: Character;
  readonly build: BuildOptions;
  /** Talente samt Beschreibung */
  readonly feats: readonly Feature[];
  /** Klassen- und Unterklassenmerkmale für „Neu auf Stufe …“ */
  readonly classFeatures: readonly FeatureSummary[];
  readonly spells: readonly SpellSummary[];
}

/** Nur der Besitzer steigt auf; er sieht SRD, Pakete und sein eigenes und geteiltes Homebrew. */
export class GetLevelUpOptions {
  constructor(private readonly deps: CompendiumDeps) {}

  async execute(input: { readonly actorId: UserId; readonly characterId: CharacterId }): Promise<LevelUpOptions> {
    const character = await this.deps.unitOfWork.run(({ characters }) => loadOwnCharacter(characters, input));
    const { edition } = character;
    const [build, { features, spells }] = await Promise.all([
      new ListBuildOptions(this.deps).execute({ viewerId: input.actorId, edition }),
      visibleCompendium(this.deps, { viewerId: input.actorId }),
    ]);
    const inEdition = <T extends { readonly edition: string }>(entry: T) => entry.edition === edition;
    return {
      character,
      build,
      feats: features.filter((feature) => inEdition(feature) && feature.kind === 'feat'),
      classFeatures: features
        .filter(
          (feature) => inEdition(feature) && (feature.kind === 'classFeature' || feature.kind === 'subclassFeature'),
        )
        .map(featureSummary),
      spells: spells
        .filter(inEdition)
        .map(({ description: _description, higherLevels: _higherLevels, ...summary }) => summary),
    };
  }
}
