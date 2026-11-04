import type { Ability } from '../abilities/abilityScore';
import type { Feature, WildShapeEffect } from '../compendium/feature';
import type { WildShapeLimits } from './wildShapeLimits';

/** Was die Merkmale eines Druiden zusammen an der Tiergestalt ändern */
export interface WildShapeBoosts {
  /** Höherer HG aus der Druidenstufe (Zirkelgestalten); null = nur die Tabelle */
  readonly challenge: { readonly divisor: number; readonly minimum: number } | null;
  readonly armorClass: readonly { readonly name: string; readonly base: number; readonly ability: Ability }[];
  /** Faktor auf die Druidenstufe für temporäre TP; 1 ohne Merkmal */
  readonly temporaryHitPointsPerLevel: number;
  readonly extraForms: readonly ExtraForms[];
  readonly savingThrowBonuses: readonly {
    readonly name: string;
    readonly ability: Ability;
    readonly bonusFrom: Ability;
  }[];
  /** null ohne Merkmal wie Kampf-Tiergestalt */
  readonly slotHealing: SlotHealing | null;
}

export interface SlotHealing {
  /** Name des Merkmals für die Anzeige */
  readonly name: string;
  /** Würfelgröße je Grad des Zauberplatzes */
  readonly die: number;
}

export interface ExtraForms {
  readonly names: readonly string[];
  readonly cost: number;
}

export const NO_WILD_SHAPE_BOOSTS: WildShapeBoosts = {
  challenge: null,
  armorClass: [],
  temporaryHitPointsPerLevel: 1,
  extraForms: [],
  savingThrowBonuses: [],
  slotHealing: null,
};

export function wildShapeBoostsOf(features: readonly Feature[]): WildShapeBoosts {
  return features.reduce<WildShapeBoosts>(
    (boosts, feature) =>
      feature.effects.reduce(
        (current, effect) =>
          effect.target === 'wildShape' ? withEffect(current, { feature, effect: effect.effect }) : current,
        boosts,
      ),
    NO_WILD_SHAPE_BOOSTS,
  );
}

function withEffect(
  boosts: WildShapeBoosts,
  { feature, effect }: { readonly feature: Feature; readonly effect: WildShapeEffect },
): WildShapeBoosts {
  switch (effect.kind) {
    case 'maxChallenge':
      return { ...boosts, challenge: { divisor: effect.divisor, minimum: effect.minimum } };
    case 'armorClass':
      return {
        ...boosts,
        armorClass: [...boosts.armorClass, { name: feature.name, base: effect.base, ability: effect.ability }],
      };
    case 'temporaryHitPoints':
      return { ...boosts, temporaryHitPointsPerLevel: Math.max(boosts.temporaryHitPointsPerLevel, effect.perLevel) };
    case 'extraForms':
      return { ...boosts, extraForms: [...boosts.extraForms, { names: effect.names, cost: effect.cost }] };
    case 'savingThrowBonus':
      return {
        ...boosts,
        savingThrowBonuses: [
          ...boosts.savingThrowBonuses,
          { name: feature.name, ability: effect.ability, bonusFrom: effect.bonusFrom },
        ],
      };
    case 'slotHealing':
      return { ...boosts, slotHealing: { name: feature.name, die: effect.die } };
  }
}

/** Die Tabelle gilt weiter für Fliegen und Schwimmen; nur der HG steigt, wenn das Merkmal mehr erlaubt. */
export function boostedLimits(
  limits: WildShapeLimits,
  context: { readonly boosts: WildShapeBoosts; readonly druidLevel: number },
): WildShapeLimits {
  const { challenge } = context.boosts;
  if (challenge === null) {
    return limits;
  }
  const fromLevel = Math.max(challenge.minimum, Math.floor(context.druidLevel / challenge.divisor));
  return { ...limits, maxChallenge: Math.max(limits.maxChallenge, fromLevel) };
}
