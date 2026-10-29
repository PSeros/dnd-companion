import { describe, expect, it } from 'vitest';
import { ClassTableError, parseClassTable, progressionOf } from './progressionTable';

const levels = (cells: (level: number) => string) =>
  Array.from({ length: 20 }, (_, index) => `| ${index + 1}. | ${cells(index + 1)} |`);

describe('parseClassTable', () => {
  it('liest Kopfzeile und 20 Stufen, auch wenn Text davor steht', () => {
    const lines = [
      'Einleitung',
      '',
      '| Stufe | Übungsbonus | Merkmale | Kampfrausch-Anzahl |',
      '| --- | --- | --- | --- |',
      ...levels((level) => `+2 | Merkmal ${level} | 2`),
      '',
      'Danach',
    ];

    const table = parseClassTable(lines);

    expect(table.columns).toEqual(['Übungsbonus', 'Merkmale', 'Kampfrausch-Anzahl']);
    expect(table.rows[19]).toEqual(['+2', 'Merkmal 20', '2']);
  });

  it('kürzt Zauberplatz-Spalten auf den Grad und trennt zusammengeklebte Grade', () => {
    const lines = [
      '| Stufe | Übungsbonus | – 1 | Zauberplätze 2 | pro 3 | Zaubergrad 4 5. 6. |  |',
      '| --- | --- | --- | --- | --- | --- | --- |',
      ...levels(() => '+2 | 2 | − | − | − | − | −'),
    ];

    const table = parseClassTable(lines);

    expect(table.columns).toEqual(['Übungsbonus', '1', '2', '3', '4', '5.', '6.']);
  });

  it('übernimmt kuratierte Spaltenköpfe', () => {
    const lines = [
      '| Stufe | Übungsbonus | Ki-Punkte Bewegung |  |',
      '| --- | --- | --- | --- |',
      ...levels(() => '+2 | 2 | +3 m'),
    ];

    const table = parseClassTable(lines, ['Übungsbonus', 'Ki-Punkte', 'Bewegung']);

    expect(table.columns).toEqual(['Übungsbonus', 'Ki-Punkte', 'Bewegung']);
  });

  it('meldet Zeilen, die nicht zur Kopfzeile passen', () => {
    const lines = [
      '| Stufe | Übungsbonus | Ki-Punkte Bewegung |  |',
      '| --- | --- | --- | --- |',
      ...levels(() => '+2 | 2 | +3 m'),
    ];

    expect(() => parseClassTable(lines)).toThrow(ClassTableError);
  });
});

describe('progressionOf', () => {
  const table = (columns: string[]) => ({ columns, rows: [] });

  it.each([
    [['Übungsbonus', '1.', '2.', '3.', '4.', '5.', '6.', '7.', '8.', '9.'], 'full'],
    [['Übungsbonus', '1', '2', '3', '4', '5'], 'half'],
    [['Übungsbonus', 'Zauberplätze', 'Grad der Plätze'], 'pact'],
    [['Übungsbonus', 'Merkmale'], null],
  ])('%j → %s', (columns, progression) => {
    expect(progressionOf(table(columns))).toBe(progression);
  });
});
