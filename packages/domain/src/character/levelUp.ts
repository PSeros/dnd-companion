import { ABILITIES, type Ability, type AbilityScores } from '../abilities/abilityScore';
import type { ClassDescription, FeatGrant, SkillChoice } from '../compendium/classDescription';
import type { Feature } from '../compendium/feature';
import type { Skill } from '../proficiency/skill';
import type {
  BuildCatalog,
  BuildClass,
  CharacterBuild,
  ClassLevelUp,
  FeatureSelection,
  LevelFeat,
} from './characterBuild';
import { choiceComplete, choiceDemands, picksOf, trimmedChoices, withSelection } from './featureChoices';
import { characterLevelOf, MAX_CHARACTER_LEVEL } from './characterLevel';
import { missingMulticlassAbilities, multiclassSkillChoice } from './multiclass';
import {
  type ClassDetails,
  featIncreases,
  finalAbilityScores,
  type ResolvedBuild,
  type ResolvedClassLevels,
  resolveBuild,
  skillProficienciesOf,
} from './resolvedBuild';

/** Welche Klasse die neue Stufe bekommt: eine vorhandene (Position im Aufbau) oder eine weitere aus dem Kompendium */
export type LevelUpTarget =
  | { readonly kind: 'existing'; readonly index: number }
  | { readonly kind: 'new'; readonly id: string; readonly name: string };

/** Die Entscheidungen eines Stufenaufstiegs */
export interface LevelUp {
  readonly target: LevelUpTarget;
  /** Gewürfelte Trefferpunkte ohne Konstitution; null = fester Wert */
  readonly hitPointRoll: number | null;
  /** Nur, wenn die Unterklasse mit dieser Stufe fällig wird */
  readonly subclass: string | null;
  /** Nur auf Stufen mit Attributswerterhöhung oder epischer Gabe */
  readonly feat: LevelFeat | null;
  /** Nur, wenn eine weitere Klasse eine Fertigkeit mitbringt */
  readonly skills: readonly Skill[];
  /** Was mit dieser Stufe zu Merkmalen gewählt oder getauscht wird (Kampfstil, Anrufungen …) */
  readonly featureChoices: readonly FeatureSelection[];
}

/** Was die neue Stufe verlangt */
export interface LevelUpDemands {
  readonly characterClass: BuildClass;
  /** null bei eigenen Klassen (freier Modus) */
  readonly details: ClassDetails | null;
  /** Die Klassenstufe, die erreicht wird */
  readonly classLevel: number;
  readonly subclass: boolean;
  readonly feat: FeatGrant | null;
  readonly skillChoice: SkillChoice | null;
}

export const LEVEL_UP_PROBLEMS = [
  'maximumLevel',
  'classUnavailable',
  'multiclassRequirement',
  'hitPointRollInvalid',
  'subclassMissing',
  'subclassInvalid',
  'featMissing',
  'featInvalid',
  'skillsInvalid',
  'featureChoicesOpen',
  'featureChoicesInvalid',
] as const;
export type LevelUpProblem = (typeof LEVEL_UP_PROBLEMS)[number];

/** Ohne Klassentabelle (eigene Klassen) kommen Talente auf den Stufen der meisten Klassen. */
const DEFAULT_FEAT_LEVELS = [4, 8, 12, 16, 19];

/** Höchstwert durch Talente: 20, mit einem Talent auf der Stufe der epischen Gabe 30 */
const FEAT_SCORE_CAP = 20;
const EPIC_BOON_SCORE_CAP = 30;

export function featGrantAt(details: Pick<ClassDescription, 'featLevels'> | null, level: number): FeatGrant | null {
  if (details === null) {
    return DEFAULT_FEAT_LEVELS.includes(level) ? 'abilityScoreImprovement' : null;
  }
  return details.featLevels.find((featLevel) => featLevel.level === level)?.grant ?? null;
}

