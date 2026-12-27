import type { Monster } from '../compendium/monster';

/** Was die Regeln über eine Gestalt wissen müssen */
export type WildShapeForm = Pick<
  Monster,
  'id' | 'name' | 'type' | 'challengeRating' | 'speeds' | 'hitPoints' | 'scaling'
>;

/** Welche Gestalten die Druidenstufe erlaubt und wie lange sie halten */
export interface WildShapeLimits {
  /** Höchster Herausforderungsgrad, z. B. 0.25 für 1/4 */
  readonly maxChallenge: number;
  readonly flying: boolean;
  readonly swimming: boolean;
  /** 2024: wie viele Gestalten der Druide kennt; null = jede erlaubte Gestalt, gemerkt werden Favoriten (2014) */
  readonly knownForms: number | null;
  /** Höchstdauer in Stunden: halbe Druidenstufe, abgerundet */
  readonly hours: number;
}

/** Eine Zeile der Tabelle „Tiergestalt“: gilt ab `fromLevel` bis zur nächsten Zeile */
export interface WildShapeStep extends Omit<WildShapeLimits, 'hours'> {
  readonly fromLevel: number;
}

/** null unterhalb der ersten Zeile – dann gibt es das Merkmal noch nicht. */
export function wildShapeLimitsAt(steps: readonly WildShapeStep[], druidLevel: number): WildShapeLimits | null {
  const step = steps.findLast(({ fromLevel }) => druidLevel >= fromLevel);
  if (step === undefined) {
    return null;
  }
  return {
    maxChallenge: step.maxChallenge,
    flying: step.flying,
    swimming: step.swimming,
    knownForms: step.knownForms,
    hours: Math.floor(druidLevel / 2),
  };
}

export const WILD_SHAPE_STEPS_2014: readonly WildShapeStep[] = [
  { fromLevel: 2, maxChallenge: 0.25, flying: false, swimming: false, knownForms: null },
  { fromLevel: 4, maxChallenge: 0.5, flying: false, swimming: true, knownForms: null },
  { fromLevel: 8, maxChallenge: 1, flying: true, swimming: true, knownForms: null },
];

export const WILD_SHAPE_STEPS_2024: readonly WildShapeStep[] = [
  { fromLevel: 2, maxChallenge: 0.25, flying: false, swimming: true, knownForms: 4 },
  { fromLevel: 4, maxChallenge: 0.5, flying: false, swimming: true, knownForms: 6 },
  { fromLevel: 8, maxChallenge: 1, flying: true, swimming: true, knownForms: 8 },
];
