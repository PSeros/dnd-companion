import { ABILITIES, type Ability, abilityModifier, type AbilityScores } from '../abilities/abilityScore';
import { NO_ARMOR } from '../armor/wornArmor';
import type { ClassDescription } from '../compendium/classDescription';
import type { Feature } from '../compendium/feature';
import { type Species, subspeciesOf } from '../compendium/species';
import type { ProficiencyLevel } from '../proficiency/proficiencyLevel';
import { type Skill, SKILLS } from '../proficiency/skill';
import type { SheetInput, SpellSource } from '../sheet/sheetInput';
import type {
  BuildBackground,
  BuildCatalog,
  BuildChoice,
  BuildClass,
  BuildSpecies,
  CharacterBuild,
  ChoicePick,
  ClassLevelUp,
  LevelFeat,
} from './characterBuild';
import { type CharacterFeature, characterFeatures } from './characterFeatures';
import { characterLevelOf } from './characterLevel';
import { classResourcesAt } from './classResources';
import { adjustmentFeatures, expertiseSkills, featureMechanics } from './featureMechanics';
import { fixedHitPointsPerLevel } from './hitDice';
import { scaledFeature } from './scaledFeatures';
import { spellSourceOf, withChosenSpells } from './spellChoice';

/** Was nur Klassen aus dem Kompendium mitbringen: Tabelle, Ressourcen, Zauber und den Ablauf der Stufen */
export type ClassDetails = Pick<
  ClassDescription,
  'key' | 'table' | 'resources' | 'spellPreparation' | 'subclassLevel' | 'featLevels' | 'primaryAbilities'
>;

export interface ResolvedClassLevels {
  /** null, wenn der Eintrag im Kompendium fehlt (etwa ein entferntes Paket) */
  readonly characterClass: BuildClass | null;
  /** null bei eigenen Klassen (freier Modus) und fehlenden Einträgen */
  readonly details: ClassDetails | null;
  readonly level: number;
  readonly subclass: string | null;
  readonly levelUps: readonly ClassLevelUp[];
}

/** Der Aufbau mit den Daten der gewählten Einträge – Grundlage für Prüfung und Berechnung */
export interface ResolvedBuild {
  readonly build: CharacterBuild;
  readonly species: BuildSpecies | null;
  readonly subspecies: BuildSpecies | null;
  /** Unterarten, die zum gewählten Volk zur Wahl stehen */
  readonly subspeciesOptions: readonly Species[];
  readonly classes: readonly ResolvedClassLevels[];
  readonly background: BuildBackground | null;
  /** Die Merkmale aus Klassen, Volk, Hintergrund und Talenten samt Gewähltem – Grundlage für Wahl und Wirkung */
  readonly features: readonly CharacterFeature[];
  readonly catalog: BuildCatalog;
}

/** Bewegungsrate, wenn weder Volk noch Unterart eine nennen (freier Modus ohne Angabe) */
const DEFAULT_SPEED = 9;

export function resolveBuild(build: CharacterBuild, catalog: BuildCatalog): ResolvedBuild {
  return withScaledFeatures(unscaledBuild(build, catalog));
}

/**
 * Stufe und Attribute stehen erst mit dem ganzen Aufbau fest. Die Modifikatoren kommen aus den Attributswerten ohne
 * Gegenstände und Wirkungen.
 */
function withScaledFeatures(resolved: ResolvedBuild): ResolvedBuild {
  const scores = finalAbilityScores(resolved);
  const modifiers = mapScores((ability) => abilityModifier(scores[ability]));
  return {
    ...resolved,
    features: resolved.features.map((owned) => ({
      ...owned,
      feature: withChosenSpells(
        scaledFeature(owned.feature, { level: featureLevel(resolved, owned.feature), modifiers }),
        picksOfFeature(resolved.build, owned.feature.id),
      ),
    })),
  };
}

function unscaledBuild(build: CharacterBuild, catalog: BuildCatalog): ResolvedBuild {
  const species = resolveChoice(build.species, catalog.species);
  const parent = build.species?.source === 'compendium' ? byId(catalog.species, build.species.id) : null;
  return {
    build,
    species,
    subspecies: build.subspecies === null ? null : byId(catalog.species, build.subspecies.id),
    subspeciesOptions: parent === null ? [] : subspeciesOf(catalog.species, parent),
    classes: build.classes.map((levels) => {
      const { characterClass } = levels;
      const details = characterClass.source === 'compendium' ? byId(catalog.classes, characterClass.id) : null;
      return {
        characterClass: characterClass.source === 'custom' ? characterClass.entry : details,
        details,
        level: levels.level,
        subclass: levels.subclass,
        levelUps: levels.levelUps,
      };
    }),
    background: resolveChoice(build.background, catalog.backgrounds),
    features: characterFeatures(build, catalog, catalog.features),
    catalog,
  };
}

/** Die Stufe, mit der ein Merkmal rechnet: die seiner Klasse, sonst die Charakterstufe */
export function featureLevel(resolved: ResolvedBuild, feature: Pick<Feature, 'characterClass'>): number {
  const owner = resolved.classes.find(({ details }) => details !== null && details.key === feature.characterClass);
  return owner?.level ?? characterLevelOf(resolved.build);
}