/** null, wenn die Klasse nicht aufsteigen kann (unbekannte Position oder ein Eintrag fehlt im Kompendium) */
export function levelUpDemands(
  resolved: ResolvedBuild,
  target: LevelUpTarget,
  catalog: BuildCatalog,
): LevelUpDemands | null {
  if (target.kind === 'new') {
    const entry = catalog.classes.find((candidate) => candidate.id === target.id);
    return entry === undefined
      ? null
      : {
          characterClass: entry,
          details: entry,
          classLevel: 1,
          subclass: entry.subclassLevel <= 1,
          feat: featGrantAt(entry, 1),
          skillChoice: multiclassSkillChoice(entry),
        };
  }
  const current = resolved.classes[target.index];
  return current?.characterClass == null ? null : existingClassDemands(current, current.characterClass);
}

function existingClassDemands(current: ResolvedClassLevels, characterClass: BuildClass): LevelUpDemands {
  const { details } = current;
  const classLevel = current.level + 1;
  return {
    characterClass,
    details,
    classLevel,
    subclass: details !== null && current.subclass === null && classLevel >= details.subclassLevel,
    feat: featGrantAt(details, classLevel),
    skillChoice: null,
  };
}

interface CheckContext {
  readonly resolved: ResolvedBuild;
  readonly levelUp: LevelUp;
  readonly demands: LevelUpDemands;
  readonly catalog: BuildCatalog;
}

type Check = (context: CheckContext) => readonly LevelUpProblem[];

const CHECKS: readonly Check[] = [
  multiclassProblems,
  ({ levelUp, demands }) => (hitPointRollValid(levelUp.hitPointRoll, demands) ? [] : ['hitPointRollInvalid']),
  subclassProblems,
  featProblems,
  ({ resolved, levelUp, demands }) => (skillsValid(resolved, levelUp.skills, demands) ? [] : ['skillsInvalid']),
  choiceProblems,
];

/** Was am Stufenaufstieg fehlt oder nicht zu den Regeln passt; leer = er kann übernommen werden */
export function levelUpProblems(resolved: ResolvedBuild, levelUp: LevelUp, catalog: BuildCatalog): LevelUpProblem[] {
  if (characterLevelOf(resolved.build) >= MAX_CHARACTER_LEVEL) {
    return ['maximumLevel'];
  }
  const demands = levelUpDemands(resolved, levelUp.target, catalog);
  if (demands === null) {
    return ['classUnavailable'];
  }
  return CHECKS.flatMap((check) => check({ resolved, levelUp, demands, catalog }));
}

/** Eine weitere Klasse gibt es einmal; ihre Hauptattribute und die der bisherigen Klassen brauchen je 13. */
function multiclassProblems({ resolved, levelUp, catalog }: CheckContext): LevelUpProblem[] {
  const { target } = levelUp;
  if (target.kind === 'existing') {
    return [];
  }
  const taken = resolved.build.classes.some(
    ({ characterClass }) => characterClass.source === 'compendium' && characterClass.id === target.id,
  );
  if (taken) {
    return ['classUnavailable'];
  }
  return multiclassBlockers(resolved, target.id, catalog).length === 0 ? [] : ['multiclassRequirement'];
}

/** Die Klassen (neue und bisherige), deren Hauptattribute für die Kombination noch fehlen */
export function multiclassBlockers(
  resolved: ResolvedBuild,
  classId: string,
  catalog: BuildCatalog,
): { readonly className: string; readonly abilities: readonly Ability[] }[] {
  const scores = finalAbilityScores(resolved);
  const current = resolved.classes.flatMap(({ details, characterClass }) =>
    details === null || characterClass === null ? [] : [{ ...details, name: characterClass.name }],
  );
  const entry = catalog.classes.find((candidate) => candidate.id === classId);
  return [...(entry === undefined ? [] : [entry]), ...current].flatMap((candidate) => {
    const abilities = missingMulticlassAbilities(candidate, scores);
    return abilities.length === 0 ? [] : [{ className: candidate.name, abilities }];
  });
}

