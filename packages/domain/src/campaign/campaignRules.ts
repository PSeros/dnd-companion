import type { EncumbranceRule } from '../inventory/carrying';

/** Optionale Regeln, die die Spielleitung für ihr Abenteuer festlegt */
export interface CampaignRules {
  readonly encumbrance: EncumbranceRule;
}

export const DEFAULT_CAMPAIGN_RULES: CampaignRules = { encumbrance: 'standard' };
