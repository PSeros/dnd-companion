import { describe, expect, it } from 'vitest';
import { NO_ARMOR, type WornArmor } from '../armor/wornArmor';
import type { ClassDescription } from '../compendium/classDescription';
import { NO_ENTRY_MECHANICS } from '../compendium/entryMechanics';
import type { Feature } from '../compendium/feature';
import type { Species } from '../compendium/species';
import { rulesetFor } from '../ruleset/rulesetFor';
import { computeSheet } from '../sheet/computeSheet';
import { buildProblems } from './buildValidation';
import { type BuildCatalog, type CharacterBuild, EMPTY_BUILD } from './characterBuild';
import { freshCharacterState } from './characterState';
import { withAdjustment } from './customAdjustments';
import { choiceDemands } from './featureChoices';
import { type LevelUp, levelUpProblems, withoutLastLevel } from './levelUp';
import { resolveBuild, sheetInputOf } from './resolvedBuild';

const aFeature = (changes: Partial<Feature> & Pick<Feature, 'name'>): Feature => ({
  id: `2014:${changes.name.toLowerCase()}`,
  slug: changes.name.toLowerCase(),
  source: 'srd51',
  edition: '2014',
  kind: 'classFeature',
  origin: 'Kämpfer',
  characterClass: 'fighter',
  species: null,
  level: 1,
  featCategory: null,
  prerequisite: null,
  description: '',
  choice: null,
  effects: [],
  uses: null,
  mechanics: NO_ENTRY_MECHANICS,
  ...changes,
});

const aClass = (changes: Partial<ClassDescription> & Pick<ClassDescription, 'name' | 'key'>): ClassDescription => ({
  id: `2014:${changes.name.toLowerCase()}`,
  slug: changes.name.toLowerCase(),
  source: 'srd51',
  edition: '2014',
  hitDie: 10,
  primaryAbilities: [],
  savingThrows: [],
  skillChoice: { count: 0, options: [] },
  armorTraining: null,
  weaponProficiencies: 'Einfache Waffen, Kriegswaffen',
  toolProficiencies: null,
  startingEquipment: '',
  spellcasting: null,
  spellPreparation: null,
  resources: [],
  subclassLevel: 3,
  featLevels: [],
  table: { columns: ['Bekannte Anrufungen'], rows: [['0'], ['2'], ['2'], ['2'], ['3']] },
  ...changes,
});

const FIGHTER = aClass({ name: 'Kämpfer', key: 'fighter', skillChoice: { count: 2, options: ['athletics'] } });
const WARLOCK = aClass({ name: 'Hexenmeister', key: 'warlock', hitDie: 8 });
const SHADAR_KAI: Species = {
  id: 'vault:shadar-kai',
  slug: 'shadar-kai',
  source: 'srd51',
  edition: '2014',
  name: 'Shadar-kai',
  parent: null,
  sizes: ['medium'],
  speed: 9,
  abilityScoreIncrease: null,
  description: '',
};

const FIGHTING_STYLE = aFeature({
  name: 'Kampfstil',
  choice: {
    source: { kind: 'options', origin: 'Kampfstil', names: ['Verteidigung', 'Bogenschießen'] },
    count: { kind: 'fixed', count: 1 },
    swappable: false,
  },
});
const DEFENSE = aFeature({
  name: 'Verteidigung',
  origin: 'Kampfstil',
  level: null,
  effects: [
    {
      target: 'sheet',
      change: { kind: 'stat', stat: 'armorClass', operation: 'add', value: 1 },
      when: 'wearingArmor',
      per: null,
    },
  ],
});
const ARCHERY = aFeature({ name: 'Bogenschießen', origin: 'Kampfstil', level: null });
const PROTECTION = aFeature({ name: 'Schutz', origin: 'Kampfstil', level: null });
const EXPERTISE = aFeature({
  name: 'Expertise',
  choice: { source: { kind: 'expertise' }, count: { kind: 'fixed', count: 1 }, swappable: false },
});
const INVOCATIONS = aFeature({
  name: 'Schauerliche Anrufungen',
  origin: 'Hexenmeister',
  characterClass: 'warlock',
  level: 2,
  choice: {
    source: { kind: 'options', origin: 'Schauerliche Anrufung', names: null },
    count: { kind: 'column', column: 'Bekannte Anrufungen' },
    swappable: true,
  },
});
const invocation = (name: string, level: number | null = null) =>
  aFeature({ name, origin: 'Schauerliche Anrufung', characterClass: 'warlock', level });
