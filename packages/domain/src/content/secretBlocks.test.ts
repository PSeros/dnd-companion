import { describe, expect, it } from 'vitest';
import {
  hasSecretBlocks,
  restoreSecretBlocks,
  secretBlockLines,
  secretBlockMarkerLength,
  withoutSecretBlocks,
} from './secretBlocks';

describe('withoutSecretBlocks', () => {
  it('entfernt den Block samt Leerzeile, ohne eine Spur zu hinterlassen', () => {
    const markdown = 'Vorher\n\n> [!sl]\n> Geheim\n\nNachher';

    expect(withoutSecretBlocks(markdown)).toBe('Vorher\n\nNachher');
  });

  it('lässt normale Zitate stehen', () => {
    const markdown = '> Ein Zitat\n\nText';

    expect(withoutSecretBlocks(markdown)).toBe('> Ein Zitat\n\nText');
  });

  it.each([
    ['Großschreibung', '> [!SL]\n> Geheim'],
    ['Titel in der ersten Zeile', '> [!sl] Die Wahrheit\n> Geheim'],
    ['Einrückung', '  > [!sl]\n  > Geheim'],
    ['Leerzeichen in der Klammer', '> [! sl ]\n> Geheim'],
    ['ohne Leerzeichen nach dem Zeichen', '>[!sl]\n>Geheim'],
    ['verschachteltes Zitat', '> > [!sl]\n> > Geheim'],
    ['Listeneintrag', '- > [!sl]\n  > Geheim'],
    ['nummerierter Listeneintrag', '1. > [!sl]\n   > Geheim'],
    ['Windows-Zeilenenden', '> [!sl]\r\n> Geheim'],
  ])('erkennt den Block bei %s', (_case, markdown) => {
    expect(withoutSecretBlocks(markdown)).toBe('');
  });

  it('nimmt Zeilen ohne Zitatzeichen mit, die Markdown noch zum Zitat zählt', () => {
    const markdown = '> [!sl]\n> Geheim\nnoch geheim\n\nÖffentlich';

    expect(withoutSecretBlocks(markdown)).toBe('Öffentlich');
  });

  it('filtert auch in Codeblöcken, damit ein vergessener Codezaun nichts verrät', () => {
    const markdown = '```\n\n> [!sl]\n> Geheim\n\nText';

    expect(withoutSecretBlocks(markdown)).toBe('```\n\nText');
  });

  it('entfernt mehrere Blöcke', () => {
    const markdown = 'A\n\n> [!sl]\n> 1\n\nB\n\n> [!sl]\n> 2\n\nC';

    expect(withoutSecretBlocks(markdown)).toBe('A\n\nB\n\nC');
  });
});

describe('hasSecretBlocks', () => {
  it('findet einen Block', () => {
    expect(hasSecretBlocks('Text\n\n> [!sl]\n> Geheim')).toBe(true);
  });

  it('übersieht Text ohne Block', () => {
    expect(hasSecretBlocks('Über [!sl] geredet\n\n> Ein Zitat')).toBe(false);
  });
});

describe('secretBlockLines', () => {
  it('nennt erste und letzte Zeile jedes Blocks', () => {
    const markdown = 'A\n\n> [!sl]\n> 1\n\nB\n> [!sl]\n> 2\nlose';

    expect(secretBlockLines(markdown)).toEqual([
      { first: 2, last: 3 },
      { first: 6, last: 8 },
    ]);
  });
});

describe('secretBlockMarkerLength', () => {
  it('misst die Kennzeichnung samt Leerzeichen', () => {
    expect(secretBlockMarkerLength('> [!sl] Titel')).toBe(8);
  });

  it('ist in anderen Zeilen null', () => {
    expect(secretBlockMarkerLength('> Geheim')).toBe(0);
  });
});

describe('restoreSecretBlocks', () => {
  const stored = 'Erster Absatz\n\n> [!sl]\n> Geheim\n\nZweiter Absatz';

  it('ändert nichts, wenn der Text gleich bleibt', () => {
    const edited = withoutSecretBlocks(stored);

    expect(restoreSecretBlocks({ stored, edited })).toBe(stored);
  });

  it('hält den Block hinter seinem Absatz, wenn davor und dahinter Text dazukommt', () => {
    const edited = 'Neu oben\n\nErster Absatz\n\nZweiter Absatz\n\nNeu unten';

    expect(restoreSecretBlocks({ stored, edited })).toBe(
      'Neu oben\n\nErster Absatz\n\n> [!sl]\n> Geheim\n\nZweiter Absatz\n\nNeu unten',
    );
  });

  it('setzt den Block ans Ende des Absatzes, wenn dort eine Zeile angehängt wurde', () => {
    const edited = 'Erster Absatz\nangehängt\n\nZweiter Absatz';

    expect(restoreSecretBlocks({ stored, edited })).toBe(
      'Erster Absatz\nangehängt\n\n> [!sl]\n> Geheim\n\nZweiter Absatz',
    );
  });

  it('weicht auf einen früheren Absatz aus, wenn der direkte Vorgänger geändert wurde', () => {
    const text = 'A\n\nB\n\n> [!sl]\n> Geheim\n\nC';

    expect(restoreSecretBlocks({ stored: text, edited: 'A\n\nB geändert\n\nC' })).toBe(
      'A\n\n> [!sl]\n> Geheim\n\nB geändert\n\nC',
    );
  });

  it('setzt den Block ans Ende, wenn kein früherer Absatz mehr da ist', () => {
    const edited = 'Alles neu';

    expect(restoreSecretBlocks({ stored, edited })).toBe('Alles neu\n\n> [!sl]\n> Geheim');
  });

  it('behält einen Block am Anfang am Anfang', () => {
    const text = '> [!sl]\n> Geheim\n\nText';

    expect(restoreSecretBlocks({ stored: text, edited: 'Anderer Text' })).toBe('> [!sl]\n> Geheim\n\nAnderer Text');
  });

  it('erhält den Block, wenn der ganze Text gelöscht wurde', () => {
    expect(restoreSecretBlocks({ stored, edited: '' })).toBe('> [!sl]\n> Geheim');
  });

  it('behält die Reihenfolge direkt aufeinanderfolgender Blöcke', () => {
    const text = 'A\n\n> [!sl]\n> 1\n\n> [!sl]\n> 2\n\nB';

    expect(restoreSecretBlocks({ stored: text, edited: 'A\n\nB' })).toBe(text);
  });

  it('hängt einen Block an den vorigen, wenn sein eigener Absatz fehlt', () => {
    const text = 'A\n\n> [!sl]\n> 1\n\nB\n\n> [!sl]\n> 2\n\nC';

    expect(restoreSecretBlocks({ stored: text, edited: 'A\n\nC' })).toBe('A\n\n> [!sl]\n> 1\n\n> [!sl]\n> 2\n\nC');
  });

  it('ordnet gleichlautende Absätze der Reihe nach zu', () => {
    const text = 'Gleich\n\n> [!sl]\n> 1\n\nGleich\n\n> [!sl]\n> 2\n\nEnde';

    expect(restoreSecretBlocks({ stored: text, edited: withoutSecretBlocks(text) })).toBe(text);
  });
});
