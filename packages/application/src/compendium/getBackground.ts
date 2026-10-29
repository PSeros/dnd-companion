import { type Background, backgroundFeaturesOf, type Edition, type Feature, originFeatOf } from '@dnd/domain';
import { CompendiumEntryNotFoundError } from '../errors';
import { featureSummary, type FeatureSummary } from './searchFeatures';
import {
  type CompendiumDeps,
  type CompendiumEntryView,
  type CompendiumScope,
  inEdition,
  pickEdition,
  visibleCompendium,
} from './visibleCompendium';

export interface BackgroundView extends CompendiumEntryView<Background> {
  /** 2014: das Hintergrundmerkmal */
  readonly features: readonly Feature[];
  /** 2024: das Herkunftstalent, falls es im Kompendium steht */
  readonly feat: FeatureSummary | null;
}

export class GetBackground {
  constructor(private readonly deps: CompendiumDeps) {}

  async execute(input: {
    readonly scope: CompendiumScope;
    readonly slug: string;
    readonly edition?: Edition;
  }): Promise<BackgroundView> {
    const [visible, backgrounds, packs] = await Promise.all([
      visibleCompendium(this.deps, input.scope),
      this.deps.catalog.backgrounds(),
      this.deps.catalog.packs(),
    ]);
    const view = pickEdition(inEdition(backgrounds, visible.edition), input, packs);
    if (view === null) {
      throw new CompendiumEntryNotFoundError('background', input.slug);
    }
    const feat = originFeatOf(visible.features, view.entry);
    return {
      ...view,
      features: backgroundFeaturesOf(visible.features, view.entry),
      feat: feat === null ? null : featureSummary(feat),
    };
  }
}