/** Eine Unterklasse nur, wenn sie mit dieser Stufe fällig wird – dann aber auch eine */
function subclassProblems({ levelUp, demands }: CheckContext): LevelUpProblem[] {
  if (!demands.subclass) {
    return levelUp.subclass === null ? [] : ['subclassInvalid'];
  }
  return (levelUp.subclass?.trim() ?? '') === '' ? ['subclassMissing'] : [];
}

function hitPointRollValid(roll: number | null, demands: LevelUpDemands): boolean {
  return roll === null || (Number.isInteger(roll) && roll >= 1 && roll <= demands.characterClass.hitDie);
}

function featProblems({ resolved, levelUp, demands, catalog }: CheckContext): LevelUpProblem[] {
  const { feat } = levelUp;
  if (demands.feat === null) {
    return feat === null ? [] : ['featInvalid'];
  }
  if (feat === null) {
    return ['featMissing'];
  }
  const context = {
    scores: finalAbilityScores(resolved),
    cap: featScoreCap(feat, demands.feat),
    options: featAbilityOptions(feat, catalog.features),
  };
  return featValid(feat, context) ? [] : ['featInvalid'];
}

interface FeatContext {
  readonly scores: AbilityScores;
  readonly cap: number;
  /** Was das Talent heben darf */
  readonly options: readonly Ability[];
}

/**
 * Ein oder zwei verschiedene Attribute bzw. eins, das das Talent erlaubt – Pflicht, solange eins davon unter der Grenze
 * liegt; kein Wert steigt über die Grenze.
 */
function featValid(feat: LevelFeat, context: FeatContext): boolean {
  const abilities = chosenAbilities(feat);
  return (
    featShapeValid(feat, abilities) &&
    abilities.every((ability) => context.options.includes(ability)) &&
    (abilities.length > 0 || context.options.every((ability) => context.scores[ability] >= context.cap)) &&
    featIncreases(feat).every(([ability, amount]) => context.scores[ability] + amount <= context.cap)
  );
}

function chosenAbilities(feat: LevelFeat): readonly Ability[] {
  if (feat.kind === 'abilityScoreImprovement') {
    return feat.abilities;
  }
  return feat.ability === null ? [] : [feat.ability];
}

function featShapeValid(feat: LevelFeat, abilities: readonly Ability[]): boolean {
  const allowed = feat.kind === 'abilityScoreImprovement' ? [1, 2] : [0, 1];
  return (
    (feat.kind === 'abilityScoreImprovement' || feat.id.trim() !== '') &&
    allowed.includes(abilities.length) &&
    new Set(abilities).size === abilities.length
  );
}

/** Welche Attribute das Talent heben darf: die Attributswerterhöhung jedes, ein Talent nur seine (Halbtalente) */
export function featAbilityOptions(
  feat: LevelFeat,
  feats: readonly Pick<Feature, 'id' | 'abilityIncrease'>[],
): readonly Ability[] {
  if (feat.kind === 'abilityScoreImprovement') {
    return ABILITIES;
  }
  return feats.find((entry) => entry.id === feat.id)?.abilityIncrease ?? [];
}

/** Höchstwert, bis zu dem ein Talent Attribute hebt: 20, ein Talent auf der Stufe der epischen Gabe bis 30 */
export function featScoreCap(feat: LevelFeat, grant: FeatGrant): number {
  return feat.kind === 'feat' && grant === 'epicBoon' ? EPIC_BOON_SCORE_CAP : FEAT_SCORE_CAP;
}

/**
 * Nach dem Aufstieg ist jede Wahl vollständig; getauscht wird höchstens eine Option je Merkmal, das Tauschen erlaubt,
 * bei allen anderen bleibt das Gewählte.
 */
