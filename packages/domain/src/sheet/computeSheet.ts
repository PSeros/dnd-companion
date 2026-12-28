import { ABILITIES, type Ability, abilityModifier } from '../abilities/abilityScore';
import { armorClassFrom, UNARMORED } from '../armor/armorClassFormula';
import { armorConditionMet } from '../armor/wornArmor';
import type { CharacterState } from '../character/characterState';
import { DAMAGE_DEFENSES, type DamageDefenses } from '../combat/damage';
import type { D20Test } from '../effects/d20Scope';
import type { Effect, EffectCondition } from '../effects/effect';
import { applyStatChanges, type EffectChange, type NumericStat, statChangesFor } from '../effects/effectChange';
import { proficiencyBonus } from '../proficiency/proficiencyBonus';
import { type ProficiencyLevel, proficiencyContribution } from '../proficiency/proficiencyLevel';
import { SKILL_ABILITIES, type Skill, SKILLS } from '../proficiency/skill';
import { EXHAUSTION_DEATH_LEVEL } from '../ruleset/exhaustion';
import type { Ruleset } from '../ruleset/ruleset';
import { spellAttackBonus, spellSaveDc } from '../spellcasting/spellcastingProgression';
import { d20AdjustmentFor, halfProficiencyFor, minimumRollFor } from './d20Adjustment';
import { affectedValues } from './affectedValues';
import type { AbilityValue, D20Value, DerivedSheet, OtherSpeeds, SkillValue, SpellcastingValue } from './derivedSheet';
import type { SheetFeature, SheetInput, SpellSource, WeaponEffect } from './sheetInput';
import { featurePools, hitDicePools, pactMagicPools, resourceValues, spellSlotPools } from './sheetResources';
import { conditionImmunitiesOf, criticalRangeOf, extraWeaponDamageOf, sensesOf, spellHealingOf } from './sheetTraits';

const MIN_ABILITY_SCORE = 1;
const MAX_ABILITY_SCORE = 30;

/** Kontext, den die Teilberechnungen gemeinsam brauchen */
interface SheetContext {
  readonly input: SheetInput;
  readonly state: CharacterState;
  readonly ruleset: Ruleset;
  readonly changes: readonly EffectChange[];
  readonly level: number;
  readonly abilities: Readonly<Record<Ability, AbilityValue>>;
  readonly proficiencyBonus: number;
}

/**
 * Berechnet den Charakterbogen in der Reihenfolge Grundwerte → Merkmale/Gegenstände → Effekte und Zustände
 * → manuelle Überschreibungen.
 */
export function computeSheet(input: SheetInput, state: CharacterState, ruleset: Ruleset): DerivedSheet {
  const sheet = sheetValues(input, state, ruleset);
  return {
    ...sheet,
    affectedValues:
      state.effects.length === 0 ? [] : affectedValues(sheet, sheetValues(input, { ...state, effects: [] }, ruleset)),
  };
}

function sheetValues(input: SheetInput, state: CharacterState, ruleset: Ruleset): Omit<DerivedSheet, 'affectedValues'> {
  const context = sheetContext(input, state, ruleset);
  return {
    ...rollValues(context),
    ...survivalValues(context),
    ...spellcastingAndResources(context),
    weaponEffects: [
      ...input.weaponEffects,
      ...activeFeatures(input).flatMap(weaponEffectsOf),
      ...state.effects.flatMap(weaponEffectsOf),
    ],
    extraWeaponDamage: extraWeaponDamageOf(context.changes),
    spellHealing: spellHealingOf(context.changes),
    senses: sensesOf(context.changes),
    defenses: defensesOf(context.changes),
    conditionImmunities: conditionImmunitiesOf(context.changes),
    criticalRange: criticalRangeOf(context.changes),
    conditions: activeConditions(state),
    exhaustion: state.exhaustion,
    dead: state.exhaustion >= EXHAUSTION_DEATH_LEVEL,
  };
}

function weaponEffectsOf({ name, changes }: Pick<Effect, 'name' | 'changes'>): WeaponEffect[] {
  return changes.flatMap((change) =>
    change.kind === 'weaponBonus' ? [{ name, attack: change.attack, damage: change.damage, when: change.when }] : [],
  );
}

function sheetContext(input: SheetInput, state: CharacterState, ruleset: Ruleset): SheetContext {
  const changes = collectChanges(input, state, ruleset);
  const level = input.classes.reduce((sum, characterClass) => sum + characterClass.level, 0);
  return {
    input,
    state,
    ruleset,
    changes,
    level,
    abilities: abilityValues(input, changes),
    proficiencyBonus: proficiencyBonus(level),
  };
}

