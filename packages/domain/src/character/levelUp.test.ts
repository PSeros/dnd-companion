import { describe, expect, it } from 'vitest';
import type { Ability } from '../abilities/abilityScore';
import type { ClassDescription } from '../compendium/classDescription';
import { type Feature, NO_MECHANICS } from '../compendium/feature';
import { rulesetFor } from '../ruleset/rulesetFor';
import { computeSheet } from '../sheet/computeSheet';
import { type CharacterBuild, EMPTY_BUILD } from './characterBuild';
import { freshCharacterState } from './characterState';
import {
  canTakeBackLevel,
  type LevelUp,
  levelUpDemands,
  levelUpProblems,
  multiclassBlockers,
  withLevelUp,
  withoutLastLevel,
} from './levelUp';
import type { BuildCatalog } from './characterBuild';
import { finalAbilityScores, resolveBuild, sheetInputOf, skillProficienciesOf } from './resolvedBuild';

const aClass = (changes: Partial<ClassDescription> & Pick<ClassDescription, 'name' | 'key'>): ClassDescription => ({
  id: `2014:${changes.name.toLowerCase()}`,
  slug: changes.name.toLowerCase(),
  source: 'srd51',
  edition: '2014',
  hitDie: 8,
  primaryAbilities: [],
  savingThrows: [],
  skillChoice: { count: 2, options: [] },
  armorTraining: null,
  weaponProficiencies: 'Einfache Waffen',
  toolProficiencies: null,
  startingEquipment: '',
  spellcasting: null,
  spellPreparation: null,
  resources: [],
  subclassLevel: 3,
  featLevels: [],
  table: { columns: [], rows: [] },
  ...changes,
});

/** Werte wie im SRD 5.1 */
const DRUID = aClass({
  name: 'Druide',
  key: 'druid',
  primaryAbilities: ['wisdom'],
  subclassLevel: 2,
  featLevels: [
    { level: 4, grant: 'abilityScoreImprovement' },
    { level: 8, grant: 'abilityScoreImprovement' },
  ],
});
const FIGHTER = aClass({ name: 'Kämpfer', key: 'fighter', hitDie: 10, primaryAbilities: ['strength', 'dexterity'] });
const MONK = aClass({ name: 'Mönch', key: 'monk', primaryAbilities: ['dexterity', 'wisdom'] });
const ROGUE = aClass({
  name: 'Schurke',
  key: 'rogue',
  primaryAbilities: ['dexterity'],
  skillChoice: { count: 4, options: ['acrobatics', 'stealth', 'perception'] },
});

const CATALOG: BuildCatalog = { classes: [DRUID, FIGHTER, MONK, ROGUE], species: [], backgrounds: [], features: [] };

const aFeat = (name: string, abilityIncrease: readonly Ability[]): Feature => ({
  id: `2014:${name.toLowerCase()}`,
  slug: name.toLowerCase(),
  source: 'srd51',
  edition: '2014',
  name,
  kind: 'feat',
  origin: '',
  characterClass: null,
  species: null,
  level: null,
  featCategory: 'general',
  prerequisite: null,
  abilityIncrease,
  description: '',
  ...NO_MECHANICS,
});
const ALERT = aFeat('Aufmerksam', []);
const GRAPPLER = aFeat('Ringer', ['strength', 'dexterity']);
const CATALOG_WITH_FEATS: BuildCatalog = { ...CATALOG, features: [ALERT, GRAPPLER] };

const druidAt = (level: number, changes: Partial<CharacterBuild['classes'][number]> = {}): CharacterBuild => ({
  ...EMPTY_BUILD,
  abilityScoreMethod: 'manual',
  baseAbilityScores: { strength: 8, dexterity: 14, constitution: 14, intelligence: 10, wisdom: 16, charisma: 11 },
  classSkills: ['perception'],
  classes: [
    {
      characterClass: { source: 'compendium', id: DRUID.id, name: DRUID.name },
      level,
      subclass: level >= 2 ? 'Zirkel des Landes' : null,
      levelUps: [],
      ...changes,
    },
  ],
});

