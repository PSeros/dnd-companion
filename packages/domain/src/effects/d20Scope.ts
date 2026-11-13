import type { Ability } from '../abilities/abilityScore';
import { CONDITION_KEYS, type ConditionKey } from '../compendium/condition';
import type { Skill } from '../proficiency/skill';

export const D20_TESTS = ['attackRoll', 'abilityCheck', 'savingThrow', 'initiative'] as const;
export type D20TestKind = (typeof D20_TESTS)[number];

const OTHER_THREATS = [
  'poison',
  'magic',
  'spells',
  'concentration',
  'traps',
  'secretDoors',
  'disguise',
  'visibleEffects',
  'magicalPlants',
  'gases',
  'dragonBreath',
  'extremeCold',
  'sight',
  'climbing',
  'swimming',
  'jumping',
  'breakingDoors',
  'examining',
  'silentMovement',
  'sphereOfAnnihilation',
] as const;

/** Kreaturenarten, gegen die etwas gilt; auch für Zusatzschaden am Angriff (Drachentöter) */
export const CREATURE_THREATS = [
  'fiendsAndUndead',
  'undead',
  'demons',
  'dragons',
  'giants',
  'constructs',
  'elementals',
  'dwarves',
] as const;
export type CreatureThreat = (typeof CREATURE_THREATS)[number];

/** Wogegen oder wobei ein bedingter Wurf gilt: ein Zustand, eine Kreaturenart oder eine der übrigen Quellen */
export type D20Threat = Exclude<ConditionKey, 'exhaustion'> | (typeof OTHER_THREATS)[number] | CreatureThreat;

export const D20_THREATS: readonly D20Threat[] = [
  ...CONDITION_KEYS.filter((key): key is Exclude<ConditionKey, 'exhaustion'> => key !== 'exhaustion'),
  ...OTHER_THREATS,
  ...CREATURE_THREATS,
];

/** Für welche W20-Prüfungen eine Änderung gilt. Fehlende Felder schränken nicht ein: `{}` = alle. */
export interface D20Scope {
  readonly test?: D20TestKind;
  readonly ability?: Ability;
  readonly skill?: Skill;
  /** Gilt nur gegen das hier (Vorteil gegen Gift): Der Bogen nennt es als Hinweis und rechnet es nicht ein. */
  readonly against?: D20Threat;
}

/** Eine konkrete W20-Prüfung, für die Modifikatoren gesammelt werden. */
export type D20Test =
  | { readonly test: 'attackRoll'; readonly ability?: Ability }
  | { readonly test: 'abilityCheck'; readonly ability: Ability; readonly skill?: Skill }
  | { readonly test: 'savingThrow'; readonly ability: Ability }
  | { readonly test: 'initiative' };

interface Matchable {
  readonly kinds: readonly D20TestKind[];
  readonly ability?: Ability;
  readonly skill?: Skill;
}

export function scopeApplies(scope: D20Scope, test: D20Test): boolean {
  return scope.against === undefined && scopeMatches(scope, test);
}

/** Ein bedingter Wurf, der zu dieser Prüfung passt und darum als Hinweis dabeisteht */
export function scopeAppliesAgainst(scope: D20Scope, test: D20Test): boolean {
  return scope.against !== undefined && scopeMatches(scope, test);
}

function scopeMatches(scope: D20Scope, test: D20Test): boolean {
  const target = matchable(test);
  return (
    (scope.test === undefined || target.kinds.includes(scope.test)) &&
    (scope.ability === undefined || scope.ability === target.ability) &&
    (scope.skill === undefined || scope.skill === target.skill)
  );
}

/** Initiative ist ein Geschicklichkeitswurf: Was für Attributswürfe (GES) gilt, gilt auch für sie. */
function matchable(test: D20Test): Matchable {
  switch (test.test) {
    case 'initiative':
      return { kinds: ['initiative', 'abilityCheck'], ability: 'dexterity' };
    case 'abilityCheck':
      return {
        kinds: ['abilityCheck'],
        ability: test.ability,
        ...(test.skill === undefined ? {} : { skill: test.skill }),
      };
    default:
      return { kinds: [test.test], ...(test.ability === undefined ? {} : { ability: test.ability }) };
  }
}