const BLESSING = aFeature({
  name: 'Segen der Rabenkönigin',
  kind: 'speciesTrait',
  origin: 'Shadar-kai',
  characterClass: null,
  species: 'Shadar-kai',
  level: null,
  uses: { count: { kind: 'proficiencyBonus' }, recharge: 'longRest' },
});
const BLESSING_3 = aFeature({
  name: 'Segen der Rabenkönigin (Stufe 3)',
  kind: 'speciesTrait',
  origin: 'Shadar-kai',
  characterClass: null,
  species: 'Shadar-kai',
  level: 3,
});

const CATALOG: BuildCatalog = {
  classes: [FIGHTER, WARLOCK],
  species: [SHADAR_KAI],
  backgrounds: [],
  features: [
    FIGHTING_STYLE,
    DEFENSE,
    ARCHERY,
    PROTECTION,
    EXPERTISE,
    INVOCATIONS,
    invocation('Teufelssicht'),
    invocation('Schauriger Speer'),
    invocation('Maske der vielen Gesichter'),
    invocation('Lebenstrinker', 12),
    BLESSING,
    BLESSING_3,
  ],
};

const buildOf = (classId: string, changes: Partial<CharacterBuild> = {}, level = 1): CharacterBuild => ({
  ...EMPTY_BUILD,
  abilityScoreMethod: 'manual',
  baseAbilityScores: { strength: 15, dexterity: 12, constitution: 14, intelligence: 10, wisdom: 10, charisma: 14 },
  classSkills: ['athletics'],
  classes: [
    { characterClass: { source: 'compendium', id: classId, name: 'Klasse' }, level, subclass: null, levelUps: [] },
  ],
  ...changes,
});

const picksOf = (names: readonly string[]) => names.map((name) => ({ id: `2014:${name.toLowerCase()}`, name }));

const fighter = (picks: readonly string[]) =>
  buildOf(FIGHTER.id, {
    featureChoices: [{ featureId: FIGHTING_STYLE.id, picks: picksOf(picks) }],
  });

const sheetOf = (build: CharacterBuild, armor: WornArmor = NO_ARMOR) => {
  const input = sheetInputOf(resolveBuild(build, CATALOG));
  if (input === null) {
    throw new Error('Kein Bogen');
  }
  return computeSheet({ ...input, armor }, freshCharacterState(0), rulesetFor('2014'));
};

describe('choiceDemands', () => {
  it('Given einen Kämpfer, When seine Wahlen bestimmt werden, Then stehen die Kampfstile seiner Liste zur Wahl', () => {
    const demands = choiceDemands(resolveBuild(fighter([]), CATALOG));

    expect(demands.map(({ count, options }) => [count, options.map(({ name }) => name)])).toEqual([
      [1, ['Verteidigung', 'Bogenschießen']],
      [1, ['athletics']],
    ]);
  });

  it('Given einen Kämpfer ohne Kampfstil, When der Aufbau geprüft wird, Then ist die Wahl noch offen', () => {
    const problems = buildProblems(resolveBuild(fighter([]), CATALOG));

    expect(problems).toContain('featureChoicesOpen');
  });

  it('Given einen Hexenmeister der Stufe 5, When die Anrufungen bestimmt werden, Then sind es 3 ohne die ab Stufe 12', () => {
    const warlock = buildOf(WARLOCK.id, {}, 5);

    const [demand] = choiceDemands(resolveBuild(warlock, CATALOG));

    expect([demand?.count, demand?.options.length]).toEqual([3, 3]);
  });
});

