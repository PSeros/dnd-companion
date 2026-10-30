import { ABILITIES, type Ability, type AbilityScores } from '../abilities/abilityScore';
import type { Background } from '../compendium/background';
import type { ClassDescription } from '../compendium/classDescription';
import { type Species, subspeciesOf } from '../compendium/species';
import type { ProficiencyLevel } from '../proficiency/proficiencyLevel';
import type { Skill } from '../proficiency/skill';
import type { SheetInput } from '../sheet/sheetInput';
import type { BuildBackground, BuildChoice, BuildClass, BuildSpecies, CharacterBuild } from './characterBuild';
import { classResourcesAt } from './classResources';
import { fixedHitPointsPerLevel } from './hitDice';

/** Die Kompendium-Einträge einer Regelversion, aus denen gewählt wird */
export interface BuildCatalog {
  readonly classes: readonly ClassDescription[];
  readonly species: readonly Species[];
  readonly backgrounds: readonly Background[];
}

/** Was nur Klassen aus dem Kompendium mitbringen: Tabelle, Ressourcen und wie sie Zauber vorbereiten */
export type ClassDetails = Pick<ClassDescription, 'key' | 'table' | 'resources' | 'spellPreparation'>;

export interface ResolvedClassLevels {
  /** null, wenn der Eintrag im Kompendium fehlt (etwa ein entferntes Paket) */
  readonly characterClass: BuildClass | null;
  /** null bei eigenen Klassen (freier Modus) und fehlenden Einträgen */
  readonly details: ClassDetails | null;
  readonly level: number;
  readonly subclass: string | null;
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
}

/** Bewegungsrate, wenn weder Volk noch Unterart eine nennen (freier Modus ohne Angabe) */
const DEFAULT_SPEED = 9;

export function resolveBuild(build: CharacterBuild, catalog: BuildCatalog): ResolvedBuild {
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
      };
    }),
    background: resolveChoice(build.background, catalog.backgrounds),
  };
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

/** Grundwerte plus feste und gewählte Erhöhungen von Volk und Unterart plus die des Hintergrunds */
export function finalAbilityScores(resolved: ResolvedBuild): AbilityScores {
  const { build } = resolved;
  const choiceAmount = speciesChoice(resolved)?.amount ?? 0;
  const increase = (ability: Ability) =>
    fixedSpeciesIncrease(resolved, ability) +
    (build.speciesIncreases.includes(ability) ? choiceAmount : 0) +
    (build.backgroundIncreases[ability] ?? 0);
  return Object.fromEntries(
    ABILITIES.map((ability) => [ability, build.baseAbilityScores[ability] + increase(ability)]),
  ) as Record<Ability, number>;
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

/** Fertigkeiten aus Hintergrund, Klasse und weiteren Quellen, jede einmal */
export function skillProficienciesOf(resolved: ResolvedBuild): Skill[] {
  const { build, background } = resolved;
  return [...new Set([...(background?.skillProficiencies ?? []), ...build.classSkills, ...build.extraSkills])];
}

/**
 * Die Eingabe für `computeSheet`; null, solange keine Klasse gewählt ist. Auf Stufe 1 gibt es den vollen
 * Trefferwürfel, jede weitere Stufe den festen Wert (Würfeln kommt mit dem Stufenaufstieg).
 */
export function sheetInputOf(resolved: ResolvedBuild): SheetInput | null {
  const classes = resolved.classes.flatMap(({ characterClass, level }) =>
    characterClass === null ? [] : [{ characterClass, level }],
  );
  const [first] = classes;
  if (first === undefined) {
    return null;
  }
  return {
    abilityScores: finalAbilityScores(resolved),
    classes: classes.map(({ characterClass, level }) => ({
      name: characterClass.name,
      level,
      hitDie: characterClass.hitDie,
      ...(characterClass.spellcasting === null ? {} : { spellcasting: characterClass.spellcasting }),
    })),
    savingThrowProficiencies: first.characterClass.savingThrows,
    skillProficiencies: proficient(skillProficienciesOf(resolved)),
    baseSpeed: resolved.subspecies?.speed ?? resolved.species?.speed ?? DEFAULT_SPEED,
    hitPointBase: hitPointBase(classes),
    armorClassFormulas: [],
    features: [],
    resources: resolved.classes.flatMap(({ details, level }) =>
      details === null ? [] : classResourcesAt(details.resources, { level, table: details.table }),
    ),
    overrides: {},
  };
}

function proficient(skills: readonly Skill[]): Partial<Record<Skill, ProficiencyLevel>> {
  return skills.reduce<Partial<Record<Skill, ProficiencyLevel>>>(
    (all, skill) => ({ ...all, [skill]: 'proficient' }),
    {},
  );
}

function hitPointBase(classes: readonly { characterClass: BuildClass; level: number }[]): number {
  return classes.reduce((sum, { characterClass, level }, index) => {
    const fixed = fixedHitPointsPerLevel(characterClass.hitDie);
    return sum + (index === 0 ? characterClass.hitDie + (level - 1) * fixed : level * fixed);
  }, 0);
}
