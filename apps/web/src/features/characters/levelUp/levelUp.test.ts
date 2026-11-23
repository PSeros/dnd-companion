import {
  type BuildCatalog,
  type CharacterBuild,
  EMPTY_BUILD,
  freshCharacterState,
  type LevelUp,
  NO_ENTRY_MECHANICS,
} from '@dnd/domain';
import { aClass } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import type { SpellOption } from '../spells/PrepareSpellsDialog';
import { compareLevelUp, type LevelUpCharacter, spellPlanOf } from './levelUpComparison';
import {
  levelUpSteps,
  NEW_LEVEL_UP,
  stepDone,
  toggledAbility,
  withHitPointMode,
  withSpellSwapped,
  withTarget,
} from './levelUpDraft';
import { newFeaturesAt, previewRows } from './levelUpPreview';

/** Werte wie im SRD 5.1: Zaubertricks 2 bis Stufe 3, dann 3; Attributswerterhöhung auf Stufe 4 */
const DRUID = aClass({
  name: 'Druide',
  key: 'druid',
  hitDie: 8,
  primaryAbilities: ['wisdom'],
  spellcasting: { ability: 'wisdom', progression: 'full' },
  spellPreparation: {
    mode: 'prepared',
    spells: { kind: 'levelPlusModifier', divisor: 1 },
    cantripsColumn: 'Bekannte Zaubertricks',
  },
  subclassLevel: 2,
  featLevels: [{ level: 4, grant: 'abilityScoreImprovement' }],
  table: { columns: ['Bekannte Zaubertricks'], rows: [['2'], ['2'], ['2'], ['3'], ['3']] },
});
const CATALOG: BuildCatalog = { classes: [DRUID], species: [], backgrounds: [], features: [] };

const spell = (name: string, level: number): SpellOption => ({
  id: `2014:${name.toLowerCase()}`,
  name,
  level,
  classes: ['druid'],
  ritual: false,
  concentration: false,
});
const OPTIONS = [
  spell('Druidenkunst', 0),
  spell('Shillelagh', 0),
  spell('Ausbessern', 0),
  spell('Verstricken', 1),
  spell('Mondstrahl', 2),
];

const BUILD: CharacterBuild = {
  ...EMPTY_BUILD,
  abilityScoreMethod: 'manual',
  baseAbilityScores: { strength: 8, dexterity: 14, constitution: 14, intelligence: 10, wisdom: 16, charisma: 11 },
  classes: [
    {
      characterClass: { source: 'compendium', id: DRUID.id, name: DRUID.name },
      level: 3,
      subclass: 'Zirkel des Landes',
      levelUps: [],
    },
  ],
};

const ILVARA: LevelUpCharacter = {
  edition: '2014',
  build: BUILD,
  state: freshCharacterState(24),
  spells: [
    {
      spell: { id: '2014:druidenkunst', name: 'Druidenkunst', level: 0 },
      className: 'Druide',
      prepared: false,
      alwaysPrepared: false,
    },
    {
      spell: { id: '2014:verstricken', name: 'Verstricken', level: 1 },
      className: 'Druide',
      prepared: false,
      alwaysPrepared: false,
    },
  ],
};

const WITH_WISDOM: LevelUp = {
  ...NEW_LEVEL_UP.levelUp,
  feat: { kind: 'abilityScoreImprovement', abilities: ['wisdom'] },
};

const comparisonOf = (levelUp: LevelUp) => {
  const comparison = compareLevelUp(ILVARA, { catalog: CATALOG, levelUp });
  if (comparison === null) {
    throw new Error('Kein Vergleich');
  }
  return comparison;
};

const t = (key: string, values?: Record<string, string | number>) =>
  values === undefined ? key : `${key} ${JSON.stringify(values)}`;

describe('spellPlanOf', () => {
  it('Given eine Druidin der Stufe 3, When sie mit Weisheit +2 aufsteigt, Then muss ein Zaubertrick dazu und acht Zauber passen', () => {
    const plan = spellPlanOf(ILVARA, { comparison: comparisonOf(WITH_WISDOM), options: OPTIONS });

    expect([plan?.cantrips.maximum, plan?.cantrips.required, plan?.spells.maximum, plan?.spells.required]).toEqual([
      3, 1, 8, 0,
    ]);
  });
});

