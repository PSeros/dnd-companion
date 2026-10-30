import { describe, expect, it } from 'vitest';
import type { ClassDescription } from '../compendium/classDescription';
import { RULESET_2014 } from '../ruleset/ruleset2014';
import { computeSheet } from '../sheet/computeSheet';
import { BASE_ABILITY_SCORES } from './abilityScoreGeneration';
import { type BuildClass, type CharacterBuild, EMPTY_BUILD } from './characterBuild';
import { maxSpellLevelOf, spellcastingSummaries } from './characterSpellcasting';
import type { CharacterSpell } from './characterSpells';
import { freshCharacterState } from './characterState';
import { resolveBuild, sheetInputOf } from './resolvedBuild';

const CLERIC: ClassDescription = {
  id: 'srd51:kleriker',
  slug: 'kleriker',
  source: 'srd51',
  edition: '2014',
  key: 'cleric',
  name: 'Kleriker',
  hitDie: 8,
  primaryAbilities: ['wisdom'],
  savingThrows: ['wisdom', 'charisma'],
  skillChoice: { count: 2, options: [] },
  armorTraining: null,
  weaponProficiencies: 'Einfache Waffen',
  toolProficiencies: null,
  startingEquipment: '',
  spellcasting: { ability: 'wisdom', progression: 'full' },
  spellPreparation: {
    mode: 'prepared',
    spells: { kind: 'levelPlusModifier', divisor: 1 },
    cantripsColumn: 'Bekannte Zaubertricks',
  },
  resources: [],
  subclassLevel: 1,
  featLevels: [],
  table: {
    columns: ['Übungsbonus', 'Bekannte Zaubertricks'],
    rows: [
      ['+2', '3'],
      ['+2', '3'],
      ['+2', '3'],
      ['+2', '4'],
      ['+3', '4'],
    ],
  },
};

const WIZARD: ClassDescription = {
  ...CLERIC,
  id: 'srd51:magier',
  key: 'wizard',
  name: 'Magier',
  spellcasting: { ability: 'intelligence', progression: 'full' },
  spellPreparation: {
    mode: 'spellbook',
    spells: { kind: 'levelPlusModifier', divisor: 1 },
    cantripsColumn: 'Bekannte Zaubertricks',
  },
};

const CUSTOM_CASTER: BuildClass = {
  name: 'Runenweber',
  hitDie: 8,
  savingThrows: [],
  skillChoice: { count: 2, options: [] },
  spellcasting: { ability: 'intelligence', progression: 'half' },
};

const catalog = { classes: [CLERIC, WIZARD], species: [], backgrounds: [], features: [] };

const buildWith = (classes: CharacterBuild['classes']): CharacterBuild => ({
  ...EMPTY_BUILD,
  classes,
  baseAbilityScores: { ...BASE_ABILITY_SCORES, wisdom: 18, intelligence: 16 },
});

const level5 = (entry: ClassDescription) => ({
  characterClass: { source: 'compendium', id: entry.id, name: entry.name } as const,
  level: 5,
  subclass: null,
  levelUps: [],
});

const spell = (changes: Partial<CharacterSpell> & { readonly level: number }): CharacterSpell => ({
  spell: { id: `srd51:zauber-${changes.level}`, name: 'Zauber', level: changes.level },
  className: 'Kleriker',
  prepared: false,
  alwaysPrepared: false,
  ...changes,
});

function summariesFor(build: CharacterBuild, spells: readonly CharacterSpell[]) {
  const resolved = resolveBuild(build, catalog);
  const input = sheetInputOf(resolved);
  if (input === null) {
    throw new Error('Der Aufbau braucht eine Klasse');
  }
  const sheet = computeSheet(input, freshCharacterState(30), RULESET_2014);
  return spellcastingSummaries(resolved, { sheet, spells, ruleset: RULESET_2014 });
}

describe('spellcastingSummaries', () => {
  it('Given eine Klerikerin der Stufe 5 mit Weisheit 18, When gezählt wird, Then darf sie 9 Zauber und 4 Zaubertricks haben', () => {
    const spells = [
      spell({ level: 0 }),
      spell({ level: 1 }),
      spell({ level: 1, alwaysPrepared: true, spell: { id: 'srd51:segnen', name: 'Segnen', level: 1 } }),
    ];

    const [summary] = summariesFor(buildWith([level5(CLERIC)]), spells);

    expect(summary).toEqual({
      className: 'Kleriker',
      spellList: 'cleric',
      mode: 'prepared',
      maxSpellLevel: 3,
      cantrips: { count: 1, maximum: 4 },
      spells: { count: 1, maximum: 9 },
    });
  });

  it('Given einen Magier mit Zauberbuch, When gezählt wird, Then zählt nur das Vorbereitete', () => {
    const spells = [
      spell({ level: 1, className: 'Magier' }),
      spell({ level: 2, className: 'Magier', prepared: true, spell: { id: 'srd51:x', name: 'X', level: 2 } }),
    ];

    const [summary] = summariesFor(buildWith([level5(WIZARD)]), spells);

    expect(summary?.spells).toEqual({ count: 1, maximum: 8 });
  });

  it('Given eine eigene zaubernde Klasse, When gezählt wird, Then gibt es keine Höchstzahlen', () => {
    const build = buildWith([
      { characterClass: { source: 'custom', entry: CUSTOM_CASTER }, level: 5, subclass: null, levelUps: [] },
    ]);

    const [summary] = summariesFor(build, []);

    expect(summary).toMatchObject({
      spellList: null,
      mode: null,
      cantrips: { count: 0, maximum: null },
      spells: { count: 0, maximum: null },
    });
  });
});

describe('maxSpellLevelOf', () => {
  it.each([
    { label: 'einen Vollzauberer der Stufe 5', progression: 'full', level: 5, expected: 3 },
    { label: 'einen Halbzauberer der Stufe 5', progression: 'half', level: 5, expected: 2 },
    { label: 'einen Halbzauberer der Stufe 1 (2014)', progression: 'half', level: 1, expected: 0 },
    { label: 'einen Hexenmeister der Stufe 5', progression: 'pact', level: 5, expected: 3 },
  ] as const)(
    'Given $label, When gefragt wird, Then ist der höchste Grad $expected',
    ({ progression, level, expected }) => {
      const maximum = maxSpellLevelOf({ progression, level }, RULESET_2014);

      expect(maximum).toBe(expected);
    },
  );
});
