import { describe, expect, it } from 'vitest';
import type { Background } from '../compendium/background';
import type { ClassDescription } from '../compendium/classDescription';
import type { Species } from '../compendium/species';
import { rulesetFor } from '../ruleset/rulesetFor';
import { computeSheet } from '../sheet/computeSheet';
import { buildProblems } from './buildValidation';
import { type CharacterBuild, EMPTY_BUILD } from './characterBuild';
import { freshCharacterState } from './characterState';
import { finalAbilityScores, resolveBuild, sheetInputOf } from './resolvedBuild';
import type { BuildCatalog } from './characterBuild';

/** Ein kleiner Katalog für die Tests des Charakterbaus (Werte wie im SRD 5.1) */
const WIZARD: ClassDescription = {
  id: 'srd51:magier',
  slug: 'magier',
  source: 'srd51',
  edition: '2014',
  key: 'wizard',
  name: 'Magier',
  hitDie: 6,
  primaryAbilities: ['intelligence'],
  savingThrows: ['intelligence', 'wisdom'],
  skillChoice: { count: 2, options: ['arcana', 'history', 'insight', 'investigation', 'medicine', 'religion'] },
  armorTraining: null,
  weaponProficiencies: 'Dolche, Kampfstäbe',
  toolProficiencies: null,
  startingEquipment: '',
  spellcasting: { ability: 'intelligence', progression: 'full' },
  spellPreparation: {
    mode: 'spellbook',
    spells: { kind: 'levelPlusModifier', divisor: 1 },
    cantripsColumn: 'Bekannte Zaubertricks',
  },
  resources: [],
  subclassLevel: 2,
  featLevels: [],
  table: { columns: [], rows: [] },
};

const species = (changes: Partial<Species> & Pick<Species, 'name'>): Species => ({
  id: `srd51:${changes.name.toLowerCase()}`,
  slug: changes.name.toLowerCase(),
  source: 'srd51',
  edition: '2014',
  parent: null,
  sizes: ['medium'],
  speed: 9,
  abilityScoreIncrease: null,
  description: '',
  ...changes,
});

const ELF = species({ name: 'Elf', abilityScoreIncrease: { fixed: { dexterity: 2 }, choice: null } });
const HIGH_ELF = species({
  name: 'Hochelf',
  parent: 'Elf',
  sizes: [],
  speed: null,
  abilityScoreIncrease: { fixed: { intelligence: 1 }, choice: null },
});
const HALF_ELF = species({
  name: 'Halbelf',
  abilityScoreIncrease: { fixed: { charisma: 2 }, choice: { count: 2, amount: 1 } },
});

const ACOLYTE: Background = {
  id: 'srd51:tempeldiener',
  slug: 'tempeldiener',
  source: 'srd51',
  edition: '2014',
  name: 'Tempeldiener',
  skillProficiencies: ['insight', 'religion'],
  toolProficiencies: null,
  languages: 'Zwei deiner Wahl',
  equipment: '',
  abilityScores: [],
  feat: null,
  description: '',
};

const SAGE_2024: Background = {
  ...ACOLYTE,
  id: 'srd521:weiser',
  slug: 'weiser',
  edition: '2024',
  name: 'Weiser',
  skillProficiencies: ['arcana', 'history'],
  abilityScores: ['constitution', 'intelligence', 'wisdom'],
  feat: 'Eingeweihter der Magie (Magier)',
};

const CATALOG: BuildCatalog = {
  classes: [WIZARD],
  species: [ELF, HIGH_ELF, HALF_ELF],
  backgrounds: [ACOLYTE, SAGE_2024],
  features: [],
};

