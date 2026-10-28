import { describe, expect, it } from 'vitest';
import { joinWrappedLines, toMarkdown } from './markdown';

describe('joinWrappedLines', () => {
  it('fügt Zeilen mit Leerzeichen zusammen und löst Silbentrennung auf', () => {
    expect(joinWrappedLines(['Du beschwörst ein Feenwesen mit Herausforde-', 'rungsgrad 6 oder niedriger.'])).toBe(
      'Du beschwörst ein Feenwesen mit Herausforderungsgrad 6 oder niedriger.',
    );
  });

  it('behält echte Bindestriche in Komposita', () => {
    expect(joinWrappedLines(['Führe einen Fernkampf-', 'Zauberangriff aus.'])).toBe(
      'Führe einen Fernkampf-Zauberangriff aus.',
    );
    expect(joinWrappedLines(['Jede Kreatur, deren SG-18-', 'Weisheitsrettungswurf scheitert'])).toBe(
      'Jede Kreatur, deren SG-18-Weisheitsrettungswurf scheitert',
    );
  });

  it('behält Ergänzungsstriche vor „und“/„oder“', () => {
    expect(joinWrappedLines(['bei Stärke-', 'und Geschicklichkeitswürfen'])).toBe(
      'bei Stärke- und Geschicklichkeitswürfen',
    );
  });
});

describe('toMarkdown', () => {
  it('macht aus Leerzeilen Absätze und aus • Aufzählungen', () => {
    const lines = [
      'Du erzeugst einen der folgenden Effekte:',
      '• Du erschaffst einen winzigen',
      'Effekt.',
      '',
      '• Eine Blume erblüht.',
      '',
      'Danach endet der Zauber.',
    ];

    expect(toMarkdown(lines)).toBe(
      'Du erzeugst einen der folgenden Effekte:\n\n- Du erschaffst einen winzigen Effekt.\n- Eine Blume erblüht.\n\nDanach endet der Zauber.',
    );
  });
});

describe('toMarkdown mit strukturiertem Text', () => {
  it('übernimmt Tabellen unverändert', () => {
    const lines = ['Vorher.', '', '| Stufe | Effekt |', '| --- | --- |', '| 1 | Nachteil |', '', 'Nachher.'];

    expect(toMarkdown(lines)).toBe('Vorher.\n\n| Stufe | Effekt |\n| --- | --- |\n| 1 | Nachteil |\n\nNachher.');
  });

  it('macht Zwischenüberschriften fett', () => {
    expect(toMarkdown(['###### Zaubertricks', '', 'Du kennst zwei', 'Zaubertricks.'])).toBe(
      '**Zaubertricks**\n\nDu kennst zwei Zaubertricks.',
    );
  });
});
