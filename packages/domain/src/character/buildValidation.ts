import { ABILITIES, type Ability } from '../abilities/abilityScore';
import { choosesSkills } from '../compendium/feature';
import { abilityScoresFitMethod } from './abilityScoreGeneration';
import type { BuildBackground } from './characterBuild';
import { choiceComplete, choiceDemands } from './featureChoices';
import {
  fixedSpeciesIncrease,
  originAbilityScores,
  type ResolvedBuild,
  speciesChoice,
  speciesIncreasesAsGiven,
} from './resolvedBuild';

/** Die Schritte des Charakterbaus, denen ein Problem zugeordnet wird */
export const BUILD_STEPS = ['species', 'class', 'background', 'abilities', 'skills'] as const;
export type BuildStep = (typeof BUILD_STEPS)[number];

export const BUILD_PROBLEMS = {
  speciesMissing: 'species',
  subspeciesMissing: 'species',
  speciesIncreasesInvalid: 'species',
  classMissing: 'class',
  backgroundMissing: 'background',
  backgroundIncreasesInvalid: 'background',
  abilityScoresInvalid: 'abilities',
  abilityScoreAboveTwenty: 'abilities',
  classSkillsInvalid: 'skills',
  featureChoicesOpen: 'class',
  expertiseOpen: 'skills',
} as const satisfies Readonly<Record<string, BuildStep>>;

export type BuildProblem = keyof typeof BUILD_PROBLEMS;

/** Mit dem Hintergrund steigt kein Wert über 20 (Regeln 2024). */
const BACKGROUND_INCREASE_CAP = 20;

type Check = (resolved: ResolvedBuild) => readonly BuildProblem[];

const CHECKS: readonly Check[] = [
  speciesProblems,
  (resolved) => (unnamed(resolved.classes[0]?.characterClass ?? null) ? ['classMissing'] : []),
  backgroundProblems,
  ({ build }) =>
    abilityScoresFitMethod(build.abilityScoreMethod, build.baseAbilityScores) ? [] : ['abilityScoresInvalid'],
  classSkillProblems,
  choiceProblems,
];

/** Was am Aufbau noch fehlt oder nicht zu den Regeln passt; leer = der Charakter kann gespeichert werden */
export function buildProblems(resolved: ResolvedBuild): BuildProblem[] {
  return CHECKS.flatMap((check) => check(resolved));
}

export function problemsOfStep(problems: readonly BuildProblem[], step: BuildStep): BuildProblem[] {
  return problems.filter((problem) => BUILD_PROBLEMS[problem] === step);
}

/** Expertise und Fertigkeiten wählt man bei den Übungen, alle anderen Wahlen bei der Klasse. */
function choiceProblems(resolved: ResolvedBuild): BuildProblem[] {
  const open = choiceDemands(resolved).filter((demand) => !choiceComplete(demand));
  const expertise = (demand: (typeof open)[number]) => choosesSkills(demand.choice.source);
  return [
    ...(open.some((demand) => !expertise(demand)) ? (['featureChoicesOpen'] as const) : []),
    ...(open.some(expertise) ? (['expertiseOpen'] as const) : []),
  ];
}

/** Fehlt ein Eintrag, oder hat ein eigener (freier Modus) noch keinen Namen, ist er nicht gewählt. */
function unnamed(entry: { readonly name: string } | null): boolean {
  return entry === null || entry.name.trim() === '';
}

function speciesProblems(resolved: ResolvedBuild): BuildProblem[] {
  if (unnamed(resolved.species)) {
    return ['speciesMissing'];
  }
  const subspeciesMissing = resolved.subspeciesOptions.length > 0 && resolved.subspecies === null;
  return [
    ...(subspeciesMissing ? (['subspeciesMissing'] as const) : []),
    ...(speciesIncreasesValid(resolved) ? [] : (['speciesIncreasesInvalid'] as const)),
  ];
}

/** Jedes gewählte Attribut einmal, so viele wie erlaubt, keines mit fester Erhöhung („zwei andere“) */
function speciesIncreasesValid(resolved: ResolvedBuild): boolean {
  const chosen = resolved.build.speciesIncreases;
  const allowed = speciesChoice(resolved)?.count ?? 0;
  return (
    reassignmentValid(resolved) &&
    chosen.length === allowed &&
    new Set(chosen).size === chosen.length &&
    chosen.every((ability) => fixedSpeciesIncrease(resolved, ability) === 0)
  );
}

/** Neu verteilt werden nur dieselben Beträge – ein Attribut bekommt nie zwei davon (sonst stünde dort ihre Summe). */
function reassignmentValid(resolved: ResolvedBuild): boolean {
  const reassigned = resolved.build.reassignedSpeciesIncreases;
  if (reassigned === null) {
    return true;
  }
  const amounts = (increases: Partial<Record<Ability, number>>) =>
    ABILITIES.flatMap((ability) => {
      const amount = increases[ability] ?? 0;
      return amount === 0 ? [] : [amount];
    })
      .sort((a, b) => a - b)
      .join(',');
  return amounts(reassigned) === amounts(speciesIncreasesAsGiven(resolved));
}

function backgroundProblems(resolved: ResolvedBuild): BuildProblem[] {
  const { background, build } = resolved;
  if (background === null || unnamed(background)) {
    return ['backgroundMissing'];
  }
  if (!backgroundIncreasesValid(background, build.backgroundIncreases)) {
    return ['backgroundIncreasesInvalid'];
  }
  const scores = originAbilityScores(resolved);
  const raisedAboveCap = ABILITIES.some(
    (ability) => (build.backgroundIncreases[ability] ?? 0) > 0 && scores[ability] > BACKGROUND_INCREASE_CAP,
  );
  return raisedAboveCap ? ['abilityScoreAboveTwenty'] : [];
}

/** 2024: eines der drei Attribute +2 und ein anderes +1 oder alle drei +1; ohne Attribute keine Erhöhung */
function backgroundIncreasesValid(
  background: BuildBackground,
  increases: Readonly<Partial<Record<Ability, number>>>,
): boolean {
  const raised = ABILITIES.filter((ability) => (increases[ability] ?? 0) !== 0);
  if (background.abilityScores.length === 0) {
    return raised.length === 0;
  }
  const amounts = raised.map((ability) => increases[ability] ?? 0).sort((a, b) => a - b);
  const pattern = amounts.join(',');
  return (
    raised.every((ability) => background.abilityScores.includes(ability)) && (pattern === '1,2' || pattern === '1,1,1')
  );
}

/** So viele wie die Klasse verlangt, aus ihrer Liste, ohne die schon durch den Hintergrund geübten */
function classSkillProblems(resolved: ResolvedBuild): BuildProblem[] {
  const characterClass = resolved.classes[0]?.characterClass ?? null;
  if (characterClass === null) {
    return [];
  }
  const fromBackground = new Set(resolved.background?.skillProficiencies ?? []);
  const available = characterClass.skillChoice.options.filter((skill) => !fromBackground.has(skill));
  const chosen = resolved.build.classSkills;
  const valid =
    chosen.length === Math.min(characterClass.skillChoice.count, available.length) &&
    new Set(chosen).size === chosen.length &&
    chosen.every((skill) => available.includes(skill));
  return valid ? [] : ['classSkillsInvalid'];
}
