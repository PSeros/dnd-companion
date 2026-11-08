import type { EncumbranceRule } from '../inventory/carrying';
import type { WildShapeCreatures } from '../wildShape/wildShape';

/** Was Mitspieler von den TP fremder Helden sehen: nichts, nur den Zustand in drei Stufen oder die genauen Werte */
export const HIT_POINT_VISIBILITIES = ['none', 'status', 'exact'] as const;
export type HitPointVisibility = (typeof HIT_POINT_VISIBILITIES)[number];

/** Optionale Regeln, die die Spielleitung für ihr Abenteuer festlegt */
export interface CampaignRules {
  readonly encumbrance: EncumbranceRule;
  /** In welche Kreaturen sich Druiden verwandeln dürfen */
  readonly wildShapeCreatures: WildShapeCreatures;
  readonly hitPointVisibility: HitPointVisibility;
}

export const DEFAULT_CAMPAIGN_RULES: CampaignRules = {
  encumbrance: 'standard',
  wildShapeCreatures: 'beasts',
  hitPointVisibility: 'status',
};