function resolveChoice<T>(choice: BuildChoice<T> | null, entries: readonly (T & { readonly id: string })[]): T | null {
  if (choice === null) {
    return null;
  }
  return choice.source === 'custom' ? choice.entry : byId(entries, choice.id);
}

function byId<T extends { readonly id: string }>(entries: readonly T[], id: string): T | null {
  return entries.find((entry) => entry.id === id) ?? null;
}

/** Die Attributswerte samt Talenten der Stufenaufstiege */
export function finalAbilityScores(resolved: ResolvedBuild): AbilityScores {
  const origin = originAbilityScores(resolved);
  const increases = levelUpIncreases(resolved.build);
  return mapScores((ability) => origin[ability] + (increases[ability] ?? 0));
}

/** Grundwerte plus feste und gewählte Erhöhungen von Volk und Unterart plus die des Hintergrunds */
export function originAbilityScores(resolved: ResolvedBuild): AbilityScores {
  const { build } = resolved;
  const choiceAmount = speciesChoice(resolved)?.amount ?? 0;
  const increase = (ability: Ability) =>
    fixedSpeciesIncrease(resolved, ability) +
    (build.speciesIncreases.includes(ability) ? choiceAmount : 0) +
    (build.backgroundIncreases[ability] ?? 0);
  return mapScores((ability) => build.baseAbilityScores[ability] + increase(ability));
}

/** Was die Talente aller Stufenaufstiege zusammen an Attributswerten bringen */
export function levelUpIncreases(build: CharacterBuild): Partial<Record<Ability, number>> {
  return build.classes
    .flatMap(({ levelUps }) => levelUps.flatMap(({ feat }) => (feat === null ? [] : featIncreases(feat))))
    .reduce<Partial<Record<Ability, number>>>(
      (sum, [ability, amount]) => ({ ...sum, [ability]: (sum[ability] ?? 0) + amount }),
      {},
    );
}

/** Ein Attribut der Attributswerterhöhung bekommt +2, zwei je +1; ein anderes Talent höchstens +1. */
export function featIncreases(feat: LevelFeat): (readonly [Ability, number])[] {
  if (feat.kind === 'feat') {
    return feat.ability === null ? [] : [[feat.ability, 1]];
  }
  const amount = feat.abilities.length === 1 ? 2 : 1;
  return feat.abilities.map((ability) => [ability, amount] as const);
}

function mapScores(valueOf: (ability: Ability) => number): AbilityScores {
  return Object.fromEntries(ABILITIES.map((ability) => [ability, valueOf(ability)])) as Record<Ability, number>;
}

/** Die feste Erhöhung eines Attributs – wie beim Volk angegeben oder nach der optionalen Regel neu verteilt */
export function fixedSpeciesIncrease(resolved: ResolvedBuild, ability: Ability): number {
  const reassigned = resolved.build.reassignedSpeciesIncreases;
  return reassigned === null ? (speciesIncreasesAsGiven(resolved)[ability] ?? 0) : (reassigned[ability] ?? 0);
}

/** Die festen Erhöhungen von Volk und Unterart zusammen, so wie sie dort stehen (Elf + Hochelf: GES +2, INT +1) */
export function speciesIncreasesAsGiven(resolved: ResolvedBuild): Partial<Record<Ability, number>> {
  return ABILITIES.reduce<Partial<Record<Ability, number>>>((increases, ability) => {
    const amount = [resolved.species, resolved.subspecies].reduce(
      (sum, species) => sum + (species?.abilityScoreIncrease?.fixed[ability] ?? 0),
      0,
    );
    return amount === 0 ? increases : { ...increases, [ability]: amount };
  }, {});
}

/** Die freie Wahl bei der Attributswerterhöhung (Halbelf: zwei andere Attribute je +1) */
export function speciesChoice(resolved: ResolvedBuild): { readonly count: number; readonly amount: number } | null {
  return resolved.subspecies?.abilityScoreIncrease?.choice ?? resolved.species?.abilityScoreIncrease?.choice ?? null;
}

/** Fertigkeiten aus Hintergrund, Klassen, Merkmalen und weiteren Quellen, jede einmal */
export function skillProficienciesOf(resolved: ResolvedBuild): Skill[] {
  const { build, background } = resolved;
  const fromLevelUps = build.classes.flatMap(({ levelUps }) => levelUps.flatMap(({ skills }) => skills));
  return [
    ...new Set([
      ...(background?.skillProficiencies ?? []),
      ...build.classSkills,
      ...build.extraSkills,
      ...fromLevelUps,
      ...featureSkills(resolved),
    ]),
  ];
}

/** Aus der ersten Klasse, von Merkmalen gewährt oder gewählt (Widerstandsfähig), jeder einmal */
export function savingThrowProficienciesOf(resolved: ResolvedBuild): Ability[] {
  const first = resolved.classes[0]?.characterClass ?? null;
  return [
    ...new Set([
      ...(first?.savingThrows ?? []),
      ...resolved.features.flatMap(({ feature }) => feature.mechanics.grants.savingThrows),
      ...picksOfKind(resolved, 'savingThrows').flatMap((id) => ABILITIES.filter((ability) => ability === id)),
    ]),
  ];
}

