import type {
  Ability,
  ArmorCondition,
  ChoiceCount,
  EffectChange,
  EffectScaling,
  Feature,
  FeatureChoice,
  FeatureEffect,
  NumericStat,
  WeaponCondition,
} from '@dnd/domain';
import type { ParsedFeature } from './parsedFeature';

type Mechanics = Partial<Pick<Feature, 'choice' | 'effects' | 'uses'>>;

/** Was die App an einem Merkmal rechnet oder abfragt – nach `Herkunft|Name`, Talente mit leerer Herkunft */
export type CuratedMechanics = Readonly<Record<string, Mechanics>>;

export function mechanicsKey(feature: Pick<Feature, 'origin' | 'name'>): string {
  return `${feature.origin}|${feature.name}`;
}

/** Kuratierte Mechanik ergänzt, was der Parser liest; was nicht kuratiert ist, bleibt Text. */
export function withCuratedMechanics(features: readonly ParsedFeature[], curated: CuratedMechanics): ParsedFeature[] {
  return features.map((feature) => ({ ...feature, ...curated[mechanicsKey(feature)] }));
}

/** Wahl aus einer Optionsliste („Schauerliche Anrufung“) */
export function optionChoice(origin: string, count: ChoiceCount): { readonly choice: FeatureChoice } {
  return { choice: { source: { kind: 'options', origin, names: null }, count, swappable: false } };
}

/** Wie `optionChoice`, nur darf mit jedem Stufenaufstieg eine Option getauscht werden. */
export function swappableOptionChoice(origin: string, count: ChoiceCount): { readonly choice: FeatureChoice } {
  return { choice: { ...optionChoice(origin, count).choice, swappable: true } };
}

export const FIGHTING_STYLE_FEAT: { readonly choice: FeatureChoice } = {
  choice: { source: { kind: 'feats', category: 'fightingStyle' }, count: fixed(1), swappable: false },
};

export function expertiseChoice(count: ChoiceCount): { readonly choice: FeatureChoice } {
  return { choice: { source: { kind: 'expertise' }, count, swappable: false } };
}

export function fixed(count: number): ChoiceCount {
  return { kind: 'fixed', count };
}

/** [ab Stufe, Anzahl] */
export function steps(...pairs: readonly (readonly [number, number])[]): ChoiceCount {
  return { kind: 'steps', steps: pairs };
}

export function column(name: string): ChoiceCount {
  return { kind: 'column', column: name };
}

export function onSheet(
  change: EffectChange,
  condition: { readonly when?: ArmorCondition; readonly per?: EffectScaling } = {},
): FeatureEffect {
  return { target: 'sheet', change, when: condition.when ?? null, per: condition.per ?? null };
}

export function onWeapon(
  when: WeaponCondition,
  bonus: { readonly attack?: number; readonly damage?: number },
): FeatureEffect {
  return { target: 'weapon', attack: bonus.attack ?? 0, damage: bonus.damage ?? 0, when };
}

export function add(stat: NumericStat, value: number): EffectChange {
  return { kind: 'stat', stat, operation: 'add', value };
}

/** Ungerüstete Verteidigung und Verwandte: Grundwert plus die genannten Modifikatoren */
export function unarmored(name: string, formula: { readonly base: number; readonly abilities: readonly Ability[] }) {
  return { kind: 'armorClassFormula', formula: { name, ...formula } } as const satisfies EffectChange;
}