function rollValues(context: SheetContext) {
  return {
    level: context.level,
    proficiencyBonus: context.proficiencyBonus,
    abilities: context.abilities,
    savingThrows: mapAbilities((ability) => savingThrow(context, ability)),
    skills: Object.fromEntries(SKILLS.map((skill) => [skill, skillValue(context, skill)])) as Record<Skill, SkillValue>,
    initiative: d20Value(
      context,
      { test: 'initiative' },
      { base: modifierOf(context, 'dexterity'), proficiency: 'none' },
    ),
    attackRolls: d20AdjustmentFor(context.changes, { test: 'attackRoll' }),
  };
}

function survivalValues(context: SheetContext) {
  const maximum = hitPointMaximumOf(context);
  const { state, input } = context;
  const speed = finalStat(context, 'speed', input.baseSpeed);
  return {
    armorClass: armorClassOf(context),
    speed,
    otherSpeeds: otherSpeedsOf(context.changes, speed),
    hitPoints: { current: Math.min(state.hitPoints, maximum), maximum, temporary: state.temporaryHitPoints },
    hitDice: hitDicePools(input.classes),
  };
}

/** Gibt es mehrere Raten derselben Art, gilt die höchste; `walking` folgt der fertigen Gehrate. */
function otherSpeedsOf(changes: readonly EffectChange[], walking: number): OtherSpeeds {
  return changes.reduce<OtherSpeeds>((speeds, change) => {
    if (change.kind !== 'movement') {
      return speeds;
    }
    const value = change.value === 'walking' ? walking : change.value;
    return { ...speeds, [change.mode]: Math.max(speeds[change.mode] ?? 0, value) };
  }, {});
}

function spellcastingAndResources(context: SheetContext) {
  const { input, state, ruleset } = context;
  const casterLevel = ruleset.casterLevel(input.classes.flatMap(spellcastingClassLevel));
  const modifiers = mapAbilities((ability) => modifierOf(context, ability));
  const pools = [
    ...spellSlotPools(casterLevel),
    ...pactMagicPools(input.classes),
    ...featurePools(input.resources, modifiers),
  ];
  return {
    casterLevel,
    spellcasting: [
      ...input.classes.flatMap(({ name, spellcasting }) =>
        spellcasting === undefined ? [] : [castingValue(context, { name, ability: spellcasting.ability })],
      ),
      ...(input.spellSources ?? []).map((source) => castingValue(context, source)),
    ],
    resources: resourceValues(pools, state.resourcesUsed),
  };
}

/** Zustände, gegen die der Charakter immun ist, bringen ihre Regeln nicht mit. */
function collectChanges(input: SheetInput, state: CharacterState, ruleset: Ruleset): EffectChange[] {
  const own = [
    ...activeFeatures(input).flatMap((feature) => feature.changes),
    ...state.effects.flatMap((effect) => effect.changes),
  ];
  const immune = new Set(conditionImmunitiesOf(own));
  return [
    ...own,
    ...activeConditions(state)
      .filter((condition) => !immune.has(condition))
      .flatMap((condition) => ruleset.conditionChanges(condition)),
    ...ruleset.exhaustionChanges(state.exhaustion),
  ];
}

/** Merkmale, deren Rüstungsbedingung erfüllt ist */
function activeFeatures(input: SheetInput): SheetFeature[] {
  return input.features.filter((feature) => armorConditionMet(feature.when, input.armor));
}

function abilityValues(input: SheetInput, changes: readonly EffectChange[]): Readonly<Record<Ability, AbilityValue>> {
  return mapAbilities((ability) => {
    const raw =
      input.overrides[ability] ?? applyStatChanges(input.abilityScores[ability], statChangesFor(changes, ability));
    const score = Math.min(MAX_ABILITY_SCORE, Math.max(MIN_ABILITY_SCORE, Math.floor(raw)));
    return { score, modifier: abilityModifier(score) };
  });
}

function mapAbilities<T>(valueOf: (ability: Ability) => T): Readonly<Record<Ability, T>> {
  return Object.fromEntries(ABILITIES.map((ability) => [ability, valueOf(ability)])) as Record<Ability, T>;
}

function modifierOf(context: SheetContext, ability: Ability): number {
  return context.abilities[ability].modifier;
}