describe('levelUpSteps', () => {
  it('Given Stufe 4 einer Druidin, When die Schritte bestimmt werden, Then kommen Klasse, Talent und Zauber', () => {
    const comparison = comparisonOf(WITH_WISDOM);

    const steps = levelUpSteps(comparison, spellPlanOf(ILVARA, { comparison, options: OPTIONS }));

    expect(steps).toEqual(['class', 'feat', 'spells']);
  });
});

describe('previewRows', () => {
  it('Given die Attributswerterhöhung auf Weisheit, When verglichen wird, Then steigen Weisheit, SG und Angriff getrennt', () => {
    const rows = previewRows(comparisonOf(WITH_WISDOM), t);

    expect(
      rows
        .filter(({ key }) => ['hitPoints', 'wisdom', 'saveDc', 'attack'].includes(key))
        .map(({ key, before, after }) => [key, before, after]),
    ).toEqual([
      ['hitPoints', '24', '31'],
      ['wisdom', '16', '18'],
      ['saveDc', '13', '14'],
      ['attack', '+5', '+6'],
    ]);
  });
});

describe('newFeaturesAt', () => {
  it('Given Merkmale verschiedener Stufen, When aufgestiegen wird, Then kommen nur die der neuen Klassenstufe', () => {
    const feature = (name: string, level: number, origin = 'Druide') =>
      ({
        id: `2014:${name}`,
        slug: name,
        source: 'srd51',
        edition: '2014',
        name,
        kind: 'classFeature',
        origin,
        characterClass: 'druid',
        species: null,
        level,
        featCategory: null,
        prerequisite: null,
        abilityIncrease: [],
        choice: null,
        effects: [],
        uses: null,
        mechanics: NO_ENTRY_MECHANICS,
      }) as const;
    const features = [
      feature('Tiergestalt', 2),
      feature('Verbesserung: Tiergestalt', 4),
      feature('Natürliche Erholung', 4, 'Zirkel des Mondes'),
    ];

    const result = newFeaturesAt(features, {
      demands: comparisonOf(WITH_WISDOM).demands,
      subclass: 'Zirkel des Landes',
    });

    expect(result.map(({ name }) => name)).toEqual(['Verbesserung: Tiergestalt']);
  });
});

describe('toggledAbility', () => {
  it('Given zwei gewählte Attribute, When ein drittes angeklickt wird, Then bleibt es bei zweien', () => {
    const feat = { kind: 'abilityScoreImprovement', abilities: ['wisdom', 'dexterity'] } as const;

    expect(toggledAbility(feat, 'charisma')).toEqual(feat);
  });

  it('Given ein gewähltes Attribut, When es erneut angeklickt wird, Then ist es abgewählt', () => {
    const feat = { kind: 'abilityScoreImprovement', abilities: ['wisdom'] } as const;

    expect(toggledAbility(feat, 'wisdom')).toEqual({ kind: 'abilityScoreImprovement', abilities: [] });
  });

  it('Given ein Talent mit Stärke, When Geschicklichkeit angeklickt wird, Then ersetzt sie Stärke', () => {
    const feat = { kind: 'feat', id: '2014:ringer', name: 'Ringer', ability: 'strength' } as const;

    expect(toggledAbility(feat, 'dexterity')).toEqual({ ...feat, ability: 'dexterity' });
  });
});

describe('LevelUpDraft', () => {
  it('Given ein gewähltes Talent, When eine andere Klasse gewählt wird, Then beginnen die Entscheidungen neu', () => {
    const draft = withTarget({ kind: 'new', id: '2014:kaempfer', name: 'Kämpfer' });

    expect(draft.levelUp).toEqual({
      target: { kind: 'new', id: '2014:kaempfer', name: 'Kämpfer' },
      hitPointRoll: null,
      subclass: null,
      feat: null,
      skills: [],
      featureChoices: [],
    });
  });

  it('Given „Würfeln“ ohne Wurf, When der Schritt geprüft wird, Then ist die Klasse noch offen', () => {
    const draft = withHitPointMode(NEW_LEVEL_UP, 'rolled');

    const done = stepDone('class', { draft, problems: [], plan: null, options: OPTIONS });

    expect(done).toBe(false);
  });

  it('Given einen getauschten Zauber, When ein anderer getauscht wird, Then gilt nur der neue Tausch', () => {
    const draft = withSpellSwapped(withSpellSwapped(NEW_LEVEL_UP, '2014:verstricken'), '2014:mondstrahl');

    expect(draft.forget).toEqual(['2014:mondstrahl']);
  });
});