const resolve = (build: CharacterBuild) => resolveBuild(build, CATALOG);

const levelUp = (changes: Partial<LevelUp> = {}): LevelUp => ({
  target: { kind: 'existing', index: 0 },
  hitPointRoll: null,
  subclass: null,
  feat: null,
  skills: [],
  featureChoices: [],
  ...changes,
});

const asNew = (entry: ClassDescription) => ({ kind: 'new', id: entry.id, name: entry.name }) as const;

const hitPointMaximum = (build: CharacterBuild) => {
  const input = sheetInputOf(resolve(build));
  return input === null ? null : computeSheet(input, freshCharacterState(0), rulesetFor('2014')).hitPoints.maximum;
};

describe('levelUpDemands', () => {
  it('Given eine Druidin der Stufe 3, When sie aufsteigt, Then verlangt Stufe 4 ein Talent', () => {
    const demands = levelUpDemands(resolve(druidAt(3)), { kind: 'existing', index: 0 }, CATALOG);

    expect(demands).toMatchObject({ classLevel: 4, subclass: false, feat: 'abilityScoreImprovement' });
  });

  it('Given eine Druidin der Stufe 1, When sie aufsteigt, Then wird mit Stufe 2 die Unterklasse fällig', () => {
    const demands = levelUpDemands(resolve(druidAt(1)), { kind: 'existing', index: 0 }, CATALOG);

    expect(demands).toMatchObject({ classLevel: 2, subclass: true, feat: null });
  });

  it('Given eine Druidin, When sie Schurke wird, Then bringt die neue Klasse eine Fertigkeit aus ihrer Liste mit', () => {
    const demands = levelUpDemands(resolve(druidAt(3)), asNew(ROGUE), CATALOG);

    expect(demands?.skillChoice).toEqual({ count: 1, options: ['acrobatics', 'stealth', 'perception'] });
  });
});

