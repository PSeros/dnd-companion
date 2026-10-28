import { describe, expect, it } from 'vitest';
import type { TableCell } from './pdfLines';
import { markdownTable, type TableLine } from './tableLayout';

const cell = (left: number, text: string, bold = false): TableCell => ({
  left,
  right: left + text.length * 6,
  text,
  bold,
});
const row = (...cells: TableCell[]): TableLine => ({ flow: '1-col0', cells });

describe('markdownTable', () => {
  it('ordnet Zellen nach den Spaltenanfängen der Datenzeilen', () => {
    const table = markdownTable([
      row(cell(90, 'Stufe', true), cell(150, 'Merkmale', true)),
      row(cell(95, '1.'), cell(146, 'Kampfrausch')),
      row(cell(95, '2.'), cell(146, 'Gefahrengespür')),
    ]);

    expect(table).toEqual(['| Stufe | Merkmale |', '| --- | --- |', '| 1. | Kampfrausch |', '| 2. | Gefahrengespür |']);
  });

  it('führt mehrzeilige fette Kopfzeilen zusammen', () => {
    const [header] = markdownTable([
      row(cell(146, 'Kampfrausch-', true)),
      row(cell(95, 'Stufe', true), cell(146, 'Anzahl', true)),
      row(cell(95, '1.'), cell(146, '2')),
    ]);

    expect(header).toBe('| Stufe | Kampfrausch-Anzahl |');
  });

  it('hängt Zeilen ohne erste Spalte an die vorige Zeile an und löst Silbentrennung auf', () => {
    const table = markdownTable([
      row(cell(95, 'Stufe', true), cell(146, 'Merkmale', true)),
      row(cell(95, '4.'), cell(146, 'Attributswert-')),
      row(cell(146, 'erhöhung')),
    ]);

    expect(table.at(-1)).toBe('| 4. | Attributswerterhöhung |');
  });

  it('richtet eine über einen Spaltenwechsel laufende Tabelle getrennt aus und lässt die wiederholte Kopfzeile weg', () => {
    const table = markdownTable([
      row(cell(95, 'Stufe', true), cell(146, 'Merkmale', true)),
      row(cell(95, '1.'), cell(146, 'Kampfrausch')),
      { flow: '1-col1', cells: [cell(500, 'Stufe', true), cell(551, 'Merkmale', true)] },
      { flow: '1-col1', cells: [cell(500, '2.'), cell(551, 'Gefahrengespür')] },
    ]);

    expect(table).toEqual(['| Stufe | Merkmale |', '| --- | --- |', '| 1. | Kampfrausch |', '| 2. | Gefahrengespür |']);
  });
});
