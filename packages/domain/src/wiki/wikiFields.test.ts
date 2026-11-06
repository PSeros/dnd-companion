import { describe, expect, it } from 'vitest';
import { storedFieldsAfterEdit, wikiPageFields, withRenamedFields } from './wikiFields';

const field = (key: string, value = '') => ({ key, value });

describe('wikiPageFields', () => {
  it('zeigt die Felder der Vorlage in ihrer Reihenfolge mit den Werten der Seite', () => {
    const stored = [field('Beruf', 'Schmuggler'), field('Volk', 'Halbelf')];

    expect(wikiPageFields(stored, [field('Volk'), field('Beruf')])).toEqual([
      field('Volk', 'Halbelf'),
      field('Beruf', 'Schmuggler'),
    ]);
  });

  it('zeigt neue Felder der Vorlage leer', () => {
    expect(wikiPageFields([], [field('Alter')])).toEqual([field('Alter')]);
  });

  it('blendet Werte gelöschter Felder aus', () => {
    expect(wikiPageFields([field('Alt', 'Wert')], [field('Neu')])).toEqual([field('Neu')]);
  });

  it('bleibt ohne Vorlage bei den Feldern der Seite', () => {
    expect(wikiPageFields([field('Alt', 'Wert')], null)).toEqual([field('Alt', 'Wert')]);
  });
});

describe('storedFieldsAfterEdit', () => {
  it('übernimmt Werte vorhandener Felder', () => {
    const result = storedFieldsAfterEdit({
      stored: [field('Volk')],
      edited: [field('Volk', 'Halbelf')],
      fields: [field('Volk')],
    });

    expect(result).toEqual([field('Volk', 'Halbelf')]);
  });

  it('verwirft Felder, die die Vorlage nicht kennt', () => {
    const result = storedFieldsAfterEdit({ stored: [], edited: [field('Erfunden', 'x')], fields: [field('Volk')] });

    expect(result).toEqual([]);
  });

  it('verwirft ohne Vorlage neue Felder', () => {
    const result = storedFieldsAfterEdit({ stored: [field('Alt', '1')], edited: [field('Neu', '2')], fields: null });

    expect(result).toEqual([field('Alt', '1')]);
  });

  it('behält ausgeblendete Werte', () => {
    const result = storedFieldsAfterEdit({
      stored: [field('Volk', 'Elf'), field('Gelöscht', 'bleibt')],
      edited: [field('Volk', 'Halbelf')],
      fields: [field('Volk')],
    });

    expect(result).toEqual([field('Volk', 'Halbelf'), field('Gelöscht', 'bleibt')]);
  });
});

describe('withRenamedFields', () => {
  it('nimmt den Wert zum neuen Namen mit', () => {
    expect(withRenamedFields([field('Rasse', 'Elf')], [{ from: 'Rasse', to: 'Volk' }])).toEqual([field('Volk', 'Elf')]);
  });

  it('kann zwei Felder tauschen', () => {
    const renames = [
      { from: 'A', to: 'B' },
      { from: 'B', to: 'A' },
    ];

    expect(withRenamedFields([field('A', '1'), field('B', '2')], renames)).toEqual([field('B', '1'), field('A', '2')]);
  });

  it('verdrängt keinen vorhandenen Wert mit einem leeren', () => {
    const stored = [field('Rasse'), field('Volk', 'Elf')];

    expect(withRenamedFields(stored, [{ from: 'Rasse', to: 'Volk' }])).toEqual([field('Volk', 'Elf')]);
  });

  it('lässt andere Felder unberührt', () => {
    expect(withRenamedFields([field('Beruf', 'Wirt')], [{ from: 'Rasse', to: 'Volk' }])).toEqual([
      field('Beruf', 'Wirt'),
    ]);
  });
});
