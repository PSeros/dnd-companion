import {
  type Ability,
  type ArmorCondition,
  type ChoiceCount,
  type D20Scope,
  type DamageType,
  type EffectChange,
  type EffectCondition,
  type EffectScaling,
  type EntryGrants,
  type EntryMechanics,
  type FeatCategory,
  type Feature,
  type FeatureChoice,
  type FeatureEffect,
  type FeatureUsesCount,
  NO_ENTRY_MECHANICS,
  type NumericStat,
  type RechargeTrigger,
  type ScaledValue,
  type Sense,
  type Skill,
  type SpellsChoiceSource,
  type WeaponCondition,
} from '@dnd/domain';
import type { ParsedFeature } from './parsedFeature';

/** `origin` nur, wenn ein Merkmal in Wahrheit eine Option ist (Felsengnom → Gnomische Abstammung) */
type Mechanics = Partial<Pick<Feature, 'choice' | 'effects' | 'uses' | 'mechanics' | 'origin' | 'abilityIncrease'>>;

/** Was die App an einem Merkmal rechnet oder abfragt – nach `Herkunft|Name`, Talente mit leerer Herkunft */
export type CuratedMechanics = Readonly<Record<string, Mechanics>>;

/** Zusammengesetzt, weil der PDF-Extraktor manche Umlaute zerlegt liefert */
export function mechanicsKey(feature: Pick<Feature, 'origin' | 'name'>): string {
  return `${feature.origin}|${feature.name}`.normalize('NFC');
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
  condition: { readonly when?: ArmorCondition; readonly per?: EffectScaling; readonly scale?: ScaledValue } = {},
): FeatureEffect {
  return {
    target: 'sheet',
    change,
    when: condition.when ?? null,
    per: condition.per ?? null,
    ...(condition.scale === undefined ? {} : { scale: condition.scale }),
  };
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

/** Ausgelöstes, Schalter, Gewährtes und Kosten; was fehlt, bleibt leer. */
export function entry(
  mechanics: Partial<Omit<EntryMechanics, 'grants'>> & { readonly grants?: Partial<EntryGrants> },
): { readonly mechanics: EntryMechanics } {
  return {
    mechanics: {
      ...NO_ENTRY_MECHANICS,
      ...mechanics,
      grants: { ...NO_ENTRY_MECHANICS.grants, ...mechanics.grants },
    },
  };
}

/** Anwendungen: feste Zahl, Übungsbonus oder Attributsmodifikator (mindestens 1) */
export function uses(
  count: number | 'proficiencyBonus' | Ability,
  recharge: RechargeTrigger,
): { readonly uses: NonNullable<Feature['uses']> } {
  return { uses: { count: usesCount(count), recharge } };
}

function usesCount(count: number | 'proficiencyBonus' | Ability): FeatureUsesCount {
  if (typeof count === 'number') {
    return { kind: 'fixed', count };
  }
  return count === 'proficiencyBonus'
    ? { kind: 'proficiencyBonus' }
    : { kind: 'abilityModifier', ability: count, bonus: 0, minimum: 1 };
}

/** Übung in Fertigkeiten: aus der Liste oder, mit `null`, in jeder */
export function skillChoice(from: readonly Skill[] | null, count: number): { readonly choice: FeatureChoice } {
  return { choice: { source: { kind: 'skills', from }, count: fixed(count), swappable: false } };
}

/**
 * Zauber aus einer Klassenliste (Eingeweihter der Magie): Liste, Attribut (`null`: das der Liste), Zaubertricks und
 * Zauber des 1. Grades. Die Anzahl ergibt sich aus der Wahl selbst.
 */
export function spellsChoice(source: Omit<SpellsChoiceSource, 'kind' | 'spellLevel'>): {
  readonly choice: FeatureChoice;
} {
  return { choice: { source: { kind: 'spells', spellLevel: 1, ...source }, count: fixed(1), swappable: false } };
}

export function featChoice(category: FeatCategory): { readonly choice: FeatureChoice } {
  return { choice: { source: { kind: 'feats', category }, count: fixed(1), swappable: false } };
}

export function advantage(scope: D20Scope): EffectChange {
  return { kind: 'rollMode', scope, mode: 'advantage' };
}

export function resistance(damageType: DamageType | 'all'): EffectChange {
  return { kind: 'damageDefense', defense: 'resistance', damageType };
}

export function immunity(damageType: DamageType): EffectChange {
  return { kind: 'damageDefense', defense: 'immunity', damageType };
}

export function immuneTo(condition: EffectCondition): EffectChange {
  return { kind: 'conditionImmunity', condition };
}

export function sense(kind: Sense, meters: number): EffectChange {
  return { kind: 'sense', sense: kind, value: meters };
}

/** [ab Stufe, Wert] */
export function bySteps(...pairs: readonly (readonly [number, number | string])[]): ScaledValue {
  return { kind: 'steps', steps: pairs };
}

export function byModifier(ability: Ability): ScaledValue {
  return { kind: 'abilityModifier', ability, minimum: 1 };
}
