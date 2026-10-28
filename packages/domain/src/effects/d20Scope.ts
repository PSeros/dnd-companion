import type { Ability } from '../abilities/abilityScore';
import type { Skill } from '../proficiency/skill';

export const D20_TESTS = ['attackRoll', 'abilityCheck', 'savingThrow', 'initiative'] as const;
export type D20TestKind = (typeof D20_TESTS)[number];

/** Für welche W20-Prüfungen eine Änderung gilt. Fehlende Felder schränken nicht ein: `{}` = alle. */
export interface D20Scope {
  readonly test?: D20TestKind;
  readonly ability?: Ability;
  readonly skill?: Skill;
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
