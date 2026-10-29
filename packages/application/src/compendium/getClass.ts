import { type ClassDescription, classFeaturesOf, classGroupsOf, type Edition } from '@dnd/domain';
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

export interface ClassView extends CompendiumEntryView<ClassDescription> {
  /** Merkmale der Klasse nach Stufe, ohne Unterklassen und Optionen */
  readonly features: readonly FeatureSummary[];
  /** Gruppen der Unterklassen und Optionslisten, auch aus Paketen und Homebrew */
  readonly subclasses: readonly string[];
  readonly optionLists: readonly string[];
}

export class GetClass {
  constructor(private readonly deps: CompendiumDeps) {}

  async execute(input: {
    readonly scope: CompendiumScope;
    readonly slug: string;
    readonly edition?: Edition;
  }): Promise<ClassView> {
    const [visible, classes, packs] = await Promise.all([
      visibleCompendium(this.deps, input.scope),
      this.deps.catalog.classes(),
      this.deps.catalog.packs(),
    ]);
    const view = pickEdition(inEdition(classes, visible.edition), input, packs);
    if (view === null) {
      throw new CompendiumEntryNotFoundError('class', input.slug);
    }
    return {
      ...view,
      features: classFeaturesOf(visible.features, view.entry).map(featureSummary),
      ...classGroupsOf(visible.features, view.entry),
    };
  }
}