/** Die Picks aller Wahlen dieser Art, als Kennungen */
function picksOfKind(resolved: ResolvedBuild, kind: 'skills' | 'savingThrows'): string[] {
  return resolved.features.flatMap(({ feature }) =>
    feature.choice?.source.kind === kind
      ? resolved.build.featureChoices
          .filter(({ featureId }) => featureId === feature.id)
          .flatMap(({ picks }) => picks.map(({ id }) => id))
      : [],
  );
}

/** Fest gewährte und über eine Fertigkeitswahl gewählte Fertigkeiten */
function featureSkills(resolved: ResolvedBuild): Skill[] {
  return [
    ...resolved.features.flatMap(({ feature }) => feature.mechanics.grants.skills ?? []),
    ...picksOfKind(resolved, 'skills').flatMap((id) => SKILLS.filter((skill) => skill === id)),
  ];
}

/**
 * Die Eingabe für `computeSheet`; null, solange keine Klasse gewählt ist. Auf Stufe 1 gibt es den vollen
 * Trefferwürfel, jede weitere Stufe den gewürfelten oder festen Wert.
 */
export function sheetInputOf(resolved: ResolvedBuild): SheetInput | null {
  const classes = resolved.classes.flatMap(({ characterClass, level, levelUps }) =>
    characterClass === null ? [] : [{ characterClass, level, levelUps }],
  );
  const [first] = classes;
  if (first === undefined) {
    return null;
  }
  const mechanics = mechanicsOf(resolved);
  return {
    abilityScores: finalAbilityScores(resolved),
    classes: classes.map(({ characterClass, level }) => ({
      name: characterClass.name,
      level,
      hitDie: characterClass.hitDie,
      ...(characterClass.spellcasting === null ? {} : { spellcasting: characterClass.spellcasting }),
    })),
    savingThrowProficiencies: savingThrowProficienciesOf(resolved),
    skillProficiencies: skillLevelsOf(resolved),
    baseSpeed: resolved.subspecies?.speed ?? resolved.species?.speed ?? DEFAULT_SPEED,
    hitPointBase: hitPointBase(classes),
    armorClassFormulas: [],
    armor: NO_ARMOR,
    features: [...mechanics.features, ...adjustmentFeatures(resolved.build.adjustments)],
    weaponEffects: mechanics.weaponEffects,
    resources: [...classResourcesOf(resolved), ...mechanics.resources],
    spellSources: spellSourcesOf(resolved),
    overrides: {},
  };
}

/** Talente mit Zauberwahl zaubern mit eigenem Attribut: „Eingeweihter der Magie (Kleriker)“ mit Weisheit */
function spellSourcesOf(resolved: ResolvedBuild): SpellSource[] {
  return resolved.features.flatMap(
    ({ feature }) =>
      spellSourceOf(feature, {
        picks: picksOfFeature(resolved.build, feature.id),
        classes: resolved.catalog.classes,
      }) ?? [],
  );
}

function picksOfFeature(build: CharacterBuild, featureId: string): readonly ChoicePick[] {
  return build.featureChoices.find((selection) => selection.featureId === featureId)?.picks ?? [];
}

function mechanicsOf(resolved: ResolvedBuild) {
  return featureMechanics(resolved.features, {
    levelOf: (feature) => featureLevel(resolved, feature),
    characterLevel: characterLevelOf(resolved.build),
  });
}

function classResourcesOf(resolved: ResolvedBuild) {
  return resolved.classes.flatMap(({ details, level }) =>
    details === null ? [] : classResourcesAt(details.resources, { level, table: details.table }),
  );
}

/** Geübt aus Hintergrund, Klassen und Talenten; Expertise verdoppelt. */
function skillLevelsOf(resolved: ResolvedBuild): Partial<Record<Skill, ProficiencyLevel>> {
  const expertise = expertiseSkills(resolved.features, resolved.build.featureChoices);
  return skillProficienciesOf(resolved).reduce<Partial<Record<Skill, ProficiencyLevel>>>(
    (all, skill) => ({ ...all, [skill]: expertise.includes(skill) ? 'expertise' : 'proficient' }),
    {},
  );
}

/** Nur die erste Stufe der ersten Klasse bringt den vollen Würfel; sonst zählt der Wurf oder der feste Wert. */
function hitPointBase(
  classes: readonly { characterClass: BuildClass; level: number; levelUps: readonly ClassLevelUp[] }[],
): number {
  return classes.reduce((sum, { characterClass, level, levelUps }, index) => {
    const { hitDie } = characterClass;
    const levels = Array.from({ length: level }, (_, offset) => offset + 1);
    const perLevel = (classLevel: number) =>
      index === 0 && classLevel === 1
        ? hitDie
        : (levelUps.find((levelUp) => levelUp.level === classLevel)?.hitPointRoll ?? fixedHitPointsPerLevel(hitDie));
    return sum + levels.reduce((classSum, classLevel) => classSum + perLevel(classLevel), 0);
  }, 0);
}