describe('Wirkung von Merkmalen', () => {
  it('Given den Kampfstil Verteidigung, When Rüstung getragen wird, Then steigt die RK um 1, ohne Rüstung nicht', () => {
    const build = fighter(['Verteidigung']);

    const armorClasses = [sheetOf(build, { body: 'medium', shield: false }), sheetOf(build)].map(
      (sheet) => sheet.armorClass,
    );

    expect(armorClasses).toEqual([12, 11]);
  });

  it('Given Expertise in Athletik, When der Bogen berechnet wird, Then zählt der Übungsbonus doppelt', () => {
    const build = buildOf(FIGHTER.id, {
      featureChoices: [
        { featureId: FIGHTING_STYLE.id, picks: [{ id: ARCHERY.id, name: 'Bogenschießen' }] },
        { featureId: EXPERTISE.id, picks: [{ id: 'athletics', name: 'athletics' }] },
      ],
    });

    expect(sheetOf(build).skills.athletics.modifier).toBe(6);
  });

  it('Given den Segen der Rabenkönigin, When der Bogen berechnet wird, Then gibt es so viele Anwendungen wie den Übungsbonus', () => {
    const build = fighter(['Verteidigung']);
    const shadarKai = { ...build, species: { source: 'compendium', id: SHADAR_KAI.id, name: 'Shadar-kai' } } as const;

    const pool = sheetOf(shadarKai).resources.find(({ pool: candidate }) => candidate.id === `feature:${BLESSING.id}`);

    expect(pool?.remaining).toBe(2);
  });

  it('Given ein Merkmal ab Stufe 3, When der Charakter Stufe 1 ist, Then hat er es noch nicht', () => {
    const shadarKai = {
      ...fighter(['Verteidigung']),
      species: { source: 'compendium', id: SHADAR_KAI.id, name: 'Shadar-kai' },
    } as const;

    const names = resolveBuild(shadarKai, CATALOG).features.map(({ feature }) => feature.name);

    expect(names).toEqual(['Kampfstil', 'Verteidigung', 'Expertise', 'Segen der Rabenkönigin']);
  });

  it('Given eine eigene Anpassung +1 RK, When der Bogen berechnet wird, Then zählt sie mit', () => {
    const build = withAdjustment(fighter(['Bogenschießen']), {
      id: 'a1',
      name: 'Segen der Spielleitung',
      change: { kind: 'stat', stat: 'armorClass', operation: 'add', value: 1 },
    });

    expect(sheetOf(build).armorClass).toBe(12);
  });
});

describe('Wahlen beim Stufenaufstieg', () => {
  const warlockAt = (level: number, picks: readonly string[]): CharacterBuild => ({
    ...buildOf(WARLOCK.id, { featureChoices: [{ featureId: INVOCATIONS.id, picks: picksOf(picks) }] }),
    classes: [
      {
        characterClass: { source: 'compendium', id: WARLOCK.id, name: WARLOCK.name },
        level,
        subclass: 'Der Unhold',
        levelUps: [],
      },
    ],
  });
  const toLevel5 = (picks: readonly string[]): LevelUp => ({
    target: { kind: 'existing', index: 0 },
    hitPointRoll: null,
    subclass: null,
    feat: null,
    skills: [],
    featureChoices: [{ featureId: INVOCATIONS.id, picks: picksOf(picks) }],
  });
  const WIDER = {
    ...CATALOG,
    features: [...CATALOG.features, invocation('Augen des Runenwächters'), invocation('Ferne Mahnung')],
  };

  it('Given zwei Anrufungen, When eine getauscht und eine dazu gewählt wird, Then ist der Aufstieg gültig', () => {
    const before = resolveBuild(warlockAt(4, ['Teufelssicht', 'Schauriger Speer']), WIDER);

    const problems = levelUpProblems(
      before,
      toLevel5(['Teufelssicht', 'Maske der vielen Gesichter', 'Augen des Runenwächters']),
      WIDER,
    );

    expect(problems).toEqual([]);
  });

  it('Given zwei Anrufungen, When beide auf einmal getauscht werden, Then ist das nicht erlaubt', () => {
    const before = resolveBuild(warlockAt(4, ['Teufelssicht', 'Schauriger Speer']), WIDER);

    const problems = levelUpProblems(
      before,
      toLevel5(['Maske der vielen Gesichter', 'Augen des Runenwächters', 'Ferne Mahnung']),
      WIDER,
    );

    expect(problems).toEqual(['featureChoicesInvalid']);
  });

  it('Given drei Anrufungen auf Stufe 5, When die Stufe zurückgenommen wird, Then bleiben die ersten beiden', () => {
    const resolved = resolveBuild(
      warlockAt(5, ['Teufelssicht', 'Schauriger Speer', 'Maske der vielen Gesichter']),
      CATALOG,
    );

    const lowered = withoutLastLevel(resolved, 0);

    expect(lowered.featureChoices[0]?.picks.map(({ name }) => name)).toEqual(['Teufelssicht', 'Schauriger Speer']);
  });
});
