import { describe, expect, it } from 'vitest';
import { segmentsOf } from './pdfXml';

describe('segmentsOf', () => {
  it('trennt fette und normale Abschnitte und löst Entitäten auf', () => {
    expect(segmentsOf('<i><b>Schadensresistenz: </b></i>Hieb&amp;Stich')).toEqual([
      { text: 'Schadensresistenz: ', bold: true },
      { text: 'Hieb&Stich', bold: false },
    ]);
  });

  it('macht geschützte Trennstriche zu normalen Bindestrichen', () => {
    expect(segmentsOf('Barbaren‑')).toEqual([{ text: 'Barbaren-', bold: false }]);
  });
});
