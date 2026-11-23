import type { BuildOptions } from '@dnd/application';
import type { ResolvedBuild } from '@dnd/domain';
import type { SpellOption } from '../../spells/PrepareSpellsDialog';
import type { WizardDraft } from '../wizardDraft';

/** Was jeder Schritt bekommt: den Stand, die Auswahl seiner Regelversion und den Weg, den Stand zu ändern */
export interface StepProps {
  readonly draft: WizardDraft;
  readonly options: BuildOptions;
  readonly resolved: ResolvedBuild;
  /** Zauber der Regelversion für Zauberwahlen der Merkmale (Eingeweihter der Magie) */
  readonly spellOptions: readonly SpellOption[];
  readonly onChange: (draft: WizardDraft) => void;
}
