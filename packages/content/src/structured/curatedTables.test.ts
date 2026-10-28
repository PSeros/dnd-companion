import { describe, expect, it } from 'vitest';
import {
  CuratedRangeNotFoundError,
  CuratedTableMismatchError,
  withCuratedRanges,
  withCuratedTables,
} from './curatedTables';

const LINES = ['Text', '', '| a | b |', '| --- | --- |', '| 1 | 2 |', '', 'Mehr', '', '| c |', '| --- |'];

describe('withCuratedTables', () => {
  it('ersetzt erkannte Tabellen der Reihe nach', () => {
    expect(withCuratedTables('Zauber', LINES, ['| A |', '| C |'])).toEqual([
      'Text',
      '',
      '| A |',
      '',
      'Mehr',
      '',
      '| C |',
    ]);
  });

  it('lässt Einträge ohne kuratierte Tabellen unverändert', () => {
    expect(withCuratedTables('Zauber', LINES)).toEqual(LINES);
  });

  it('meldet, wenn die Zahl der Tabellen nicht passt', () => {
    expect(() => withCuratedTables('Zauber', LINES, ['| A |'])).toThrow(CuratedTableMismatchError);
  });
});

describe('withCuratedRanges', () => {
  const lines = ['Text', '', '| 1 | Rot |', 'Feuerschaden.', '| 2 | Blau |', 'Danach.'];

  it('ersetzt den Bereich von der ersten bis zur letzten Zeile', () => {
    const ranges = [{ from: '| 1 | Rot |', to: '| 2 | Blau |', markdown: '| A |\n| --- |' }];

    expect(withCuratedRanges('Zauber', lines, ranges)).toEqual(['Text', '', '', '| A |', '| --- |', '', 'Danach.']);
  });

  it('meldet fehlende Zeilen', () => {
    expect(() => withCuratedRanges('Zauber', lines, [{ from: 'Fehlt', to: 'Danach.', markdown: '' }])).toThrow(
      CuratedRangeNotFoundError,
    );
  });
});