describe('levelUpProblems', () => {
  it('Given eine Druidin mit Stärke 8, When sie Kämpfer wird, Then genügt Geschicklichkeit 14', () => {
    const problems = levelUpProblems(resolve(druidAt(3, { level: 2 })), levelUp({ target: asNew(FIGHTER) }), CATALOG);

    expect(problems).toEqual([]);
  });

  it('Given eine Druidin mit Weisheit 12, When sie Mönch werden will, Then fehlt die Voraussetzung', () => {
    const build = { ...druidAt(2), baseAbilityScores: { ...druidAt(2).baseAbilityScores, wisdom: 12 } };

    const problems = levelUpProblems(resolve(build), levelUp({ target: asNew(MONK) }), CATALOG);

    expect(problems).toEqual(['multiclassRequirement']);
  });

  it('Given einen Wurf über dem Trefferwürfel, When geprüft wird, Then ist er ungültig', () => {
    const problems = levelUpProblems(resolve(druidAt(2)), levelUp({ hitPointRoll: 9 }), CATALOG);

    expect(problems).toEqual(['hitPointRollInvalid']);
  });

  it('Given Stufe 4 ohne Talent, When geprüft wird, Then fehlt es', () => {
    const problems = levelUpProblems(resolve(druidAt(3)), levelUp(), CATALOG);

    expect(problems).toEqual(['featMissing']);
  });

  it('Given eine Attributswerterhöhung auf drei Attribute, When geprüft wird, Then ist sie ungültig', () => {
    const feat = { kind: 'abilityScoreImprovement', abilities: ['wisdom', 'dexterity', 'charisma'] } as const;

    const problems = levelUpProblems(resolve(druidAt(3)), levelUp({ feat }), CATALOG);

    expect(problems).toEqual(['featInvalid']);
  });

  it('Given Weisheit 20, When sie um 2 steigen soll, Then ginge sie über 20', () => {
    const build = { ...druidAt(3), baseAbilityScores: { ...druidAt(3).baseAbilityScores, wisdom: 20 } };
    const feat = { kind: 'abilityScoreImprovement', abilities: ['wisdom'] } as const;

    const problems = levelUpProblems(resolve(build), levelUp({ feat }), CATALOG);

    expect(problems).toEqual(['featInvalid']);
  });

  it('Given ein Talent ohne Erhöhung, When damit ein Attribut steigen soll, Then ist es ungültig', () => {
    const feat = { kind: 'feat', id: ALERT.id, name: ALERT.name, ability: 'wisdom' } as const;

    const problems = levelUpProblems(resolve(druidAt(3)), levelUp({ feat }), CATALOG_WITH_FEATS);

    expect(problems).toEqual(['featInvalid']);
  });

  it('Given ein Talent für Stärke oder Geschicklichkeit, When Weisheit steigen soll, Then ist es ungültig', () => {
    const feat = { kind: 'feat', id: GRAPPLER.id, name: GRAPPLER.name, ability: 'wisdom' } as const;

    const problems = levelUpProblems(resolve(druidAt(3)), levelUp({ feat }), CATALOG_WITH_FEATS);

    expect(problems).toEqual(['featInvalid']);
  });

  it('Given ein Talent für Stärke oder Geschicklichkeit, When Geschicklichkeit steigt, Then passt es', () => {
    const feat = { kind: 'feat', id: GRAPPLER.id, name: GRAPPLER.name, ability: 'dexterity' } as const;

    const problems = levelUpProblems(resolve(druidAt(3)), levelUp({ feat }), CATALOG_WITH_FEATS);

    expect(problems).toEqual([]);
  });

  it('Given ein Talent mit Erhöhung, When kein Attribut gewählt ist, Then ist es ungültig', () => {
    const feat = { kind: 'feat', id: GRAPPLER.id, name: GRAPPLER.name, ability: null } as const;

    const problems = levelUpProblems(resolve(druidAt(3)), levelUp({ feat }), CATALOG_WITH_FEATS);

    expect(problems).toEqual(['featInvalid']);
  });

  it('Given Stärke und Geschicklichkeit auf 20, When das Talent ohne Attribut kommt, Then passt es', () => {
    const scores = { ...druidAt(3).baseAbilityScores, strength: 20, dexterity: 20 };
    const feat = { kind: 'feat', id: GRAPPLER.id, name: GRAPPLER.name, ability: null } as const;

    const problems = levelUpProblems(
      resolve({ ...druidAt(3), baseAbilityScores: scores }),
      levelUp({ feat }),
      CATALOG_WITH_FEATS,
    );

    expect(problems).toEqual([]);
  });

  it('Given ein Talent ohne Erhöhung, When kein Attribut gewählt ist, Then passt es', () => {
    const feat = { kind: 'feat', id: ALERT.id, name: ALERT.name, ability: null } as const;

    const problems = levelUpProblems(resolve(druidAt(3)), levelUp({ feat }), CATALOG_WITH_FEATS);

    expect(problems).toEqual([]);
  });

  it('Given Stufe 2 ohne Unterklasse, When geprüft wird, Then fehlt sie', () => {
    const problems = levelUpProblems(resolve(druidAt(1)), levelUp(), CATALOG);

    expect(problems).toEqual(['subclassMissing']);
  });

  it('Given den Wechsel zum Schurken ohne Fertigkeit, When geprüft wird, Then fehlt die Fertigkeit', () => {
    const problems = levelUpProblems(resolve(druidAt(3)), levelUp({ target: asNew(ROGUE) }), CATALOG);

    expect(problems).toEqual(['skillsInvalid']);
  });

  it('Given Stufe 20, When geprüft wird, Then gibt es keine weitere Stufe', () => {
    const problems = levelUpProblems(resolve(druidAt(20)), levelUp(), CATALOG);

    expect(problems).toEqual(['maximumLevel']);
  });
});

