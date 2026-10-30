import { aClass } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { forWizard } from './wizardOptions';

describe('forWizard', () => {
  it('Given einen Hexenmeister mit Anrufungen in der Klassentabelle, When die Auswahl für den Wizard gekürzt wird, Then bleibt die Tabelle', () => {
    const table = { columns: ['Bekannte Anrufungen'], rows: [['—'], ['2']] };
    const warlock = aClass({ name: 'Hexenmeister', key: 'warlock', table });

    const options = forWizard({
      edition: '2014',
      catalog: { classes: [warlock], species: [], backgrounds: [], features: [] },
      subclasses: {},
    });

    expect(options.catalog.classes.map((entry) => [entry.table, entry.startingEquipment])).toEqual([[table, '']]);
  });
});