function choiceProblems({ resolved, levelUp, catalog }: CheckContext): LevelUpProblem[] {
  const after = resolveBuild(withLevelUp(resolved.build, levelUp), catalog);
  const demands = choiceDemands(after);
  const swapsValid = levelUp.featureChoices.every((selection) => {
    const removed = picksOf(resolved.build, selection.featureId).filter(
      (pick) => !selection.picks.some((kept) => kept.id === pick.id),
    );
    const demand = demands.find(({ feature }) => feature.id === selection.featureId);
    return demand !== undefined && removed.length <= (demand.choice.swappable ? 1 : 0);
  });
  if (!swapsValid) {
    return ['featureChoicesInvalid'];
  }
  return demands.every(choiceComplete) ? [] : ['featureChoicesOpen'];
}

/** So viele wie verlangt, aus der Liste, ohne bereits geübte; ohne Wahl keine */
function skillsValid(resolved: ResolvedBuild, skills: readonly Skill[], demands: LevelUpDemands): boolean {
  const choice = demands.skillChoice;
  if (choice === null) {
    return skills.length === 0;
  }
  const known = new Set(skillProficienciesOf(resolved));
  const available = choice.options.filter((skill) => !known.has(skill));
  return (
    skills.length === Math.min(choice.count, available.length) &&
    new Set(skills).size === skills.length &&
    skills.every((skill) => available.includes(skill))
  );
}

/** Der Aufbau nach dem Aufstieg; geprüft wird vorher mit `levelUpProblems`. */
export function withLevelUp(build: CharacterBuild, levelUp: LevelUp): CharacterBuild {
  return levelUp.featureChoices.reduce(withSelection, withClassLevel(build, levelUp));
}

function withClassLevel(build: CharacterBuild, levelUp: LevelUp): CharacterBuild {
  const { target } = levelUp;
  if (target.kind === 'new') {
    const added = {
      characterClass: { source: 'compendium', id: target.id, name: target.name } as const,
      level: 1,
      subclass: levelUp.subclass,
      levelUps: [recordOf(levelUp, 1)],
    };
    return { ...build, classes: [...build.classes, added] };
  }
  return {
    ...build,
    classes: build.classes.map((levels, index) =>
      index === target.index
        ? {
            ...levels,
            level: levels.level + 1,
            subclass: levelUp.subclass ?? levels.subclass,
            levelUps: [...levels.levelUps, recordOf(levelUp, levels.level + 1)],
          }
        : levels,
    ),
  };
}

function recordOf(levelUp: LevelUp, level: number): ClassLevelUp {
  return { level, hitPointRoll: levelUp.hitPointRoll, feat: levelUp.feat, skills: levelUp.skills };
}

/** Die erste Stufe der ersten Klasse bleibt immer; eine weitere Klasse auf Stufe 1 fällt ganz weg. */
export function canTakeBackLevel(build: CharacterBuild, index: number): boolean {
  const levels = build.classes[index];
  return levels !== undefined && (index > 0 || levels.level > 1);
}

/** Nimmt die höchste Stufe einer Klasse zurück – samt ihrer Entscheidungen und einer zu früh gewählten Unterklasse. */
export function withoutLastLevel(resolved: ResolvedBuild, index: number): CharacterBuild {
  const { build } = resolved;
  const levels = build.classes[index];
  if (levels === undefined || !canTakeBackLevel(build, index)) {
    return build;
  }
  if (levels.level === 1) {
    const classes = build.classes.filter((_, position) => position !== index);
    return trimmedChoices(resolveBuild({ ...build, classes }, resolved.catalog));
  }
  const level = levels.level - 1;
  const subclassLevel = resolved.classes[index]?.details?.subclassLevel ?? 1;
  const lowered = {
    ...levels,
    level,
    subclass: level < subclassLevel ? null : levels.subclass,
    levelUps: levels.levelUps.filter((levelUp) => levelUp.level <= level),
  };
  const classes = build.classes.map((entry, position) => (position === index ? lowered : entry));
  return trimmedChoices(resolveBuild({ ...build, classes }, resolved.catalog));
}