describe('multiclassBlockers', () => {
  it('Given eine Druidin mit Weisheit 12, When sie Mönch werden will, Then fehlen Weisheit für Mönch und Druide', () => {
    const build = { ...druidAt(2), baseAbilityScores: { ...druidAt(2).baseAbilityScores, wisdom: 12 } };

    const blockers = multiclassBlockers(resolve(build), MONK.id, CATALOG);

    expect(blockers).toEqual([
      { className: 'Mönch', abilities: ['wisdom'] },
      { className: 'Druide', abilities: ['wisdom'] },
    ]);
  });
});

describe('withLevelUp', () => {
  it('Given eine Attributswerterhöhung auf Weisheit, When aufgestiegen wird, Then steigt Weisheit um 2', () => {
    const feat = { kind: 'abilityScoreImprovement', abilities: ['wisdom'] } as const;

    const build = withLevelUp(druidAt(3), levelUp({ feat }));

    expect(finalAbilityScores(resolve(build)).wisdom).toBe(18);
  });

  it('Given zwei Attribute, When aufgestiegen wird, Then steigen beide um 1', () => {
    const feat = { kind: 'abilityScoreImprovement', abilities: ['wisdom', 'dexterity'] } as const;

    const scores = finalAbilityScores(resolve(withLevelUp(druidAt(3), levelUp({ feat }))));

    expect([scores.wisdom, scores.dexterity]).toEqual([17, 15]);
  });

  it('Given einen Wurf von 2, When aufgestiegen wird, Then zählt der Wurf statt des festen Werts', () => {
    const build = withLevelUp(druidAt(1), levelUp({ hitPointRoll: 2, subclass: 'Zirkel des Mondes' }));

    expect(hitPointMaximum(build)).toBe(14);
  });

  it('Given eine Druidin, When sie Schurke wird, Then beginnt die neue Klasse auf Stufe 1 mit ihrer Fertigkeit', () => {
    const build = withLevelUp(druidAt(3), levelUp({ target: asNew(ROGUE), skills: ['stealth'] }));

    expect([build.classes[1]?.level, skillProficienciesOf(resolve(build))]).toEqual([1, ['perception', 'stealth']]);
  });

  it('Given eine Druidin der Stufe 3, When sie Kämpfer wird, Then bringt dessen erste Stufe nur den festen Wert', () => {
    const build = withLevelUp(druidAt(3), levelUp({ target: asNew(FIGHTER) }));

    expect(hitPointMaximum(build)).toBe(32);
  });
});

describe('withoutLastLevel', () => {
  it('Given eine Druidin der Stufe 2, When die Stufe zurückgenommen wird, Then fällt die Unterklasse mit weg', () => {
    const build = withLevelUp(druidAt(1), levelUp({ subclass: 'Zirkel des Mondes', hitPointRoll: 3 }));

    const lowered = withoutLastLevel(resolve(build), 0);

    expect(lowered.classes).toEqual([
      {
        characterClass: { source: 'compendium', id: DRUID.id, name: DRUID.name },
        level: 1,
        subclass: null,
        levelUps: [],
      },
    ]);
  });

  it('Given eine weitere Klasse auf Stufe 1, When ihre Stufe zurückgenommen wird, Then fällt sie ganz weg', () => {
    const build = withLevelUp(druidAt(3), levelUp({ target: asNew(FIGHTER) }));

    const lowered = withoutLastLevel(resolve(build), 1);

    expect(lowered.classes.map(({ characterClass }) => characterClass)).toEqual([
      { source: 'compendium', id: DRUID.id, name: DRUID.name },
    ]);
  });

  it('Given die erste Klasse auf Stufe 1, When gefragt wird, Then lässt sich die Stufe nicht zurücknehmen', () => {
    const possible = canTakeBackLevel(druidAt(1), 0);

    expect(possible).toBe(false);
  });
});
