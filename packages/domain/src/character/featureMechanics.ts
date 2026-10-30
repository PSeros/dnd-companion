import type { EffectScaling, Feature, FeatureUsesCount } from '../compendium/feature';
import type { EffectChange } from '../effects/effectChange';
import { proficiencyBonus } from '../proficiency/proficiencyBonus';
import { type Skill, SKILLS } from '../proficiency/skill';
import type { FeatureResource, ResourceMaximum, SheetFeature, WeaponEffect } from '../sheet/sheetInput';
import type { CustomAdjustment, FeatureSelection } from './characterBuild';
import type { CharacterFeature } from './characterFeatures';

export interface MechanicsContext {
  /** Klassenstufe der Klasse, der ein Merkmal gehört; ohne Klasse die Charakterstufe */
  readonly levelOf: (feature: Feature) => number;
  readonly characterLevel: number;
}

/** Was die Merkmale eines Charakters zum Bogen beitragen */
export interface FeatureMechanics {
  readonly features: readonly SheetFeature[];
  readonly weaponEffects: readonly WeaponEffect[];
  readonly resources: readonly FeatureResource[];
}

export function featureMechanics(owned: readonly CharacterFeature[], context: MechanicsContext): FeatureMechanics {
  const features = owned.map(({ feature }) => feature);
  return {
    features: features.flatMap((feature) => sheetFeaturesOf(feature, context)),
    weaponEffects: features.flatMap((feature) =>
      feature.effects.flatMap((effect) =>
        effect.target === 'weapon'
          ? [{ name: feature.name, attack: effect.attack, damage: effect.damage, when: effect.when }]
          : [],
      ),
    ),
    resources: features.flatMap((feature) => {
      const { uses } = feature;
      return uses === null
        ? []
        : [
            {
              id: `feature:${feature.id}`,
              name: feature.name,
              maximum: usesMaximum(uses.count, context),
              recharges: [{ on: uses.recharge, amount: 'all' }],
            },
          ];
    }),
  };
}

function sheetFeaturesOf(feature: Feature, context: MechanicsContext): SheetFeature[] {
  return feature.effects.flatMap((effect) => {
    if (effect.target !== 'sheet') {
      return [];
    }
    const change = scaled(effect.change, factorOf(effect.per, { feature, context }));
    return [{ name: feature.name, changes: [change], ...(effect.when === null ? {} : { when: effect.when }) }];
  });
}

function factorOf(
  per: EffectScaling | null,
  { feature, context }: { readonly feature: Feature; readonly context: MechanicsContext },
): number {
  switch (per) {
    case null:
      return 1;
    case 'classLevel':
      return context.levelOf(feature);
    case 'characterLevel':
      return context.characterLevel;
    case 'proficiencyBonus':
      return proficiencyBonus(context.characterLevel);
  }
}

/** Nur Zahlen wachsen mit; Formeln und Würfel bleiben, wie sie sind. */
function scaled(change: EffectChange, factor: number): EffectChange {
  switch (change.kind) {
    case 'stat':
      return { ...change, value: change.value * factor };
    case 'd20Bonus':
      return { ...change, amount: change.amount * factor };
    default:
      return change;
  }
}

function usesMaximum(count: FeatureUsesCount, context: MechanicsContext): ResourceMaximum {
  switch (count.kind) {
    case 'fixed':
      return count.count;
    case 'proficiencyBonus':
      return proficiencyBonus(context.characterLevel);
    case 'abilityModifier':
      return { ability: count.ability, bonus: count.bonus, minimum: count.minimum };
  }
}

/** Fertigkeiten, die Merkmale wie Expertise verdoppeln */
export function expertiseSkills(owned: readonly CharacterFeature[], selections: readonly FeatureSelection[]): Skill[] {
  const expertise = new Set(
    owned.flatMap(({ feature }) => (feature.choice?.source.kind === 'expertise' ? [feature.id] : [])),
  );
  return selections
    .filter((selection) => expertise.has(selection.featureId))
    .flatMap((selection) => selection.picks.flatMap(({ id }) => SKILLS.filter((skill) => skill === id)));
}

/** Eigene Anpassungen wirken wie Merkmale, die immer gelten. */
export function adjustmentFeatures(adjustments: readonly CustomAdjustment[]): SheetFeature[] {
  return adjustments.map((adjustment) => ({ name: adjustment.name, changes: [adjustment.change] }));
}
