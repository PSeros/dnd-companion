import { describe, expect, it } from 'vitest';
import { parseSpellText, SpellParseError } from './spellText';

const FIREBALL = [
  '**Zeitaufwand:** 1 Aktion',
  '',
  '**Reichweite:** 45 m',
  '',
  '**Komponenten:** V, G, M (eine winzige Kugel aus',
  'Fledermausguano und Schwefel)',
  '',
  '**Wirkungsdauer:** Unmittelbar',
  '',
  'Ein heller Lichtstrahl schießt aus deinem deutenden',
  'Finger auf einen Punkt deiner Wahl in Reichweite.',
  '',
  'Das Feuer breitet sich um Ecken aus.',
  '',
  '**Auf höheren Graden:** Wirkst du diesen Zauber,',
  'indem du einen Zauberplatz des 4. Grades oder',
  'höher nutzt, steigt der Schaden um 1W6.',
];

describe('parseSpellText', () => {
  it('liest Kopffelder, Komponenten, Beschreibung und Verstärkung', () => {
    expect(parseSpellText({ name: 'Feuerball', lines: FIREBALL, higherLevelLabels: ['Auf höheren Graden'] })).toEqual({
      castingTime: '1 Aktion',
      range: '45 m',
      components: { verbal: true, somatic: true, material: 'eine winzige Kugel aus Fledermausguano und Schwefel' },
      duration: 'Unmittelbar',
      description:
        'Ein heller Lichtstrahl schießt aus deinem deutenden Finger auf einen Punkt deiner Wahl in Reichweite.\n\n' +
        'Das Feuer breitet sich um Ecken aus.',
      higherLevels:
        'Wirkst du diesen Zauber, indem du einen Zauberplatz des 4. Grades oder höher nutzt, steigt der Schaden um 1W6.',
    });
  });

  it('setzt eine umbrochene Wirkungsdauer fort, solange die Zeile klein beginnt', () => {
    const glyph = [
      '**Zeitaufwand:** 1 Stunde',
      '',
      '**Reichweite:** Berührung',
      '',
      '**Komponenten:** V',
      '',
      '**Wirkungsdauer:** Bis der Zauber gebannt oder',
      'ausgelöst wird',
      'Du zeichnest eine Glyphe.',
    ];

    const spell = parseSpellText({ name: 'Glyphe', lines: glyph, higherLevelLabels: [] });

    expect([spell.duration, spell.description]).toEqual([
      'Bis der Zauber gebannt oder ausgelöst wird',
      'Du zeichnest eine Glyphe.',
    ]);
  });

  it('meldet fehlende Kopffelder', () => {
    expect(() =>
      parseSpellText({ name: 'Kaputt', lines: ['**Zeitaufwand:** 1 Aktion'], higherLevelLabels: [] }),
    ).toThrow(SpellParseError);
  });
});

describe('parseSpellText mit umbrochenem Kopffeld', () => {
  it('setzt ein Kopffeld fort, das in einen eigenen Absatz umbricht', () => {
    const lines = [
      '**Zeitaufwand:** 1 Stunde',
      '',
      '**Reichweite:** 18 Meter',
      '',
      '**Komponenten:** V, G, M (eine Mischung aus Essig und',
      '',
      'Honig)',
      '',
      '**Wirkungsdauer:** 10 Tage',
      '',
      'Wähle aus.',
    ];

    const spell = parseSpellText({ name: 'Antipathie', lines, higherLevelLabels: [] });

    expect([spell.components.material, spell.duration, spell.description]).toEqual([
      'eine Mischung aus Essig und Honig',
      '10 Tage',
      'Wähle aus.',
    ]);
  });
});