function d20Value(
  context: SheetContext,
  test: D20Test,
  own: { base: number; proficiency: ProficiencyLevel },
): D20Value {
  const { changes } = context;
  const { bonus, ...adjustment } = d20AdjustmentFor(changes, test);
  const trained = withHalfProficiency(own.proficiency, { context, test });
  return {
    ...adjustment,
    modifier: own.base + trained.contribution + bonus,
    proficiency: trained.proficiency,
    minimumRoll: minimumRollFor(changes, { test, proficient: own.proficiency !== 'none' }),
  };
}

/** Ohne eigene Übung zählt der halbe Übungsbonus, wenn ein Merkmal ihn gibt (Alleskönner). */
function withHalfProficiency(
  proficiency: ProficiencyLevel,
  { context, test }: { readonly context: SheetContext; readonly test: D20Test },
): { readonly proficiency: ProficiencyLevel; readonly contribution: number } {
  const rounding = proficiency === 'none' ? halfProficiencyFor(context.changes, test) : null;
  if (rounding === null) {
    return { proficiency, contribution: proficiencyContribution(proficiency, context.proficiencyBonus) };
  }
  const half = context.proficiencyBonus / 2;
  return { proficiency: 'half', contribution: rounding === 'up' ? Math.ceil(half) : Math.floor(half) };
}

function savingThrow(context: SheetContext, ability: Ability): D20Value {
  const proficiency = context.input.savingThrowProficiencies.includes(ability) ? 'proficient' : 'none';
  return d20Value(context, { test: 'savingThrow', ability }, { base: modifierOf(context, ability), proficiency });
}

function skillValue(context: SheetContext, skill: Skill): SkillValue {
  const ability = SKILL_ABILITIES[skill];
  const proficiency = context.input.skillProficiencies[skill] ?? 'none';
  const value = d20Value(
    context,
    { test: 'abilityCheck', ability, skill },
    { base: modifierOf(context, ability), proficiency },
  );
  return { ...value, ability, passive: 10 + value.modifier + PASSIVE_MODE_BONUS[value.mode] };
}

const PASSIVE_MODE_BONUS = { normal: 0, advantage: 5, disadvantage: -5 } as const;

function finalStat(context: SheetContext, stat: NumericStat, base: number): number {
  return context.input.overrides[stat] ?? applyStatChanges(base, statChangesFor(context.changes, stat));
}

function armorClassOf(context: SheetContext): number {
  const fromEffects = context.changes.flatMap((change) =>
    change.kind === 'armorClassFormula' ? [change.formula] : [],
  );
  const formulas = [
    ...(context.input.armorClassFormulas.length === 0 ? [UNARMORED] : context.input.armorClassFormulas),
    ...fromEffects,
  ];
  const modifiers = mapAbilities((ability) => modifierOf(context, ability));
  const best = Math.max(...formulas.map((formula) => armorClassFrom(formula, modifiers)));
  return finalStat(context, 'armorClass', best);
}

/** Jede Stufe bringt mindestens 1 TP, auch bei negativem Konstitutionsmodifikator. */
function hitPointMaximumOf(context: SheetContext): number {
  const { level, input } = context;
  const base = Math.max(level, input.hitPointBase + level * modifierOf(context, 'constitution'));
  return Math.max(1, Math.floor(finalStat(context, 'hitPointMaximum', base)));
}

function spellcastingClassLevel(characterClass: SheetInput['classes'][number]) {
  return characterClass.spellcasting === undefined
    ? []
    : [{ progression: characterClass.spellcasting.progression, level: characterClass.level }];
}

/** SG und Angriff einer Klasse oder eines Talents mit eigenem Attribut */
function castingValue(context: SheetContext, source: SpellSource): SpellcastingValue {
  const { ability } = source;
  const stats = { proficiencyBonus: context.proficiencyBonus, abilityModifier: modifierOf(context, ability) };
  return {
    className: source.name,
    ability,
    saveDc: finalStat(context, 'spellSaveDc', spellSaveDc(stats)),
    attackBonus: finalStat(context, 'spellAttackBonus', spellAttackBonus(stats)),
  };
}

function defensesOf(changes: readonly EffectChange[]): DamageDefenses {
  const entries = DAMAGE_DEFENSES.map((defense) => [
    defense,
    [
      ...new Set(
        changes.flatMap((change) =>
          change.kind === 'damageDefense' && change.defense === defense ? [change.damageType] : [],
        ),
      ),
    ],
  ]);
  return Object.fromEntries(entries) as DamageDefenses;
}

function activeConditions(state: CharacterState): EffectCondition[] {
  return [...new Set(state.effects.flatMap((effect) => (effect.condition === undefined ? [] : [effect.condition])))];
}
