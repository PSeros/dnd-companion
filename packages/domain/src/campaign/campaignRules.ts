import type { EncumbranceRule } from '../inventory/carrying';
import type { WildShapeCreatures } from '../wildShape/wildShape';

/** Optionale Regeln, die die Spielleitung für ihr Abenteuer festlegt */
export interface CampaignRules {
  readonly encumbrance: EncumbranceRule;
  /** In welche Kreaturen sich Druiden verwandeln dürfen */
  readonly wildShapeCreatures: WildShapeCreatures;
}

export const DEFAULT_CAMPAIGN_RULES: CampaignRules = { encumbrance: 'standard', wildShapeCreatures: 'beasts' };
