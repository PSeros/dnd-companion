import { describe, expect, it } from 'vitest';
import {
  plainExcerpt,
  renameWikilinks,
  splitWikilinks,
  wikilinkKey,
  wikilinkLabel,
  wikilinkRanges,
  wikilinkTargets,
} from './wikilinks';

describe('splitWikilinks', () => {
  it('trennt Text und Link', () => {
    expect(splitWikilinks('Bei [[Odalric]] im Hafen')).toEqual([
      'Bei ',
      { target: 'Odalric', section: null, label: null },
      ' im Hafen',
    ]);
  });

  it('liest die Anzeige hinter dem Trennstrich', () => {
    expect(splitWikilinks('[[Die Aschehand|Aschehand]]')).toEqual([
      { target: 'Die Aschehand', section: null, label: 'Aschehand' },
    ]);
  });

  it('liest den Abschnitt', () => {
    expect(splitWikilinks('[[Sturmwacht#Hafen|am Kai]]')).toEqual([
      { target: 'Sturmwacht', section: 'Hafen', label: 'am Kai' },
    ]);
  });

  it('akzeptiert den maskierten Trennstrich aus Tabellen', () => {
    expect(splitWikilinks('[[Die Aschehand\\|Aschehand]]')).toEqual([
      { target: 'Die Aschehand', section: null, label: 'Aschehand' },
    ]);
  });

  it('lässt unvollständige Klammern als Text stehen', () => {
    expect(splitWikilinks('Vor [[Mar')).toEqual(['Vor [[Mar']);
  });

  it('lässt leere Links als Text stehen', () => {
    expect(splitWikilinks('[[ ]]')).toEqual(['[[ ]]']);
  });

  it('kennt keine Links über mehrere Zeilen', () => {
    expect(splitWikilinks('[[Odal\nric]]')).toEqual(['[[Odal\nric]]']);
  });

  it('lässt Bild-Einbettungen als Text stehen', () => {
    expect(splitWikilinks('![[Bild.jpg]]')).toEqual(['![[Bild.jpg]]']);
  });

  it('lässt Verweise innerhalb der Seite als Text stehen', () => {
    expect(splitWikilinks('[[#Motiv]]')).toEqual(['[[#Motiv]]']);
  });
});

describe('wikilinkTargets', () => {
  it('nennt jedes Ziel einmal, unabhängig von der Schreibweise', () => {
    const markdown = '[[Odalric]] und [[odalric|der Schmuggler]] und [[Sturmwacht#Hafen]]';

    expect(wikilinkTargets(markdown)).toEqual(['Odalric', 'Sturmwacht']);
  });

  it('übergeht Inline-Code', () => {
    expect(wikilinkTargets('So schreibt man `[[Link]]` richtig')).toEqual([]);
  });

  it('übergeht Codeblöcke', () => {
    expect(wikilinkTargets('```\n[[Link]]\n```\n\n[[Echt]]')).toEqual(['Echt']);
  });
});

describe('wikilinkRanges', () => {
  it('nennt die Position im Text', () => {
    expect(wikilinkRanges('Bei [[Odalric]]')).toEqual([
      { from: 4, to: 15, link: { target: 'Odalric', section: null, label: null } },
    ]);
  });
});

describe('wikilinkLabel', () => {
  it('zeigt die Anzeige, wenn es eine gibt', () => {
    expect(wikilinkLabel({ target: 'Die Aschehand', section: null, label: 'Aschehand' })).toBe('Aschehand');
  });

  it('zeigt sonst das Ziel', () => {
    expect(wikilinkLabel({ target: 'Sturmwacht', section: null, label: null })).toBe('Sturmwacht');
  });

  it('nennt den Abschnitt mit', () => {
    expect(wikilinkLabel({ target: 'Sturmwacht', section: 'Hafen', label: null })).toBe('Sturmwacht › Hafen');
  });
});

describe('wikilinkKey', () => {
  it('vergleicht ohne Groß- und Kleinschreibung und ohne Ränder', () => {
    expect(wikilinkKey('  Die ÄSCHE ')).toBe('die äsche');
  });
});

describe('plainExcerpt', () => {
  it('entfernt Überschriften, Formatierung und Linkklammern', () => {
    expect(plainExcerpt('# Titel\n\n**Fett** bei [[Die Aschehand|der Gilde]].\n\n> Zitat', 100)).toBe(
      'Fett bei der Gilde. Zitat',
    );
  });

  it('kürzt auf die Länge', () => {
    expect(plainExcerpt('Eins zwei drei', 5)).toBe('Eins …');
  });
});

describe('renameWikilinks', () => {
  const rename = { from: 'Odalric', to: 'Odalric Fahl' };

  it('ändert das Ziel', () => {
    expect(renameWikilinks('Bei [[Odalric]]', rename)).toBe('Bei [[Odalric Fahl]]');
  });

  it('behält Abschnitt und Anzeige', () => {
    expect(renameWikilinks('[[odalric#Motiv|der Schmuggler]]', rename)).toBe('[[Odalric Fahl#Motiv|der Schmuggler]]');
  });

  it('lässt andere Links in Ruhe', () => {
    expect(renameWikilinks('[[Odalrics Boot]]', rename)).toBe('[[Odalrics Boot]]');
  });
});