/** Hochelf-Magier mit Tempeldiener-Hintergrund und der Standardreihe – ein gültiger Aufbau */
const HIGH_ELF_WIZARD: CharacterBuild = {
  ...EMPTY_BUILD,
  species: { source: 'compendium', id: ELF.id, name: ELF.name },
  subspecies: { id: HIGH_ELF.id, name: HIGH_ELF.name },
  classes: [
    {
      characterClass: { source: 'compendium', id: WIZARD.id, name: WIZARD.name },
      level: 1,
      subclass: null,
      levelUps: [],
    },
  ],
  background: { source: 'compendium', id: ACOLYTE.id, name: ACOLYTE.name },
  abilityScoreMethod: 'standardArray',
  baseAbilityScores: { strength: 8, dexterity: 14, constitution: 13, intelligence: 15, wisdom: 12, charisma: 10 },
  classSkills: ['arcana', 'history'],
};

const resolve = (changes: Partial<CharacterBuild> = {}) => resolveBuild({ ...HIGH_ELF_WIZARD, ...changes }, CATALOG);
const halfElf = { species: { source: 'compendium', id: HALF_ELF.id, name: HALF_ELF.name }, subspecies: null } as const;

describe('finalAbilityScores', () => {
  it('Given ein Hochelf, When die Werte berechnet werden, Then zählen Volk und Unterart dazu', () => {
    const scores = finalAbilityScores(resolve());

    expect(scores).toEqual({
      strength: 8,
      dexterity: 16,
      constitution: 13,
      intelligence: 16,
      wisdom: 12,
      charisma: 10,
    });
  });

  it('Given ein Halbelf mit gewählten Attributen, When berechnet wird, Then steigen auch diese', () => {
    const scores = finalAbilityScores(resolve({ ...halfElf, speciesIncreases: ['strength', 'wisdom'] }));

    expect([scores.strength, scores.wisdom, scores.charisma]).toEqual([9, 13, 12]);
  });
});

describe('finalAbilityScores mit neu verteilten Erhöhungen', () => {
  it('Given ein Hochelf nach der optionalen Regel, When +2 auf Intelligenz und +1 auf Weisheit liegen, Then zählen nur diese', () => {
    const scores = finalAbilityScores(resolve({ reassignedSpeciesIncreases: { intelligence: 2, wisdom: 1 } }));

    expect([scores.dexterity, scores.intelligence, scores.wisdom]).toEqual([14, 17, 13]);
  });
});

describe('sheetInputOf', () => {
  it('Given noch keine Klasse, When die Eingabe gebildet wird, Then gibt es keinen Bogen', () => {
    expect(sheetInputOf(resolve({ classes: [] }))).toBeNull();
  });

  it('Given einen Hochelf-Magier, When der Bogen berechnet wird, Then stimmen TP, Rettungswürfe und Bewegungsrate', () => {
    const input = sheetInputOf(resolve());

    const sheet = input === null ? null : computeSheet(input, freshCharacterState(0), rulesetFor('2014'));

    expect({
      hitPoints: sheet?.hitPoints.maximum,
      intelligenceSave: sheet?.savingThrows.intelligence.modifier,
      insight: sheet?.skills.insight.proficiency,
      speed: sheet?.speed,
      spellSaveDc: sheet?.spellcasting[0]?.saveDc,
    }).toEqual({ hitPoints: 7, intelligenceSave: 5, insight: 'proficient', speed: 9, spellSaveDc: 13 });
  });
});

