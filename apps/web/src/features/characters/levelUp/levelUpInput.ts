import type { BuildOptions, FeatureSummary } from '@dnd/application';
import type { ResolvedBuild } from '@dnd/domain';
import type { SpellOption } from '../spells/PrepareSpellsDialog';
import type { FeatOption } from './featOptions';
import type { LevelUpCharacter, LevelUpComparison } from './levelUpComparison';
import type { LevelUpDraft } from './levelUpDraft';

/** Was die Seite vom Server bekommt: der Charakter und alles, woraus er wählt */
export interface LevelUpInput {
  readonly characterId: string;
  readonly character: LevelUpCharacter & { readonly name: string };
  /** Mit Klassentabellen – aus ihnen kommen Talente, Zauberzahlen und Ressourcen. */
  readonly options: BuildOptions;
  readonly feats: readonly FeatOption[];
  readonly classFeatures: readonly FeatureSummary[];
  readonly spells: readonly SpellOption[];
}

/** Was jeder Schritt bekommt */
export interface LevelUpStepProps {
  readonly input: LevelUpInput;
  readonly resolved: ResolvedBuild;
  readonly draft: LevelUpDraft;
  readonly comparison: LevelUpComparison;
  readonly onChange: (draft: LevelUpDraft) => void;
}
