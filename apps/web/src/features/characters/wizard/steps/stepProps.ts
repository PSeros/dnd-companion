import type { BuildOptions } from '@dnd/application';
import type { ResolvedBuild } from '@dnd/domain';
import type { WizardDraft } from '../wizardDraft';

/** Was jeder Schritt bekommt: den Stand, die Auswahl seiner Regelversion und den Weg, den Stand zu ändern */
export interface StepProps {
  readonly draft: WizardDraft;
  readonly options: BuildOptions;
  readonly resolved: ResolvedBuild;
  readonly onChange: (draft: WizardDraft) => void;
}