describe('buildProblems', () => {
  it('Given einen vollständigen Aufbau, When geprüft wird, Then gibt es nichts zu beanstanden', () => {
    expect(buildProblems(resolve())).toEqual([]);
  });

  it('Given einen leeren Aufbau, When geprüft wird, Then fehlen Volk, Klasse und Hintergrund', () => {
    const problems = buildProblems(resolveBuild(EMPTY_BUILD, CATALOG));

    expect(problems).toEqual(['speciesMissing', 'classMissing', 'backgroundMissing']);
  });

  it('Given eine eigene Klasse ohne Namen, When geprüft wird, Then gilt sie als nicht gewählt', () => {
    const unnamed = { ...WIZARD, name: ' ' };
    const classes = [
      { characterClass: { source: 'custom', entry: unnamed }, level: 1, subclass: null, levelUps: [] },
    ] as const;

    expect(buildProblems(resolve({ classes }))).toEqual(['classMissing']);
  });

  it.each([
    [{ intelligence: 2, wisdom: 1 }, []],
    [{ intelligence: 3 }, ['speciesIncreasesInvalid']],
    [{ intelligence: 2, wisdom: 2 }, ['speciesIncreasesInvalid']],
  ])('Given neu verteilte Erhöhungen %j, When geprüft wird, Then %j', (reassignedSpeciesIncreases, expected) => {
    expect(buildProblems(resolve({ reassignedSpeciesIncreases }))).toEqual(expected);
  });

  it('Given ein Volk mit Unterarten, When keine gewählt ist, Then fehlt sie', () => {
    expect(buildProblems(resolve({ subspecies: null }))).toEqual(['subspeciesMissing']);
  });

  it.each([
    [['strength'], ['speciesIncreasesInvalid']],
    [['strength', 'charisma'], ['speciesIncreasesInvalid']],
    [['strength', 'strength'], ['speciesIncreasesInvalid']],
    [['strength', 'wisdom'], []],
  ] as const)('Given ein Halbelf mit Erhöhungen %j, When geprüft wird, Then %j', (speciesIncreases, expected) => {
    expect(buildProblems(resolve({ ...halfElf, speciesIncreases }))).toEqual(expected);
  });

  it.each([
    [{ intelligence: 2, wisdom: 1 }, []],
    [{ constitution: 1, intelligence: 1, wisdom: 1 }, []],
    [{ intelligence: 2, wisdom: 2 }, ['backgroundIncreasesInvalid']],
    [{ strength: 2, wisdom: 1 }, ['backgroundIncreasesInvalid']],
    [{}, ['backgroundIncreasesInvalid']],
  ])(
    'Given einen Hintergrund von 2024 mit Erhöhungen %j, When geprüft wird, Then %j',
    (backgroundIncreases, expected) => {
      const sage = { background: { source: 'compendium', id: SAGE_2024.id, name: SAGE_2024.name } } as const;

      expect(buildProblems(resolve({ ...sage, backgroundIncreases, classSkills: ['insight', 'religion'] }))).toEqual(
        expected,
      );
    },
  );

  it('Given frei eingetragene Werte, When der Hintergrund über 20 hebt, Then ist das nicht erlaubt', () => {
    const build = {
      background: { source: 'compendium', id: SAGE_2024.id, name: SAGE_2024.name },
      abilityScoreMethod: 'manual',
      baseAbilityScores: { ...HIGH_ELF_WIZARD.baseAbilityScores, intelligence: 19 },
      backgroundIncreases: { intelligence: 2, wisdom: 1 },
      classSkills: ['insight', 'religion'],
    } as const;

    expect(buildProblems(resolve(build))).toEqual(['abilityScoreAboveTwenty']);
  });

  it('Given Punktekauf über 27 Punkte, When geprüft wird, Then passen die Werte nicht zur Methode', () => {
    const build = {
      abilityScoreMethod: 'pointBuy',
      baseAbilityScores: { ...HIGH_ELF_WIZARD.baseAbilityScores, strength: 15 },
    } as const;

    expect(buildProblems(resolve(build))).toEqual(['abilityScoresInvalid']);
  });

  it.each([
    [['arcana'], ['classSkillsInvalid']],
    [['arcana', 'insight'], ['classSkillsInvalid']],
    [['arcana', 'athletics'], ['classSkillsInvalid']],
  ] as const)('Given Klassenfertigkeiten %j, When geprüft wird, Then %j', (classSkills, expected) => {
    expect(buildProblems(resolve({ classSkills }))).toEqual(expected);
  });
});
