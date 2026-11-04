import { ABILITIES, type Ability } from '../abilities/abilityScore';
import type { CharacterState } from '../character/characterState';
import type { Monster } from '../compendium/monster';
import type { NumericStat } from '../effects/effectChange';
import { type Skill, SKILLS } from '../proficiency/skill';
import type { Ruleset } from '../ruleset/ruleset';
import { computeSheet } from '../sheet/computeSheet';
import type { D20Value, DerivedSheet, SkillValue } from '../sheet/derivedSheet';
import type { SheetFeature, SheetInput } from '../sheet/sheetInput';
import { NO_WILD_SHAPE_BOOSTS, type WildShapeBoosts } from './wildShapeBoosts';

/** Diese Attribute kommen vom Tier; Intelligenz, Weisheit und Charisma behält der Charakter. */
export const WILD_SHAPE_ABILITIES: readonly Ability[] = ['strength', 'dexterity', 'constitution'];

/** Werte, die die Gestalt ersetzt – eigene Überschreibungen dafür gelten in Tiergestalt nicht. */
const REPLACED_STATS: readonly NumericStat[] = [...WILD_SHAPE_ABILITIES, 'armorClass', 'speed'];

export type WildShapeStatBlock = Pick<
  Monster,
  'name' | 'abilities' | 'armorClass' | 'speeds' | 'savingThrows' | 'skills' | 'initiative'
>;

/**
 * Der Bogen in Tiergestalt: körperliche Attribute, RK und Bewegung vom Tier, alles andere vom Charakter. Bei
 * Rettungswürfen, Fertigkeiten und Initiative zählt der höhere Wert; das Trefferpunktemaximum bleibt das eigene.
 */
export function computeWildShapeSheet(
  input: SheetInput,
  context: {
    readonly state: CharacterState;
    readonly ruleset: Ruleset;
    readonly form: WildShapeStatBlock;
    /** Zirkel des Mondes: RK-Untergrenze und Rettungswurf-Boni */
    readonly boosts?: WildShapeBoosts;
  },
): DerivedSheet {
  const { state, ruleset, form } = context;
  const boosts = context.boosts ?? NO_WILD_SHAPE_BOOSTS;
  const own = computeSheet(input, state, ruleset);
  const shaped = computeSheet(shapedInput(input, { form, boosts, own }), state, ruleset);
  return {
    ...shaped,
    hitPoints: own.hitPoints,
    savingThrows: Object.fromEntries(
      ABILITIES.map((ability) => [ability, better(shaped.savingThrows[ability], form.savingThrows[ability])]),
    ) as Record<Ability, D20Value>,
    skills: Object.fromEntries(
      SKILLS.map((skill) => [skill, betterSkill(shaped.skills[skill], form, skill)]),
    ) as Record<Skill, SkillValue>,
    initiative: better(shaped.initiative, form.initiative),
  };
}

function shapedInput(
  input: SheetInput,
  context: { readonly form: WildShapeStatBlock; readonly boosts: WildShapeBoosts; readonly own: DerivedSheet },
): SheetInput {
  const { form, boosts, own } = context;
  return {
    ...input,
    features: [...input.features, ...savingThrowFeatures(boosts, own)],
    abilityScores: {
      ...input.abilityScores,
      ...Object.fromEntries(WILD_SHAPE_ABILITIES.map((ability) => [ability, form.abilities[ability]])),
    },
    baseSpeed: form.speeds.walk,
    armorClassFormulas: [
      { name: form.name, base: form.armorClass, abilities: [] },
      ...boosts.armorClass.map(({ name, base, ability }) => ({ name, base, abilities: [ability] })),
    ],
    overrides: Object.fromEntries(
      Object.entries(input.overrides).filter(([stat]) => !REPLACED_STATS.includes(stat as NumericStat)),
    ),
  };
}

/** Der Bonus hängt an einem Attribut, das der Charakter behält – darum aus dem eigenen Bogen. */
function savingThrowFeatures(boosts: WildShapeBoosts, own: DerivedSheet): SheetFeature[] {
  return boosts.savingThrowBonuses.map(({ name, ability, bonusFrom }) => ({
    name,
    changes: [{ kind: 'd20Bonus', scope: { test: 'savingThrow', ability }, amount: own.abilities[bonusFrom].modifier }],
  }));
}

function better<T extends D20Value>(value: T, formModifier: number): T {
  return formModifier > value.modifier ? { ...value, modifier: formModifier } : value;
}

function betterSkill(value: SkillValue, form: WildShapeStatBlock, skill: Skill): SkillValue {
  const listed = form.skills.find((entry) => entry.skill === skill);
  if (listed === undefined || listed.bonus <= value.modifier) {
    return value;
  }
  return { ...value, modifier: listed.bonus, passive: value.passive + listed.bonus - value.modifier };
}
