import { HIGH_ELF_WIZARD_BUILD } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import {
  moveIncrease,
  NEW_DRAFT,
  creationSteps,
  stepStatus,
  swapScore,
  withAbilityScoreMethod,
  withBackground,
  withClass,
  withCustomClass,
  withEdition,
  withReassignedSpeciesIncreases,
  withSpecies,
  withSubclass,
  type WizardDraft,
} from './wizardDraft';

const highElfWizard: WizardDraft = { edition: '2014', name: 'Elaria', build: HIGH_ELF_WIZARD_BUILD };

describe('withEdition', () => {
  it('Given gewählte Einträge, When die Regelversion wechselt, Then beginnt die Wahl neu, die Attributswerte bleiben', () => {
    const draft = withEdition(highElfWizard, '2024');

    expect([draft.build.species, draft.build.classes, draft.build.baseAbilityScores]).toEqual([
      null,
      [],
      HIGH_ELF_WIZARD_BUILD.baseAbilityScores,
    ]);
  });
});

describe('withSpecies', () => {
  it('Given eine Unterart, When ein anderes Volk gewählt wird, Then ist die Unterart weg', () => {
    const draft = withSpecies(highElfWizard, { source: 'compendium', id: 'srd51:zwerg', name: 'Zwerg' });

    expect(draft.build.subspecies).toBeNull();
  });
});

describe('withClass', () => {
  it('Given gewählte Fertigkeiten, When eine andere Klasse gewählt wird, Then beginnt die Fertigkeitswahl neu', () => {
    const draft = withClass(highElfWizard, { source: 'compendium', id: 'srd51:barbar', name: 'Barbar' });

    expect([draft.build.classes[0]?.level, draft.build.classSkills]).toEqual([1, []]);
  });
});

describe('withCustomClass', () => {
  it('Given eine eigene Klasse auf Stufe 3, When ihr Name geändert wird, Then bleibt die Stufe', () => {
    const entry = {
      name: 'Runenritter',
      hitDie: 10,
      savingThrows: [],
      skillChoice: { count: 0, options: [] },
    } as const;
    const leveled = {
      ...highElfWizard,
      build: {
        ...highElfWizard.build,
        classes: [
          {
            characterClass: { source: 'custom', entry: { ...entry, spellcasting: null } },
            level: 3,
            subclass: null,
            levelUps: [],
          },
        ],
      },
    } as const;

    const draft = withCustomClass(leveled, { ...entry, name: 'Runenmeister', spellcasting: null });

    expect([draft.build.classes[0]?.level, draft.build.classes[0]?.characterClass]).toEqual([
      3,
      { source: 'custom', entry: { ...entry, name: 'Runenmeister', spellcasting: null } },
    ]);
  });
});

describe('withSubclass', () => {
  it('Given zwei Klassen, When für die zweite eine Unterklasse gewählt wird, Then bleibt die erste ohne', () => {
    const fighter = {
      characterClass: { source: 'compendium', id: 'srd51:kaempfer', name: 'Kämpfer' },
      level: 3,
      subclass: null,
      levelUps: [],
    } as const;
    const twoClasses = {
      ...highElfWizard,
      build: { ...highElfWizard.build, classes: [...highElfWizard.build.classes, fighter] },
    };

    const draft = withSubclass(twoClasses, { index: 1, subclass: 'Champion' });

    expect(draft.build.classes.map(({ subclass }) => subclass)).toEqual([null, 'Champion']);
  });
});

describe('withBackground', () => {
  it('Given eine Klassenfertigkeit, When der neue Hintergrund sie gibt, Then fällt sie aus der Wahl der Klasse', () => {
    const background = { source: 'compendium', id: 'srd521:weiser', name: 'Weiser' } as const;

    const draft = withBackground(highElfWizard, background, ['arcana', 'history']);

    expect(draft.build.classSkills).toEqual([]);
  });
});

describe('withAbilityScoreMethod', () => {
  it('Given Punktekauf, When zur Standardreihe gewechselt wird, Then steht sie absteigend verteilt', () => {
    const draft = withAbilityScoreMethod(NEW_DRAFT, 'standardArray');

    expect(Object.values(draft.build.baseAbilityScores)).toEqual([15, 14, 13, 12, 10, 8]);
  });
});

describe('stepStatus', () => {
  const visited = new Set(['edition', 'species', 'class', 'spells'] as const);

  it.each([
    ['species', [], 'done'],
    ['class', ['classMissing'], 'open'],
    ['background', [], 'open'],
    ['abilities', [], 'current'],
  ] as const)('%s mit Problemen %j → %s', (step, problems, status) => {
    expect(stepStatus(step, { current: 'abilities', visited, problems, spellsComplete: true })).toBe(status);
  });

  it('Given gesehene, aber unvollständige Zauber, When der Status bestimmt wird, Then bleibt der Schritt offen', () => {
    const status = stepStatus('spells', { current: 'review', visited, problems: [], spellsComplete: false });

    expect(status).toBe('open');
  });
});

describe('creationSteps', () => {
  it('Given eine Klasse ohne Zauberwahl, When die Schritte bestimmt werden, Then fehlt der Schritt Zauber', () => {
    const steps = creationSteps(false);

    expect(steps).toEqual(['edition', 'species', 'class', 'background', 'abilities', 'skills', 'review']);
  });
});

describe('swapScore', () => {
  it('Given die Standardreihe, When Stärke den Wert der Intelligenz bekommt, Then tauschen beide', () => {
    const scores = { strength: 15, dexterity: 14, constitution: 13, intelligence: 12, wisdom: 10, charisma: 8 };

    const swapped = swapScore(scores, 'strength', 12);

    expect([swapped.strength, swapped.intelligence]).toEqual([12, 15]);
  });
});

describe('moveIncrease', () => {
  it('Given +2 auf Geschicklichkeit, When sie auf Intelligenz wandert, Then liegt sie nur noch dort', () => {
    expect(moveIncrease({ dexterity: 2, constitution: 1 }, 'dexterity', 'intelligence')).toEqual({
      constitution: 1,
      intelligence: 2,
    });
  });

  it('Given +2 und +1, When die +2 auf das Attribut mit +1 wandert, Then tauschen beide', () => {
    expect(moveIncrease({ dexterity: 2, constitution: 1 }, 'dexterity', 'constitution')).toEqual({
      constitution: 2,
      dexterity: 1,
    });
  });
});

describe('withReassignedSpeciesIncreases', () => {
  it('Given eine frei gewählte Erhöhung, When dort jetzt eine feste liegt, Then fällt sie aus der Wahl', () => {
    const halfElf = {
      ...highElfWizard,
      build: { ...highElfWizard.build, speciesIncreases: ['strength', 'wisdom'] as const },
    };

    const draft = withReassignedSpeciesIncreases(halfElf, { strength: 2 });

    expect(draft.build.speciesIncreases).toEqual(['wisdom']);
  });
});
